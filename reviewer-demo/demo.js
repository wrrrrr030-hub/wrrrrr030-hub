'use strict';
const $ = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
const pressed = (selector, attr, value) => all(selector).forEach(button => button.setAttribute('aria-pressed', String(button.dataset[attr] === value)));
const repo = 'https://github.com/wrrrrr030-hub/wrrrrr030-hub/blob/main/docs/case-studies/';
const product = 'https://wrrrrr030-hub.github.io/ielts-';
function showProject() {
  const writing = location.hash === '#writing';
  const active = writing ? 'writing' : 'listening';
  for (const name of ['listening','writing']) {
    $(name).hidden = name !== active;
    if (name === active) $('nav-'+name).setAttribute('aria-current','page');
    else $('nav-'+name).removeAttribute('aria-current');
  }
  $('case-link').href = repo+active+'-lab.md';
  $('product-link').href = product+active+'-lab/';
}
window.addEventListener('hashchange',()=>{if(location.hash==='#writing'||location.hash==='#listening')showProject();});
showProject();

const evidence = Object.freeze({
  A: {segment:'s2', match:'organise ↔ arrange', reason:'“The revised plan made shifts easier to arrange” supports option A.'},
  B: {segment:'s3', match:'remain ↔ stay; activities ↔ workshops', reason:'“More visitors now stay for the afternoon workshops” supports option B. Different wording, same outcome.'}
});
function selectSegment(id) {
  pressed('[data-segment]','segment',id);
  all('.segment').forEach(segment => segment.classList.toggle('selected',segment.id===id));
}
function selectOption(option) {
  const item=evidence[option];
  pressed('[data-option]','option',option);
  selectSegment(item.segment);
  const label=document.createElement('p'); label.className='label'; label.textContent='Selected option '+option;
  const match=document.createElement('p'); const bold=document.createElement('strong'); bold.textContent=item.match; match.append(bold);
  const reason=document.createElement('p'); reason.textContent=item.reason;
  $('option-evidence').replaceChildren(label,match,reason);
}
all('[data-segment]').forEach(button=>button.addEventListener('click',()=>selectSegment(button.dataset.segment)));
all('[data-option]').forEach(button=>button.addEventListener('click',()=>selectOption(button.dataset.option)));
$('jump-evidence').addEventListener('click',()=>{$('option-evidence').focus();$('option-evidence').scrollIntoView({block:'center'});});
$('return-question').addEventListener('click',()=>{$('question-panel').focus();$('question-panel').scrollIntoView({block:'start'});});
const next = {paraphrase:'Next action: practise recognising “stay” and “remain” in a new context.',attention:'Next action: follow the contrast marker and trace both outcomes in order.',uncertain:'Next action: compare each option against the transcript; revisit the original audio if available.'};
all('[data-cause]').forEach(button=>button.addEventListener('click',()=>{const cause=button.dataset.cause; pressed('[data-cause]','cause',cause); $('next-action').textContent=next[cause];}));
$('reset-listen').addEventListener('click',()=>{selectOption('A');pressed('[data-cause]','cause','');$('next-action').textContent='Choose a cause to see a targeted next action.';$('deep-review').open=false;$('listen-note').value='';});

const entries=Object.freeze([
 {id:'points',category:'change',title:'Percentage-point change',expression:'fell by 13 percentage points',condition:'Both measured values are percentages. Subtract the values (19 − 6 = 13).',source:'Synthetic chart and illustrative revision, original Writing Lab demo-review fixture.',caution:'Do not confuse percentage-point change with relative percentage change.'},
 {id:'trend',category:'change',title:'Describe direction',expression:'fell from 19% to 6%',condition:'Two comparable values in chronological order; report direction and endpoints.',source:'Original synthetic chart; additional teaching example for this walkthrough.',caution:'Two values alone do not establish a steady trend.'},
 {id:'comparison',category:'compare',title:'Compare two values',expression:'the 2007 share was lower than in 1997',condition:'Compare the same measure and unit across two periods.',source:'Original synthetic chart; additional teaching example for this walkthrough.',caution:'Name a comparable measure; do not imply a cause.'}
]);
let category='all', selected='points'; const notebook=new Set();
function renderDetails() {
  const entry=entries.find(e=>e.id===selected);
  $('knowledge-title').textContent=entry?entry.title:'No matching expression';
  $('knowledge-detail').replaceChildren();
  if(entry) {
    [['Expression',entry.expression],['When to use it',entry.condition],['Source',entry.source],['Caution',entry.caution]].forEach(([label,value])=>{const p=document.createElement('p');const strong=document.createElement('strong');strong.textContent=label;p.append(strong,document.createTextNode(value));$('knowledge-detail').append(p);});
  }
  $('save-knowledge').disabled=!entry||notebook.has(entry.id);
  $('save-knowledge').textContent=entry&&notebook.has(entry.id)?'Kept in demo notebook':'Keep in demo notebook';
  $('saved-status').textContent=notebook.size?('Kept for this session: '+entries.filter(e=>notebook.has(e.id)).map(e=>e.title).join('; ')+'. Nothing is saved after refresh.'):'Nothing kept yet.';
}
function renderResults() {
  const query=$('knowledge-search').value.trim().toLowerCase();
  const results=entries.filter(e=>(category==='all'||e.category===category)&&[e.title,e.expression,e.condition,e.caution].join(' ').toLowerCase().includes(query));
  if(!results.some(e=>e.id===selected))selected=results[0]?.id||'';
  $('results').replaceChildren();
  results.forEach(entry=>{const button=document.createElement('button');button.className='flow';button.dataset.entry=entry.id;button.setAttribute('aria-pressed',String(entry.id===selected));const strong=document.createElement('strong');strong.textContent=entry.title;const small=document.createElement('small');small.textContent=entry.expression;button.append(strong,small);button.addEventListener('click',()=>{selected=entry.id;pressed('[data-entry]','entry',selected);renderDetails();});$('results').append(button);});
  $('result-count').textContent=results.length+' '+(results.length===1?'expression':'expressions')+(results.length?'':' · try changing the filter.');
  renderDetails();
}
function chooseCategory(value) {category=value;pressed('[data-category]','category',category);renderResults();}
all('[data-category]').forEach(button=>button.addEventListener('click',()=>chooseCategory(button.dataset.category)));
$('knowledge-search').addEventListener('input',renderResults);
$('inspect-change').addEventListener('click',()=>{let open=$('change-reason').hidden;$('change-reason').hidden=!open;$('inspect-change').setAttribute('aria-expanded',String(open));$('inspect-change').textContent=open?'Hide change rationale':'Inspect the change';});
$('find-expression').addEventListener('click',()=>{$('knowledge-search').value='percentage points';selected='points';chooseCategory('change');$('knowledge-search').focus();});
$('save-knowledge').addEventListener('click',()=>{if(selected){notebook.add(selected);renderDetails();}});
$('compare-rewrite').addEventListener('click',()=>{const draft=$('rewrite').value.trim();if(!draft){$('rewrite-status').textContent='Write a new sentence first.';$('rewrite-result').hidden=true;$('rewrite').focus();return;}$('new-draft').textContent=draft;$('rewrite-result').hidden=false;$('rewrite-status').textContent='Compare your wording and data with the original. No score is generated.';});
$('rewrite').addEventListener('input',()=>{$('rewrite-result').hidden=true;$('rewrite-status').textContent='';});
$('reset-write').addEventListener('click',()=>{notebook.clear();$('knowledge-search').value='';selected='points';chooseCategory('all');$('change-reason').hidden=true;$('inspect-change').setAttribute('aria-expanded','false');$('inspect-change').textContent='Inspect the change';$('rewrite').value='';$('new-draft').textContent='';$('rewrite-result').hidden=true;$('rewrite-status').textContent='';});
renderResults();
