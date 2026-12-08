'use strict';
// 首頁精選案例：沿用原始公開案件，插圖僅供教育示意。
const featured=$('featured-cases');
if(featured){
  const covers={c1:'invest',c3:'shop',c5:'friend'};
  Object.keys(covers).forEach(id=>{
    const c=CASES.find(x=>x.id===id);
    if(!c)return;
    const cover=el('img','home-case-image');
    cover.src='assets/illustrations/scenarios/'+covers[id]+'.svg';
    cover.alt='';cover.width=640;cover.height=360;
    cover.loading='lazy';cover.decoding='async';
    const figure=add(el('div','home-case-cover'),cover,el('span','home-case-caption','教育情境示意圖'));
    const meta=add(el('div','home-case-meta'),el('span','tag',c.kind),el('span','home-case-source',c.publisher));
    const loss=add(el('div','home-case-amount'),el('span','','案件財損'),el('strong','case-loss',c.loss));
    const body=add(el('div','home-case-body'),meta,el('h3','home-case-title',c.title),loss,el('p','home-case-summary',c.summary));
    const a=link('閱讀事件時間軸','cases.html?type='+c.knowledge+'#'+c.id,'home-case-link');
    a.setAttribute('aria-label','閱讀事件時間軸：'+c.title);
    const arrow=el('span','home-case-arrow','→');arrow.setAttribute('aria-hidden','true');a.append(arrow);
    featured.append(add(el('article','panel home-case-card'),figure,body,a));
  });
}
