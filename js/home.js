'use strict';
// 精選資料沿用既有案件，連到原始案例卡片。
const featured=$('featured-cases');if(featured){['c1','c3','c5'].forEach(id=>{const c=CASES.find(x=>x.id===id);featured.append(panel(add(el('div','case-visual'),visual(c.knowledge),el('small','','情境示意圖')),el('span','tag',c.kind),el('h3','',c.title),el('strong','case-loss',c.loss),el('p','',c.summary),link('閱讀事件時間軸 →','cases.html?type='+c.knowledge+'#'+c.id)));});}
