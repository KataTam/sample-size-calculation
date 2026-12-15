/* Voluntary drafts. Only teaching activity keys are eligible for backup. MIT. */
(() => {
  'use strict';
  if(window.StudyWork)return;
  const allowed=/^sample-size(?:-design-questionnaire-v1|-assumptions-report-v1|-cumulative-quiz-v2|-embedded-quiz-[\w-]+-v2|-consider-[\w-]+|-app-inputs-v1-[\w-]+|:(?:judgments|spot-errors):[\w.:-]+)$/;
  const valid=key=>typeof key==='string'&&key.length<200&&allowed.test(key);
  function mount(host){
    if(!host||host.querySelector('.study-work'))return;
    const panel=document.createElement('details');
    panel.className='study-work';
    panel.innerHTML='<summary>Save my work</summary>'+
      '<p>Download your current tutorial drafts, including incomplete answers, in one file. It includes saved study details, activity inputs and quiz attempts from this browser. Keep the file private. Session questionnaires are separate.</p>'+
      '<button type="button">Download drafts</button> <label>Open saved drafts <input type="file" accept=".json,application/json"></label><p role="status"></p>';
    const status=panel.querySelector('[role=status]'), input=panel.querySelector('input');
    panel.querySelector('button').addEventListener('click',()=>{
      try{
        window.dispatchEvent(new Event('study-save'));
        const drafts={};
        for(const key of Object.keys(localStorage).filter(valid))drafts[key]=JSON.parse(localStorage.getItem(key));
        const link=document.createElement('a');
        link.href=URL.createObjectURL(new Blob([JSON.stringify({format:'study-work-1',drafts},null,2)],{type:'application/json'}));
        link.download='sample-size-drafts.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
        status.textContent='Saved '+Object.keys(drafts).length+' drafts. Open this file here to continue on another device.';
      }catch(_){status.textContent='Could not read the drafts. Check whether this browser allows local storage.';}
    });
    input.addEventListener('change',async()=>{
      const file=input.files[0];if(!file)return;input.value='';
      const undo=[];
      try{
        if(file.size>12000000)throw Error();
        const data=JSON.parse(await file.text());
        if(data?.format!=='study-work-1'||!data.drafts||typeof data.drafts!=='object')throw Error();
        const records=Object.entries(data.drafts);
        if(!records.length||records.length>250||records.some(([key,value])=>!valid(key)||!value||typeof value!=='object'))throw Error();
        if(!confirm('Restore '+records.length+' drafts and reload this page? This replaces matching drafts in this browser. Download your current work first if you want to keep it.'))return;
        for(const [key,value] of records){
          undo.push([key,localStorage.getItem(key)]);
          localStorage.setItem(key,JSON.stringify(value));
        }
        location.reload();
      }catch(_){
        try{for(const [key,old] of undo.reverse())if(old===null)localStorage.removeItem(key);else localStorage.setItem(key,old);}catch(_){}
        status.textContent='Could not open the file. Choose a tutorial draft file and check available browser storage.';
      }
    });
    if(host.querySelector(':scope > .consider-check'))host.querySelector(':scope > .consider-check').after(panel);
    else host.append(panel);
  }
  window.StudyWork={mount};
  function init(){
    if(window.SampleSizeApp)return;
    mount(document.querySelector('#my-study')||document.querySelector('.question-panel')||
      document.querySelector('#quiz')?.parentElement||document.querySelector('.chapter-quiz')||
      document.querySelector('.consider-check, .spot-errors')?.parentElement);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  if(window.gitbook)window.gitbook.events.bind('page.change',init);
})();
