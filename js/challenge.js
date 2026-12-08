'use strict';
const root=$('challenge-app');let timerId=null,practice=null;const get=()=>practice||Store.get().challenge;
function stopTimer(){if(timerId!==null){clearInterval(timerId);timerId=null;}}
function newGame(timed){practice=null;stopTimer();const previous=get()?.ids||Store.get().challengeHistory[0]?.ids||[];const pool=diverseDraw(challengeBank(264),previous);Store.get().challenge={contentVersion:264,id:Store.id(),startedAt:new Date().toISOString(),ids:pool.map(q=>q.id),index:0,records:{},optionRecords:{},selected:null,timed,deadline:timed?Date.now()+60000:null,expired:false,done:false};Store.save();render();SuccessEffects.next(root);}
function landing(){stopTimer();const c=get();root.replaceChildren(panel(Review.guide('start','觀察情境、判斷資訊，再選擇你會採取的行動。'),el('span','tag','虛構教育題庫'),el('h2','','從五個生活情境開始'),el('p','','從 30 個生活情境抽出五個不同主題與形式的片段。有些訊息可疑，有些未見明顯警訊。閱讀對話或通知、比較證據、選擇行動，即可查看風險解析。不計分、不排名；60 秒模式為選用，時間到仍可繼續。'),actions(button('開始不限時體驗',()=>newGame(false)),button('60 秒模式（選用）',()=>newGame(true),'btn btn-outline-secondary'),...(c&&!c.done?[button('繼續上次挑戰',render,'btn btn-outline-secondary')]:[]),...(c?.done?[button('查看上次體驗結果',()=>showSummary(Store.get().challengeHistory.find(x=>x.id===c.id)||c),'btn btn-outline-secondary')]:[]),link('防詐回顧本','results.html#review-book'))));}
function tick(){const c=get(),t=$('clock');if(!c||!t||c.done)return;if(!c.timed){t.textContent='不限時';return;}let remaining=Math.max(0,Math.ceil((c.deadline-Date.now())/1000));if(remaining===0){if(!c.expired){c.expired=true;Store.save();SuccessEffects.animate(t);}t.textContent='時間到 · 可繼續';stopTimer();}else t.textContent=`00:${String(remaining).padStart(2,'0')}`.replace('00:60','01:00');}
// 對話內容只作教育式摘要，不含可用連結、個資欄位或實際交易操作。
function dialogue(q,selected){
 if(q.format && q.format!=='chat'){
  const frame=add(el('div','v25-notice format-'+q.format),el('div','v25-notice-head',FORMAT_NAMES[q.format]+' · 虛構教育情境'),el('p','v25-context',q.context));
  const entries=el('div','v25-evidence-grid');q.dialogue.forEach(m=>entries.append(add(el('div','v25-evidence'),el('strong','',m.role||'情境資訊'),el('p','',m.text))));frame.append(entries);return frame;
 }

 const chat=el('div','scam-quick-chat');chat.setAttribute('aria-label','虛構對話');
 const head=add(el('div','scam-quick-head'),visual('avatar-'+q.knowledge,'scam-quick-avatar'),add(el('div',''),el('strong','',q.contact),el('small','','虛構教育摘要 · 非真實帳號')));
 chat.append(head,el('p','scam-quick-context',q.context));
 q.dialogue.forEach((m,i)=>{const me=m.side==='me';chat.append(add(el('div','scam-quick-message'+(me?' scam-quick-me':'')),el('small','',m.role||(me?'你的想法 · 模擬':(i===0?'收到的訊息 · 摘要':'後續資訊 · 摘要'))),el('div','',m.text)));});
 if(selected!==null)chat.append(add(el('div','scam-quick-message scam-quick-me'),el('small','','你的選擇'),el('div','',q.options[selected])));
 return chat;
}
function dialogueFeedback(q,selected){const safe=selected===q.answer;const cautious=({'f7':[1],'f12':[0],'f13':[1],'f15':[1,2],'f17':[0],'f18':[1]}[q.id]||[]).includes(selected);const f=add(el('div','feedback'+(safe?'':cautious?' branch-check':' branch-risk')),el('strong','',safe?'較安全的判斷或行動':'值得再想一想'),el('p','',q.reasons[selected]),el('p','','建議做法：'+q.options[q.answer]),el('p','','防護觀念：'+q.explain),el('span','tag','相關主題 · '+q.kind));f.setAttribute('role','status');return f;}
function render(){
 stopTimer();const c=get();if(!c||c.done){landing();return;}const q=challengeBank(c.contentVersion).find(x=>x.id===c.ids[c.index]);
 if(!q){landing();return;}
 const t=el('strong','timer','');t.id='clock';
 const card=panel(add(el('div','status-row'),el('span','',`情境 ${c.index+1} / ${c.ids.length}`),t),progress(Object.keys(c.records).length,c.ids.length,'體驗進度'),el('span','tag mt-3','虛構生活情境 · '+(FORMAT_NAMES[q.format]||'聊天對話')),el('h2','scam-quick-title',q.scene),Review.scene(q.illustration||(q.id==='f12'?'parcel':null),q.knowledge),dialogue(q,c.selected),...(c.selected===null?[Review.guide('think','仔細看發生了什麼事，再選擇你認為適合的做法。')]:[]),el('h3','question-title',q.title),...(c.contentVersion===264?[el('p','small-note','選擇一項你認為合適的做法或判斷。部分情境可能有不只一種合理選擇。')]:[]),choices({...q,displayOrder:orderFor(q,c.id),branchMode:true},c.selected,i=>{if(c.selected!==null)return;c.selected=i;c.records[q.id]=i;if(q.optionIds)(c.optionRecords??={})[q.id]=q.optionIds[i];Store.save();render();SuccessEffects.fromReview(root);const feedbackEl=root.querySelector('.feedback');if(feedbackEl){feedbackEl.tabIndex=-1;feedbackEl.focus({preventScroll:true});}}));
 if(c.selected!==null){card.append(Review.feedback(Review.snapshot(q,c.selected,{index:c.index,version:c.contentVersion||24}))); card.append(actions(button(c.index===c.ids.length-1?(practice?'完成本次複習':'查看體驗結果'):'下一個情境 →',()=>{if(c.index===c.ids.length-1)finish();else{c.index++;c.selected=null;Store.save();render();SuccessEffects.next(root);focusHeading(root);}})));}
 card.append(actions(practice?link('返回回顧本','results.html#review-book','btn btn-outline-secondary'):button('返回體驗入口',landing,'btn btn-outline-secondary')));root.replaceChildren(card);tick();if(c.timed&&!c.expired)timerId=setInterval(tick,250);
}
function showSummary(record){stopTimer();const items=record.snapshots||Review.quick(record);const card=panel(Review.guide('review','回顧剛才的選擇，整理可以帶回生活的防護觀念。'),el('h2','',practice?'本次單題複習完成！':'本次防詐體驗完成！'));if(items.length)card.append(Review.list(items));if(items.length<(record.total||record.ids.length))card.append(note('此紀錄建立於舊版本，未保存完整的逐題選擇資料。'));card.append(actions(button('再體驗五個情境',()=>{practice=null;landing();}),link('防詐回顧本','results.html#review-book','btn btn-outline-secondary'),link('了解詐騙危害','statistics.html','btn btn-outline-secondary')));root.replaceChildren(card);focusHeading(root);}
function finish(){const c=get();stopTimer();c.done=true;const items=Review.quick(c),now=new Date().toISOString();if(practice){Review.collect(items,now);Store.save();showSummary({...c,total:1,snapshots:items});SuccessEffects.complete(root,true);return;}const record={id:c.id,startedAt:c.startedAt||null,finishedAt:now,total:c.ids.length,ids:c.ids,records:c.records,optionRecords:c.optionRecords||{},contentVersion:c.contentVersion||24,timed:c.timed,expired:c.expired,snapshots:items};if(!Store.get().challengeHistory.some(x=>x.id===c.id)){Store.get().challengeHistory.unshift(record);Review.collect(items,now);}Store.save();showSummary(Store.get().challengeHistory.find(x=>x.id===c.id)||record);SuccessEffects.complete(root); }
// 重新體驗使用最新版題庫；歷史結果及未完成的舊版體驗仍依原版本解析。
const reviewId=query('review'),version=264,bank=challengeBank(version);
if(reviewId&&bank.some(q=>q.id===reviewId)){practice={contentVersion:version,id:Store.id(),ids:[reviewId],index:0,records:{},optionRecords:{},selected:null,timed:false,done:false};render();}else if(query('history')){const r=Store.get().challengeHistory.find(x=>x.id===query('history'));r?showSummary(r):landing();}else landing();
// V2.6.7：一般入口一律顯示開始畫面；只有完成當下或明確選擇歷史紀錄才顯示結果。
// 瀏覽器返回快取頁面時也回到入口，但不影響尚未完成的題目及明確的歷史/複習網址。
window.addEventListener('pageshow',event=>{if(event.persisted&&!query('history')&&!query('review')&&get()?.done)landing();});
