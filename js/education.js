'use strict';
const FORMAT_NAMES={chat:'聊天對話',notice:'訊息判斷',compare:'資訊比較',decision:'防護決策',warning:'警訊辨識',after:'事件後續處理'};
const LEVEL_NAMES={safe:'較安全的處理方式',check:'有助降低風險，但仍需查證',uncertain:'目前資訊不足',risk:'可能存在風險'};
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
// 同一次體驗選項順序固定，回饋依原資料 ID，不依顯示位置。
function orderFor(q,seed){if(!q.optionIds)return q.options.map((_,i)=>i);let h=2166136261;for(const c of seed+q.id){h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;}const a=q.options.map((_,i)=>i);for(let i=a.length-1;i>0;i--){h=(Math.imul(h,1664525)+1013904223)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function diverseDraw(pool,previous=[]){const left=shuffle(pool),chosen=[];while(chosen.length<5&&left.length){const score=q=>['knowledge','format','risk','difficulty'].reduce((n,key)=>n+(chosen.some(x=>x[key]===q[key])?0:({knowledge:5,format:4,risk:3,difficulty:1})[key]),0)+(previous.includes(q.id)?0:2);left.sort((a,b)=>score(b)-score(a));chosen.push(left.shift());}return chosen;}
function educationLinks(type,caseId){return actions(link('相關知識','knowledge.html?type='+type),link('相關公開案例','cases.html?type='+type+(caseId?'#'+caseId:'')),link('官方求助','resources.html'));}
function educationFeedback(q,i,type){const level=q.levels[i];const f=add(el('section','feedback branch-'+(level==='uncertain'?'check':level)+' v25-feedback'),el('span','v25-label','01 / 選擇結果'),el('strong','',LEVEL_NAMES[level]),el('h4','','02 / 判斷原因'),el('p','',q.reasons[i]),el('h4','','03 / 實際防護行動'),el('p','',q.explain),educationLinks(q.knowledge||type,q.related?.case));f.setAttribute('role','status');f.setAttribute('aria-live','polite');return f;}
function focusFeedback(root){const f=root.querySelector('.feedback');if(f){f.tabIndex=-1;f.focus({preventScroll:true});}}
