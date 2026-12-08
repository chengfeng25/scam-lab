'use strict';
// 只在使用者剛選擇較安全的行動時觸發，不會在重新整理或查看紀錄時重播。
const SuccessEffects=(()=>{
 function play(feedback,selectedChoice){
  if(!feedback||feedback.dataset.safeCelebrated)return;
  feedback.dataset.safeCelebrated='true';
  const banner=document.createElement('div');banner.className='sl-success-banner';
  const badge=document.createElement('span');badge.className='sl-success-badge';badge.setAttribute('aria-hidden','true');
  badge.innerHTML='<svg viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="21" stroke="currentColor" stroke-width="2"/><path d="m14 24 7 7 14-15" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const copy=document.createElement('div');const title=document.createElement('strong');title.textContent='判斷得宜！';const note=document.createElement('span');note.textContent='這個做法有助於降低風險。';copy.append(title,note);banner.append(badge,copy);
  if(!feedback.querySelector('.sl-mascot')){const im=document.createElement('img');im.className='sl-success-mascot';im.src='assets/illustrations/mascot/affirm.svg';im.alt='';im.width=250;im.height=240;im.addEventListener('error',()=>im.hidden=true,{once:true});banner.append(im);}
  feedback.prepend(banner);
  if(selectedChoice)selectedChoice.classList.add('sl-safe-chosen');
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  feedback.classList.add('sl-safe-celebrate');
  // 粒子限制在回饋區內，不遮住題目、解析或操作按鈕。
  const burst=document.createElement('span');burst.className='sl-success-particles';burst.setAttribute('aria-hidden','true');
  for(let i=0;i<12;i++){const particle=document.createElement('i');const a=(i/12)*Math.PI*2;const d=i%2?42:59;particle.style.setProperty('--dx',`${Math.round(Math.cos(a)*d)}px`);particle.style.setProperty('--dy',`${Math.round(Math.sin(a)*d)}px`);particle.style.setProperty('--rot',`${i*35+90}deg`);particle.style.setProperty('--particle', ['#168262','#72e7b4','#e8b957','#6ca8c7'][i%4]);burst.append(particle);}
  badge.append(burst);window.setTimeout(()=>{burst.remove();feedback.classList.remove('sl-safe-celebrate');},800);
 }
 function fromReview(root){const feedback=root.querySelector('.feedback.branch-safe');if(feedback)play(feedback,root.querySelector('.choice.picked'));}
 return {play,fromReview};
})();
