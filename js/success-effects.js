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
 // V2.6.8：風險狀態由資料決定；只有使用者當下操作才觸發。
 const info={check:['查證一下，更安心','先確認資訊來源，再決定下一步。','remind','<circle cx="20" cy="20" r="10"/><path d="m28 28 10 10"/>'],uncertain:['資訊還不夠','目前不必急著下結論，先補足資訊。','uncertain','<circle cx="24" cy="24" r="18"/><path d="M18 18a6 6 0 1 1 9 5c-3 2-3 4-3 5m0 5h.1"/>'],risk:['留意這個風險','先暫停操作，看看下方的防護建議。','warning','<path d="M24 6 44 40H4L24 6Z M24 17v11m0 6h.1"/>'],complete:['本次探索完成','整理選擇與防護觀念，帶回日常生活。','summary','<path d="M12 7h24v34H12z M18 16h12m-12 8h12m-12 8h8"/>'],practice:['本次複習完成','回顧防護觀念，按照自己的步調繼續探索。','encourage','<path d="M12 7h24v34H12z M18 24l5 5 9-10"/>']};
 function animate(node,kind='enter'){
  if(!node||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cls='sl-motion-'+kind;node.classList.remove(cls);void node.offsetWidth;node.classList.add(cls);
  window.setTimeout(()=>node.classList.remove(cls),720);
 }
 function notice(target,level,choice){
  if(!target||target.dataset.motionFeedback||!info[level])return;
  target.dataset.motionFeedback=level;const [heading,copy,pose,path]=info[level];
  const banner=document.createElement('div');banner.className='sl-state-banner sl-state-'+level;
  const icon=document.createElement('span');icon.className='sl-state-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
  const text=document.createElement('div');const title=document.createElement('strong');title.textContent=heading;const note=document.createElement('span');note.textContent=copy;text.append(title,note);banner.append(icon,text);
  if(!target.querySelector('.sl-mascot')){const im=document.createElement('img');im.src='assets/illustrations/mascot/'+pose+'.svg';im.alt='';im.width=250;im.height=240;im.addEventListener('error',()=>im.hidden=true,{once:true});banner.append(im);}
  target.prepend(banner);if(choice)choice.classList.add('sl-choice-'+level);animate(banner,level);animate(target.querySelector('.sl-mascot'),'mascot');
 }
 function fromReview(root){const feedback=root.querySelector('.feedback');if(!feedback)return;const picked=root.querySelector('.choice.picked');if(feedback.classList.contains('branch-safe'))play(feedback,picked);else notice(feedback,feedback.dataset.riskLevel||(feedback.classList.contains('branch-risk')?'risk':'check'),picked);}
 function complete(root,isPractice=false){const guide=root.querySelector('.sl-guide');if(guide)notice(guide.parentElement,isPractice?'practice':'complete');}
 function next(root){animate(root.querySelector('.sl-guide')||root.querySelector('.question-title'));animate(root.querySelector('.progress-bar'),'progress');}
 function reviewed(node){animate(node,'reviewed');}
 return {play,fromReview,notice,complete,next,animate,reviewed};
})();
