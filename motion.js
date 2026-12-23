const poseRoot = '作品集IP形象/静态姿势/';
const motionReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const portrait = document.querySelector('.profile-visual');
const portraitImage = document.querySelector('#portrait-image');
const portraitToggle = document.querySelector('#portrait-toggle');

// The full-size portrait is only useful near the About section.
const portraitObserver=new IntersectionObserver(([entry],observer)=>{
  if(!entry.isIntersecting)return;
  observer.disconnect();
  if(!portraitImage.hasAttribute('src'))portraitImage.src=portraitImage.dataset.portrait;
},{rootMargin:'40px 0px'});
portraitObserver.observe(portrait);

portraitToggle.addEventListener('click',()=>{
  portraitObserver.disconnect();
  const turned = portrait.classList.toggle('is-turnaround');
  portraitImage.src = turned
    ? '作品集IP形象/exec-8e14200e-d4ca-4cc5-8f19-32472e3253fa.png'
    : poseRoot+'02_挥手欢迎.png';
  portraitImage.alt = turned ? '小意 IP 三视图' : '小意挥手欢迎';
  portraitToggle.innerHTML = turned ? '返回角色正面 <span>↗</span>' : '查看角色三视图 <span>↗</span>';
  portraitToggle.setAttribute('aria-pressed',String(turned));
});

const capabilities = [
  {label:'GENERATION',title:'让创意拥有形状',description:'围绕题材进行视觉设定、提示词设计、模型选择与多模型协同，精准控制画面风格，保持系列视觉一致。',tools:'可灵 / 即梦 / Seedance / Liblib',pose:'06_思考姿态.png'},
  {label:'COMMERCIAL VISUAL',title:'让卖点变成视觉语言',description:'提炼品牌与产品的核心卖点，用商业摄影、海报、电商主图、详情页及广告创意构成统一的视觉表达。',tools:'品牌 / 电商 / 创意广告',pose:'03_向左指引.png'},
  {label:'POST PRODUCTION',title:'从画面精修到成片',description:'运用 Photoshop、Adobe Illustrator、剪映完成画面精修、版式设计、剪辑合成与成片输出。',tools:'精修 / 版式 / 剪辑',pose:'05_举起相机.png'},
  {label:'WORKFLOW',title:'让创作经验持续复用',description:'整理有效的创作方法，沉淀可复用的 Skill，快速学习新工具并迁移到不同项目，与团队共同推进交付。',tools:'方法沉淀 / 跨团队协作',pose:'04_向右指引.png'}
];
const skillButtons = [...document.querySelectorAll('.skill-tab')];
function selectSkill(index) {
  const skill = capabilities[index];
  skillButtons.forEach((button,i)=>{
    button.classList.toggle('active',i===index);
    button.setAttribute('aria-selected',String(i===index));
    button.tabIndex = i===index ? 0 : -1;
  });
  document.querySelector('#skill-label').textContent = skill.label;
  document.querySelector('#skill-title').textContent = skill.title;
  document.querySelector('#skill-description').textContent = skill.description;
  document.querySelector('#skill-tools').textContent = skill.tools;
  const figure = document.querySelector('#skill-pose');
  figure.src = poseRoot+skill.pose;
  figure.alt = '小意 · '+skill.title;
  if(!motionReduced && typeof figure.animate==='function') figure.animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'ease-out'});
}
skillButtons.forEach((button,index)=>{
  button.addEventListener('click',()=>selectSkill(index));
  button.addEventListener('keydown',event=>{
    const offsets={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};
    if(!(event.key in offsets)) return;
    event.preventDefault();
    const next=(index+offsets[event.key]+skillButtons.length)%skillButtons.length;
    selectSkill(next);
    skillButtons[next].focus();
  });
});
selectSkill(0);

const guideDialog = document.querySelector('#guide-dialog');
const guideTitle = document.querySelector('#guide-title');
const guideMessage = document.querySelector('#guide-message');
const guidePose = document.querySelector('#guide-pose');
const guideAction = document.querySelector('#guide-action');
const guideVisual = document.querySelector('.guide-visual');
const guideResponse = document.querySelector('#guide-response');
const choiceButtons = [...document.querySelectorAll('[data-destination]')];
const guideHint = document.querySelector('#guide-hint');
let activeScene = 'top';
let guideTrigger;
let responseTimer;
let guidePlaybackGeneration=0;
const sceneMessages = {
  top:{title:'嘿，我是小意。',message:'欢迎来到戴钥的作品集！你想先看哪一类创作？',pose:'02_挥手欢迎.png',hint:'带你探索作品集'},
  about:{title:'认识戴钥之后，',message:'要不要跟我一起看看设计师把这些想法变成了哪些作品？',pose:'01_自然站立.png',hint:'认识我的经历'},
  works:{title:'找到感兴趣的作品了吗？',message:'我们可以继续看不同类型的作品，或者看看它们到底是怎么做出来的。',pose:'03_向左指引.png',hint:'帮你找到想看的作品'},
  workflow:{title:'每一步制作都有依据。',message:'想进入实际案例看看从制作到交付的过程吗？',pose:'06_思考姿态.png',hint:'一起看看制作流程'},
  skills:{title:'创意可以这样落地。',message:'想看对应的视觉作品，或者聊聊你自己的创意？',pose:'06_思考姿态.png',hint:'聊聊创作思路'},
  contact:{title:'期待与你一起创作。',message:'谢谢你来逛我的作品集。想继续看作品，或者和我联系，都可以告诉我。',pose:'07_挥手告别.png',hint:'欢迎继续交流'}
};
const destinations = {
  commercial:{response:'好呀！我带你进入品牌和电商视觉的世界。',pose:'04_向右指引.png',target:'work-track',filter:'commercial'},
  film:{response:'走，我们一起去看 AI 影像！',pose:'05_举起相机.png',target:'work-track',filter:'film'},
  about:{response:'当然，我来带你认识一下戴钥吧。',pose:'01_自然站立.png',target:'about'},
  workflow:{response:'好，我带你看看项目从需求到交付的全部过程。',pose:'06_思考姿态.png',target:'workflow'},
  contact:{response:'很期待听到你的想法。我们去联系区吧！',pose:'07_挥手告别.png',target:'contact'}
};
function setGuidePose(src,responding=false) {
  const generation=++guidePlaybackGeneration;
  guidePose.src=poseRoot+src;
  guideVisual.classList.remove('is-reacting');
  if(motionReduced){guidePose.hidden=false;guideAction.hidden=true;return;}
  const videoSource=responding?guideAction.dataset.point:guideAction.dataset.idle;
  guidePose.hidden=true;
  guideAction.hidden=false;
  if(guideAction.getAttribute('src')!==videoSource)guideAction.src=videoSource;
  guideAction.loop=!responding;
  const start=()=>{
    if(generation!==guidePlaybackGeneration || !guideDialog.open) return;
    guideAction.currentTime=responding ? .65 : 0;
    guideAction.play().catch(()=>{if(generation===guidePlaybackGeneration){guidePose.hidden=false;guideAction.hidden=true;}});
  };
  if(guideAction.readyState>=1)start();
  else guideAction.addEventListener('loadedmetadata',start,{once:true});
  void guideVisual.offsetWidth;
  guideVisual.classList.add('is-reacting');
}
guideAction.addEventListener('error',()=>{guidePose.hidden=false;guideAction.hidden=true;});
function openGuide(trigger) {
  guideTrigger=trigger;
  const scene=sceneMessages[activeScene];
  guideTitle.textContent=scene.title;
  guideMessage.textContent=scene.message;
  guideResponse.textContent='';
  choiceButtons.forEach(button=>{button.disabled=false;button.classList.remove('selected');});
  guideDialog.showModal();
  document.dispatchEvent(new Event('portfolio:modal'));
  document.body.classList.add('dialog-open');
  setGuidePose(scene.pose);
}
document.querySelectorAll('[data-open-guide]').forEach(button=>button.addEventListener('click',()=>openGuide(button)));
guideDialog.querySelector('.guide-close').addEventListener('click',()=>guideDialog.close());
guideDialog.addEventListener('close',()=>{
  clearTimeout(responseTimer);
  guidePlaybackGeneration++;
  guideAction.pause();
  document.dispatchEvent(new Event('portfolio:modal'));
  document.body.classList.remove('dialog-open');
  if(guideDialog.returnValue!=='navigate') guideTrigger?.focus({preventScroll:true});
  guideDialog.returnValue='';
});
guideDialog.addEventListener('click',event=>{
  if(event.target!==guideDialog)return;
  const rect=guideDialog.getBoundingClientRect();
  if(event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom) guideDialog.close();
});
choiceButtons.forEach(button=>button.addEventListener('click',()=>{
  const destination=destinations[button.dataset.destination];
  choiceButtons.forEach(choice=>{choice.disabled=true;choice.classList.toggle('selected',choice===button);});
  guideResponse.textContent=destination.response;
  setGuidePose(destination.pose,true);
  responseTimer=setTimeout(()=>{
    guideDialog.close('navigate');
    if(destination.filter) document.dispatchEvent(new CustomEvent('portfolio:filter',{detail:destination.filter}));
    const target=document.querySelector('#'+destination.target);
    window.requestAnimationFrame(()=>{
      target.scrollIntoView({behavior:motionReduced?'auto':'smooth',block:'start'});
    });
  },motionReduced?180:1800);
}));

const sections=[...document.querySelectorAll('main>section[id]')];
const navLinks=[...document.querySelectorAll('.site-header nav a')];
const hero=document.querySelector('.hero');
const heroVideo=document.querySelector('#hero-video');
const heroPlay=document.querySelector('#hero-play');
const heroMobile=matchMedia('(max-width: 600px) and (orientation: portrait)');
heroVideo.autoplay=!motionReduced;
let heroVisible=true;
let heroPaused=motionReduced;
function updateHeroPlayback(){
  if(heroVisible&&!heroPaused&&!document.hidden&&!document.querySelector('dialog[open]'))heroVideo.play().catch(()=>{heroPlay.textContent='▶';heroPlay.setAttribute('aria-label','播放首页视频');});
  else heroVideo.pause();
}
function selectHeroVideo(){
  const source=heroMobile.matches?heroVideo.dataset.mobile:heroVideo.dataset.desktop;
  if(heroVideo.getAttribute('src')!==source){heroVideo.poster='previews/hero-'+(heroMobile.matches?'tall':'wide')+'.webp';heroVideo.src=source;}
  updateHeroPlayback();
}
heroVideo.addEventListener('play',()=>{
  heroPlay.textContent='Ⅱ';
  heroPlay.setAttribute('aria-label','暂停首页视频');
});
heroVideo.addEventListener('pause',()=>{
  heroPlay.textContent='▶';
  heroPlay.setAttribute('aria-label','播放首页视频');
});
heroPlay.addEventListener('click',()=>{
  heroPaused=!heroVideo.paused;
  updateHeroPlayback();
});
if(heroMobile.addEventListener)heroMobile.addEventListener('change',selectHeroVideo);
else heroMobile.addListener(selectHeroVideo);
document.addEventListener('visibilitychange',updateHeroPlayback);
document.addEventListener('portfolio:modal',updateHeroPlayback);
const heroObserver=new IntersectionObserver(entries=>{
  heroVisible=entries[0].isIntersecting;
  updateHeroPlayback();
},{threshold:.2});
heroObserver.observe(hero);
selectHeroVideo();
let scrollFrame=false;
function syncScene(){
  scrollFrame=false;
  const anchor=window.innerHeight*.40;
  const section=sections.find(element=>{
    const bounds=element.getBoundingClientRect();
    return bounds.top<=anchor && bounds.bottom>anchor;
  });
  if(section && activeScene!==section.id){
    activeScene=section.id;
    guideHint.textContent=sceneMessages[activeScene].hint;
    navLinks.forEach(link=>link.setAttribute('aria-current',String(link.hash==='#'+section.id)));
  }
  if(!motionReduced){
    const amount=Math.min(window.scrollY,hero.offsetHeight)*.13;
    hero.style.setProperty('--hero-shift',amount+'px');
  }
}
window.addEventListener('scroll',()=>{
  if(!scrollFrame){scrollFrame=true;requestAnimationFrame(syncScene);}
},{passive:true});
syncScene();

if(!motionReduced && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    });
  },{threshold:.12});
  document.querySelectorAll('.about-layout,.works-heading,.project-index-head,.workflow-heading,.workflow-layout,.skills-layout,.contact-layout').forEach(element=>{
    element.classList.add('reveal');
    observer.observe(element);
  });
}








