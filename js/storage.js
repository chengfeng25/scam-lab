'use strict';
// 保留原 v2 key 與舊欄位，新增回顧資料；損毀原始資料不自動覆寫。
const Store=(()=>{
 const KEY='scamLab.v2.learning';const blank=()=>({version:2,activeQuiz:null,history:[],simulations:{},challenge:null,challengeHistory:[],reviewBook:{},storyHistory:[],reviewSchema:26});let available=true,blocked=false,state=blank();
 const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
 try{const raw=localStorage.getItem(KEY);if(raw){const p=JSON.parse(raw);if(!object(p)||p.version!==2)throw Error('unsupported');state={...blank(),...p,reviewSchema:26};for(const k of ['simulations','reviewBook'])if(!object(state[k]))throw Error('invalid '+k);for(const k of ['history','challengeHistory','storyHistory'])if(!Array.isArray(state[k]))throw Error('invalid '+k);}}catch(e){available=false;blocked=true;state=blank();}if(!blocked){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){available=false;}}
 function save(){try{if(blocked)throw Error('protected');localStorage.setItem(KEY,JSON.stringify(state));available=true;}catch(e){available=false;document.dispatchEvent(new Event('scam-storage-error'));}}
 return {get:()=>state,save,available:()=>available,clear(){state=blank();try{localStorage.removeItem(KEY);blocked=false;available=true;}catch(e){available=false;blocked=true;}},id:()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9)};
})();
