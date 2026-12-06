'use strict';
// Module IV layer: the cumulative final. Module IV owns no lecture, no notes and no questions. It is a fourth
// coverage scope for the shared workspace (PsycModule3.setScope(4)) that holds the Module II and the Module III
// collections together, so every tool (study guide, What you can be asked, Q&A, cards, contrasts, hard topics,
// core review, experiments, videos, combined notes, Test Bank, practice test, lecture quizzes, missed, sources)
// draws both modules. The lists are read from the Module II and Module III bundles when this script runs, so a
// collection added to either module later (Module III presentations, articles and labs) joins Module IV with no
// change here. The only text written for Module IV is in psyc301-module4-data.js (authoring/psyc301/module4):
// the home page words and the connections across the two modules.
(() => {
 const P=window.PsycModule3,second=window.SECOND_HALF,third=window.THIRD_PART,own=window.FOURTH_PART;
 if(!P||!P.bundles||!second||!third||!own||typeof secondScreen!=='function'||typeof versionControl!=='function')return;
 const B=P.bundles,join=k=>[...(B[2][k]||[]),...(B[3][k]||[])];
 const modules=join('modules'),questions=join('questions'),ids=new Set(modules);
 const pools=modules.map(id=>questions.filter(q=>q.module===id).length);
 // The practice test stays balanced: the same number of questions from every collection, 100 at most.
 const testSize=Math.min(100,Math.min(...pools)*modules.length);
 B[4]={modules,questions,topics:join('topics'),coreReview:join('coreReview'),experiments:join('experiments'),practiceTestSize:testSize,lectureQuizSize:B[2].lectureQuizSize,revision:own.revision};
 const TAG='MODULE IV · CUMULATIVE FINAL',open=()=>P.scope()===4;
 const list=()=>M.filter(m=>ids.has(m.id)).sort((a,b)=>modules.indexOf(a.id)-modules.indexOf(b.id));
 const name=m=>esc(m.title.replace(/^\d+ · /,''));
 const range=part=>{const n=list().filter(m=>P.moduleOf(m.id)===part).map(m=>m.lectureNumber).filter(Boolean);return n.length?n[0]+'–'+n.at(-1):''};
 const bold=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');

 // The shared screens name Module 2 in a few labels. In Module IV those labels name the cumulative final.
 const relabel=html=>typeof html!=='string'||!open()?html:html
  .replaceAll('MODULE 2 · SECOND HALF',TAG).replaceAll('MODULE 2 · TEST BANK','MODULE IV · TEST BANK')
  .replaceAll('Module 2 · Must know','Module IV · Must know').replaceAll('Module 2 · Experiments','Module IV · Experiments')
  .replaceAll('<h1>Current practice test</h1>','<h1>Cumulative practice test</h1>')
  .replaceAll('all current Module 2 lectures','every collection of Module II and Module III')
  .replaceAll('Module 2 questions queued. Exam 1 retries remain in the archive.','Module IV questions queued. They are the same questions as in Modules II and III, so a question missed there is listed here too.')
  .replaceAll('Current second-half material · Practice covers the supplied lectures.','Cumulative final material · Practice covers the supplied lectures.')
  .replaceAll('Procedures, results, and explanations from the current lectures.','Procedures, results, and explanations from every collection of Module II and Module III.');

 // One version control for the workspace pages. Its choice is given to every collection that has that version.
 const VERSIONS=['A','6','10','12','14','16','18','20','21','22','23','24','25','26','27'];
 const has=(id,v)=>{
  if(v==='A')return true;
  if(P.ids.has(id)){const m=moduleBy(id);return Boolean(third.versions[v]&&third.scripts[v]&&m.sections.every(s=>s.sourceOnly||third.scripts[v][id+':'+s.page]))}
  if(id===14)return ['20','21','22'].includes(v)||((v==='23'||v==='24'||v==='25'||v==='26'||v==='27')&&Boolean(window['PSYC301_V'+v]?.c15));
  return Boolean(window['PSYC301_V'+v]?.scope?.includes(id));
 };
 // The newest version that every collection having it is set to. Version 23 exists for Module III only, so it counts as shared when Collections 16 to 18 are on it.
 const shared=()=>{const now=id=>String(state.explanationVersions[id]||'A');return [...VERSIONS].reverse().find(v=>modules.some(id=>has(id,v)&&now(id)===v)&&modules.every(id=>!has(id,v)||now(id)===v))||''};
 function control(){
  const now=shared();
  return `<label class="explanation-version">Explanation version <select data-explanation-version="module4" aria-label="Explanation version for every Module IV collection">${now?'':'<option value="" selected>Each collection keeps its own version</option>'}${VERSIONS.filter(v=>third.versions[v]).map(v=>`<option value="${v}"${v===now?' selected':''}>${esc(third.versions[v])}</option>`).join('')}</select></label>`;
 }
 const beforeControl=versionControl;
 versionControl=function(m){return open()&&typeof view!=='undefined'&&view!=='module'&&!String(view).endsWith('Expanded')?control():beforeControl(m)};
 document.addEventListener('change',event=>{
  const el=event.target;
  if(!el.matches('[data-explanation-version="module4"]'))return;
  event.stopImmediatePropagation();
  if(!VERSIONS.includes(el.value))return;
  const scroll=window.scrollY;
  if('speechSynthesis'in window)window.speechSynthesis.cancel();
  for(const id of modules)if(has(id,el.value))state.explanationVersions[id]=el.value;
  save();render();window.scrollTo(0,scroll);
  document.querySelector('[data-explanation-version="module4"]')?.focus({preventScroll:true});
 },true);

 // Connections across the two modules: the one page Module IV adds.
 const refLabel=ref=>{const [id,page]=ref.split(':').map(Number),m=moduleBy(id),s=m?.sections.find(x=>x.page===page);return m&&s?esc((m.lectureNumber||'')+' · '+s.title):''};
 const part=c=>{const parts=[...new Set(c.refs.map(r=>P.moduleOf(Number(r.split(':')[0]))))].sort();return parts.map(n=>n===3?'Module III':'Module II').join(' and ')};
 function connections(){
  const done=state.essentialsDone||[];
  return `<h1>Connections across Modules II and III</h1><p>Each connection is one idea that appears in Module II and again in Module III. Read the connection, open the pages it links, then answer the questions.</p><div class="row"><button class="primary" data-view="m2guide">Open the study guide</button><button data-view="m2test">Practice current coverage</button></div>${own.connections.map((c,i)=>`<details class="guide" open><summary>${esc(c.title)}</summary><p><label><input type="checkbox" data-essential-done="m4-connection-${esc(c.key)}" ${done.includes('m4-connection-'+c.key)?'checked':''}> I can explain and apply these ideas</label></p><ul>${c.points.map(p=>`<li>${bold(p)}</li>`).join('')}</ul><p class="row">${c.refs.filter(refLabel).map(r=>`<button class="tiny" data-source="${esc(r)}">${refLabel(r)}</button>`).join('')}</p><h3 style="margin-left:16px">What you can be asked</h3>${c.asks.map(a=>`<details class="guide aid-ask"><summary>${esc(a.q)}</summary><p>${bold(a.a)}</p></details>`).join('')}</details>`).join('')}`;
 }

 // ---- Study pages laid out the way the LING406 and LING285 cumulative modules lay theirs out ----
 // Study this first, Notes by topic, What you can be asked and the Final review guide. Every note, question
 // and answer on them is read from Module II and Module III. Only the order and the page layout are new.
 const A=window.EXAM_AIDS||{},TA=window.THIRD_AIDS||{};
 const askList=()=>[...(A.ask||[]),...(TA.ask||[])].filter(a=>ids.has(a.module));
 const bankList=()=>[...Array.from(window.QA_BANK||[]),...(TA.qaBank||[]),...(window.QA_V3||[]).filter(x=>x.module===14&&x.kind==='slide')].filter(x=>ids.has(x.module));
 const qkey=(m,q)=>m+'|'+String(q).trim();
 const allQuestions=()=>{const map=new Map();for(const a of askList())a.questions.forEach((q,i)=>{if(a.answers?.[i]&&!map.has(qkey(a.module,q)))map.set(qkey(a.module,q),{module:a.module,pages:a.pages||[],q,a:a.answers[i]})});for(const x of bankList())if(!map.has(qkey(x.module,x.q)))map.set(qkey(x.module,x.q),{module:x.module,pages:x.slides||[],q:x.q,a:x.a});return map};
 const topicList=()=>B[4].topics.map((t,i)=>({...t,module:t.module??6,n:i+1}));
 const firstShown=()=>topicList().find(t=>keep(t.module))?.n;
 const review=own.review||{units:[]};
 const guidePages=new Set(review.units.flatMap(u=>u.sections.flatMap(x=>x.refs)));
 const onGuide=(m,pages)=>(pages||[]).some(p=>guidePages.has(m+':'+p));
 const tier=(m,pages)=>!guidePages.size?'':onGuide(m,pages)?'<span class="qa-tier qa-high">On the study guide</span>':'<span class="qa-tier qa-low">Also fair game</span>';
 const opt=()=>{const o=state.module4=state.module4||{};if(!ids.has(Number(o.collection)))o.collection='all';if(typeof o.figures!=='boolean')o.figures=true;if(typeof o.shown!=='boolean')o.shown=false;return o};
 const keep=m=>opt().collection==='all'||Number(opt().collection)===Number(m);
 const select=(label,key,choices)=>`<label>${label} <select data-m4-set="${key}">${choices.map(([v,l])=>`<option value="${esc(String(v))}"${String(opt()[key])===String(v)?' selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
 const pickCollection=()=>select('Collection','collection',[['all','All collections'],...list().map(m=>[m.id,m.title])]);
 const pickFigures=(on,off)=>select('Figures','figures',[[true,on],[false,off]]);
 const pickAnswers=()=>select('Answers','shown',[[false,'Hidden until opened'],[true,'All shown']]);
 const bar=controls=>`<div class="row aid-bar">${controls.join('')}</div>`;
 const toolbar='<div class="row m4-toolbar"><button class="tiny" data-m4-topics="open">Expand topics</button><button class="tiny" data-m4-topics="close">Collapse topics</button><button class="tiny" data-m4-print>Print</button></div>';
 const chips=refs=>`<p class="aid-slides">${refs.filter(refLabel).map(r=>`<button class="tiny" data-source="${esc(r)}">${refLabel(r)}</button>`).join('')}</p>`;
 const qcard=(x,tag,number)=>`<details class="aid-qa"${opt().shown?' open':''}><summary>${tag||''}${number?`<span class="qa-tag">Question ${number}</span>`:''}<span class="m4-q">${esc(x.q)}</span><span class="m4-answer">Answer</span></summary><p>${esc(x.a)}</p>${chips((x.pages||[]).map(p=>x.module+':'+p))}</details>`;
 const figs=(m,pages)=>opt().figures?aidSlides(m,pages):'';
 const topicQuestions=t=>{const a=askList().find(a=>a.module===t.module&&a.topic===t.title);return a?{remember:a.remember,items:a.questions.map((q,i)=>({module:a.module,pages:a.pages||t.pages,q,a:a.answers?.[i]})).filter(x=>x.a)}:{items:[]}};
 const collectionHead=(m,count)=>`<h2 class="aid-h">${esc(m.title)}${count?` <span class="qa-count">${count}</span>`:''}</h2>`;
 const byCollection=draw=>list().filter(m=>keep(m.id)).map(m=>draw(m,topicList().filter(t=>t.module===m.id))).join('');
 const noteBlock=(m,page)=>{const s=m.sections.find(x=>x.page===page);if(!s)return '';const text=`<h3>${esc(s.title)} ${priorityBadge(m,s)}</h3><ul>${sectionBullets(m,s).map(b=>`<li>${b}</li>`).join('')}</ul>${chips([m.id+':'+page])}`;return `<div class="m4-block">${aidSplit(text,figs(m.id,[page]))}</div>`};
 const head=(eyebrow,title,lead)=>`<span class="tag">${TAG}</span>${secondScope()}<p class="m4-eyebrow">${eyebrow}</p><h1>${title}</h1><p>${lead}</p>`;

 function askPage(){
  const joined=opt().collection==='all'&&own.connections.length?`<h2 class="aid-h">Connections across Modules II and III <span class="qa-count">${own.connections.length*2} questions</span></h2>${own.connections.map(c=>`<details class="guide aid-ask m4-topic" open><summary>${esc(c.title)}</summary><div class="aid-qas">${c.asks.map(a=>qcard({module:0,pages:[],q:a.q,a:a.a.replace(/\*\*/g,'')},'<span class="qa-tier qa-mid">Both modules</span>')).join('')}</div>${chips(c.refs)}</details>`).join('')}`:'';
  return head('PRACTICE','What you can be asked','Every topic question from collections '+range(2).split('–')[0]+' to '+range(3).split('–').at(-1)+' in one place, with the questions that connect the two modules. Answer each question out loud first, then open the answer.')
   +bar([pickFigures('Show the slides with each topic','Hide figures'),pickCollection(),pickAnswers()])+toolbar
   +byCollection((m,topics)=>{const sets=topics.map(t=>[t,topicQuestions(t)]).filter(([,q])=>q.items.length);return collectionHead(m,sets.reduce((n,[,q])=>n+q.items.length,0)+' questions')+sets.map(([t,q])=>`<details class="guide aid-ask m4-topic" open><summary>${esc(t.title)}</summary>${aidSplit(`<div class="aid-qas">${q.items.map(x=>qcard(x,tier(t.module,t.pages))).join('')}</div>${q.remember?`<p class="aid-row"><b>Remember</b> ${esc(q.remember)}</p>`:''}`,figs(t.module,t.pages))}</details>`).join('')})
   +joined;
 }
 function firstPage(){
  const done=state.essentialsDone||[];
  const toc=`<details class="guide m4-toc"><summary>Topics</summary>${byCollection((m,topics)=>`<p class="m4-toc-head">${esc(m.title)}</p><ol>${topics.map(t=>`<li value="${t.n}"><button class="tiny" data-m4-jump="m4-topic-${t.n}">${esc(t.title)}</button> ${tier(t.module,t.pages)}</li>`).join('')}</ol>`)}</details>`;
  return head('STUDY THIS FIRST','Study this first · Final','These pages hold all of Module II and Module III, one topic at a time. Each topic gives the notes with the slide beside them, and then the questions that can be asked about it. Read the notes, answer each question out loud, then open the answer.'+(guidePages.size?' Topics marked “On the study guide” are named on the final study guide. Topics marked “Also fair game” are not named there, but they can still be asked.':''))
   +versionControl(moduleBy(modules[0]))+bar([pickCollection(),pickFigures('Show the slide beside the notes','Hide figures'),pickAnswers()])+toc+toolbar
   +byCollection((m,topics)=>collectionHead(m,topics.length+' topics')+topics.map(t=>{const q=topicQuestions(t);return `<details class="guide m4-topic" id="m4-topic-${t.n}"${t.n===firstShown()?' open':''}><summary><span class="qa-tag">${t.n}</span> ${esc(t.title)} ${tier(t.module,t.pages)}</summary><p><label><input type="checkbox" data-essential-done="${esc(t.progressKey)}" ${done.includes(t.progressKey)?'checked':''}> I can explain and apply these ideas</label></p>${t.pages.map(p=>noteBlock(m,p)).join('')}${q.items.length?`<h3 class="m4-asked">What you can be asked</h3><div class="aid-qas">${q.items.map(x=>qcard(x,'')).join('')}</div>`:''}${q.remember?`<p class="aid-row"><b>Remember</b> ${esc(q.remember)}</p>`:''}</details>`}).join(''));
 }
 function topicPage(){
  return head('NOTES BY TOPIC','Notes by topic · Collections '+range(2).split('–')[0]+'–'+range(3).split('–').at(-1),'The notes of both modules, grouped by subject. Each topic shows its pages in order. Choose the notes version below.')
   +versionControl(moduleBy(modules[0]))+bar([pickCollection(),pickFigures('Notes with the slide beside them','Notes only')])
   +`<div class="row m4-jump">${topicList().filter(t=>keep(t.module)).map(t=>`<button class="tiny" data-m4-jump="m4-topic-${t.n}">${t.n} · ${esc(t.title)}</button>`).join('')}</div>`+toolbar
   +byCollection((m,topics)=>collectionHead(m,topics.length+' topics')+topics.map(t=>`<details class="guide m4-topic" id="m4-topic-${t.n}"${t.n===firstShown()?' open':''}><summary><span class="qa-tag">${t.n}</span> ${esc(t.title)}</summary>${t.pages.map(p=>noteBlock(m,p)).join('')}</details>`).join(''));
 }
 function reviewPage(){
  const bank=allQuestions();let number=0;const used=new Set();
  const find=x=>bank.get(qkey(x.module,x.q));
  const about=review.units.flatMap(u=>u.sections.flatMap(x=>[...(x.missing||[]).map(t=>`<li>${esc(u.title)} · ${esc(x.title)}. The study guide names “${esc(t)}”. The notes on this site do not cover it.</li>`),...(x.unnamed||[]).map(t=>`<li>${esc(u.title)} · ${esc(x.title)}. The study guide names “${esc(t.guide)}”. The notes teach this without that name. <button class="tiny" data-source="${esc(t.ref)}">${refLabel(t.ref)}</button></li>`)]));
  const units=review.units.map(u=>{
   const sections=u.sections.filter(x=>x.refs.some(r=>keep(r.split(':')[0]))).map(x=>{
    const items=(x.questions||[]).map(find).filter(Boolean);items.forEach(q=>used.add(qkey(q.module,q.q)));
    const pages={};for(const r of x.refs){const [m,p]=r.split(':').map(Number);(pages[m]=pages[m]||[]).push(p)}
    const slides=opt().figures?Object.entries(pages).map(([m,p])=>aidSlides(Number(m),p)).join(''):'';
    return `<details class="guide aid-ask m4-topic" open><summary>${esc(x.title)}</summary>${aidSplit(`<ul class="m4-lines">${x.lines.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>${chips(x.refs)}<div class="aid-qas">${items.map(q=>qcard(q,'<span class="qa-tier qa-high">On the study guide</span>',++number)).join('')}</div>`,slides)}</details>`}).join('');
   return sections?`<h2 class="aid-h">${esc(u.title)}</h2>${sections}`:''}).join('');
  const rest=byCollection((m,topics)=>{const items=[...bank.values()].filter(q=>q.module===m.id&&!used.has(qkey(q.module,q.q))&&!onGuide(q.module,q.pages));return items.length?`<details class="guide aid-ask m4-topic" open><summary>${esc(m.title)}</summary><div class="aid-qas">${items.map(q=>qcard(q,'<span class="qa-tier qa-low">Also fair game</span>',++number)).join('')}</div></details>`:''});
  return head('REVIEW GUIDE','Cumulative final review guide','The questions follow the outline of the final study guide, section by section. Each section lists what the study guide names, the pages that teach it, and questions with answers. Everything in Module II and Module III can be asked. So the last part holds the questions on pages the study guide does not name.')
   +bar([pickFigures('Show the slides with each section','Hide figures'),pickCollection(),pickAnswers()])
   +(about.length?`<details class="guide m4-flags"><summary>About the study guide and these notes</summary><ul>${about.join('')}</ul></details>`:'')+toolbar+units
   +(rest?`<h2 class="aid-h">Also fair game <span class="qa-count">not named on the study guide</span></h2>${rest}`:'');
 }
 const PAGES={m2first:firstPage,m2bytopic:topicPage,m2review:reviewPage,m2ask:askPage};
 document.addEventListener('change',event=>{
  const el=event.target;if(!el.matches?.('[data-m4-set]'))return;
  const key=el.dataset.m4Set;opt()[key]=key==='collection'?el.value:el.value==='true';
  save();render();
 });
 document.addEventListener('click',event=>{
  const all=event.target.closest('[data-m4-topics]');
  if(all)document.querySelectorAll('#content details.m4-topic').forEach(d=>{d.open=all.dataset.m4Topics==='open'});
  if(event.target.closest('[data-m4-print]'))window.print();
  const jump=event.target.closest('[data-m4-jump]');
  if(jump){const target=document.getElementById(jump.dataset.m4Jump);if(target){target.open=true;target.scrollIntoView({block:'start'})}}
 });
 const style=document.createElement('style');
 style.textContent='.m4-eyebrow{margin:18px 0 0;font-size:12px;font-weight:800;letter-spacing:.14em;opacity:.75}.m4-eyebrow+h1{margin-top:6px}.m4-q{display:block}.m4-answer{display:block;margin-top:6px;font-size:12px;font-weight:500;opacity:.7}details[open]>summary>.m4-answer{display:none}.m4-toolbar{margin:14px 0}.m4-jump{gap:8px;margin:14px 0}.m4-block{margin:0 22px 18px}.m4-block h3{margin:14px 0 6px}.m4-asked{margin:18px 22px 6px}.m4-toc ol{margin:6px 22px 14px 44px}.m4-toc li{margin:4px 0}.m4-toc-head{font-weight:700;margin:12px 22px 0}.m4-lines{margin:4px 0 12px 18px}.m4-flags li{margin:8px 0}.m4-topic>.aid-qas,.m4-topic>.aid-slides{margin-left:22px;margin-right:22px}';
 document.head.append(style);

 const sources=()=>`<h1>Sources & coverage</h1><p>Module IV is the cumulative final module. It adds no lecture, no notes and no questions of its own. Every collection, note, question, card and contrast shown here is the same one as in Module II or Module III. Read marks, personal notes and missed questions are shared with those modules. The connections page is the only text written for Module IV, and it uses only what the notes of the two modules state. Practice questions are study material and are not a prediction of the exam.</p>${[2,3].map(n=>`<h2>${n===2?'Module II':'Module III'} · Collections ${range(n)}</h2>${list().filter(m=>P.moduleOf(m.id)===n).map(m=>`<div class="card"><h2>${esc(m.title)}</h2><p>${esc(m.file)} · ${m.sections.length} sections · ${questions.filter(q=>q.module===m.id).length} practice questions</p><button data-module="${m.id}">Open collection</button>${m.sourcePdf?` <a href="${esc(m.sourcePdf)}" target="_blank" rel="noopener">Original lecture PDF</a>`:''}</div>`).join('')}`).join('')}<p class="quiet">Current edition: ${esc(own.revision)} · ${esc(B[2].revision)} · ${esc(B[3].revision)}.</p>`;

 const beforeScreen=secondScreen;
 secondScreen=function(){
  if(view==='m2connections'&&!open())view='m2guide';
  if(PAGES[view]&&view!=='m2ask'&&!open())view='m2guide';
  if(open()&&PAGES[view])return PAGES[view]();
  if(open()&&view==='m2connections')return `<span class="tag">${TAG}</span>`+secondScope()+connections();
  if(open()&&view==='m2sources')return `<span class="tag">${TAG}</span>`+secondScope()+sources();
  return relabel(beforeScreen.apply(this,arguments));
 };
 const beforeModuleScreen=moduleScreen;
 moduleScreen=function(){return relabel(beforeModuleScreen.apply(this,arguments))};
 const beforeNav=nav;
 nav=function(){
  const result=beforeNav.apply(this,arguments);
  if(open()){
   // The workspace list follows the order of the LING406 and LING285 cumulative modules.
   const side=document.querySelector('#workspaceNav'),at=v=>side?.querySelector('[data-view="'+v+'"]');
   const put=(where,anchor,v,label)=>{const el=at(anchor);if(el&&!at(v))el.insertAdjacentHTML(where,`<button data-view="${v}" class="${view===v?'active':''}">${label}</button>`)};
   put('beforebegin','m2guide','m2first','Study this first · Final');
   put('beforebegin','m2guide','m2bytopic','Notes by topic · Collections '+range(2).split('–')[0]+'–'+range(3).split('–').at(-1));
   put('afterend','m2explain','m2review','Final review guide');
   put('afterend','m2core','m2connections','Connections across modules');
   const label=[...(side?.querySelectorAll('.label')||[])].find(x=>x.textContent.trim()==='Your workspace');
   if(label)label.textContent='Your workspace · Module IV';
  }
  return result;
 };

 function home(){
  const card=m=>{const read=m.sections.filter(s=>state.read.includes(m.id+':'+s.page)).length;return `<div class="card"><span class="tag">COLLECTION ${esc(m.lectureNumber)}</span><h2>${name(m)}</h2><p>${m.sections.length} sections with teaching notes, original visuals, and personal notes.</p><p>${read} of ${m.sections.length} sections marked read</p><button class="primary" data-module="${m.id}">Open collection ${esc(m.lectureNumber)}</button></div>`};
  const group=n=>`<h2 style="margin-top:26px">${n===2?'Module II':'Module III'} · Collections ${range(n)}</h2><div class="grid">${list().filter(m=>P.moduleOf(m.id)===n).map(card).join('')}</div>`;
  const all=list(),total=all.reduce((n,m)=>n+m.sections.length,0),read=all.reduce((n,m)=>n+m.sections.filter(s=>state.read.includes(m.id+':'+s.page)).length,0);
  return `<div class="hero"><span class="tag">${TAG}</span><h1>${own.hero.title.map(esc).join('<br>')}</h1><p>${esc(own.hero.text)}</p><div class="row"><button class="primary" data-view="m2first">Begin with Study this first</button><button data-view="m2review">Open the final review guide</button><button data-view="m2ask">What you can be asked</button><button data-view="m2test">Take the cumulative practice test</button></div></div>${group(2)}${group(3)}<div class="grid" style="margin-top:26px"><div class="card"><span class="tag">EXPERIMENTS, MODELS & PATIENTS</span><h2>Explain what the evidence means</h2><div class="row"><button data-view="m2cards">Experiment cards</button><button data-view="m2contrasts">Side-by-side contrasts</button><button data-view="m2qabank">Q&amp;A</button></div></div><div class="card"><span class="tag">CONNECTIONS</span><h2>Ideas that appear in both modules</h2><p>${own.connections.length} connections tie Module II to Module III, each with its pages and questions.</p><button data-view="m2connections">Open the connections</button></div><div class="card"><span class="tag">COURSE MODULES</span><h2>Every collection, in its own module</h2><p>Module IV shows the Module II and Module III collections together. Each one is also in its own module.</p><div class="row"><button data-psyc-open-module="2">Module II · Midterm 2</button><button data-psyc-open-module="3">Module III</button></div></div></div><div class="notice" style="margin-top:18px">${testSize} questions in the cumulative practice test, balanced across ${all.length} collections. ${questions.length} practice questions in the pools, each linked to its source page. ${all.length} collections · ${read} of ${total} sections marked read. Notes, read marks and missed questions are shared with Modules II and III.</div>`;
 }
 document.addEventListener('click',event=>{
  const button=event.target.closest('[data-psyc-open-module]');
  if(button)window.PsycCourseFocus?.open(Number(button.dataset.psycOpenModule));
 });

 window.PsycModule4={ids,has:id=>ids.has(id),home,testSize};
})();
