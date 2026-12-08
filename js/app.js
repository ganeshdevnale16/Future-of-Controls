
/* ================= RENDER & EVENTS ================= */
function modalHTML(){
  const m=S.modal;if(!m) return '';
  if(m==='alt') return altModal();
  if(m==='val') return modal('RCM Validation',`<div class="grid g2">${kpi('Testable controls','242')}${kpi('Non-Testable controls','8','','red')}</div><div class="row mt">${bdg('Mandatory field validation · ok','ok')}${bdg('Invalid values check · ok','ok')}</div><div class="mt">${table(['Validation Criteria','Passed','Failed','Action'],[['Blank RCM fields',45,5],['Duplicate risks or controls',48,2],['Control mitigates stated risk',42,8],['Testing strategy aligns with control description',46,4],['Population source details are available',46,4]].map(([a,b,c])=>tr([a,b,`<b style="color:var(--red)">${c}</b>`,`<button class="lnk" data-act="toast" data-a="Replacement requested">Request Replacement</button>`])))}</div>`,`<button class="btn p" data-act="close">Close</button>`,'lg');
  if(m==='activate') return modal('Activate Client?',`<p>This will enable the configured Future of Controls modules for <b>Client - Retail India (RET-01)</b> and send the invitation to Rohan Mehta.</p><div class="alert ok">Client is ready for activation.</div>`,`<button class="btn" data-act="close">Cancel</button><button class="btn p" data-act="activate">Activate Client</button>`,'sm');
  if(m==='pickCtrls') return modal('Select controls for this job',`${ctrlTable(true)}`,`<span class="sub sp">${S.selCtrls.size} selected</span><button class="btn p" data-act="close">Done</button>`,'lg');
  if(m==='profile') return modal('Profile',`<div class="row"><span class="ficon" style="width:48px;height:48px;border-radius:50%;font-size:14px">${S.app==='ad'?'DA':esc(S.user?.ini||'EV')}</span><div><b>${S.app==='ad'?'Deloitte Platform Admin':esc(S.user?.name||'')}</b><div class="sub">${S.app==='ad'?'Platform Manager':esc(S.user?.role||'')} · ${esc(S.user?.email||'')}</div></div></div><div class="grid g2 mt">${kpi('Module',APPNAME[S.app]||'—','','dk')}${kpi('Session','MFA · Active','','dk')}</div>`,`<button class="btn" data-go="home">Switch module</button><button class="btn r" data-act="logout">Sign out</button>`,'sm');
  if(m.startsWith('prog:')){const n=m.slice(5);return modal(n,`<div style="text-align:center;padding:8px 0"><span class="ficon" style="width:52px;height:52px;border-radius:10px;margin:0 auto">${ic('clock',24)}</span><h3 style="margin:14px 0 6px">This module is in progress</h3><p class="sub" style="margin:0">${n} isn't available in this demo yet. It will be added in a future update.</p></div>`,`<button class="btn p" data-act="close">OK</button>`,'sm')}
  if(m.startsWith('info:')){const h=m.endsWith('help');return modal(h?'Help & Support':'Privacy & Security',h?`<p>Need help with the demo? Every screen is reachable from the sidebar; each also has its own link (for example <b>#oe-testing-ws</b>).</p><p class="sub">Support desk: controls-support@client.com · Mon–Fri, 09:00–18:00 IST</p>`:`<p>Access is protected by SSO and MFA. All activity is written to the immutable audit trail and evidence is encrypted at rest.</p><p class="sub">This demo runs entirely in your browser and stores no data.</p>`,`<button class="btn p" data-act="close">Got it</button>`,'sm')}
  if(m==='forgot') return modal('Reset password',`${field('Email or User ID','emma.vance@client.com')}<p class="sub">We will send a reset link to the registered address.</p>`,`<button class="btn" data-act="close">Cancel</button><button class="btn p" data-act="saveDrawer" data-a="Reset link sent">Send link</button>`,'sm');
  return '';
}
function drawerHTML(){const d=S.drawer;if(!d) return '';if(d==='user') return userDrawer();if(d.startsWith('ent:')) return entDrawer(+d.slice(4));return ''}
function render(){
  const r=S.route;let body;
  try{
  if(r==='login'||r==='home'){body=(SCREENS[r]||SCREENS.login)();}
  else{S.app=r.startsWith('de-')?'de':r.startsWith('ad-')?'ad':'oe';const f=SCREENS[r]||(()=>pageTop('Not found')+`<div class="empty">This screen is not part of the demo. <button class="lnk" data-go="home">Go home</button></div>`);body=layout(S.app,f());}
  }catch(err){console.error(err);body=`<div class="empty">Something went wrong on this screen. <button class="lnk" data-go="home">Back to modules</button></div>`}
  const fa=document.activeElement,key=fa&&fa.dataset&&fa.dataset.input,pos=key?fa.selectionStart:0;
  root.innerHTML=body+modalHTML()+drawerHTML()+(S.toast?`<div class="toast">${esc(S.toast)}</div>`:'');
  if(key){const el=root.querySelector(`[data-input="${key}"]`);if(el){el.focus();try{el.setSelectionRange(pos,pos)}catch(e){}}}
  const cb=document.getElementById('cb');if(cb) cb.scrollTop=cb.scrollHeight;
  if(S.enter){S.enter=false;countUp()}
}
/* animate KPI figures once when a screen opens */
function countUp(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.querySelectorAll('.page .kpi .v').forEach(el=>{
    const n=el.firstChild;if(!n||n.nodeType!==3) return;
    const m=n.nodeValue.match(/^(\s*)([\d,]+(?:\.\d+)?)(.*)$/);if(!m) return;
    const target=parseFloat(m[2].replace(/,/g,''));if(!isFinite(target)||target<2) return;
    const dec=(m[2].split('.')[1]||'').length,comma=m[2].includes(','),t0=performance.now(),D=650;
    const fmt=v=>{let x=dec?v.toFixed(dec):String(Math.round(v));return comma?Number(x).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}):x};
    const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);if(!n.isConnected) return;n.nodeValue=m[1]+fmt(target*e)+m[3];if(k<1) requestAnimationFrame(step)};
    requestAnimationFrame(step);
  });
}
const routeTo=r=>{S.q='';go(r)};
const A={
 logout(){S.user=null;S.copilot=false;routeTo('login')},
 showpw(){const p=document.getElementById('pw');if(p){p.type=p.type==='password'?'text':'password'}},
 forgot(){S.modal='forgot';render()}, sso(){login('SSO')}, profile(){S.menu=null;S.modal='profile';render()},
 copilot(){S.copilot=!S.copilot;render()}, close(){S.modal=null;S.drawer=null;render()}, closeov(){A.close()},
 toast(a){toast(a)},
 inProgress(a){S.modal='prog:'+a;render()},
 login(){const em=root.querySelector('.lform input');login('',em&&em.value)},
 info(a){S.modal='info:'+a;render()},
 chatSend(){const i=root.querySelector('.cpanel input');const q=i&&i.value.trim();if(!q){i&&i.focus();return}A.ask(q);setTimeout(()=>root.querySelector('.cpanel input')?.focus(),0)},
 userSubmit(){const f=root.querySelector('form[data-form="user"]');const g=n=>f.querySelector(`[name=${n}]`).value.trim();const e=g('e');
   if(!g('f')||!g('l')||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){f.querySelector('#uerr').innerHTML='<div class="alert er mt">First name, last name and a valid email are required.</div>';return}
   const sels=f.querySelectorAll('select');S.newUsers.unshift([g('f')+' '+g('l'),e,sels[0].value.replace('Client: ',''),sels[1].value,'Invite']);S.drawer=null;toast('Invite sent to '+e)},
 resetForm(a,el){const c=el.closest('.card');c&&c.querySelectorAll('input:not([type=checkbox]),textarea').forEach(i=>i.value='');toast('Form reset')},
 auditPage(a){S.auditPage=Math.max(0,(S.auditPage||0)+(+a));render()},
 menu(a){S.menu=S.menu===a?null:a;render()}, theme(a){setTheme(a);S.menu=null;render();toast('Theme: '+THEMES.find(x=>x[0]===a)[1])},
 ask(q){S.chat.push({t:q});S.chat.push({ai:1,t:copilotReply(q)});render()}, saveDrawer(a){S.modal=null;S.drawer=null;toast(a)},
 pickInd(a){S.setup.industry=a;render()}, pickProg(a){S.setup.progs.has(a)?S.setup.progs.delete(a):S.setup.progs.add(a);render()},
 togglePick(a,el){el.classList.toggle('on')},
 
 setupStep(a){routeTo(['oe-setup','oe-setup-upload','oe-setup-validate'][a])},
 upload(){S.setup.upload=1;render()}, cancelUpload(){S.setup.upload=0;render()},
 validateRCM(){toast('Validation complete · 242 of 250 controls passed');S.setup.valTab=0;routeTo('oe-setup-validate')},
 valTab(a){S.setup.valTab=+a;render()}, valDetails(){S.modal='val';render()},
 importCtrls(){toast('242 controls imported into Control Master');routeTo('oe-controls')},
 pickPlat(a){S.conn.platform=a;S.conn.tested=false;routeTo('oe-setup-connector-config')},
 testConn(){S.conn.tested=true;toast('Connection successful')},
 runConn(){S.conn.run=1;routeTo('oe-setup-connector-running')},
 adConnect(){toast('Integration connected for ABC Bank');routeTo('ad-integrations')},
 mode(a){S.mode=a;render()}, selecting(){S.selecting=!S.selecting;render()},
 selAll(a,el){const list=CTRLS.filter(c=>S.mode==='All'||c[3]===S.mode);list.forEach(c=>el.checked?S.selCtrls.add(c[0]):S.selCtrls.delete(c[0]));render()},
 selCtrl(a,el){el.checked?S.selCtrls.add(a):S.selCtrls.delete(a);render()},
 altCols(){S.modal='alt';S.altPage=0;render()}, altPage(a){S.altPage=+a;render()},
 togCol(a,el){el.checked?S.cols.add(a):S.cols.delete(a)},
 createJob(){routeTo('oe-testing-create')}, pickCtrls(){S.modal='pickCtrls';render()},
 createRun(){S.jobs.unshift(['SOX FY 25-26 Core Testing Activity','Jan - Jun 2026',S.selCtrls.size,'Not Started']);toast('Testing job created with '+S.selCtrls.size+' controls');routeTo('oe-testing-controls')},
 saveCtrl(a){toast('Control saved · new version v5.1 created');routeTo(a)},
 readAll(){S.notif=0;toast('All notifications marked as read')},
 openNote(a){S.read.add('oe'+a);S.notif=Math.max(0,S.notif-1);const n=NOTES[+a];if(n[6]==='oe-testing-ws'){A.openWs('CTL-P2P-001|AGENTIC');S.ws.tab=2;render();return}routeTo(n[6])},
 openWs(a){const [id,m]=a.split('|');S.ws={id,mode:m==='MANUAL'?'manual':'agentic',tab:0};S.sampleView=false;S.agent.p=0;S.tstat[id]=S.tstat[id]||'In Progress';routeTo('oe-testing-ws')},
 wsTab(a){S.ws.tab=+a;render();window.scrollTo(0,0)},
 wsNext(){const n=WS[S.ws.mode].tabs.length;if(S.ws.tab<n-1){S.ws.tab++;render();window.scrollTo(0,0)}},
 sampleView(){S.sampleView=!S.sampleView;render()}, wsResult(a){S.ws.result=a;render()},
 rerunAgents(){S.agent.p=0;render()},
 sendReview(){S.tstat[S.ws.id]='Under Review';toast(S.ws.id+' sent to reviewer Sarah Jenkins');S.rv.role='Reviewer';routeTo('oe-review')},
 rvRole(a){S.rv.role=a;render()}, openReview(a){S.rv.sel=+a;S.rv.tab=0;routeTo('oe-review-detail')}, rvTab(a){S.rv.tab=+a;render()},
 decide(a){const rm=(document.getElementById('remarks')||{}).value||'';const appr=S.rv.role==='Business Owner';
   if(a==='back'&&!rm.trim()){toast('Remarks are required to send back');document.getElementById('remarks')?.focus();return}
   (appr?S.ap.decided:S.rv.decided)[S.rv.sel]=a==='ok'?(appr?'Signed Off':'Reviewed'):'Sent Back';
   toast(a==='ok'?(appr?'Signed off by business owner':'Review completed · sent to business owner'):'Sent back with remarks');routeTo('oe-review')},
 remResp(a){S.rem.resp=a;render()}, submitResp(){toast('Response submitted to Sarah Jenkins');routeTo('oe-rem-plan')},
 repStep(a){S.rep.step=+a;render();window.scrollTo(0,0)}, repJob(a){S.rep.job=a;render()}, repFmt(a){S.rep.fmt=a;render()},
 genReport(){S.rep.step=2;toast('Report RPT-OE-2027-001 generated');window.scrollTo(0,0)},
 deStep(a){S.de.step=+a;if(+a===2&&!S.de.valRun)S.de.valRun=1;render();window.scrollTo(0,0)},
 deValidate(){S.de.step=2;S.de.valRun=1;render()},
 deGen(){S.de.gen=true;toast('Draft RCM generated · 3 controls proposed')}, deCreateSave(){S.de.step=2;S.de.valRun=1;S.setup.upload=100;toast('Draft RCM saved · validating');routeTo('de-analyze-upload')},
 fixEvidence(){S.de.fixed=true;toast('Readable transcript WT_PO_18Oct_v2.pdf received')},
 deRun(a){const c=document.getElementById('cfm');if(c&&!c.checked){toast('Confirm the batch scope first');return}S.de.runMode=a;S.de.run=a==='manual'?100:1;routeTo('de-batch-run')},
 gapSel(a){S.de.gapSel=a;render()}, deSubmitReview(){toast('Submitted for human review');routeTo('de-review')},
 deRole(a){S.rv.role=+a?'Business Owner':'Reviewer';render()}, deOpenRv(a){S.de.rvSel=+a;S.de.rvTab=0;routeTo('de-review-detail')}, deRvTab(a){S.de.rvTab=+a;render()},
 deDecide(a){S.de.rv=S.de.rv||{};S.de.rv[S.de.rvSel||0]=a;toast(a==='Reviewed'?'Approved · OBS-2026-001 created in Remediation Tracker':'Returned to tester');routeTo(a==='Reviewed'?'de-rem':'de-review')},
 deResp(a){S.de.decision=a;render()},
 deSubmitResp(){const t=root.querySelector('.card textarea');if(S.de.decision==='reject'&&!(t&&t.value.trim())){document.getElementById('resperr').innerHTML='<div class="alert er mt">Rejection rationale is missing. Submission is blocked.</div>';return}toast('Response submitted · routed to Sarah Jenkins');routeTo('de-rem')},
 newClient(){S.wiz={step:1,intFixed:false};routeTo('ad-clients-new')},
 wizGo2(a){S.wiz.step=+a;routeTo('ad-clients-new')},
 wizStep(a){S.wiz.step=+a+1;render();window.scrollTo(0,0)}, wizGo(a){S.wiz.step=+a;render();window.scrollTo(0,0)},
 fixInt(){S.wiz.intFixed=true;toast('SMTP relay configured · integration milestone complete')},
 activateAsk(){S.modal='activate';render()},
 activate(){S.newClients.unshift(['Client - Retail India','Banking & Finance','Deloitte SSO','1 Active','Active']);S.modal=null;toast('Client activated successfully');routeTo('ad-clients')},
 profTab(a){if(+a===1)routeTo('ad-users');else if(+a===2)routeTo('ad-limits');else if(+a===3)routeTo('ad-integrations');else if(+a===4)routeTo('ad-audit')},
 entCfg(a){S.drawer='ent:'+a;render()}, createUser(){S.drawer='user';render()},
 indSel(a){S.adm.ind=a;render()}, quotaSel(a){S.adm.quota=a;render()}, logSel(a){S.adm.log=+a;render()}
};
function login(how,email){S.user={name:'Emma Vance',ini:'EV',role:'Control Tester',email:email||'emma.vance@client.com'};toast(how==='SSO'?'Signed in with SSO':'Signed in');routeTo('home')}
root.addEventListener('click',e=>{
  if(S.menu&&!e.target.closest('.menu')&&!e.target.closest('[data-act="menu"]')){S.menu=null;render();if(!e.target.closest('[data-go],[data-act]'))return}
  const g=e.target.closest('[data-go]');
  const a=e.target.closest('[data-act]');
  if(a&&(!g||a.contains(g)===false&&g.contains(a))){
    const act=a.dataset.act;if(act==='closeov'&&e.target!==a) return;
    if(a.tagName==='INPUT'&&a.type==='checkbox'){A[act]&&A[act](a.dataset.a,a);return}
    e.preventDefault();A[act]&&A[act](a.dataset.a,a);return;
  }
  if(g){e.preventDefault();routeTo(g.dataset.go);return}
  /* generic behaviour for controls without a specific action */
  const pk=e.target.closest('.pick');
  if(pk){const radio=!pk.querySelector('.rd[style*="border-radius:3px"]');if(radio)[...pk.parentElement.querySelectorAll(':scope > .pick')].forEach(x=>x.classList.toggle('on',x===pk));else pk.classList.toggle('on');return}
  const b=e.target.closest('button,.drop');
  if(b&&!b.disabled&&!(b.closest('form')&&b.type==='submit')){const t=(b.innerText||b.title||'Action').trim().split('\n')[0].slice(0,40);toast(t+' — done')}
});
root.addEventListener('change',e=>{const el=e.target;if(el.tagName!=='SELECT'||el.closest('.field')||el.closest('form')) return;
  const v=el.value;if(el.dataset.chip){toast(`Filter ${el.dataset.chip}: ${v}`)}else if(el.closest('.fbox,.top')){toast(`Filter applied · ${v}`)}});
root.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.target.tagName!=='INPUT') return;const f=e.target.closest('form[data-form]');if(!f) return;e.preventDefault();
  const k=f.dataset.form;if(k==='login')A.login();else if(k==='chat')A.chatSend();else if(k==='user')A.userSubmit()});
root.addEventListener('input',e=>{const k=e.target.dataset.input;if(k){S[k]=e.target.value;render()}});
root.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target.dataset.form;
  if(f==='login') A.login();
  if(f==='chat'){const q=e.target.q.value.trim();if(!q)return;S.chat.push({t:q});S.chat.push({ai:1,t:copilotReply(q)});render();setTimeout(()=>root.querySelector('.cpanel input')?.focus(),0)}
  if(f==='user'){const d=new FormData(e.target);const n=`${d.get('f')} ${d.get('l')}`;S.newUsers.unshift([n,d.get('e'),e.target.querySelector('select').value.replace('Client: ',''),e.target.querySelectorAll('select')[1].value,'Invite']);S.drawer=null;toast('Invite sent to '+d.get('e'))}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(S.menu){S.menu=null;render()}else if(S.modal||S.drawer)A.close();else if(S.copilot){S.copilot=false;render()}}});
function copilotReply(q){q=q.toLowerCase();
  if(/fail|exception/.test(q)) return '98 controls failed this period (10.5% exception rate). The largest cluster is Procure to Pay three-way match — CTL-P2P-001 has 3 deviations in 25 samples.';
  if(/evidence|missing/.test(q)) return '2 samples are evidence-deficient: SMP-004 (missing approval evidence) and SMP-009 (missing transaction reference). Both were re-requested via DEConnect.';
  if(/overdue|remediation/.test(q)) return '8 remediation actions are overdue. OE-OBS-002 (vendor changes, Priya Shah) is 1 day past its 14 Jan target.';
  if(/review|pending/.test(q)) return '470 controls are pending review; 42 sit with testers and 35 with reviewers. Sarah Jenkins has the oldest queue item (CTRL-P2P-001).';
  return 'Across US SOX, ICFR and IFC you have 940 controls in scope, 842 passing. Ask me about failures, missing evidence, reviews or overdue remediation.';
}
/* ticker for simulated progress */
setInterval(()=>{let ch=false;const r=S.route;
  if(S.setup.upload>0&&S.setup.upload<100){S.setup.upload=Math.min(100,S.setup.upload+9);ch=true}
  if(r==='oe-testing-ws'&&S.ws.mode==='agentic'&&S.ws.tab===4&&S.agent.p<100){S.agent.p=Math.min(100,S.agent.p+2);ch=true;if(S.agent.p>=100){S.tstat[S.ws.id]='Completed'}}
  if(r==='de-batch-run'&&S.de.run<100){S.de.run=Math.min(100,S.de.run+2.5);ch=true}
  if(r==='de-analyze-upload'&&S.de.step===2&&S.de.valRun<100){S.de.valRun=Math.min(100,S.de.valRun+5);ch=true}
  if(r==='oe-setup-connector-running'&&S.conn.run<100){S.conn.run=Math.min(100,S.conn.run+4);ch=true}
  if(ch&&!S.modal&&!S.drawer) render();
},300);
window.addEventListener('popstate',()=>{let h='';try{h=location.hash.slice(1)}catch(e){}h=ALIAS[h]||h;if(h&&h!==S.route){if(!S.user&&h!=='login')S.user={name:'Emma Vance',ini:'EV',role:'Control Tester',email:'emma.vance@client.com'};S.route=h;S.modal=null;S.drawer=null;S.menu=null;S.enter=true;render()}});
{let h='';try{h=location.hash.slice(1)}catch(e){}h=ALIAS[h]||h;if(h&&h!=='login'&&(SCREENS[h])){S.user={name:'Emma Vance',ini:'EV',role:'Control Tester',email:'emma.vance@client.com'};S.route=h}}
render();
