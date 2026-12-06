/* Module selection changes the workspace, without moving content or progress IDs. */
(() => {
 'use strict';
 if (window.PSYC301_FRIEND || new URL(location.href).searchParams.get('module') === 'ii') return;
 const params=new URL(location.href).searchParams;
 let active=2;
 try{active=Number(localStorage.getItem('psyc301-share-course-module'))||2}catch{}
 const requested=Number(params.get('courseModule') || params.get('pendingModule'));
 if([1,2,3,4].includes(requested))active=requested;
 if(![1,2,3,4].includes(active))active=2;
 const third=()=>window.PsycModule3;
 // Module IV is the cumulative final: the Module II and Module III collections together (psyc301-module4.js).
 const fourth=()=>window.PsycModule4;
 const inFourth=id=>Boolean(fourth()?.has(id));
 const isThird=id=>Boolean(third()?.ids.has(id));
 const moduleOf=id=>third()?third().moduleOf(id):secondHalf.modules.includes(id)?2:1;
 const scope=()=>third()?.setScope(active);
 const firstModules=()=>M.filter(m=>moduleOf(m.id)===1);
 // Module I uses the same workspace list and screens as Modules II and III, drawn for its own collections
 // (PsycModule3.setScope(1)). Its first study guide stays available at the end of the list.
 const previousHome=home,previousNav=nav,previousRender=render;
 function moduleHome(){
  scope();
  if(active===2)return previousHome();
  if(active===4&&fourth())return fourth().home();
  if(active===3)return third()?third().home():'<div class="hero"><span class="tag">MODULE III</span><h1>Module III</h1><p>Module III materials have not been added yet.</p></div>';
  const lectures=firstModules(),total=lectures.reduce((n,m)=>n+m.sections.length,0),read=lectures.reduce((n,m)=>n+m.sections.filter(s=>state.read.includes(m.id+':'+s.page)).length,0);
  const count=Q.filter(q=>lectures.some(m=>m.id===q.module)).length,name=m=>esc(m.title.replace(/^\d+ · /,''));
  return `<div class="hero"><span class="tag">MODULE I · MIDTERM 1</span><h1>Perception, attention,<br>and language.</h1><p>Module I covers the history and methods of cognitive psychology, perception, attention and language, with the labs and articles for the first midterm. Original slides sit beside teaching explanations, personal notes, and practice.</p><div class="row"><button class="primary" data-module="${lectures[0].id}">Study ${name(lectures[0])}</button><button data-view="m2test">Take the current practice test</button><button data-view="m2guide">Open the study guide</button></div></div><div class="grid">${lectures.map((m,i)=>{const n=m.lectureNumber||String(i+1).padStart(2,'0'),done=m.sections.filter(s=>state.read.includes(m.id+':'+s.page)).length;return `<div class="card"><span class="tag">COLLECTION ${n}</span><h2>${name(m)}</h2><p>${m.sections.length} sections with teaching notes, original visuals, and personal notes.</p><p>${done} of ${m.sections.length} sections marked read</p><button class="primary" data-module="${m.id}">Open collection ${n}</button></div>`}).join('')}<div class="card"><span class="tag">EXPERIMENTS & MODELS</span><h2>Explain what the evidence means</h2><div class="row"><button data-view="m2cards">Experiment cards</button><button data-view="m2contrasts">Side-by-side contrasts</button><button data-view="m2qabank">Q&amp;A</button></div></div></div><div class="notice" style="margin-top:18px">${count} practice questions in the current pool, each linked to its source page. ${lectures.length} collections · ${read} of ${total} sections marked read.</div>`;
 }
 home=moduleHome;
 nav=function(){
  scope();previousNav();
  if(third()||active===2){
   // Modules I and III use the Module II workspace list, drawn for their own lectures.
   $('#moduleNav').innerHTML='';
   const label=$('#workspaceNav .label');
   if(label&&active!==2)label.textContent=active===4?'Module IV · Cumulative final':active===3?'Module III':'Module I · Midterm 1';
   if(active===1)$('#moduleNav').innerHTML=`<div class="label">First study guide</div><button data-view="essentials" class="${view==='essentials'?'active':''}">Exam 1 study guide</button>`;
  }else{
   $('#workspaceNav').innerHTML='';$('#moduleNav').innerHTML='';
  }
 };
 function sync(){
  document.body.dataset.psycCourseModule=String(active);
  const heading=document.querySelector('.topbar > div > small');
  if(heading)heading.textContent='PSYC301 / '+(active===1?'MIDTERM 1':active===2?'MIDTERM 2':active===4?'CUMULATIVE FINAL':'MODULE III');
  const url=new URL(location.href);url.searchParams.set('courseModule',String(active));url.searchParams.delete('pendingModule');history.replaceState(null,'',url);
  try{localStorage.setItem('psyc301-share-course-module',String(active))}catch{}
  // Keep a saved quiz intact, but offer its resume link only in its own module.
  // One naming scheme for the module tags: Module I · Midterm 1, Module II · Midterm 2, Module III.
  document.querySelectorAll('#content .tag').forEach(tag=>{const t=tag.textContent,n=t.replace('MODULE 2 · SECOND HALF','MODULE II · MIDTERM 2').replace('MODULE 1 · EXAM 1 ARCHIVE','MODULE I · MIDTERM 1').replace('MODULE 1 · COMPLETED','MODULE I · MIDTERM 1').replace('MODULE 2 · TEST BANK','MODULE II · TEST BANK');if(n!==t)tag.textContent=n});
  const quizModule=quiz?.items?.length ? (quiz.fourth?4:moduleOf(quiz.items[0].module)) : active;
  if(active!==quizModule)document.querySelectorAll('#content button').forEach(b=>{if(b.textContent==='Resume current practice set')b.hidden=true});
 }
 render=function(){
  if(view!=='home'){
   // A collection opened from Module IV stays in Module IV, and so does a practice set started there.
   if(view==='module')active=active===4&&inFourth(selected)?4:moduleOf(selected);
   else if(view==='quiz'&&quiz?.items?.length){
    if(starting&&active===4&&String(quiz.kind).startsWith('m2'))quiz.fourth=true;
    active=quiz.fourth&&fourth()?4:moduleOf(quiz.items[0].module);
   }
   else if(view!=='quiz')active=view.startsWith('m2')?active:1; // a quiz view with no set loaded keeps the open module
  }
  scope();
  const result=previousRender.apply(this,arguments);sync();return result;
 };
 // A practice set started while Module IV is open belongs to Module IV, whichever collection its first question is from.
 let starting=false;
 const previousStart=startQuiz;
 startQuiz=function(){starting=true;try{return previousStart.apply(this,arguments)}finally{starting=false}};
 function open(id){
  if(![1,2,3,4].includes(id))return;
  if(id===4&&!fourth())id=2;
  active=id;scope();view='home';mode='notes';backLink=null;
  if('speechSynthesis' in window)speechSynthesis.cancel();
  document.querySelectorAll('audio,video').forEach(media=>media.pause());
  render();window.scrollTo(0,0);$('#sidebar').scrollTop=0;$('#content').setAttribute('tabindex','-1');$('#content').focus({preventScroll:true});
 }
 window.PsycCourseFocus={active:()=>active,open};
 window.addEventListener('popstate',()=>{const n=Number(new URL(location.href).searchParams.get('courseModule'));if([1,2,3,4].includes(n))open(n)});
 // A module URL opens that module's overview. Existing notes and quiz snapshots stay stored.
 open(active);
})();
