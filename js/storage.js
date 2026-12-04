'use strict';
// 僅保存本站非敏感的本機學習紀錄；停用儲存時降級為頁面暫存。
const Store = (() => {
 const KEY='scamLab.v2.learning';
 const blank=()=>({version:2,activeQuiz:null,history:[],simulations:{},challenge:null,challengeHistory:[]});
 let available=true, state=blank();
 try {const raw=localStorage.getItem(KEY); if(raw){const parsed=JSON.parse(raw);if(parsed.version===2)state={...blank(),...parsed};}localStorage.setItem(KEY,JSON.stringify(state));}catch(e){available=false;}
 function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){available=false;document.dispatchEvent(new Event('scam-storage-error'));}}
 return {get:()=>state,save,available:()=>available,clear(){state=blank();try{localStorage.removeItem(KEY);}catch(e){available=false;}},id:()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9)};
})();
