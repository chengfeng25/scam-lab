'use strict';
// 動畫僅為視覺層；未支援動畫的瀏覽器仍可閱讀所有原始資料。
(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const seen=new WeakSet();
  const format=(n,decimals)=>n.toLocaleString('zh-TW',{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
  function count(node){
    if(reduced.matches)return;
    const target=Number(node.dataset.counter);if(!Number.isFinite(target))return;
    const original=node.textContent, decimals=(node.dataset.counter.split('.')[1]||'').length;
    const start=performance.now();
    function frame(now){const t=Math.min((now-start)/850,1);if(reduced.matches||t===1){node.textContent=original;return;}
      node.textContent=(node.dataset.prefix||'')+format(target*(1-Math.pow(1-t,3)),decimals)+(node.dataset.suffix||'');requestAnimationFrame(frame);}
    requestAnimationFrame(frame);
  }
  function show(node){if(reduced.matches)return;if(node.matches('[data-counter]'))count(node);else if(node.matches('.bar-row'))node.classList.add('chart-enter');else node.classList.add('reveal-visible');}
  const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){observer.unobserve(e.target);show(e.target);}});},{threshold:.12}):null;
  function register(root){const selector='.tile, .metric, .content-grid > .panel, .bar-row, [data-counter]';const items=[...(root.matches?.(selector)?[root]:[]),...root.querySelectorAll(selector)];items.forEach(n=>{if(seen.has(n))return;seen.add(n);if(observer&&!reduced.matches)observer.observe(n);});}
  register(document);
  // 搜尋、篩選或情境更新後插入的卡片也會得到動畫，不重複觀察同一節點。
  new MutationObserver(entries=>entries.forEach(e=>e.addedNodes.forEach(n=>{if(n.nodeType===1)register(n);}))).observe(document.body,{childList:true,subtree:true});
  const header=document.querySelector('.site-header');const onScroll=()=>header?.classList.toggle('scrolled',scrollY>12);window.addEventListener('scroll',onScroll,{passive:true});onScroll();
})();
