/* ================= CORE ================= */
const root=document.getElementById('root');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S={
  user:null, app:'oe', route:'login', modal:null, drawer:null, toast:null, copilot:false, chat:[{ai:1,t:'Hi, I am Control Copilot. Ask me about controls, testing status or evidence gaps.'}],
  notif:5, mode:'All', selCtrls:new Set(['CTRL-001','CTRL-003','CTRL-004','CTRL-005','CTRL-006','CTRL-007','CTRL-008','CTRL-009','CTRL-010']), selecting:false,
  altPage:0, ws:{mode:'agentic',step:0,tab:0}, agent:{p:0,timer:null,done:false}, sampleView:false,
  setup:{industry:'Industrial Products / Manufacturing',progs:new Set(['US SOX','ICFR']),step:0,upload:0,valTab:'summary'},
  conn:{step:'select',platform:'ServiceNow',run:0},
  rv:{role:'Reviewer',sel:null,tab:0,decided:{}}, ap:{decided:{}},
  rep:{step:0,job:'OE-J026-001',fmt:'pptx'},
  rem:{resp:'accept'},
  de:{start:null,step:0,run:0,valRun:0,gapSel:'GAP-014-01',rvSel:null,rvTab:0,decision:'reject'},
  wiz:{step:1,activated:false}, adm:{client:null,userQ:'',ent:null,quota:'Controls Catalog'},
  read:new Set(), q:'', menu:null, enter:true
};
let toastT;
function toast(t){S.toast=t;clearTimeout(toastT);render();toastT=setTimeout(()=>{S.toast=null;render()},2600)}
const ALIAS={'oe-dash':'oe-exec','de-dash':'de-exec','oe-setup-download':'oe-setup'};
function go(r){r=ALIAS[r]||r;S.route=r;S.modal=null;S.drawer=null;S.menu=null;S.enter=true;try{if(location.hash!=='#'+r)history.pushState(null,'','#'+r)}catch(e){}render();try{window.scrollTo(0,0)}catch(e){}}

/* ---------- icons ---------- */
const P={
 dash:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
 rep:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
 db:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
 check:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
 eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
 list:'<path d="M10 6h11M10 12h11M10 18h11M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2"/>',
 file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
 audit:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h5"/><path d="M14 2v6h6v4"/><circle cx="17" cy="17" r="3"/><path d="M21 21l-1.8-1.8"/>',
 bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
 user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
 layers:'<path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 chart:'<path d="M18 20V10M12 20V4M6 20v-6"/>',
 compass:'<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
 plug:'<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a6 6 0 0 1-12 0V8z"/>',
 sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
 swap:'<path d="M7 16V4M3 8l4-4 4 4M17 8v12M21 16l-4 4-4-4"/>',
 ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
 search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
 upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
 down:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
 spark:'<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
 alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h0"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 tool:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
 palette:'<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0 0 20c.9 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7h2a5.6 5.6 0 0 0 5.6-5.6C22 6 17.5 2 12 2z"/>',
 home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>'
};
const ic=(n,s=16)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`;

/* ---------- helpers ---------- */
const kpi=(l,v,n='',cls='')=>`<div class="kpi ${cls}"><div class="l">${l}</div><div class="v">${v}</div><div class="n">${n}</div></div>`;
const bar=(p,c)=>`<div class="bar"><i style="width:${Math.min(100,p)}%;${c?'background:'+c:''}"></i></div>`;
const brow=(l,v,p,c)=>`<div class="brow"><div class="between"><span>${l}</span><b style="${c?'color:'+c:''}">${v}</b></div>${bar(p,c)}</div>`;
const sel=(label,opts=['All'])=>`<div class="sel"><select aria-label="${esc(label)}">${opts.map(o=>`<option>${esc(label)}${label?': ':''}${esc(o)}</option>`).join('')}</select></div>`;
const CHIPOPTS={'Procure to Pay':['Order to Cash','Record to Report','Hire to Retire'],'Procurement':['Vendor Master','Accounts Payable'],'Purchase Orders':['Goods Receipt','Invoices'],'PO Approval':['PO Creation','PO Release'],'Risk Tier':['High','Medium','Low'],'Frequency':['Daily','Weekly','Monthly','Quarterly','Annually'],'Control Type':['Automated','Manual','IT-dependent'],'Scope':['In scope','Out of scope'],'Control Owner':['Michael Torres','Priya Shah','Sarah Chen']};
const chips=a=>`<div class="row" style="gap:8px">${a.map(x=>`<label class="chip"><select data-chip="${esc(x)}" aria-label="${esc(x)}"><option>${x}</option><option>All</option>${(CHIPOPTS[x]||['Option A','Option B']).map(o=>`<option>${o}</option>`).join('')}</select></label>`).join('')}</div>`;
const bdgMap={pass:'ok',completed:'ok',complete:'ok',active:'ok',connected:'ok',success:'ok',received:'ok',processed:'ok',reviewed:'ok',approved:'ok','deloitte approved':'ok',passed:'ok',effective:'ok',latest:'ok',readable:'ok',ready:'ok',closed:'ok',ok:'ok',enabled:'ok',accepted:'ok','on track':'ok',
 'in progress':'in','in review':'in','under review':'in',running:'in',processing:'in',delivered:'in',scheduled:'in',invite:'in',onboarding:'in','pending closure':'in',
 pending:'wn','pending review':'wn','pending approval':'wn','pending sign-off':'wn','signed off':'ok','evidence pending':'wn',warning:'wn',retrying:'wn','completed with warnings':'wn',warnings:'wn',draft:'wn',modified:'wn',override:'wn',returned:'wn','sent back':'wn','not started':'nt',archived:'nt',retired:'nt',locked:'nt',disabled:'nt','not configured':'nt','not applicable':'nt',deactivated:'nt',
 fail:'er',failed:'er',exception:'er',offline:'er',suspended:'er',overdue:'er',overlimit:'er',block:'er',ineffective:'er',high:'er','not effective':'er',critical:'er',unreadable:'er',escalated:'er','gap identified':'wn',medium:'wn',low:'ok',satisfactory:'ok','remediation required':'er'};
const bdg=(t,k)=>`<span class="bdg ${k||bdgMap[String(t).toLowerCase()]||'nt'}">${esc(t)}</span>`;
function table(cols,rows,opt={}){
  return `<div class="tbl-wrap">${opt.cap?`<div class="cap">${opt.cap}</div>`:''}<table class="t"><thead><tr>${cols.map(c=>`<th class="${/^(Records|Amount|Completed|Pending|Passed|Failed|Limit|Usage|Configured)/.test(c)?'num':''}">${c}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.join(''):`<tr><td colspan="${cols.length}" class="empty">No records match the current filters.</td></tr>`}</tbody></table></div>`;
}
const tr=(cells,attrs='')=>`<tr ${attrs}>${cells.map(c=>`<td>${c}</td>`).join('')}</tr>`;
function donut(parts,center,sub,size=170){
  const r=size/2-16,C=2*Math.PI*r;let off=0;const tot=parts.reduce((a,p)=>a+p[0],0);
  return `<svg class="donut" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><g transform="rotate(-90 ${size/2} ${size/2})">${parts.map(([v,c])=>{const L=v/tot*C;const s=`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${c}" stroke-width="22" stroke-dasharray="${L} ${C-L}" stroke-dashoffset="${-off}"/>`;off+=L;return s}).join('')}</g><text class="s" x="50%" y="46%" text-anchor="middle" font-size="11">${sub}</text><text class="c" x="50%" y="58%" text-anchor="middle" font-size="18" font-weight="700">${center}</text></svg>`;
}
function stepper(steps,cur,act,cls=''){
  return `<div class="stepper ${cls}" style="--n:${steps.length}">${steps.map((s,i)=>`${i?`<div class="sline ${i<=cur?'done':''}"></div>`:''}<button ${act?'':'disabled style="cursor:default;color:inherit"'} class="stp ${i<cur?'done':i===cur?'cur':''}" ${act?`data-act="${act}" data-a="${i}"`:''}><span class="c">${i<cur?'✓':i+1}</span>${s}</button>`).join('')}</div>`;
}
const tabs=(t,cur,act)=>`<div class="tabs">${t.map((x,i)=>`<button class="${i===cur?'on':''}" data-act="${act}" data-a="${i}">${x}</button>`).join('')}</div>`;
const utabs=(t,cur,act)=>`<div class="utabs">${t.map((x,i)=>`<button class="${(typeof cur==='number'?i===cur:x===cur)?'on':''}" data-act="${act}" data-a="${typeof cur==='number'?i:esc(x)}">${x}</button>`).join('')}</div>`;
const field=(l,v,o={})=>`<div class="field"><label>${l}${o.req?' <span class="req">*</span>':''}</label>${o.ta?`<textarea class="inp" placeholder="${esc(o.ph||'')}">${esc(v)}</textarea>`:o.opts?`<div class="sel"><select>${o.opts.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('')}</select></div>`:`<input class="inp" value="${esc(v)}" placeholder="${esc(o.ph||'')}" ${o.ro?'readonly':''} ${o.type?`type="${o.type}"`:''}>`}</div>`;
const fileLine=(name,meta,right='')=>`<div class="fileline"><div class="ficon">${name.split('.').pop().toUpperCase().slice(0,4)}</div><div class="sp"><b>${esc(name)}</b><div class="sub">${meta}</div></div>${right}</div>`;
const ctrlHead=(id,title,meta,extra='')=>`<div class="card" style="background:var(--soft)"><div class="between"><div><div class="row"><b style="font-size:15px">${id}</b>${bdg('High risk','er')}<span class="sub">Owner: Michael Torres</span></div><div class="mt8">${title}</div><div class="sub mt8">${meta}</div></div>${extra}</div></div>`;
