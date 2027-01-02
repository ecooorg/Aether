import {applyAction,defaultControl} from "./control.js";
const OWNER="ecooorg";
const COOKIE="aether_cc_session",STATE_COOKIE="aether_cc_oauth_state";
const json=(data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...headers}});
const b64url=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const fromB64url=value=>Uint8Array.from(atob(value.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-(value.length%4))%4)),c=>c.charCodeAt(0));
const cookie=(request,name)=>((request.headers.get("Cookie")||"").split(";").map(x=>x.trim()).find(x=>x.startsWith(name+"="))||"").slice(name.length+1);
const secureCookie=(name,value,maxAge)=>`${name}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
async function cryptoKey(secret){const raw=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(secret));return crypto.subtle.importKey("raw",raw,{name:"AES-GCM"},false,["encrypt","decrypt"])}
async function keyFingerprint(secret){const raw=new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(secret||"")));return [...raw.slice(0,8)].map(x=>x.toString(16).padStart(2,"0")).join("")}
async function seal(value,secret){const iv=crypto.getRandomValues(new Uint8Array(12)),key=await cryptoKey(secret);const encrypted=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,new TextEncoder().encode(JSON.stringify(value)));return b64url(new Uint8Array([...iv,...new Uint8Array(encrypted)]))}
async function unseal(value,secret){try{const bytes=fromB64url(value),iv=bytes.slice(0,12),data=bytes.slice(12),key=await cryptoKey(secret);const clear=await crypto.subtle.decrypt({name:"AES-GCM",iv},key,data);const value=JSON.parse(new TextDecoder().decode(clear));return value&&(value.exp===undefined||value.exp>Date.now())?value:null}catch{return null}}
const sameOrigin=(request)=>{const origin=request.headers.get("Origin");return !origin||origin===new URL(request.url).origin};
const sameOriginMutation=request=>!!request.headers.get("Origin")&&sameOrigin(request);
const constantTimeEqual=(a,b)=>{if(typeof a!=="string"||typeof b!=="string"||!a||!b)return false;const x=new TextEncoder().encode(a),y=new TextEncoder().encode(b);let d=x.length^y.length;for(let i=0;i<Math.max(x.length,y.length);i++)d|=(x[i%x.length]||0)^(y[i%y.length]||0);return d===0};
async function boundedJson(request,max=2048){const declared=request.headers.get("Content-Length");if(declared&&/^\\d+$/.test(declared)&&Number(declared)>max)throw Error("payload_too_large");const reader=request.body?.getReader(),chunks=[];let total=0;if(reader)for(;;){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>max){await reader.cancel();throw Error("payload_too_large")}chunks.push(value)}const bytes=new Uint8Array(total);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes))}
async function githubUser(token){const r=await fetch("https://api.github.com/user",{headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"Aether-Control-Center"}});if(!r.ok)throw Error("github_user_"+r.status);return r.json()}
async function inspectSession(request,env){
 const raw=cookie(request,COOKIE);
 if(!raw)return {status:"missing"};
 let bytes;try{bytes=fromB64url(raw)}catch{return {status:"malformed_cookie"}}
 if(bytes.length<29)return {status:"cookie_too_short",length:bytes.length};
 if(!env.SESSION_ENCRYPTION_KEY)return {status:"encryption_key_missing"};
 let clear;try{const iv=bytes.slice(0,12),data=bytes.slice(12),key=await cryptoKey(env.SESSION_ENCRYPTION_KEY);clear=await crypto.subtle.decrypt({name:"AES-GCM",iv},key,data)}catch{return {status:"decrypt_failed",length:bytes.length}}
 let value;try{value=JSON.parse(new TextDecoder().decode(clear))}catch{return {status:"invalid_payload"}}
 if(!value||typeof value!=="object")return {status:"invalid_session_payload"};
 if(value.exp!==undefined&&value.exp<=Date.now())return {status:"expired"};
 if(typeof value.login!=="string"||typeof value.token!=="string")return {status:"missing_session_claims"};
 return {status:"valid",login:value.login,session:value};
}
async function getSession(request,env){const check=await inspectSession(request,env);return check.status==="valid"?check.session:null}
async function recordAuthEvent(env,event,details={}){try{if(!env.AETHER_CC)return;const key="auth:events",current=JSON.parse(await env.AETHER_CC.get(key)||"[]");current.unshift({at:new Date().toISOString(),event,...details});await env.AETHER_CC.put(key,JSON.stringify(current.slice(0,20)),{expirationTtl:604800})}catch(error){console.error(JSON.stringify({event:"auth_diagnostics_write_failed",message:String(error?.message||error)}))}}
async function route(request,env){
 const url=new URL(request.url);
 if(url.pathname==="/health"){
  // what the page is made from, all of it public; scripts/page_check.py compares it with the repositories
  const made=JSON.parse(await env.AETHER_CC?.get("world:state")||"null");
  return json({ok:true,service:"aether-control-center",commit:env.GIT_SHA||null,sources:made?.sources||null,agent:made?.agent||null,shown:made?.days?.now?{learner:made.days.now.learner,name:made.days.now.name,from:made.days.now.from||null}:null,tick_at:made?.tick_at||null,trouble:made?.trouble||made?.error?.text||null});
 }
 if(url.pathname==="/"||url.pathname==="/diagnostics"||url.pathname==="/diagnostics.html")url.pathname="/index.html";
 if(url.pathname==="/auth/login"&&request.method==="GET"){
  await recordAuthEvent(env,"login_started",{host:url.host,client_id_configured:!!env.GITHUB_APP_CLIENT_ID,client_secret_configured:!!env.GITHUB_APP_CLIENT_SECRET});
  if(!env.GITHUB_APP_CLIENT_ID||!env.GITHUB_APP_CLIENT_SECRET){await recordAuthEvent(env,"login_config_missing");return json({error:"oauth_configuration_missing"},503)}
  const state=b64url(crypto.getRandomValues(new Uint8Array(24))),verifier=b64url(crypto.getRandomValues(new Uint8Array(32))),challenge=b64url(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(verifier)));
  const statePayload=b64url(new TextEncoder().encode(JSON.stringify({state,verifier}))),target=new URL("https://github.com/login/oauth/authorize");
  target.searchParams.set("client_id",env.GITHUB_APP_CLIENT_ID);target.searchParams.set("redirect_uri",url.origin+"/auth/callback");target.searchParams.set("state",state);target.searchParams.set("code_challenge",challenge);target.searchParams.set("code_challenge_method","S256");target.searchParams.set("login",OWNER);target.searchParams.set("allow_signup","false");
  const h=new Headers({Location:target.toString(),"Cache-Control":"no-store"});h.append("Set-Cookie",secureCookie(STATE_COOKIE,statePayload,300));return new Response(null,{status:302,headers:h});
 }
 if(url.pathname==="/auth/callback"&&request.method==="GET"){
  const state=url.searchParams.get("state")||"";await recordAuthEvent(env,"callback_received",{host:url.host,has_code:!!url.searchParams.get("code"),has_state:!!state,provider_error:url.searchParams.get("error")||null});if(url.searchParams.get("error")){await recordAuthEvent(env,"provider_denied",{provider_error:url.searchParams.get("error")});return json({error:"oauth_provider_denied",provider_error:url.searchParams.get("error")},400)}let saved=null;try{saved=JSON.parse(new TextDecoder().decode(fromB64url(cookie(request,STATE_COOKIE))))}catch{}
  if(!state||state!==saved?.state||!saved?.verifier||!url.searchParams.get("code")){await recordAuthEvent(env,"state_validation_failed",{state_cookie_present:!!cookie(request,STATE_COOKIE),has_code:!!url.searchParams.get("code")});return json({error:"oauth_state_invalid"},400)}
  const exchange=await fetch("https://github.com/login/oauth/access_token",{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({client_id:env.GITHUB_APP_CLIENT_ID,client_secret:env.GITHUB_APP_CLIENT_SECRET,code:url.searchParams.get("code"),state,code_verifier:saved.verifier,redirect_uri:url.origin+"/auth/callback",repository_id:1506213777})});
  const auth=await exchange.json();if(!exchange.ok||!auth.access_token){await recordAuthEvent(env,"token_exchange_failed",{http_status:exchange.status,provider_error:auth.error||"unknown"});return json({error:"oauth_exchange_failed",http_status:exchange.status,provider_error:auth.error||"unknown"},502)}
  let user;try{user=await githubUser(auth.access_token)}catch(error){await recordAuthEvent(env,"github_user_lookup_failed",{reason:String(error?.message||error).slice(0,80)});return json({error:"github_user_lookup_failed"},502)}if((user.login||"").toLowerCase()!==OWNER){await recordAuthEvent(env,"owner_check_failed");return json({error:"owner_only"},403)}
  const value=await seal({token:auth.access_token,login:user.login,exp:Date.now()+8*60*60*1000},env.SESSION_ENCRYPTION_KEY),h=new Headers({Location:url.origin+"/"});
  h.append("Set-Cookie",secureCookie(COOKIE,value,8*60*60));h.append("Set-Cookie",secureCookie(STATE_COOKIE,"",0));await recordAuthEvent(env,"login_succeeded");return new Response(null,{status:302,headers:h});
 }
 if(env.ASSETS&&["GET","HEAD"].includes(request.method)&&!url.pathname.startsWith("/api/")&&!url.pathname.startsWith("/auth/"))return env.ASSETS.fetch(new Request(url,request));
 if(!sameOrigin(request)||(request.method==="POST"&&!sameOriginMutation(request)))return json({error:"origin_forbidden"},403);
 const current=await getSession(request,env);
 if(url.pathname==="/api/me"&&request.method==="GET"){const validation=await inspectSession(request,env);return json({authenticated:!!current,login:current?.login||null,session_validation:validation.status})}
 if(url.pathname==="/api/logout"&&request.method==="POST")return json({ok:true},200,{"Set-Cookie":secureCookie(COOKIE,"",0)});
 if(!current||current.login.toLowerCase()!==OWNER)return json({error:"authentication_required"},401);
 if(url.pathname==="/api/world"){
  const stored=await env.AETHER_CC.get("world:control");
  const control=stored?JSON.parse(stored):defaultControl();
  if(request.method==="GET")return json({control,state:JSON.parse(await env.AETHER_CC.get("world:state")||"null"),now:new Date().toISOString(),build:env.GIT_SHA||null});
  if(request.method==="POST"){
   let next;try{next=applyAction(control,await boundedJson(request),Date.now())}catch(error){return json({error:String(error.message||error)},400)}
   await env.AETHER_CC.put("world:control",JSON.stringify(next));
   return json({ok:true,control:next});
  }
 }
 return json({error:"not_found"},404);
}
export default {async fetch(request,env){try{return await route(request,env)}catch(error){console.error(JSON.stringify({event:"control_center_error",message:String(error?.message||error)}));return json({error:"internal_error"},500)}}};
