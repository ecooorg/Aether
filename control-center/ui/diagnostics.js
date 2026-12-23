const API=(window.AETHER_API_URL||location.origin).replace(/\/$/,"");
const $=id=>document.getElementById(id);
let snapshot=null,busy=false,filter="ALL";
const number=value=>Number.isFinite(Number(value))?Number(value).toLocaleString("en-US"):"—";
const stamp=value=>value?new Date(value).toLocaleString("en-GB",{dateStyle:"medium",timeStyle:"medium",timeZone:"UTC"})+" UTC":"time unavailable";
const age=value=>{const ms=Date.now()-Date.parse(value||"");return Number.isFinite(ms)?Math.max(0,Math.round(ms/1000))+"s ago":"unknown age"};

async function api(path,options={}){const started=Date.now();try{const response=await fetch(API+path,{...options,cache:"no-store",credentials:"same-origin",headers:{"Content-Type":"application/json",...(options.headers||{})}});const data=await response.json().catch(()=>({}));lastApiRequest={path,status:response.status,ok:response.ok,duration_ms:Date.now()-started,error:data.error||null,checked_at:new Date().toISOString()};if(!response.ok)throw Object.assign(Error(data.error||"API "+response.status),{status:response.status});return data}catch(error){lastApiRequest={path,status:error.status||0,ok:false,duration_ms:Date.now()-started,error:String(error.message||error),checked_at:new Date().toISOString()};throw error}}
function text(id,value){const node=$(id);if(node)node.textContent=value===null||value===undefined?"—":String(value)}
function badge(id,status,label){const node=$(id);node.className="state-badge state-"+(status||"unknown");node.textContent=label||String(status||"unknown").toUpperCase()}
function addWarning(parent,message){const item=document.createElement("div");item.className="inline-warning";item.textContent=message;parent.append(item)}
function renderJobs(id,actions){const host=$(id);host.replaceChildren();const jobs=actions?.active_jobs||[];if(!jobs.length){const latest=actions?.runs?.[0];const row=document.createElement("div");row.className="job-row";row.textContent=latest?("Latest workflow · "+(latest.name||"GitHub Actions")+" · "+(latest.conclusion||latest.status)):"No recent workflow run";host.append(row);return}for(const job of jobs){const row=document.createElement("div");row.className="job-row";const name=document.createElement("b"),state=document.createElement("span");name.textContent=job.name||"Job";state.textContent=job.conclusion||job.status||"unknown";row.append(name,state);host.append(row)}}
function renderReverse(data,actions){if(!data?.available){badge("reverse-state","unknown","UNAVAILABLE");text("reverse-summary","Reverse state file is not available.");return}const warnings=data.warnings||[];badge("reverse-state",warnings.length?"attention":"healthy",warnings.length?"ATTENTION":"OBSERVING");text("reverse-summary",(data.status||"unknown")+" · last recorded "+age(data.recorded_at)+" · validated is test-lane evidence, not production promotion.");text("reverse-attempts",number(data.attempts));text("reverse-validated",number(data.validated));text("reverse-failed",number(data.failed));text("reverse-rolled",number(data.rolled_back));text("reverse-candidates",number(data.unique_candidates));text("reverse-phase",data.last_completed_phase||"—");text("reverse-global",data.global_evolution_enabled===null?"unknown":data.global_evolution_enabled?"ENABLED":"DISABLED");text("reverse-test",data.test_evolution_enabled===null?"unknown":data.test_evolution_enabled?"ENABLED":"DISABLED");renderJobs("reverse-jobs",actions);$("reverse-warnings").replaceChildren();warnings.forEach(item=>addWarning($("reverse-warnings"),item))}
function renderGenesis(data,actions){if(!data?.available){badge("genesis-state","unknown","UNAVAILABLE");text("genesis-summary","Genesis population history is not available.");return}const warnings=data.warnings||[];badge("genesis-state",data.stagnation?"attention":"healthy",data.stagnation?"POSSIBLE STAGNATION":"OBSERVING");text("genesis-summary","Latest generation "+number(data.generation)+" · population log "+number(data.generations_recorded)+" generations · last event "+age(data.last_at)+".");text("genesis-solved",number(data.solved)+" / "+number(data.total_tasks));text("genesis-correct",number(data.total_correct));text("genesis-generation",number(data.generation));text("genesis-recorded",number(data.generations_recorded));text("genesis-improvements",number(data.improvement_generations_window)+" / "+number(data.window_size));text("genesis-mean",data.mean_solved_window??"—");renderJobs("genesis-jobs",actions);$("genesis-warnings").replaceChildren();warnings.forEach(item=>addWarning($("genesis-warnings"),item))}
function renderLab(data){if(!data?.available){badge("lab-integrity-state","unknown","UNAVAILABLE");text("lab-integrity-detail","Private Aether-data ledger could not be read.");return}const totals=data.totals||{},reverse=totals.aether_reverse||{},genesis=totals.aether_genesis||{};for(const [prefix,source] of [["reverse",reverse],["genesis",genesis]])for(const key of ["attempts","accepted","novel","failed"])text("lab-"+prefix+"-"+key,number(source[key]));const integrity=data.head_matches_last_record&&data.record_count_matches;badge("lab-integrity-state",integrity?"available":"attention",integrity?"POINTERS MATCH":"CHECK REQUIRED");text("lab-integrity-detail","Ledger "+(data.lab_version||"unknown")+" · "+number(data.records)+" records · last index "+age(data.generated_at)+". Head/count checks are structural, not a full cryptographic chain audit.");const v=data.recent_verdicts||{};text("lab-verdicts","Recent "+number(data.recent_window)+": accepted "+number(v.accepted||0)+" · rejected "+number(v.rejected||0)+" · failed "+number(v.failed||0));text("lab-updated","Updated "+stamp(data.generated_at));$("lab-warnings").replaceChildren();(data.warnings||[]).forEach(item=>addWarning($("lab-warnings"),item))}
function renderTimeline(events){const host=$("timeline-list");host.replaceChildren();const rows=(events||[]).filter(item=>filter==="ALL"||item.agent===filter);text("timeline-count",rows.length+" events");if(!rows.length){const empty=document.createElement("div");empty.className="empty-state";empty.textContent="No events in this filter.";host.append(empty);return}for(const event of rows.slice(0,80)){const row=document.createElement("article");row.className="timeline-event";const time=document.createElement("span"),agent=document.createElement("span"),copy=document.createElement("div"),title=document.createElement("b"),detail=document.createElement("small"),status=document.createElement("span");time.className="timeline-time";time.textContent=event.at?stamp(event.at):"time unavailable";agent.className="timeline-agent";agent.textContent=event.agent||"SYSTEM";copy.className="timeline-copy";title.textContent=event.title||event.kind||"Event";detail.textContent=event.detail||event.reason||"";copy.append(title,detail);status.className="timeline-status";status.textContent=event.status||"";if(["success","accepted","improved","completed"].includes(event.status))status.classList.add("good");else if(["failed","failure","rejected","error"].includes(event.status))status.classList.add("bad");else if(["no_improvement","in_progress","queued"].includes(event.status))status.classList.add("warn");if(event.url){const link=document.createElement("a");link.href=event.url;link.target="_blank";link.rel="noopener noreferrer";link.append(time,agent,copy,status);row.append(link)}else row.append(time,agent,copy,status);host.append(row)}}
function renderWarnings(data){const host=$("warning-list");host.replaceChildren();const warnings=data.warnings||[];if(!warnings.length){const ok=document.createElement("p");ok.className="warning-item clear";ok.textContent="No diagnostic warnings were reported by the current snapshot.";host.append(ok);return}for(const warning of warnings){const item=document.createElement("p");item.className="warning-item";item.textContent=warning;host.append(item)}}
function render(data){snapshot=data;const reverse=data.agents?.reverse||{},genesis=data.agents?.genesis||{},lab=data.lab||{};text("snapshot-time","Snapshot "+stamp(data.generated_at)+" · "+age(data.generated_at));text("overview-reverse",number(reverse.attempts));text("overview-reverse-meta",number(reverse.validated)+" test-validated · "+number(reverse.failed)+" failed");text("overview-genesis",number(genesis.generation));text("overview-genesis-meta",number(genesis.solved)+" / "+number(genesis.total_tasks)+" solved in latest generation");text("overview-lab",number(lab.records));text("overview-lab-meta","Ledger "+(lab.lab_version||"unknown")+" · "+number(lab.recent_window)+" recent records");text("overview-warnings",number((data.warnings||[]).length));text("overview-health",String(data.overall||"unknown").toUpperCase());renderReverse(reverse,data.actions?.reverse);renderGenesis(genesis,data.actions?.genesis);renderLab(lab);renderTimeline(data.timeline||[]);renderWarnings(data);const sources=Object.entries(data.sources||{}).map(([name,value])=>name.replaceAll("_"," ")+" "+(value.available?"OK":"UNAVAILABLE")).join(" · ");text("source-summary",sources||"No source metadata");$("live-dot").style.background=data.overall==="attention"?"var(--cc-yellow)":"var(--cc-green)";text("connection-state",data.overall==="attention"?"ATTENTION":"LIVE SNAPSHOT")}
const STATE_URL="https://raw.githubusercontent.com/ecooorg/Aether/dashboard-data/agents-state.json";
async function loadSnapshot(){
 const response=await fetch(STATE_URL+"?t="+Date.now(),{cache:"no-store",mode:"cors"});
 if(!response.ok)throw Error("Public agent state unavailable ("+response.status+")");
 const data=await response.json();
 if(!data||data.schema!=="aether-diagnostics@1"||!data.agents)throw Error("Public agent state has an unsupported format");
 render(data);
 const notice=$("control-notice");
 notice.classList.remove("error");
 text("control-notice","Public agent state · updated "+stamp(data.generated_at)+" · automatically refreshed every 15 seconds.");
 text("connection-state",data.overall==="attention"?"ATTENTION":"PUBLIC DATA");
 $("live-dot").style.background=data.overall==="attention"?"var(--cc-yellow)":"var(--cc-green)";
 return true;
}
async function tick(){
 if(busy||document.hidden)return;
 busy=true;
 try{await loadSnapshot();}
 catch(error){
  text("connection-state","DATA UNAVAILABLE");
  $("live-dot").style.background="var(--cc-yellow)";
  text("control-notice","Could not load public agent state: "+error.message);
  $("control-notice").classList.add("error");
 }
 finally{busy=false}
}
$("sign-in")?.remove();
$("refresh-diagnostics")?.addEventListener("click",()=>tick());
document.addEventListener("visibilitychange",()=>{if(!document.hidden)tick()});
tick();setInterval(tick,15000);

/* Canonical, read-only ecosystem execution register */
let registerItems=[],registerStatus="ALL",registerQuery="";
const registerStatusLabel={completed:"Completed",in_progress:"In progress",queued:"Queued"};
async function loadExecutionRegister(){
 const host=$("register-list");if(!host)return;
 try{
  const response=await fetch("./execution-register.json",{cache:"no-cache"});
  if(!response.ok)throw Error("Register data unavailable ("+response.status+")");
  const data=await response.json();registerItems=Array.isArray(data.items)?data.items:[];
  text("register-date",data.snapshotDate||"—");
  const stats=[["Total",data.counts?.total??registerItems.length,""],["Completed",data.counts?.completed??0,"completed"],["In progress",data.counts?.in_progress??0,"in_progress"],["Queued",data.counts?.queued??0,"queued"]];
  const summary=$("register-summary");summary.replaceChildren();
  for(const [label,value,key] of stats){const card=document.createElement("div");card.className="register-stat";const caption=document.createElement("small"),numberNode=document.createElement("b");caption.textContent=label;numberNode.textContent=number(value);if(key)numberNode.className="register-"+key;card.append(caption,numberNode);summary.append(card)}
  renderExecutionRegister();
 }catch(error){host.replaceChildren();const empty=document.createElement("div");empty.className="empty-state";empty.textContent="Could not load the canonical execution register: "+error.message;host.append(empty)}
}
function renderExecutionRegister(){
 const host=$("register-list");if(!host)return;host.replaceChildren();
 const rows=registerItems.filter(item=>(registerStatus==="ALL"||item.status===registerStatus)&&(!registerQuery||((item.projectId+" "+item.task).toLowerCase().includes(registerQuery))));
 if(!rows.length){const empty=document.createElement("div");empty.className="empty-state";empty.textContent="No tasks match this filter.";host.append(empty);return}
 for(const item of rows){
  const row=document.createElement("article");row.className="register-item";
  const n=document.createElement("span"),content=document.createElement("div"),id=document.createElement("div"),task=document.createElement("div"),status=document.createElement("span");
  n.className="register-number";n.textContent=String(item.number);
  content.className="register-content";id.className="register-id";id.textContent=item.projectId;task.className="register-task";task.textContent=item.task;content.append(id,task);
  status.className="register-status "+item.status;status.textContent=registerStatusLabel[item.status]||"Unknown";
  row.append(n,content,status);host.append(row);
 }
}
$("register-search")?.addEventListener("input",event=>{registerQuery=event.target.value.trim().toLowerCase();renderExecutionRegister()});
$("register-filters")?.addEventListener("click",event=>{const button=event.target.closest("button[data-status]");if(!button)return;registerStatus=button.dataset.status;for(const item of $("register-filters").querySelectorAll("button"))item.classList.toggle("selected",item===button);renderExecutionRegister()});
loadExecutionRegister();
