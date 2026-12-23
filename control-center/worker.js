const OWNER="ecooorg",REPO="Aether",DIAGNOSTICS_WORKFLOW="aether_diagnostics.yml";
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
async function readLatestSnapshot(env){
 let pointer=null;try{pointer=JSON.parse(await env.AETHER_CC.get("diagnostics:last-publish")||"null")}catch{}
 const valid=snapshot=>snapshot?.schema==="aether-diagnostics@1"&&typeof snapshot.generated_at==="string";
 // Read the exact immutable key named by the publisher first. This is the same
 // key that /api/diagnostics/verify checks; do not let a stale KV list hide it.
 if(pointer?.snapshot_key){
  try{
   const cached=await env.AETHER_CC.get(pointer.snapshot_key);
   const snapshot=cached?await unseal(cached,env.SESSION_ENCRYPTION_KEY):null;
   if(valid(snapshot)&&(!pointer.generated_at||snapshot.generated_at===pointer.generated_at))
    return {cached,snapshot,meta:pointer,key:pointer.snapshot_key,read_strategy:"publish_pointer"};
  }catch(error){console.error(JSON.stringify({event:"diagnostics_pointer_read_failed",message:String(error?.message||error)}))}
 }
 // Backward-compatible mutable alias. This is secondary because KV may serve
 // an older edge-cached value for a recently overwritten key.
 try{
  const cached=await env.AETHER_CC.get("diagnostics:latest");
  const snapshot=cached?await unseal(cached,env.SESSION_ENCRYPTION_KEY):null;
  if(valid(snapshot))return {cached,snapshot,meta:pointer,key:"diagnostics:latest",read_strategy:"latest_alias"};
 }catch(error){console.error(JSON.stringify({event:"diagnostics_latest_read_failed",message:String(error?.message||error)}))}
 // Last-resort recovery for older snapshots or a temporarily unavailable pointer.
 try{
  const listing=await env.AETHER_CC.list({prefix:"diagnostics:snapshot:",limit:100});
  const keys=(listing.keys||[]).map(item=>item.name).sort().reverse();
  for(const key of keys){
   if(key===pointer?.snapshot_key)continue;
   const cached=await env.AETHER_CC.get(key);if(!cached)continue;
   const snapshot=await unseal(cached,env.SESSION_ENCRYPTION_KEY);
   if(valid(snapshot)){
    let meta=null;try{meta=JSON.parse(await env.AETHER_CC.get("diagnostics:publish-meta:"+key.slice("diagnostics:snapshot:".length))||"null")}catch{}
    return {cached,snapshot,meta,key,read_strategy:"kv_list_fallback"};
   }
  }
 }catch(error){console.error(JSON.stringify({event:"diagnostics_snapshot_list_failed",message:String(error?.message||error)}))}
 return {cached:null,snapshot:null,meta:pointer,key:pointer?.snapshot_key||"diagnostics:latest",read_strategy:"unavailable"};
}
const sameOrigin=(request)=>{const origin=request.headers.get("Origin");return !origin||origin===new URL(request.url).origin};
const sameOriginMutation=request=>!!request.headers.get("Origin")&&sameOrigin(request);
const constantTimeEqual=(a,b)=>{if(typeof a!=="string"||typeof b!=="string"||!a||!b)return false;const x=new TextEncoder().encode(a),y=new TextEncoder().encode(b);let d=x.length^y.length;for(let i=0;i<Math.max(x.length,y.length);i++)d|=(x[i%x.length]||0)^(y[i%y.length]||0);return d===0};
async function boundedJson(request,max=120000){const declared=request.headers.get("Content-Length");if(declared&&/^\\d+$/.test(declared)&&Number(declared)>max)throw Error("payload_too_large");const reader=request.body?.getReader(),chunks=[];let total=0;if(reader)for(;;){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>max){await reader.cancel();throw Error("payload_too_large")}chunks.push(value)}const bytes=new Uint8Array(total);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes))}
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
 if(url.pathname==="/health")return json({ok:true,service:"aether-control-center",commit:env.GIT_SHA||null});
 if(url.pathname==="/api/public-diagnostics"&&request.method==="GET"){
  let events=[];try{events=JSON.parse(await env.AETHER_CC?.get("auth:events")||"[]")}catch{}
  const sessionCheck=await inspectSession(request,env);
  return json({ok:true,service:"aether-control-center",host:url.host,path:url.pathname,commit:env.GIT_SHA||null,checks:{oauth_client_id_configured:!!env.GITHUB_APP_CLIENT_ID,oauth_client_secret_configured:!!env.GITHUB_APP_CLIENT_SECRET,session_encryption_key_configured:!!env.SESSION_ENCRYPTION_KEY,kv_binding_configured:!!env.AETHER_CC,assets_binding_configured:!!env.ASSETS},expected_callback:"https://cc.ecooorg.workers.dev/auth/callback",session_cookie_present:!!cookie(request,COOKIE),session_validation:{status:sessionCheck.status,...(sessionCheck.login?{login:sessionCheck.login}:{}),...(sessionCheck.length?{length:sessionCheck.length}:{})},state_cookie_present:!!cookie(request,STATE_COOKIE),recent_auth_events:events.slice(0,12)});
 }
 if(url.pathname==="/api/public-pipeline-health"&&request.method==="GET"){
  const latest=await readLatestSnapshot(env),cached=latest.cached,meta=latest.meta,snapshot=latest.snapshot;
  const fingerprint=meta?.key_fingerprint?await keyFingerprint(env.SESSION_ENCRYPTION_KEY):null;
  return json({ok:true,checked_at:new Date().toISOString(),worker_commit:env.GIT_SHA||null,kv_binding:!!env.AETHER_CC,
   cache:{present:!!cached,readable:!!snapshot,read_error:!cached?"not_present":snapshot?null:(meta?.key_fingerprint&&meta.key_fingerprint!==fingerprint?"encryption_key_changed":"decrypt_or_payload_invalid"),
    schema:snapshot?.schema||null,generated_at:snapshot?.generated_at||meta?.generated_at||null,published_at:meta?.written_at||null,
    key_fingerprint_matches:meta?.key_fingerprint?meta.key_fingerprint===fingerprint:null,
    agents:snapshot?.agents?{reverse_available:!!snapshot.agents.reverse?.available,reverse_attempts:snapshot.agents.reverse?.attempts??null,genesis_available:!!snapshot.agents.genesis?.available,genesis_generation:snapshot.agents.genesis?.generation??null}:null,
    lab:{available:!!snapshot?.lab?.available,records:snapshot?.lab?.records??null}}
  });
 }
 if(url.pathname==="/config.js")return new Response("window.AETHER_API_URL = location.origin;\n",{headers:{"Content-Type":"application/javascript; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
 if(url.pathname==="/"||url.pathname==="/diagnostics")url.pathname="/index.html";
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
  const value=await seal({token:auth.access_token,login:user.login,exp:Date.now()+8*60*60*1000},env.SESSION_ENCRYPTION_KEY),h=new Headers({Location:url.origin+"/diagnostics.html"});
  h.append("Set-Cookie",secureCookie(COOKIE,value,8*60*60));h.append("Set-Cookie",secureCookie(STATE_COOKIE,"",0));await recordAuthEvent(env,"login_succeeded");return new Response(null,{status:302,headers:h});
 }
 if(url.pathname==="/api/diagnostics/verify"&&request.method==="POST"){
  if(!env.AETHER_WORKFLOW_SECRET||!constantTimeEqual(request.headers.get("Authorization")||"","Bearer "+env.AETHER_WORKFLOW_SECRET))return json({error:"unauthorized"},401);
  let body;try{body=await boundedJson(request,2048)}catch{return json({error:"invalid_verification_payload"},400)}
  if(typeof body?.generated_at!=="string"||!Number.isFinite(Date.parse(body.generated_at)))return json({error:"invalid_generated_at"},400);
  const snapshotKey="diagnostics:snapshot:"+body.generated_at,metaKey="diagnostics:publish-meta:"+body.generated_at;
  let last={cache_present:false,cache_readable:false,generated_at:body.generated_at};
  for(let attempt=1;attempt<=10;attempt++){
   const cached=await env.AETHER_CC.get(snapshotKey);
   let meta=null;try{meta=JSON.parse(await env.AETHER_CC.get(metaKey)||"null")}catch{}
   let decodeStatus="not_present",snapshot=null,byteLength=0;
   if(cached){
    try{
     const bytes=fromB64url(cached);byteLength=bytes.length;
     if(bytes.length<29)decodeStatus="ciphertext_too_short";
     else{
      try{
       const clear=await crypto.subtle.decrypt({name:"AES-GCM",iv:bytes.slice(0,12)},await cryptoKey(env.SESSION_ENCRYPTION_KEY),bytes.slice(12));
       try{snapshot=JSON.parse(new TextDecoder().decode(clear));decodeStatus="decoded"}catch{decodeStatus="invalid_json"}
      }catch{decodeStatus="aes_gcm_decrypt_failed"}
     }
    }catch{decodeStatus="base64url_decode_failed"}
   }
   const fingerprint=meta?.key_fingerprint?await keyFingerprint(env.SESSION_ENCRYPTION_KEY):null;
   last={cache_present:!!cached,cache_readable:!!snapshot,schema:snapshot?.schema||null,generated_at:snapshot?.generated_at||body.generated_at,
    key_fingerprint_matches:meta?.key_fingerprint?meta.key_fingerprint===fingerprint:null,decode_status:decodeStatus,sealed_bytes:byteLength,
    expected_sealed_bytes:meta?.sealed_bytes??null,attempt};
   if(snapshot?.schema==="aether-diagnostics@1"&&snapshot.generated_at===body.generated_at&&last.key_fingerprint_matches!==false)return json({ok:true,...last});
   await new Promise(resolve=>setTimeout(resolve,1000));
  }
  return json({ok:false,...last},503);
 }
 if(url.pathname==="/api/diagnostics/publish"&&request.method==="POST"){
  if(!env.AETHER_WORKFLOW_SECRET||!constantTimeEqual(request.headers.get("Authorization")||"","Bearer "+env.AETHER_WORKFLOW_SECRET))return json({error:"unauthorized"},401);
  let body;try{body=await boundedJson(request)}catch(e){return json({error:e.message==="payload_too_large"?"payload_too_large":"invalid_payload"},e.message==="payload_too_large"?413:400)}
  if(body?.schema!=="aether-diagnostics@1"||typeof body.generated_at!=="string"||!body.agents||typeof body.agents!=="object"||!Number.isFinite(Date.parse(body.generated_at)))return json({error:"invalid_diagnostics_snapshot"},400);
  const sealed=await seal(body,env.SESSION_ENCRYPTION_KEY);const snapshotKey="diagnostics:snapshot:"+body.generated_at;const meta={generated_at:body.generated_at,snapshot_key:snapshotKey,written_at:new Date().toISOString(),sealed_bytes:sealed.length,key_fingerprint:await keyFingerprint(env.SESSION_ENCRYPTION_KEY)};await env.AETHER_CC.put(snapshotKey,sealed,{expirationTtl:900});await env.AETHER_CC.put("diagnostics:publish-meta:"+body.generated_at,JSON.stringify(meta),{expirationTtl:900});await env.AETHER_CC.put("diagnostics:latest",sealed,{expirationTtl:900});await env.AETHER_CC.put("diagnostics:last-publish",JSON.stringify(meta),{expirationTtl:900});return json({ok:true,generated_at:body.generated_at,sealed_bytes:sealed.length,snapshot_key:snapshotKey});
 }
 if(env.ASSETS&&["GET","HEAD"].includes(request.method)&&!url.pathname.startsWith("/api/")&&!url.pathname.startsWith("/auth/"))return env.ASSETS.fetch(new Request(url,request));
 if(!sameOrigin(request)||(request.method==="POST"&&!sameOriginMutation(request)))return json({error:"origin_forbidden"},403);
 const current=await getSession(request,env);
 if(url.pathname==="/api/me"&&request.method==="GET"){const validation=await inspectSession(request,env);return json({authenticated:!!current,login:current?.login||null,session_validation:validation.status})}
 if(url.pathname==="/api/logout"&&request.method==="POST")return json({ok:true},200,{"Set-Cookie":secureCookie(COOKIE,"",0)});
 if(!current||current.login.toLowerCase()!==OWNER)return json({error:"authentication_required"},401);
 if(url.pathname==="/api/diagnostics/health"&&request.method==="GET"){
   const latest=await readLatestSnapshot(env),cached=latest.cached,publishMeta=latest.meta,snapshot=latest.snapshot;
   const currentKeyFingerprint=await keyFingerprint(env.SESSION_ENCRYPTION_KEY);
   let collector=null;
   try{
    const headers={Authorization:"Bearer "+current.token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"Aether-Control-Center"};
    const response=await fetch("https://api.github.com/repos/"+OWNER+"/"+REPO+"/actions/workflows/"+DIAGNOSTICS_WORKFLOW+"/runs?branch=main&per_page=1",{headers});
    if(response.ok){const run=(await response.json()).workflow_runs?.[0];if(run)collector={status:run.status,conclusion:run.conclusion,created_at:run.created_at,html_url:run.html_url};}
    else collector={lookup_error:"github_api_"+response.status};
   }catch(error){collector={lookup_error:String(error?.message||error)}}
   const generatedAt=snapshot?.generated_at||null;
   return json({ok:true,checked_at:new Date().toISOString(),worker_commit:env.GIT_SHA||null,kv_binding:!!env.AETHER_CC,
    cache:{present:!!cached,readable:!!snapshot,read_error:!cached?"not_present":snapshot?null:(publishMeta?.key_fingerprint&&publishMeta.key_fingerprint!==currentKeyFingerprint?"encryption_key_changed":"decrypt_or_payload_invalid"),sealed_bytes:cached?.length||0,published_at:publishMeta?.written_at||null,publish_generated_at:publishMeta?.generated_at||null,key_fingerprint_matches:publishMeta?.key_fingerprint?publishMeta.key_fingerprint===currentKeyFingerprint:null,schema:snapshot?.schema||null,generated_at:generatedAt,age_seconds:generatedAt?Math.max(0,Math.round((Date.now()-Date.parse(generatedAt))/1000)):null,
     agents:snapshot?.agents?{reverse_available:!!snapshot.agents.reverse?.available,reverse_attempts:snapshot.agents.reverse?.attempts??null,genesis_available:!!snapshot.agents.genesis?.available,genesis_generation:snapshot.agents.genesis?.generation??null}:null,
     lab:{available:!!snapshot?.lab?.available,records:snapshot?.lab?.records??null}},
    last_dispatch_ms:Number(await env.AETHER_CC.get("diagnostics:last-dispatch")||0)||null,collector});
  }
  if(url.pathname==="/api/diagnostics"&&request.method==="GET"){const latest=await readLatestSnapshot(env),snapshot=latest.snapshot;if(!snapshot||snapshot.schema!=="aether-diagnostics@1"){console.error(JSON.stringify({event:"diagnostics_cache_unavailable",reason:"unreadable_or_unsupported_snapshot",key:latest.key}));return json({snapshot:null,cache_recovered:false})}return json({snapshot})}
 if(url.pathname==="/api/diagnostics/refresh"&&request.method==="POST"){
  if(!sameOriginMutation(request))return json({error:"origin_forbidden"},403);
  const now=Date.now(),snapshotState=await readLatestSnapshot(env),snapshot=snapshotState.snapshot;
  if(snapshot&&now-Date.parse(snapshot.generated_at)<45000)return json({ok:true,dispatched:false,reason:"snapshot_fresh"});
  const last=Number(await env.AETHER_CC.get("diagnostics:last-dispatch")||0);if(now-last<60000)return json({ok:true,dispatched:false,reason:"dispatch_cooldown"});
  const headers={Authorization:"Bearer "+current.token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"Aether-Control-Center"};
  const runs=await fetch("https://api.github.com/repos/"+OWNER+"/"+REPO+"/actions/workflows/"+DIAGNOSTICS_WORKFLOW+"/runs?branch=main&per_page=1",{headers});
  if(!runs.ok)return json({error:"diagnostics_run_lookup_failed",status:runs.status},502);
  const latest=(await runs.json()).workflow_runs?.[0];if(latest&&(latest.status!=="completed"||now-Date.parse(latest.created_at||0)<60000))return json({ok:true,dispatched:false,reason:"collector_already_running"});
  await env.AETHER_CC.put("diagnostics:last-dispatch",String(now),{expirationTtl:90});
  const dispatched=await fetch("https://api.github.com/repos/"+OWNER+"/"+REPO+"/actions/workflows/"+DIAGNOSTICS_WORKFLOW+"/dispatches",{method:"POST",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({ref:"main"})});
  if(!dispatched.ok)return json({error:"diagnostics_dispatch_failed",status:dispatched.status},502);
  return json({ok:true,dispatched:true});
 }
 return json({error:"not_found"},404);
}
export default {async fetch(request,env){try{return await route(request,env)}catch(error){console.error(JSON.stringify({event:"control_center_error",message:String(error?.message||error)}));return json({error:"internal_error"},500)}}};

// Deployment refresh: re-apply the current GitHub App OAuth credentials.

// The diagnostics collector verifies the encrypted KV snapshot through /api/public-pipeline-health after every publish.

// Keep the public health route intentionally read-only and limited to cache integrity metadata.
