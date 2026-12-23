const workflowTabs=[...document.querySelectorAll('[data-flow]')];
const workflowSteps=document.querySelector('#workflow-steps');
const workflowIntro=document.querySelector('#workflow-intro');
const workflowNumber=document.querySelector('#workflow-number');
const workflowTitle=document.querySelector('#workflow-title');
const workflowAction=document.querySelector('#workflow-action');
const workflowOutput=document.querySelector('#workflow-output');
const workflowEvidence=document.querySelector('#workflow-evidence');
const workflowCase=document.querySelector('#workflow-case');
const workflowPrev=document.querySelector('#workflow-prev');
const workflowNext=document.querySelector('#workflow-next');
let flowKey='unified';
let stepIndex=0;
function selectStage(index){
  const stages=framework.tracks[flowKey].stages;
  stepIndex=Math.min(stages.length-1,Math.max(0,index));
  const step=stages[stepIndex];
  workflowNumber.textContent='STAGE '+String(stepIndex+1).padStart(2,'0')+' / '+String(stages.length).padStart(2,'0');
  workflowTitle.textContent=step.title;
  workflowAction.textContent=step.action;
  workflowOutput.textContent=step.output;
  workflowEvidence.textContent=step.evidence;
  workflowCase.hidden=!step.caseId;
  workflowCase.dataset.caseId=step.caseId||'';
  workflowPrev.disabled=stepIndex===0;
  workflowNext.disabled=stepIndex===stages.length-1;
  for(const [i,button] of [...workflowSteps.children].entries()){
    button.classList.toggle('active',i===stepIndex);
    button.setAttribute('aria-pressed',String(i===stepIndex));
  }
}
function selectTrack(key){
  flowKey=key;
  const track=framework.tracks[key];
  workflowIntro.textContent=track.intro;
  workflowTabs.forEach(tab=>{
    const active=tab.dataset.flow===key;
    tab.classList.toggle('active',active);
    tab.setAttribute('aria-selected',String(active));
    tab.tabIndex=active?0:-1;
  });
  workflowSteps.replaceChildren();
  track.stages.forEach((stage,index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='workflow-step';
    const number=document.createElement('span');
    number.textContent=String(index+1).padStart(2,'0');
    const title=document.createElement('strong');
    title.textContent=stage.title;
    button.append(number,title);
    button.addEventListener('click',()=>selectStage(index));
    workflowSteps.append(button);
  });
  selectStage(0);
}
workflowTabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>selectTrack(tab.dataset.flow));
  tab.addEventListener('keydown',event=>{
    if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
    event.preventDefault();
    const next=(index+(event.key==='ArrowRight'?1:-1)+workflowTabs.length)%workflowTabs.length;
    selectTrack(workflowTabs[next].dataset.flow);
    workflowTabs[next].focus();
  });
});
workflowPrev.addEventListener('click',()=>selectStage(stepIndex-1));
workflowNext.addEventListener('click',()=>selectStage(stepIndex+1));
function viewFrameworkCase(id,trigger){
  if(id)document.dispatchEvent(new CustomEvent('portfolio:open-case',{detail:{id,trigger}}));
}
workflowCase.addEventListener('click',()=>viewFrameworkCase(workflowCase.dataset.caseId,workflowCase));
for(const asset of framework.assets){
  const article=document.createElement('article');
  const label=document.createElement('span');
  label.className='mono';
  label.textContent=asset.example;
  const title=document.createElement('h4');
  title.textContent=asset.title;
  const description=document.createElement('p');
  description.textContent=asset.description;
  const button=document.createElement('button');
  button.className='text-link';
  button.type='button';
  button.textContent='查看实际案例 ↗';
  button.addEventListener('click',()=>viewFrameworkCase(asset.caseId,button));
  article.append(label,title,description,button);
  document.querySelector('#workflow-assets').append(article);
}
framework.skillStructure.forEach(label=>{
  const item=document.createElement('li');
  item.textContent=label;
  document.querySelector('#skill-structure').append(item);
});
selectTrack('unified');
