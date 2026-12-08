'use strict';
// V2.6：以穩定 ID 保存選擇及教育解析快照；舊資料只在可確認時重建。
const Review=(()=>{
 const names={safe:'較安全的選擇',check:'需進一步查證',uncertain:'資訊不足 · 需查證',risk:'值得回顧的風險選擇'};
 const poses={safe:'affirm',check:'remind',uncertain:'uncertain',risk:'warning'};
 const states={welcome:'歡迎探索',start:'開始探索',think:'思考情境',observe:'觀察資訊',verify:'獨立查證',uncertain:'資訊不足',remind:'補充查證',warning:'風險提醒',affirm:'肯定安全行動',explain:'解說',protect:'防護行動',help:'尋求協助',review:'整理筆記',encourage:'鼓勵複習',summary:'決策總結',empty:'尚未有紀錄'};
 const sceneByType={phishing:'parcel',investment:'invest',service:'shop',shopping:'game',romance:'friend',identity:'family'};
 function img(group,id,cls,alt=''){const im=el('img',cls);im.src='assets/illustrations/'+group+'/'+id+'.svg';im.alt=alt;im.loading='lazy';im.decoding='async';im.width=group==='scenarios'?640:250;im.height=group==='scenarios'?360:240;im.addEventListener('error',()=>{im.hidden=true;},{once:true});return im;}
 function mascot(pose,cls='sl-mascot'){return img('mascot',states[pose]?pose:'think',cls,'防詐小偵探：'+(states[pose]||states.think));}
 function scene(id,type){return img('scenarios',id||sceneByType[type]||'account','sl-scene','虛構生活情境示意插圖');}
 function category(type){return img('categories',sceneByType[type]?type:'identity','sl-category');}
 function guide(pose,message){return add(el('div','sl-guide'),mascot(pose),add(el('div',''),el('strong','sl-eyebrow','SCAM DETECTIVE / 防詐小偵探'),el('p','',message)));}
 function bucket(level){return level==='safe'?'safe':level==='risk'?'risk':'check';}
 function snapshot(q,i,meta={}){
  if(!q||!Number.isInteger(i)||typeof q.options?.[i]!=='string')return null;
  let level=q.levels?.[i],reason=q.reasons?.[i];
  if(!level&&meta.source==='story'&&typeof SIM_FEEDBACK!=='undefined'){const pair=SIM_FEEDBACK[meta.storyId]?.[meta.index]?.[i];if(pair){level=pair[0];reason=pair[1];}}
  if(!level){const cautious=({'f7':[1],'f12':[0],'f13':[1],'f15':[1,2],'f17':[0],'f18':[1]}[q.id]||[]).includes(i);level=i===q.answer?'safe':cautious?'check':'risk';}
  const safe=q.options.filter((_,j)=>q.levels?q.levels[j]==='safe':j===q.answer);
  const suggestions=safe.length?safe:[q.options[q.answer]].filter(Boolean);
  const related=q.related||meta.related||{};
  return {key:meta.source==='story'?'story:'+meta.storyId+':'+(q.id||'legacy-'+meta.index):'quick:'+q.id,source:meta.source||'quick',questionId:q.id||null,storyId:meta.storyId||null,stageId:q.id||null,index:meta.index??0,title:meta.title||q.scene||q.prompt,kind:meta.kind||q.kind||'',type:q.knowledge||meta.type,context:q.context||meta.context||'',dialogue:q.dialogue||[{role:'情境摘要',text:q.message||''}],prompt:q.title||q.prompt,optionId:q.optionIds?.[i]||null,selection:q.options[i],level,reason:reason||q.explain,action:q.explain,suggestions,related,contentVersion:meta.version||25};
 }
 function selected(q,storedId,index){if(storedId&&q?.optionIds){const i=q.optionIds.indexOf(storedId);return i<0?null:i;}return Number.isInteger(index)?index:null;}
 function quick(c){if(!c||!Array.isArray(c.ids))return [];const bank=challengeBank(c.contentVersion);return c.ids.map((id,index)=>{const q=bank.find(x=>x.id===id);return snapshot(q,selected(q,c.optionRecords?.[id],c.records?.[id]),{index,version:c.contentVersion||24});}).filter(Boolean);}
 function story(s,st){return s.steps.map((q,index)=>snapshot(q,selected(q,st.records?.[index]?.optionId,st.records?.[index]?.last),{source:'story',storyId:s.id,index,title:s.title+' · '+(q.goal||'階段 '+(index+1)),kind:s.kind,type:s.knowledge,context:s.background,related:s.related,version:st.contentVersion||24})).filter(Boolean);}
 function collect(items,at=new Date().toISOString()){const book=Store.get().reviewBook;items.filter(x=>x&&x.level!=='safe').forEach(x=>{if(!book[x.key]||String(book[x.key].updatedAt)<at)book[x.key]={...x,updatedAt:at,reviewed:false};});}
 function feedback(x){const pose=poses[x.level]||'think';const message={safe:'獨立查證及適當防護有助於降低風險。',check:'這個做法仍有一些資訊需要確認。',uncertain:'目前還沒有足夠證據判斷資訊真偽。',risk:'這項行動可能存在風險，一起看看原因。'}[x.level];const f=add(el('section','feedback v25-feedback branch-'+(x.level==='uncertain'?'check':x.level)),guide(pose,message),el('span','v25-label','01 / 選擇結果'),el('strong','',names[x.level]),el('h4','','02 / 判斷原因'),el('p','',x.reason),el('h4','','03 / 實際防護行動'),el('p','','建議：'+x.suggestions.join('；')),el('p','',x.action),educationLinks(x.type,x.related?.case));f.dataset.riskLevel=x.level;f.setAttribute('role','status');f.setAttribute('aria-live','polite');return f;}
 function details(x){const d=el('details','sl-detail detail');const sum=el('summary','','展開完整情境與防護解析');sum.setAttribute('aria-expanded','false');d.addEventListener('toggle',()=>sum.setAttribute('aria-expanded',String(d.open)));d.append(sum,el('h4','','原始情境'),el('p','',x.context||''));(x.dialogue||[]).forEach(m=>d.append(add(el('div','sl-evidence'),el('strong','',m.role||'情境資訊'),el('p','',m.text))));d.append(el('p','sl-question',x.prompt),el('h4','','你的選擇'),el('p','',x.selection),el('h4','','建議處理方式'),...x.suggestions.map(a=>el('p','',a)),el('h4','',x.level==='safe'?'為什麼有助降低風險':'為什麼需要回顧'),el('p','',x.reason),el('h4','','正確防護解析'),el('p','',x.action),educationLinks(x.type,x.related?.case),link('探索相關故事','simulation.html?type='+encodeURIComponent(x.type)));return d;}
 function card(x,number){const item=add(el('article','sl-result sl-'+bucket(x.level)),add(el('div','sl-result-head'),category(x.type),add(el('div',''),el('small','sl-eyebrow',(number!==undefined?'情境 '+number+' / ':'')+x.kind),el('h3','',x.title),el('span','sl-status',names[x.level]))),el('div','sl-selection', '你的選擇：'+x.selection),el('p','sl-advice','建議：'+x.suggestions.join('；')),el('p','',x.action),details(x));return item;}
 function list(items){const wrap=el('section','sl-results');const counts={safe:0,check:0,risk:0};items.forEach(x=>counts[bucket(x.level)]++);const summary=el('div','sl-counts');[['已完成',items.length],['較安全',counts.safe],['需查證',counts.check],['風險選擇',counts.risk]].forEach(([l,n])=>summary.append(add(el('div','sl-count'),el('strong','',String(n)),el('span','',l))));const filters=el('div','sl-filters'),entries=el('div','sl-entries');const nodes=items.map((x,i)=>card(x,i+1));entries.append(...nodes);const empty=guide('encourage','這個篩選下沒有情境。仍可持續留意生活中的資訊來源。');empty.hidden=true;entries.append(empty);[['all','全部情境',items.length],['safe','較安全',counts.safe],['check','需進一步查證',counts.check],['risk','值得回顧',counts.risk]].forEach(([v,l,n])=>{const b=button(l+'（'+n+'）',()=>{[...filters.children].forEach(k=>k.setAttribute('aria-pressed',String(k===b)));nodes.forEach((k,i)=>k.hidden=v!=='all'&&bucket(items[i].level)!==v);empty.hidden=nodes.some(k=>!k.hidden);},'btn btn-outline-secondary');b.setAttribute('aria-pressed',String(v==='all'));filters.append(b);});return add(wrap,summary,el('p','small-note','數量僅描述本次選擇，不代表分數或防詐能力。需查證及風險選擇均可在回顧本複習。'),filters,entries);}
 function book(){
  // V2.6.6：回顧本預設收合；只改呈現，不改歷史資料格式或風險判斷。
  const section=panel(el('h2','','防詐回顧本'),el('p','small-note','點選任一情境即可展開完整解析，再點一次即可收合。'));section.id='review-book';
  const controls=el('div','sl-filters');const status=el('select','form-select');status.setAttribute('aria-label','複習狀態');const type=el('select','form-select');type.setAttribute('aria-label','詐騙類型');const source=el('select','form-select');source.setAttribute('aria-label','情境來源');
  function options(n,items){items.forEach(([v,l])=>{const o=el('option','',l);o.value=v;n.append(o);});}
  options(status,[['','全部狀態'],['new','尚未複習'],['done','已複習']]);const values=Object.values(Store.get().reviewBook);options(type,[['','全部類型'],...new Map(values.map(x=>[x.type,x.kind])).entries()]);options(source,[['','所有來源'],['quick','快速體驗'],['story','故事情境']]);controls.append(status,type,source);
  const listNode=el('div','sl-entries sl-book-entries'),openKeys=new Set();
  const count=el('p','sl-book-count small-note');count.setAttribute('role','status');
  const expand=button('全部展開',()=>setAll(true),'btn btn-outline-secondary'),collapse=button('全部收合',()=>setAll(false),'btn btn-outline-secondary');
  const toolbar=add(el('div','sl-book-toolbar'),count,add(el('div','sl-book-tools'),expand,collapse));
  function sync(){const nodes=[...listNode.querySelectorAll('.sl-book-item')];expand.disabled=!nodes.some(n=>!n.open);collapse.disabled=!nodes.some(n=>n.open);}
  function setOpen(n,open){n.open=open;const s=n.querySelector('summary');s.setAttribute('aria-expanded',String(open));if(open)openKeys.add(n.dataset.key);else openKeys.delete(n.dataset.key);}
  function setAll(open){listNode.querySelectorAll('.sl-book-item').forEach(n=>setOpen(n,open));sync();}
  function draw(focusKey){
   // 保留篩選前已展開的項目；操作後維持焦點，避免突然跳回頁首。
   listNode.querySelectorAll('.sl-book-item').forEach(n=>{if(n.open)openKeys.add(n.dataset.key);else openKeys.delete(n.dataset.key);});
   listNode.replaceChildren();const filtered=Object.values(Store.get().reviewBook).filter(x=>(!status.value||(status.value==='done')===x.reviewed)&&(!type.value||type.value===x.type)&&(!source.value||source.value===x.source)).sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt)));
   count.textContent='顯示 '+filtered.length+' 筆 · '+filtered.filter(x=>!x.reviewed).length+' 筆尚未複習';
   if(!filtered.length)listNode.append(guide('empty','目前沒有符合條件的回顧項目。可以先探索新的生活情境。'));
   let focusTarget=null;
   filtered.forEach(x=>{
    const n=el('details','sl-book-item sl-result sl-'+bucket(x.level));n.dataset.key=x.key;
    const label=el('span','sl-book-reviewed'+(x.reviewed?' is-reviewed':''),x.reviewed?'已複習':'尚未複習');
    const summary=add(el('summary','sl-book-summary'),category(x.type),add(el('div','sl-book-info'),el('small','sl-eyebrow',(x.source==='story'?'故事情境':'快速體驗')+' / '+x.kind),el('span','sl-book-title',x.title),add(el('div','sl-book-meta'),el('span','sl-status',names[x.level]||'值得回顧'),label)),el('span','sl-book-chevron'));
    summary.lastElementChild.setAttribute('aria-hidden','true');
    const body=add(el('div','sl-book-body'),el('p','small-note','最近體驗：'+formatDate(x.updatedAt)));
    // 共用原始解析內容，移除內層收合標題，展開一次即可閱讀全部資訊。
    const full=details(x);while(full.children.length>1)body.append(full.children[1]);
    const mark=button(x.reviewed?'標記為尚未複習':'標記為已複習',()=>{const nextReviewed=!x.reviewed;Store.get().reviewBook[x.key].reviewed=nextReviewed;Store.save();draw(x.key);if(typeof SuccessEffects!=='undefined'&&nextReviewed){const label=[...listNode.querySelectorAll('.sl-book-item')].find(n=>n.dataset.key===x.key)?.querySelector('.sl-book-reviewed');SuccessEffects.reviewed(label);}},'btn btn-outline-secondary');
    body.append(actions(mark,link('重新體驗此情境',x.source==='story'?'simulation.html?reviewStory='+encodeURIComponent(x.storyId):'challenge.html?review='+encodeURIComponent(x.questionId)+'&version='+x.contentVersion,'btn btn-primary')));
    n.append(summary,body);setOpen(n,openKeys.has(x.key));n.addEventListener('toggle',()=>{if(!n.isConnected)return;setOpen(n,n.open);sync();});listNode.append(n);if(focusKey===x.key)focusTarget=mark;
   });sync();if(focusKey)(focusTarget||status).focus({preventScroll:true});
  }
  controls.addEventListener('change',()=>draw());section.append(controls,toolbar,listNode);draw();return section;
 }
 return {mascot,scene,category,guide,snapshot,quick,story,selected,collect,feedback,list,book,card,names,poses};
})();
