const projectThemes = {
  volt:['#273641','#171c22'],beauty:['#674f4e','#2b2021'],velune:['#786143','#30261d'],foldtrail:['#475642','#232a22'],
  banchao:['#504032','#241d18'],yuefei:['#474b43','#232620'],mitian:['#3a3d54','#1d1c2a'],pet:['#605443','#28231c']
};
const track = document.querySelector('#work-track');
const stage = document.querySelector('#work-stage');
const stageMedia = document.querySelector('#stage-media');
const stageInfo = document.querySelector('.stage-info');
const stageVisual = document.querySelector('#stage-visual');
const count = document.querySelector('#project-count');
const steps = document.querySelector('#project-steps');
const progress = document.querySelector('#stage-progress');
const previous = document.querySelector('#previous-project');
const next = document.querySelector('#next-project');
const visualIndex = document.querySelector('#visual-index');
const stagePlay = document.querySelector('#stage-play');
const nextPreview = document.querySelector('#stage-next-preview');
const nextPreviewMedia = document.querySelector('#next-preview-media');
const nextPreviewTitle = document.querySelector('#next-preview-title');
const detail = document.querySelector('#detail');
const gallery = document.querySelector('#gallery');
const caseFeature = document.querySelector('#case-feature');
const caseVideoSwitcher = document.querySelector('#case-video-switcher');
const caseGalleryHeading = document.querySelector('.case-gallery-heading');
const caseStory = document.querySelector('#case-story');
const filterButtons = [...document.querySelectorAll('.filter button')];
const stickyStage = matchMedia('(min-width: 900px) and (min-height: 500px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let filtered = [...projects];
let active = 0;
let currentProject;
let visuals = [];
let visual = 0;
let lastTrigger;
let framePending = false;
let previewProject;
let commercialOverview=false;
let overviewLockUntil=0;
let stageVisible = false;
const visibleTiles = new Set();
let preferredTile;

// Stills come from the original clips. Defer offscreen thumbnails and MP4 requests separately.
const clipPosters={
  "作品集/AI漫剧/宠物沟通师/01宠物-一改.mp4": "previews/clip-03.webp",
  "作品集/AI漫剧/宠物沟通师/08二改-宠物 (1).mp4": "previews/clip-04.webp",
  "作品集/AI漫剧/岳飞传/01.mp4": "previews/clip-05.webp",
  "作品集/AI漫剧/岳飞传/12月22日 (1).mp4": "previews/clip-06.webp",
  "作品集/AI漫剧/弥天记/2im无水印.mp4": "previews/clip-07.webp",
  "作品集/AI漫剧/弥天记/弥天有片尾.mp4": "previews/clip-08.webp",
  "作品集/AI漫剧/弥天记/弥天预告无水印.mp4": "previews/clip-09.webp",
  "作品集/AI漫剧/班超传/34班超-二改.mp4": "previews/clip-10.webp",
  "作品集/AI漫剧/班超传/39 (1) (1).mp4": "previews/clip-11.webp",
  "作品集/AI漫剧/班超传/45 (1).mp4": "previews/clip-12.webp",
  "作品集/户外(亚马逊平台）/高级CGI产品展示/《机械之美》视频方案.mp4": "previews/clip-13.webp",
  "作品集/户外(亚马逊平台）/高级CGI产品展示/FOLDTRAIL推车广告视频方案.mp4": "previews/clip-14.webp",
  "作品集/护手霜/创意产品广告/12秒巴黎古典公寓美妆广告视频生成提示词 (1).mp4": "previews/clip-15.webp",
  "作品集/护手霜/创意产品广告/2bbaebe5-a073-4e9c-85f8-8f2529e6266f.mp4": "previews/clip-16.webp",
  "作品集/美妆/品牌视觉/30c1ee837b22ea8211db873dbc95b353_raw.mp4": "previews/clip-17.webp",
  "作品集/美妆/品牌视觉/59b6237d-50c6-4edc-a140-e8fdb8b45700.mp4": "previews/clip-18.webp",
  "作品集/美妆/品牌视觉/5b372f786dd5c25e020b3ecef99238c2_raw.mp4": "previews/clip-19.webp",
  "作品集/运动鞋/创意广告/《城市由你定义》.mp4": "previews/clip-20.webp",
  "作品集/运动鞋/创意广告/1009c8b6-7b77-468d-b3b4-d4e90c909392.mp4": "previews/clip-21.webp",
  "作品集/运动鞋/创意广告/61128265-1a63-4818-820a-80925f70219a.mp4": "previews/clip-22.webp",
  "作品集/运动鞋/创意广告/VOLT DISTRICT运动鞋广告视频方案.mp4": "previews/clip-23.webp",
  "网站素材/商业视觉精选.mp4": "previews/clip-25.webp"
};
const posterObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    const v=entry.target;
    if(!v.poster&&v.dataset.poster)v.poster=v.dataset.poster;
    posterObserver.unobserve(v);
  }
},{rootMargin:'300px 0px'});
function releasePreview(video){
  if(!video)return;
  posterObserver.unobserve(video);
  video.pause();
  if(video.hasAttribute('src')){video.removeAttribute('src');video.load();}
}
function attachPreview(video){
  if(!video.hasAttribute('src')&&video.dataset.src)video.src=video.dataset.src;
}
function makeVideo(src,title,mode) {
  const video = document.createElement('video');
  video.playsInline = true;
  video.setAttribute('playsinline','');
  video.setAttribute('aria-label',title);
  if(mode==='gallery' || mode==='feature'){
    if(clipPosters[src])video.poster=clipPosters[src];
    video.src = src;
    video.controls = true;
    video.preload = mode==='feature'?'metadata':'none';
    return video;
  }
  video.defaultMuted = true;
  video.muted = true;
  video.setAttribute('muted','');
  video.loop = true;
  video.preload='none';
  video.dataset.src=src;
  if(clipPosters[src]){
    video.dataset.poster=clipPosters[src];
    posterObserver.observe(video);
  }
  video.addEventListener('loadedmetadata',()=>{
    if(Number.isFinite(video.duration) && video.duration>1) video.currentTime=Math.min(.35,video.duration/4);
  },{once:true});
  video.addEventListener('timeupdate',()=>{
    if(Number.isFinite(video.duration) && video.duration>25 && video.currentTime>9.5) video.currentTime=.35;
  });
  return video;
}

function createMedia(file,mode='gallery') {
  if(file.type==='video') return makeVideo(file.src,file.name,mode);
  const img = document.createElement('img');

  img.alt=file.name;
  img.decoding='async';
  img.loading='lazy';
  img.src=file.src;
  return img;
}

function setPreview(video,play) {
  if(!video) return;
  if(play && !reducedMotion && !document.hidden && !detail.open && !document.querySelector('#guide-dialog').open) {
    attachPreview(video);
    if(video.paused)video.play().catch(()=>{if(video.parentElement===stageMedia)stagePlay.hidden=false;});
  } else video.pause();
}

function syncVideos() {
  setPreview(stageMedia.querySelector('video'),stageVisible);
  setPreview(nextPreviewMedia.querySelector('video'),stageVisible&&!nextPreview.hidden&&stickyStage.matches);
  const ordered=[...visibleTiles].sort((a,b)=>{
    if(a===preferredTile)return -1;
    if(b===preferredTile)return 1;
    const anchor=window.innerHeight/2;
    return Math.abs(a.getBoundingClientRect().top-anchor)-Math.abs(b.getBoundingClientRect().top-anchor);
  });
  const limited=navigator.connection?.saveData || /(^|-)2g$|3g/.test(navigator.connection?.effectiveType||'');
  const limit=limited||window.innerWidth<900?1:2;
  for (const [index,video] of ordered.entries()) setPreview(video,index<limit);
}

const stageObserver=new IntersectionObserver(entries=>{
  stageVisible=entries[0].isIntersecting;
  syncVideos();
},{threshold:.25});
stageObserver.observe(stageVisual);
const tileObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    const video=entry.target;
    if(entry.isIntersecting){
      visibleTiles.add(video);
    }else{
      visibleTiles.delete(video);
      video.pause();
    }
  });
  syncVideos();
},{threshold:.32});
document.addEventListener('visibilitychange',syncVideos);
document.addEventListener('portfolio:modal',syncVideos);

function animate(element,name) {
  element.classList.remove(name);
  if(!reducedMotion){void element.offsetWidth;element.classList.add(name);}
}

function renderVisual() {
  const item=visuals[visual];
  const old=stageMedia.querySelector('video');
  releasePreview(old);
    const video=createMedia(item,'stage');
  stagePlay.hidden=false;
  video.addEventListener('playing',()=>{stagePlay.hidden=true;});
  video.addEventListener('pause',()=>{if(stageVisible)stagePlay.hidden=false;});
  stageMedia.replaceChildren(video);
  visualIndex.textContent=String(visual+1).padStart(2,'0')+' / '+String(visuals.length).padStart(2,'0')+' · 切换视频 ↗';
  visualIndex.setAttribute('aria-label','切换当前项目的视频');
  visualIndex.disabled=visuals.length<2;
  animate(stageMedia,'is-changing');
  syncVideos();
}

function syncStepVisibility(button) {
  if(!button) return;
  const outer=steps.getBoundingClientRect(), inner=button.getBoundingClientRect();
  if(inner.right>outer.right) steps.scrollLeft+=inner.right-outer.right;
  else if(inner.left<outer.left) steps.scrollLeft-=outer.left-inner.left;
}
function renderProject(index) {
  commercialOverview=false;
  document.querySelector('#open-case').innerHTML='查看完整案例 <span>↗</span>';
  active=Math.max(0,Math.min(index,filtered.length-1));
  const project=filtered[active];
  if(!project)return;
  const changing=currentProject!==project;
  currentProject=project;
  if(changing){
    const [tone,toneDark]=projectThemes[project.id] || ['#363f35','#202720'];
    stageVisual.style.setProperty('--tone',tone);
    stageVisual.style.setProperty('--toneDark',toneDark);
    document.querySelector('#project-category').textContent=project.category==='film'?'AI FILM / 漫剧':'COMMERCIAL VISUAL / 电商';
    document.querySelector('#project-title').textContent=project.title;
    document.querySelector('#project-subtitle').textContent=project.subtitle;
    document.querySelector('#project-summary').textContent=project.production.goal;
    visuals=project.previewVideos;
    visual=0;
    renderVisual();
    animate(stageInfo,'is-changing');
  }
  count.textContent=String(active+1).padStart(2,'0')+' / '+String(filtered.length).padStart(2,'0');
  progress.style.width=((active+1)/filtered.length*100)+'%';
  previous.disabled=active===0;
  next.disabled=active===filtered.length-1;
  const upcoming=filtered[active+1];
  nextPreview.hidden=!upcoming;
  stageVisual.classList.toggle('has-next',Boolean(upcoming));
  if(upcoming && previewProject!==upcoming){
    releasePreview(nextPreviewMedia.querySelector('video'));
    previewProject=upcoming;
    nextPreview.style.setProperty('--peek-tone',(projectThemes[upcoming.id]||['#34392d'])[0]);
    nextPreviewTitle.textContent=upcoming.title;
    nextPreviewMedia.replaceChildren(createMedia(upcoming.previewVideos[0],'peek'));
  }else if(!upcoming && previewProject){
    previewProject=null;
    releasePreview(nextPreviewMedia.querySelector('video'));
    nextPreviewMedia.replaceChildren();
  }
  for(const button of steps.querySelectorAll('button')){
    const selected=Number(button.dataset.index)===active;
    button.classList.toggle('selected',selected);
    button.setAttribute('aria-pressed',String(selected));
    if(selected) syncStepVisibility(button);
  }
  syncVideos();
}
function renderCommercialOverview(){
  commercialOverview=true;
  overviewLockUntil=Date.now()+1000;
  currentProject=null;
  active=0;
  visuals=[{src:stageMedia.dataset.commercialReel,name:'商业视觉精选｜户外 · 唇釉 · 护手霜 · 运动鞋',type:'video'}];
  visual=0;
  stageVisual.style.setProperty('--tone','#343e2c');
  stageVisual.style.setProperty('--toneDark','#20261a');
  document.querySelector('#project-category').textContent='COMMERCIAL VISUAL / 四个品牌精选';
  document.querySelector('#project-title').textContent='商业视觉精选';
  document.querySelector('#project-subtitle').textContent='户外 / 口唇釉 / 护手霜 / 运动鞋';
  document.querySelector('#project-summary').textContent='四个品牌各选一段创意广告，集中展示不同产品、场景和视觉调性的动态成果。选择下方项目可查看完整案例及全部广告视频。';
  renderVisual();
  visualIndex.textContent='四品牌精选 · 16秒';
  visualIndex.disabled=true;
  document.querySelector('#open-case').innerHTML='浏览四个项目 <span>↗</span>';
  count.textContent='总览 / 04';
  progress.style.width='0%';
  previous.disabled=true;next.disabled=false;
  for(const button of steps.querySelectorAll('button')){
    button.classList.remove('selected');button.setAttribute('aria-pressed','false');
  }
  const upcoming=filtered[0];
  previewProject=upcoming;
  nextPreview.hidden=false;
  stageVisual.classList.add('has-next');
  nextPreview.style.setProperty('--peek-tone',(projectThemes[upcoming.id]||['#34392d'])[0]);
  nextPreviewTitle.textContent=upcoming.title;
  nextPreviewMedia.replaceChildren(createMedia(upcoming.previewVideos[0],'peek'));
  syncVideos();
}
function getScrollSpace(){return Math.max(0,track.offsetHeight-stage.offsetHeight);}
function trackHeaderHeight(){return document.querySelector('.site-header').offsetHeight;}
function goTo(index,scroll=true){
  renderProject(index);
  if(scroll && stickyStage.matches && getScrollSpace()>0){
    const origin=window.scrollY+track.getBoundingClientRect().top-trackHeaderHeight();
    window.scrollTo({top:origin+getScrollSpace()*active/Math.max(1,filtered.length-1),behavior:'auto'});
  }
}
function applyFilter(category,scroll=false){
  filtered=projects.filter(project=>category==='all'||project.category===category);
  if(category==='commercial'){const order=['foldtrail','beauty','velune','volt'];filtered.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));}
  if(!filtered.length) filtered=[...projects];
  filterButtons.forEach(button=>{
    const selected=button.dataset.filter===category;
    button.classList.toggle('active',selected);
    button.setAttribute('aria-pressed',String(selected));
  });
  track.style.setProperty('--stages',filtered.length);
  steps.replaceChildren();
  filtered.forEach((project,index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.dataset.index=String(index);
    button.textContent=String(index+1).padStart(2,'0');
    button.setAttribute('aria-label','查看 '+project.title);
    button.addEventListener('click',()=>goTo(index));
    steps.append(button);
  });
  goTo(0,scroll);
  if(category==='commercial')renderCommercialOverview();
}
function syncScroll(){
  framePending=false;
  if(!stickyStage.matches || filtered.length<2)return;
  const rect=track.getBoundingClientRect(), header=trackHeaderHeight(), space=getScrollSpace();
  if(rect.top>header||rect.bottom<header||space<=0)return;
  const fraction=Math.min(1,Math.max(0,(header-rect.top)/space));
  const index=Math.round(fraction*(filtered.length-1));
  if(commercialOverview){if(Date.now()>overviewLockUntil&&fraction>.08)renderProject(index);}
  else if(index!==active)renderProject(index);
}
window.addEventListener('scroll',()=>{
  if(!framePending){framePending=true;requestAnimationFrame(syncScroll);}
},{passive:true});
window.addEventListener('resize',()=>{requestAnimationFrame(syncScroll);syncVideos();});
previous.addEventListener('click',()=>goTo(active-1));
next.addEventListener('click',()=>goTo(commercialOverview?0:active+1));
nextPreview.addEventListener('click',()=>goTo(commercialOverview?0:active+1));
stagePlay.addEventListener('click',()=>{const v=stageMedia.querySelector('video');if(v){attachPreview(v);v.play().catch(()=>{});}});
let dragStart;
stageMedia.addEventListener('pointerdown',event=>{
  if(event.button!==0)return;
  dragStart={x:event.clientX,y:event.clientY,id:event.pointerId};
  if(stageMedia.setPointerCapture)stageMedia.setPointerCapture(event.pointerId);
});
stageMedia.addEventListener('pointerup',event=>{
  if(!dragStart||dragStart.id!==event.pointerId)return;
  const dx=event.clientX-dragStart.x,dy=event.clientY-dragStart.y;
  dragStart=null;
  if(Math.abs(dx)>=65&&Math.abs(dx)>=Math.abs(dy)*1.3)goTo(commercialOverview?0:active+(dx<0?1:-1));
});
stageMedia.addEventListener('pointercancel',()=>{dragStart=null;});
visualIndex.addEventListener('click',()=>{visual=(visual+1)%visuals.length;renderVisual();});
stage.addEventListener('keydown',event=>{
  if(event.target!==stageVisual&&event.target!==stage)return;
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
    event.preventDefault();goTo(commercialOverview?0:active+(event.key==='ArrowRight'?1:-1));
  }
});
filterButtons.forEach(button=>button.addEventListener('click',()=>applyFilter(button.dataset.filter,true)));
document.addEventListener('portfolio:filter',event=>applyFilter(event.detail,false));
applyFilter('all');

function textElement(element,text,className){
  const node=document.createElement(element);
  if(className)node.className=className;
  node.textContent=text;
  return node;
}
function renderCaseStory(production){
  const overview=document.createElement('div');
  overview.className='case-overview';
  for(const [label,text] of [['项目目标',production.goal],['个人职责',production.role]]){
    const article=document.createElement('article');
    article.append(textElement('h3',label),textElement('p',text));
    overview.append(article);
  }
  const heading=textElement('h3','制作过程','case-heading');
  const list=document.createElement('ol');
  list.className='case-steps';
  for(const [index,[title,description]] of production.steps.entries()){
    const item=document.createElement('li');
    item.append(textElement('span',String(index+1).padStart(2,'0'),'mono'),textElement('h4',title),textElement('p',description));
    list.append(item);
  }
  const results=document.createElement('div');
  results.className='case-results';
  const delivery=document.createElement('article');
  const chips=document.createElement('ul');
  production.deliverables.forEach(item=>chips.append(textElement('li',item)));
  delivery.append(textElement('h3','实际交付'),chips);
  const reuse=document.createElement('article');
  reuse.append(textElement('h3','复盘与可复用资产'),textElement('p',production.reuse));
  results.append(delivery,reuse);
  caseStory.replaceChildren(overview,heading,list,results);
}

let caseVideos=[];
let caseVideoIndex=0;
function caseVideoLabel(project,item,index){
  if(/^[a-f0-9]{8}-|^[a-f0-9]{24,}/i.test(item.name)){
    return (project.id==='beauty'?'品牌视觉':'创意广告')+' '+String(index+1).padStart(2,'0');
  }
  return item.name.replace(/视频方案$/,'').replace(/_raw$/,'');
}
function renderCaseVideoSwitcher(project){
  caseVideos=project.previewVideos;
  caseVideoIndex=0;
  const header=document.createElement('div');
  header.className='case-video-bar';
  header.append(textElement('h3',project.category==='film'?'项目成片与版本':'广告与创意视频'));
  const counter=textElement('span','','mono');
  header.append(counter);
  const tabs=document.createElement('div');
  tabs.className='case-video-tabs';
  const controls=document.createElement('div');
  controls.className='case-video-controls';
  const prev=textElement('button','←');
  prev.type='button';prev.setAttribute('aria-label','上一个视频');
  const nextVideo=textElement('button','→');
  nextVideo.type='button';nextVideo.setAttribute('aria-label','下一个视频');
  controls.append(prev,nextVideo);
  function select(index,autoplay=false){
    caseVideoIndex=Math.max(0,Math.min(index,caseVideos.length-1));
    releasePreview(caseFeature.querySelector('video'));
    const player=createMedia(caseVideos[caseVideoIndex],'feature');
    caseFeature.replaceChildren(player);
    if(autoplay)player.play().catch(()=>{});
    counter.textContent=String(caseVideoIndex+1).padStart(2,'0')+' / '+String(caseVideos.length).padStart(2,'0');
    prev.disabled=caseVideoIndex===0;nextVideo.disabled=caseVideoIndex===caseVideos.length-1;
    for(const [i,button] of [...tabs.children].entries()){
      button.classList.toggle('active',i===caseVideoIndex);
      button.setAttribute('aria-pressed',String(i===caseVideoIndex));
    }
  }
  caseVideos.forEach((item,index)=>{
    const button=textElement('button',caseVideoLabel(project,item,index));
    button.type='button';
    button.addEventListener('click',()=>select(index,true));
    tabs.append(button);
  });
  prev.addEventListener('click',()=>select(caseVideoIndex-1,true));
  nextVideo.addEventListener('click',()=>select(caseVideoIndex+1,true));
  caseVideoSwitcher.replaceChildren(header,tabs,controls);
  select(0);
}
function openCase(project,trigger) {
  if(!project)return;
  lastTrigger=trigger;
  document.querySelector('#detail-title').textContent=project.title;
  document.querySelector('#detail-type').textContent=project.subtitle;
  document.querySelector('#detail-desc').textContent=project.description;
  renderCaseVideoSwitcher(project);
  renderCaseStory(project.production);
  gallery.replaceChildren();
  for(const group of project.groups){
    const files=group.files.filter(file=>file.type!=='video');
    if(!files.length)continue;
    const heading=textElement('h3',group.title);
    const grid=document.createElement('div');
    grid.className='gallery-group';
    for(const file of files){
      const figure=document.createElement('figure');
      if(file.tall)figure.classList.add('tall');
      figure.append(createMedia(file),textElement('figcaption',file.name));
      grid.append(figure);
    }
    gallery.append(heading,grid);
  }
  caseGalleryHeading.hidden=gallery.children.length===0;
  detail.showModal();
  document.body.classList.add('dialog-open');
  detail.scrollTop=0;
  document.dispatchEvent(new Event('portfolio:modal'));
}
const caseButton=document.querySelector('#open-case');
const stageButton=document.querySelector('#stage-open');
caseButton.addEventListener('click',()=>{if(commercialOverview)goTo(0);else openCase(currentProject,caseButton);});
stageButton.addEventListener('click',()=>{if(commercialOverview)goTo(0);else openCase(currentProject,stageButton);});
document.addEventListener('portfolio:open-case',event=>openCase(projects.find(project=>project.id===event.detail.id),event.detail.trigger));
detail.querySelector('.close-detail').addEventListener('click',()=>detail.close());
detail.addEventListener('close',()=>{
  // A queued close event can arrive after another project has already opened.
  if(detail.open)return;
  releasePreview(caseFeature.querySelector('video'));
  caseFeature.replaceChildren();
  caseVideoSwitcher.replaceChildren();
  caseStory.replaceChildren();
  gallery.replaceChildren();
  document.body.classList.remove('dialog-open');
  lastTrigger?.focus({preventScroll:true});
  document.dispatchEvent(new Event('portfolio:modal'));
});
detail.addEventListener('click',event=>{
  if(event.target!==detail)return;
  const rect=detail.getBoundingClientRect();
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)detail.close();
});

const projectGrid=document.querySelector('#project-grid');
for(const project of projects){
  const tile=document.createElement('button');
  tile.type='button';
  tile.className='project-tile';
  tile.setAttribute('aria-label','查看 '+project.title+' 完整案例');
  tile.style.setProperty('--tile-tone',(projectThemes[project.id]||['#34392d'])[0]);
  const cover=document.createElement('div');
  cover.className='tile-image';
  const video=createMedia(project.previewVideos[0],'tile');
  cover.append(video);
  const info=document.createElement('div');
  info.className='tile-info';
  info.append(textElement('strong',project.title),textElement('span','↗'));
  tile.append(cover,info);
    tile.addEventListener('click',()=>openCase(project,tile));
  tile.addEventListener('pointerenter',()=>{preferredTile=video;syncVideos();});
  tile.addEventListener('pointerleave',()=>{if(preferredTile===video)preferredTile=null;syncVideos();});
  tile.addEventListener('focus',()=>{preferredTile=video;syncVideos();});
  tile.addEventListener('blur',()=>{if(preferredTile===video)preferredTile=null;syncVideos();});
  tileObserver.observe(video);
  projectGrid.append(tile);
}

document.querySelector('#copy-wechat').addEventListener('click',async()=>{
  const status=document.querySelector('#copy-status');
  try{await navigator.clipboard.writeText('DY15555151272');status.textContent='微信号已复制';}
  catch{status.textContent='微信号：DY15555151272（可长按或选中复制）';}
});







