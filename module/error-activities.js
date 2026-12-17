/* Selectable error reviews. Original software: MIT. Answers stay local. */
(() => {
 'use strict';
 let active=null, dismissed=false;
 // When Escape hides an explanation, the pointer can land on the underlying
 // passage. Wait for actual pointer movement before allowing hover to reopen it.
 document.addEventListener('pointermove',()=>{dismissed=false;},{passive:true});
 function enhanceJudgment(root) {
  root.dataset.spotReady='true';
  const choices=[...root.querySelectorAll('.spot-choice')], storageKey=`sample-size:judgments:${root.dataset.version}:${root.id}`;
  let saved={}; try{saved=JSON.parse(localStorage.getItem(storageKey)||'{}');if(!saved||Array.isArray(saved)||typeof saved!=='object')saved={};}catch(_){}
  const forms=[];
  const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(saved));}catch(_){}};
  const progress=()=>{const entries=choices.map(c=>saved[c.dataset.choice]).filter(x=>x?.checked);root.querySelector('.spot-status').textContent=`${entries.length} of ${choices.length} passages checked. ${entries.filter(x=>x.correct).length} judgments correct.`;};
  choices.forEach(choice=>{
   const number=choice.dataset.choice, id=choice.id+'-judgment';
   const form=document.createElement('form');form.className='spot-judgment';
   const fieldset=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent=`Passage ${number}: your judgment`;fieldset.append(legend);
   for(const [value,text] of [['false','Appropriate as written'],['true','Needs revision']]){
    const label=document.createElement('label'),input=document.createElement('input');input.type='radio';input.name=id;input.value=value;label.append(input,document.createTextNode(' '+text));fieldset.append(label);
   }
   const label=document.createElement('label'),answer=document.createElement('textarea');answer.id=id+'-reason';answer.rows=2;answer.maxLength=5000;label.htmlFor=answer.id;label.textContent='Your proposed correction or reason (optional)';
   const button=document.createElement('button');button.type='submit';button.textContent='Check this passage';
   const feedback=document.createElement('div');feedback.className='spot-judgment-feedback';feedback.hidden=true;feedback.tabIndex=-1;
   const result=document.createElement('p');result.className='spot-judgment-result';result.setAttribute('role','status');
   const explanation=root.querySelector(`.spot-answer-key li[data-choice="${number}"] .spot-explanation`).cloneNode(true);
   feedback.append(result,explanation);form.append(fieldset,label,answer,button,feedback);choice.closest('.spot-text').after(form);forms.push(form);
   const paper=document.createElement('div');paper.className='spot-print-response';paper.textContent=`Passage ${number}: appropriate as written / needs revision. Reason or correction: ______________________________`;form.after(paper);
   function show(entry){const correct=entry.selection===choice.dataset.error;entry.correct=correct;result.textContent=correct?'Your judgment agrees with the explanation.':'Review your judgment using the explanation below.';choice.classList.toggle('spot-found',choice.dataset.error==='true');choice.classList.toggle('spot-checked',choice.dataset.error==='false');feedback.hidden=false;}
   const entry=saved[number];if(entry){const radio=[...fieldset.querySelectorAll('input')].find(x=>x.value===entry.selection);if(radio)radio.checked=true;answer.value=typeof entry.reason==='string'?entry.reason:'';if(entry.checked&&radio)show(entry);}
   form.addEventListener('input',()=>{saved[number]={selection:form.querySelector('input:checked')?.value||'',reason:answer.value,checked:false};feedback.hidden=true;choice.classList.remove('spot-found','spot-checked');persist();progress();});
   form.addEventListener('submit',event=>{event.preventDefault();if(!form.querySelector('input:checked')){
    saved[number]={selection:'',reason:answer.value,checked:false};persist();
    root.querySelector('.spot-status').textContent='You can return to this passage later. Select a judgment to compare it with the explanation.';return;
   }const entry={selection:form.querySelector('input:checked').value,reason:answer.value,checked:true};show(entry);saved[number]=entry;persist();progress();feedback.focus({preventScroll:true});});
  });
  root.querySelector('.spot-reset').addEventListener('click',()=>{saved={};forms.forEach(f=>{f.reset();f.querySelector('.spot-judgment-feedback').hidden=true;});choices.forEach(c=>c.classList.remove('spot-found','spot-checked'));root.querySelector('.spot-answer-key').open=false;persist();progress();});
  progress();
 }
 function enhance(root) {
  if(root.dataset.reviewMode==='judgment'){if(!root.dataset.spotReady)enhanceJudgment(root);return;}

  if(root.dataset.spotReady) return;
  root.dataset.spotReady='true';
  const choices=[...root.querySelectorAll('.spot-choice')];
  const key=`sample-size:spot-errors:${root.dataset.version}:${root.id}`;
  let checked=new Set(),current=null,closeTimer;
  try { const saved=JSON.parse(localStorage.getItem(key)); if(Array.isArray(saved)) checked=new Set(saved.map(String)); } catch(_){}
  const popup=document.createElement('div');
  popup.className='spot-popover'; popup.id=`${root.id}-popover`; popup.hidden=true;
  popup.setAttribute('role','dialog'); popup.setAttribute('aria-label','Passage explanation'); popup.tabIndex=-1;
  const closeButton=document.createElement('button');
  closeButton.type='button'; closeButton.className='spot-close'; closeButton.textContent='Close';
  const content=document.createElement('div');
  popup.append(closeButton,content);root.append(popup);
  const save=()=>{try{localStorage.setItem(key,JSON.stringify([...checked]));}catch(_){}};
  function update() {
   let found=0,total=0;
   choices.forEach(choice=>{
    const selected=checked.has(choice.dataset.choice),error=choice.dataset.error==='true';
    choice.classList.toggle('spot-found',selected&&error);
    choice.classList.toggle('spot-checked',selected&&!error);
    if(error){total++;if(selected)found++;}
   });
   root.querySelector('.spot-status').textContent=`${found} of ${total} problem ${total===1?'area':'areas'} found.`;
  }
  function close(restoreFocus=false) {
   clearTimeout(closeTimer);
   const previous=current;
   popup.hidden=true;current=null;
   if(previous) previous.setAttribute('aria-expanded','false');
   if(active?.popup===popup) active=null;
   if(restoreFocus&&previous) previous.focus({preventScroll:true});
  }
  function position(choice) {
   const rect=choice.getBoundingClientRect(),width=Math.min(460,window.innerWidth-24);
   popup.style.width=`${width}px`;
   popup.style.left=`${Math.max(12,Math.min(rect.left,window.innerWidth-width-12))}px`;
   popup.style.top='12px';
   const height=popup.getBoundingClientRect().height;
   const below=rect.bottom+8,above=rect.top-height-8;
   popup.style.top=`${below+height<=innerHeight-12?below:Math.max(12,Math.min(above,innerHeight-height-12))}px`;
  }
  function open(choice,mark=false,focus=false) {
   clearTimeout(closeTimer);
   if(active&&active.popup!==popup) active.close();
   if(current&&current!==choice) current.setAttribute('aria-expanded','false');
   if(mark){checked.add(choice.dataset.choice);save();update();}
   const explanation=root.querySelector(`.spot-answer-key li[data-choice="${choice.dataset.choice}"] .spot-explanation`);
   content.replaceChildren(explanation.cloneNode(true));
   current=choice;popup.hidden=false;choice.setAttribute('aria-expanded','true');
   active={popup,choice,close,position:()=>position(choice)};position(choice);
   if(focus) popup.focus({preventScroll:true});
  }
  const leave=()=>{clearTimeout(closeTimer);closeTimer=setTimeout(()=>{
   if(!popup.matches(':hover')&&!current?.matches(':hover')&&!popup.contains(document.activeElement)) close();
  },220);};
  choices.forEach(choice=>{
   choice.setAttribute('role','button');choice.tabIndex=0;
   choice.setAttribute('aria-expanded','false');choice.setAttribute('aria-controls',popup.id);
   choice.setAttribute('aria-haspopup','dialog');
   choice.addEventListener('click',()=>open(choice,true,true));
   choice.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){event.preventDefault();open(choice,true,true);}
   });
   choice.addEventListener('mouseenter',()=>{if(!dismissed&&checked.has(choice.dataset.choice))open(choice);});
   choice.addEventListener('mouseleave',leave);
  });
  popup.addEventListener('mouseenter',()=>clearTimeout(closeTimer));
  popup.addEventListener('mouseleave',leave);
  popup.addEventListener('focusout',()=>setTimeout(()=>{if(!popup.contains(document.activeElement)&&!current?.contains(document.activeElement))close();},0));
  closeButton.addEventListener('click',()=>close(true));
  root.querySelector('.spot-reset').addEventListener('click',()=>{
   close();checked.clear();save();update();root.querySelector('.spot-answer-key').open=false;
  });
  update();
 }
 const init=()=>document.querySelectorAll('.spot-activity').forEach(enhance);
 document.addEventListener('DOMContentLoaded',init);
 if(document.readyState!=='loading')init();
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&active){event.preventDefault();dismissed=true;active.close(true);}});
 document.addEventListener('pointerdown',event=>{if(active&&!active.popup.contains(event.target)&&!active.choice.contains(event.target))active.close();});
 window.addEventListener('resize',()=>active?.close());
 document.addEventListener('scroll',event=>{
  if(!active||active.popup.contains(event.target))return;
  const rect=active.choice.getBoundingClientRect();
  // A delayed scroll event from bringing the passage into view should retain
  // its explanation. Close only when the selected passage leaves the viewport.
  if(rect.bottom<0||rect.top>innerHeight)active.close();else active.position();
 },true);
 const printDetails=new Map();
 const expandForPrint=details=>{
  if(!printDetails.has(details))printDetails.set(details,details.open);
  details.open=true;
 };
 window.addEventListener('beforeprint',()=>{
  active?.close();
  document.querySelectorAll('.spot-activity').forEach(root=>{
   root.querySelectorAll('details').forEach(expandForPrint);
   // A review can sit inside additional practice or a collapsed chapter check.
   // Its outer disclosures and model answers must also be visible on paper.
   let parent=root.closest('details');
   while(parent){
    expandForPrint(parent);
    parent.querySelectorAll('details').forEach(expandForPrint);
    parent=parent.parentElement.closest('details');
   }
  });
 });
 window.addEventListener('afterprint',()=>{
  printDetails.forEach((wasOpen,details)=>{details.open=wasOpen;});
  printDetails.clear();
 });
})();
