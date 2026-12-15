(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  let bank, current = [], missed = [], orders={}, restoring=false, submitted=false;
  const storageKey='sample-size-cumulative-quiz-v2';
  const shuffle=values=>{for(let i=values.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[values[i],values[j]]=[values[j],values[i]]}return values;};
  function shortReview(pool, topic){
    const groups=new Map();
    for(const q of shuffle([...pool])){
      const key=topic(q);
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push(q);
    }
    const result=[];
    while(result.length<Math.min(8,pool.length)){
      for(const row of groups.values())if(row.length&&result.length<8)result.push(row.pop());
    }
    return result;
  }
  function save(){if(restoring||!bank||!current.length)return;try{localStorage.setItem(storageKey,JSON.stringify({version:JSON.stringify(bank),lengthChoice:$('quiz-length').value,chapter:chapter.value,route:route.value,ids:current.map(q=>q.id),orders,answers:Object.fromEntries(new FormData($('quiz'))),submitted}));}catch(_) {}}

  const chapter = $('chapter'), route = $('route');
  const selected = () => bank.questions.filter(q => ((chapter.value === 'all' && q.chapter_check === false) || (chapter.value !== 'all' && q.chapter === chapter.value && q.chapter_check !== false && !q.inline_check)) && (route.value === 'all' || q.level === 'core'));
  function describe() {
    $('length-choice').hidden=chapter.value!=='all';
    const questions = selected();
    $('start').disabled = questions.length === 0;
    $('coverage').textContent = questions.length
      ? `${chapter.value==='all'&&$('quiz-length').value==='short'?Math.min(8,questions.length):questions.length} questions`
      : 'This chapter has no questions in the selected set. All topics includes its chapter check.';
    $('coverage-topics').replaceChildren(...[...new Set(questions.map(q=>bank.chapters[q.chapter]))].map(text=>element('li',text)));

  }
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function start(questions, retry = false, saved = null) {
    if(!saved&&!retry&&chapter.value==='all'&&$('quiz-length').value==='short')questions=shortReview(questions,q=>q.chapter);
    current = saved ? [...questions] : shuffle([...questions]); missed = []; submitted=false;orders=saved?.orders||{};
    $('setup').hidden = true; $('results').hidden = true; $('quiz').hidden = false;
    $('status').textContent = '';
    $('quiz-title').textContent = retry ? 'Retry missed questions' : chapter.value === 'all' ? 'Cumulative quiz' : bank.chapters[chapter.value];
    $('questions').replaceChildren();
    current.forEach((q, index) => {
      const box = element('fieldset',undefined,'quiz-question'); box.dataset.question = q.id;
      box.append(element('legend', `${index + 1}. ${q.question}`));
      if (chapter.value === 'all') box.append(element('p', bank.chapters[q.chapter], 'quiz-level'));
      if (q.figure) {
        const figure=element('figure',undefined,'quiz-figure'), img=element('img');
        img.src='figures/'+q.figure.file;img.alt=q.figure.alt;
        figure.append(img,element('figcaption',q.figure.caption));box.append(figure);
      }
      orders[q.id] ||= shuffle(q.options.map((_,i)=>i));
      orders[q.id].forEach((option,position) => {
        const text=q.options[option];
        const label = element('label', undefined, 'quiz-option');
        const radio = element('input'); radio.type = 'radio'; radio.name = q.id; radio.value = option; radio.checked=String(saved?.answers?.[q.id])===String(option);
        label.append(radio, element('span', `${String.fromCharCode(65+position)}. ${text}`)); box.append(label);
      });
      $('questions').append(box);
    });
    progress(); save(); $('quiz-title').focus();
  }
  function progress() {
    const answered=$('quiz').querySelectorAll('input:checked').length;
    $('progress').textContent = `${answered} of ${current.length} answered.`;
    $('quiz-progress-bar').max=current.length;$('quiz-progress-bar').value=answered;
  }
  $('quiz').addEventListener('change',()=>{progress();save();});
  const restart=element('button','Restart quiz');restart.type='button';restart.className='secondary';restart.addEventListener('click',()=>{if(confirm('Restart this quiz and clear its answers?'))start(selected());});$('quiz').append(restart);
  $('quiz').addEventListener('submit', event => {
    event.preventDefault();
    if(!$('quiz').querySelector('input:checked')){
      save();$('status').textContent='No answers to score yet. You can leave any question open.';return;
    }
    const answers = new FormData($('quiz')), topics = {};
    let correct = 0;
    $('review').replaceChildren(); $('topics').replaceChildren(); missed = [];
    current.forEach((q, index) => {
      if(!answers.has(q.id))return;
      const choice = Number(answers.get(q.id)), right = choice === q.answer;
      if (right) correct++; else missed.push(q);
      topics[q.chapter] ||= {correct:0, total:0};
      topics[q.chapter].total++; topics[q.chapter].correct += Number(right);
      const item = element('details', undefined, 'quiz-answer' + (right ? '' : ' quiz-incorrect'));item.open=!right;
      const summary=element('summary',`${index+1}. ${q.question}`);summary.append(element('span',right?'Correct':'Needs review','quiz-answer-status'));item.append(summary);
      const optionLabel=i=>`${String.fromCharCode(65+orders[q.id].indexOf(i))}. ${q.options[i]}`;
      item.append(
        element('p', `${right ? 'Correct' : 'Incorrect'}. Your answer: ${optionLabel(choice)}`),
        element('p', `Correct answer: ${optionLabel(q.answer)}`), element('p', q.explanation));
      if(q.feedback){if(!right)item.append(element('p',q.feedback[choice]));const detail=element('details');detail.append(element('summary','Answer option explanations'));orders[q.id].forEach(i=>detail.append(element('p',optionLabel(i)+': '+q.feedback[i])));item.append(detail);}
      const link = element('a', `Review: ${q.section}`); link.href = '../book/' + q.link; link.target = '_blank'; link.rel = 'noopener';
      item.append(link); $('review').append(item);
    });
    for (const [key, result] of Object.entries(topics)) {
      const row = element('tr'); row.append(element('th', bank.chapters[key]), element('td', `${result.correct} / ${result.total}`)); row.firstChild.scope = 'row'; $('topics').append(row);
    }
    const n=[...answers.keys()].length, skipped=current.length-n;
    $('score').textContent=correct+' of '+n+' correct ('+Math.round(100*correct/n)+'%).'+(skipped?' '+skipped+' skipped.':'');
    $('continue').hidden=!skipped;
    $('retry').hidden = missed.length === 0;
    $('quiz').hidden = true; $('results').hidden = false; $('results-title').focus();submitted=true;save();
  });
  $('continue').addEventListener('click',()=>{
    $('results').hidden=true;$('quiz').hidden=false;submitted=false;save();
    $('quiz').querySelector('fieldset:not(:has(:checked)) input')?.focus();
  });
  $('quiz-length').addEventListener('change',describe);
  $('start').addEventListener('click', () => start(selected()));
  $('retry').addEventListener('click', () => start([...missed], true));
  $('again').addEventListener('click', () => {
    $('results').hidden = true; $('setup').hidden = false; describe(); chapter.focus();
  });
  chapter.addEventListener('change', () => {
    if (chapter.value !== 'all' && !bank.questions.some(q => q.chapter === chapter.value && q.level === 'core')) route.value = 'all';
    describe();
  });
  route.addEventListener('change', describe);
  fetch('questions.json').then(r => {
    if (!r.ok) throw Error('Question bank unavailable');
    return r.json();
  }).then(data => {
    bank = data;
    for (const [value, text] of Object.entries(bank.chapters)) {
      if (!bank.chapter_checks.includes(value)) continue;
      const option = element('option', text); option.value = value; chapter.append(option);
    }
    const previous = new URLSearchParams(location.search).get('chapter');
    const requested = previous === 'power' ? 'clinical-question' : previous === 'feasibility' ? 'calculations' : previous;
    if(requested==='reporting'){location.replace('../book/reporting.html#check-reporting');return;}
    if (requested && bank.chapters[requested]) chapter.value = requested;
    if (chapter.value !== 'all' && !bank.questions.some(q => q.chapter === chapter.value && q.level === 'core')) route.value = 'all';
    $('status').textContent = ''; describe();
    try {
      const saved=JSON.parse(localStorage.getItem(storageKey)||'null');
      if(saved && (saved.version===JSON.stringify(bank)||saved.ids.every(id=>{
        const old=JSON.parse(saved.version).questions.find(q=>q.id===id);
        return old&&JSON.stringify(old)===JSON.stringify(bank.questions.find(q=>q.id===id));
      })) && (!requested||requested===saved.chapter)){
        const qs=saved.ids.map(id=>bank.questions.find(q=>q.id===id));
        if(qs.length&&qs.every(q=>q&&Array.isArray(saved.orders[q.id])&&saved.orders[q.id].length===q.options.length&&new Set(saved.orders[q.id]).size===q.options.length&&saved.orders[q.id].every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length))){
          restoring=true;$('quiz-length').value=saved.lengthChoice||'full';chapter.value=saved.chapter;route.value=saved.route;start(qs,false,saved);
          if(saved.submitted)$('quiz').dispatchEvent(new Event('submit',{cancelable:true}));
          restoring=false;$('status').textContent='Your previous attempt has been restored. Restart quiz begins a new attempt.';
        }
      }
    }catch(_){restoring=false;}

  }).catch(() => { $('status').textContent = 'The questions could not load. Please reload the page to try again.'; });
})();
