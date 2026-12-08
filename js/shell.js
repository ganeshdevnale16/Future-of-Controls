
/* ================= SHELL ================= */
const NAV={
 oe:[['oe-exec','Executive Dashboard','rep'],['oe-dash','Dashboard','dash'],['oe-setup','Industry & Testing','globe'],['oe-controls','Control Overview','db'],['oe-testing','Testing','check'],['oe-review','Review','eye'],['oe-rem','Remediation Tracker','list'],['oe-report','Report','rep'],['oe-audit','Audit Trail','audit']],
 de:[['de-dash','Dashboard','dash'],['de-exec','Executive Dashboard','rep'],['de-analyze','Analyze','compass'],['de-controls','Control Master','db'],['de-batch','Assessment','check'],['de-review','Review','eye'],['de-report','Report & Export','rep'],['de-rem','Remediation Tracker','list'],['de-notif','Notifications & Escalations','bell'],['de-audit','Audit Trail','audit']],
 ad:[['ad-dash','Dashboard','dash'],['ad-clients','Client Management','globe'],['ad-modules','Module & Entitlement','db'],['ad-users','User & Role Management','user'],['ad-industry','Industry Master','globe'],['ad-programs','Testing Program Master','check'],['ad-rcm','RCM Template Master','rep'],['ad-limits','Limits & Quotas','swap'],['ad-integrations','Integration Management','ext'],['ad-audit','Audit & Activity Log','audit']]
};
const APPNAME={oe:'Operating Effectiveness',de:'Design Effectiveness',ad:'Deloitte Administration'};
const SCREENS={};
const logo=()=>`<div class="logo">Deloitte<i></i></div>`;
const THEMES=[['wireframe','Wireframe (Figma)',['#86BC25','#FFFFFF','#53565A']],['black','Deloitte Black',['#000000','#86BC25','#FFFFFF']],['midnight','Midnight (dark)',['#121519','#86BC25','#16191E']]];
function setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('foc-theme',t)}catch(e){}}
const curTheme=()=>document.documentElement.dataset.theme||'wireframe';
function navHTML(app){
  return NAV[app].map(([k,l,i])=>`<button class="${S.route===k||S.route.startsWith(k+'-')?'on':''}" data-go="${k}">${ic(i)}<span>${l}</span></button>`).join('');
}
function layout(app,body){
  const foot=app==='ad'
   ?`<button class="side-foot" data-act="profile"><span class="av">DA</span><span><b>Deloitte Platform Admin</b><small>Platform Manager</small></span></button>`
   :`<button class="side-foot" data-act="copilot" title="Open Control Copilot"><span class="av">AI</span><span><b>Control Copilot</b><small>Enterprise Auditor</small></span></button>`;
  return `<div class="app"><aside class="side"><div><button class="brand" data-go="home" title="All modules">${logo()}<span class="brand-sub">Future of Controls</span></button>
  <nav class="nav">${navHTML(app)}</nav></div>${foot}</aside>
  <main class="mainw"><div class="mob-nav">${NAV[app].map(([k,l])=>`<button class="btn sm ${S.route.startsWith(k)?'p':''}" data-go="${k}">${l}</button>`).join('')}</div><div class="page ${S.enter?'enter':''}">${body}</div></main></div>
  ${S.copilot&&app!=='ad'?copilot():''}`;
}
function menuHTML(){
  if(S.menu==='theme') return `<div class="menu" data-stop><div class="ml">Theme</div>${THEMES.map(([k,l,c])=>`<button class="mi ${curTheme()===k?'on':''}" data-act="theme" data-a="${k}"><span class="sw">${c.map(x=>`<i style="background:${x}"></i>`).join('')}</span>${l}</button>`).join('')}</div>`;
  if(S.menu==='user') return `<div class="menu" data-stop><div class="ml">${S.app==='ad'?'Deloitte Platform Admin':esc(S.user?.name||'')} · ${S.app==='ad'?'Platform Manager':esc(S.user?.role||'')}</div><button class="mi" data-go="home">${ic('home')} All modules</button><button class="mi" data-go="map">${ic('layers')} Screen map</button><button class="mi" data-act="profile">${ic('user')} Profile</button><hr><button class="mi" data-act="logout" style="color:var(--red)">${ic('ext')} Sign out</button></div>`;
  return '';
}
function pageTop(title,sub='',extra='',crumb=''){
  const bell=S.app==='ad'?'ad-notif':S.app==='de'?'de-notif':'oe-notif';
  return `<div class="top"><div>${crumb?`<div class="crumb">${crumb}</div>`:''}<h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div><div class="tools">${extra}
  <button class="ibtn" data-go="${bell}" title="Notifications">${ic('bell')}${S.notif?`<span class="dot">${S.notif}</span>`:''}</button>
  <div style="position:relative"><button class="ibtn" data-act="menu" data-a="theme" title="Theme">${ic('palette')}</button>${S.menu==='theme'?menuHTML():''}</div>
  <div style="position:relative"><button class="ibtn" data-act="menu" data-a="user" title="Account">${ic('user')}</button>${S.menu==='user'?menuHTML():''}</div></div></div>`;
}
const aiPill=()=>`<span class="aipill">${ic('spark',13)} AI Assistant Active</span>`;
function copilot(){
  const sugg=['Which controls failed?','Missing evidence?','Overdue remediation','Pending reviews'];
  return `<div class="cpanel"><div class="ch between"><span>AI · Control Copilot</span><button class="x" style="color:#fff;font-size:18px" data-act="copilot">×</button></div><div class="cb" id="cb">${S.chat.map(m=>`<div class="msg ${m.ai?'ai':'me'}">${esc(m.t)}</div>`).join('')}</div><div class="chips2">${sugg.map(q=>`<button data-act="ask" data-a="${q}">${q}</button>`).join('')}</div><form data-form="chat"><input name="q" placeholder="Ask Control Copilot…" autocomplete="off"><button type="button" data-act="chatSend">Send</button></form></div>`;
}
function modal(title,body,footer='',size=''){return `<div class="ovl" data-act="closeov"><div class="modal ${size}" data-stop><div class="mh"><h3>${title}</h3><button class="x" data-act="close">×</button></div><div class="mb">${body}</div>${footer?`<div class="mf">${footer}</div>`:''}</div></div>`}
function drawer(title,body,footer=''){return `<div class="ovl" data-act="closeov" style="background:rgba(15,23,42,.25)"></div><div class="drawer"><div class="mh"><h3>${title}</h3><button class="x" data-act="close">×</button></div><div class="mb">${body}</div>${footer?`<div class="mf">${footer}</div>`:''}</div>`}

/* ---------- login & launcher ---------- */
SCREENS.login=()=>`<div class="login page enter"><div class="lft">${logo()}<div style="font-weight:700;font-size:17px;margin-top:20px">FUTURE OF CONTROLS</div><p style="max-width:360px;margin-top:40vh;opacity:.95;font-size:15px">Agentic control testing, design assessment and remediation — in one governed workspace.</p></div>
<div class="rgt"><form class="lform" data-form="login"><h2>Welcome</h2>
${field('Email or User ID','emma.vance@client.com',{ph:'name@company.com'})}
<div class="field"><label>Password</label><div style="position:relative"><input class="inp" id="pw" type="password" value="demo-password" placeholder="Enter your password"><button type="button" class="lnk" style="position:absolute;right:10px;top:10px;text-decoration:none" data-act="showpw">Show</button></div></div>
<div class="between"><label class="chk"><input type="checkbox"> <span class="sub">Remember me</span></label><button type="button" class="lnk" style="text-decoration:none" data-act="forgot">Forgot password?</button></div>
<button type="button" class="btn p blk" style="height:44px" data-act="login">Sign in</button>
<div style="text-align:center" class="mut">OR</div>
<button type="button" class="btn blk" style="height:44px" data-act="sso">Continue with SSO</button>
<div style="text-align:center" class="sub mt">Need access? Contact your Client Admin.</div>
<div class="row" style="justify-content:center;gap:40px"><button type="button" class="lnk" style="text-decoration:none" data-act="info" data-a="privacy">Privacy &amp; Security</button><button type="button" class="lnk" style="text-decoration:none" data-act="info" data-a="help">Help &amp; Support</button></div>
<div style="text-align:center;font-size:11px" class="mut">© Future of Controls · Secure enterprise access · Demo build</div></form></div></div>`;

SCREENS.home=()=>{
  const t=[['list','Control Rationalization','Analyze RCMs, create controls from SOPs and walkthroughs.','de-analyze'],['compass','Design Effectiveness','Module 2 · assess control design, gaps and remediation.','de-dash'],['gear','Operating Effectiveness','Module 1 · agentic and manual control testing, review, approval.','oe-dash'],['chart','Reporting','Generate immutable OE reports from approved jobs.','oe-report'],['users','Admin Management','Deloitte platform administration: clients, modules, limits.','ad-dash'],['layers','Screen Map','Every wireframe screen in one list — open any of them directly.','map']];
  return `<div class="page ${S.enter?'enter':''}"><div class="launch-top between">${'<div>'+logo()+'<div style="color:#fff;font-weight:700;font-size:15px;margin-top:6px">FUTURE OF CONTROLS</div></div>'}<div class="row" style="color:#fff"><span>${esc(S.user?.name||'')}</span><button class="btn sm" data-act="menu" data-a="theme">Theme</button>${S.menu==='theme'?'<div style="position:relative">'+menuHTML()+'</div>':''}<button class="btn sm" data-act="logout">Sign out</button></div></div>
  <div style="padding:30px 64px 0"><h1 style="margin:0;font-size:24px">Choose a workspace</h1><p class="sub" style="margin:6px 0 0">Signed in as ${esc(S.user?.email||'')}. Every module runs on illustrative demo data.</p></div>
  <div class="tiles">${t.map(([i,n,d,r])=>`<button class="tile" data-go="${r}"><span class="ti">${ic(i,22)}</span><b>${n}</b><small>${d}</small></button>`).join('')}</div></div>`;
};
