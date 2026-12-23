const opening = document.querySelector('#opening');
const sound = document.querySelector('#sound');
const play = document.querySelector('#play-toggle');
const videoProgress = document.querySelector('#video-progress');
const enter = document.querySelector('#enter-portfolio');
const openingMobile = matchMedia('(max-width: 600px) and (orientation: portrait)');
const reducedOpening = matchMedia('(prefers-reduced-motion: reduce)').matches;
opening.autoplay=!reducedOpening;
function selectOpeningVideo(){
  const source=openingMobile.matches?opening.dataset.mobile:opening.dataset.desktop;
  if(opening.getAttribute('src')!==source){opening.poster='previews/opening-'+(openingMobile.matches?'tall':'wide')+'.webp';opening.src=source;}
  if(!reducedOpening)opening.play().catch(()=>{play.textContent='▶';play.setAttribute('aria-label','播放开场视频');});
  else opening.pause();
}
if(openingMobile.addEventListener)openingMobile.addEventListener('change',selectOpeningVideo);
else openingMobile.addListener(selectOpeningVideo);
selectOpeningVideo();

sound.addEventListener('click', () => {
  opening.muted = !opening.muted;
  sound.setAttribute('aria-pressed', String(!opening.muted));
  sound.innerHTML = opening.muted ? '静音 <span>◖))</span>' : '有声 <span>◖))</span>';
});
play.addEventListener('click', () => {
  if (opening.paused) opening.play().catch(() => {});
  else opening.pause();
});
function updatePlay() {
  play.textContent = opening.paused ? '▶' : 'Ⅱ';
  play.setAttribute('aria-label', opening.paused ? '播放视频' : '暂停视频');
}
opening.addEventListener('play', updatePlay);
opening.addEventListener('pause', updatePlay);
opening.addEventListener('timeupdate', () => {
  if (Number.isFinite(opening.duration)) videoProgress.style.width = (opening.currentTime / opening.duration * 100) + '%';
});
enter.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  event.preventDefault();
  document.querySelector('.intro-stage').classList.add('is-leaving');
  setTimeout(() => { window.location.href = enter.href; }, 350);
});



