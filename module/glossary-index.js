// Enhance the native alphabetical disclosures. All links also work offline.
(() => {
  const initialized = new WeakSet();
  function install() {
    const index = document.querySelector('#glossary-index');
    if (!index || initialized.has(index)) return;
    initialized.add(index);
    index.querySelector('.glossary-search')?.remove();
    const entries = JSON.parse(document.getElementById('glossary-definitions').textContent);
    const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[’']/g,'').replace(/[-\s]+/g,' ').trim();
    const items = entries.map(e => ({...e, names:e.aliases.map(normalize)}))
      .sort((a,b) => a.label.localeCompare(b.label,'en'));
    const box = document.createElement('div');
    box.className = 'glossary-search';
    box.innerHTML = '<label>Search terms and abbreviations <input type="search" autocomplete="off"></label>' +
      '<span role="status" aria-live="polite"></span><ul hidden></ul>';
    const input=box.querySelector('input'), list=box.querySelector('ul'), status=box.querySelector('[role=status]');
    const letters = index.querySelector('.glossary-letters');
    index.insertBefore(box,letters);
    function search(){
      const q=normalize(input.value);
      letters.hidden=!!q;
      list.hidden=!q;
      status.textContent='';
      list.replaceChildren();
      if (!q) return;
      const results=items.filter(item=>item.names.some(n=>n.includes(q)));
      results.sort((a,b)=>Number(b.names.includes(q))-Number(a.names.includes(q)));
      for(const entry of results){
        const li=document.createElement('li'), a=document.createElement('a');
        a.href='#'+entry.id;
        a.textContent=entry.label;
        li.append(a); list.append(li);
      }
      status.textContent=results.length ? results.length+' matching term'+(results.length===1?'':'s') : 'No matches. Try another spelling.';
    }
    input.addEventListener('input',search);
    input.addEventListener('keydown',e=>{if(e.key==='Enter' && list.childElementCount===1)list.querySelector('a').click()});
    // A glossary lookup stays inside this copy of the book.
    for(const a of index.querySelectorAll('a[href]')){
      a.removeAttribute('target');
      a.dataset.linkNavigation='same-tab';
    }
    search();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
  window.addEventListener('load',()=>{install();window.gitbook?.events.bind('page.change',install)});
})();
