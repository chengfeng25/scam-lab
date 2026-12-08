'use strict';
const root=$('challenge-app');let timerId=null;const get=()=>Store.get().challenge;
function stopTimer(){if(timerId!==null){clearInterval(timerId);timerId=null;}}
function newGame(timed){stopTimer();const previous=get()?.ids||Store.get().challengeHistory[0]?.ids||[];const pool=diverseDraw(CHALLENGES,previous);Store.get().challenge={contentVersion:25,id:Store.id(),ids:pool.map(q=>q.id),index:0,records:{},optionRecords:{},selected:null,timed,deadline:timed?Date.now()+60000:null,expired:false,done:false};Store.save();render();}
function landing(){stopTimer();const c=get();root.replaceChildren(panel(visual('shield','completion-art'),el('span','tag','虛構教育題庫'),el('h2','','從五個生活情境開始'),el('p','','從 30 個生活情境抽出五個不同主題與形式的片段。有些訊息可疑，有些未見明顯警訊。閱讀對話或通知、比較證據、選擇行動，即可查看風險解析。不計分、不排名；60 秒模式為選用，時間到仍可繼續。'),actions(button('開始不限時體驗',()=>newGame(false)),button('60 秒模式（選用）',()=>newGame(true),'btn btn-outline-secondary'),...(c&&!c.done?[button('繼續上次挑戰',render,'btn btn-outline-secondary')]:[]))));}
function tick(){const c=get(),t=$('clock');if(!c||!t||c.done)return;if(!c.timed){t.textContent='不限時';return;}let remaining=Math.max(0,Math.ceil((c.deadline-Date.now())/1000));if(remaining===0){if(!c.expired){c.expired=true;Store.save();}t.textContent='時間到 · 可繼續';stopTimer();}else t.textContent=`00:${String(remaining).padStart(2,'0')}`.replace('00:60','01:00');}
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
 stopTimer();const c=get();if(!c||c.done){landing();return;}const q=(c.contentVersion===25?CHALLENGES:LEGACY_CHALLENGES).find(x=>x.id===c.ids[c.index]);
 if(!q){landing();return;}
 const t=el('strong','timer','');t.id='clock';
 const card=panel(add(el('div','status-row'),el('span','',`情境 ${c.index+1} / 5`),t),progress(Object.keys(c.records).length,5,'體驗進度'),el('span','tag mt-3','虛構生活情境 · '+(FORMAT_NAMES[q.format]||'聊天對話')),el('h2','scam-quick-title',q.scene),dialogue(q,c.selected),el('h3','question-title',q.title),choices({...q,displayOrder:orderFor(q,c.id),branchMode:true},c.selected,i=>{if(c.selected!==null)return;c.selected=i;c.records[q.id]=i;if(q.optionIds)(c.optionRecords??={})[q.id]=q.optionIds[i];Store.save();render();const feedbackEl=root.querySelector('.feedback');if(feedbackEl){feedbackEl.tabIndex=-1;feedbackEl.focus({preventScroll:true});}}));
 if(c.selected!==null){card.append(q.format?educationFeedback(q,c.selected,q.knowledge):dialogueFeedback(q,c.selected));card.append(actions(button(c.index===4?'查看體驗摘要':'下一個情境 →',()=>{if(c.index===4)finish();else{c.index++;c.selected=null;Store.save();render();focusHeading(root);}})));}
 card.append(actions(button('返回體驗入口',landing,'btn btn-outline-secondary')));root.replaceChildren(card);tick();if(c.timed&&!c.expired)timerId=setInterval(tick,250);
}
function finish(){const c=get();stopTimer();c.done=true;const qs=c.ids.map(id=>(c.contentVersion===25?CHALLENGES:LEGACY_CHALLENGES).find(q=>q.id===id));const record={id:c.id,finishedAt:new Date().toISOString(),total:qs.length,ids:c.ids,records:c.records,optionRecords:c.optionRecords||{},contentVersion:c.contentVersion||24,timed:c.timed,expired:c.expired};if(!Store.get().challengeHistory.some(x=>x.id===c.id))Store.get().challengeHistory.unshift(record);Store.save();const card=panel(visual('shield','completion-art'),el('span','tag','體驗完成'),el('h2','','帶走這些防詐觀念'),el('p','','已體驗 '+qs.length+' 個生活情境。不計分，也不需要重做任何情境。'));qs.forEach(q=>{const d=el('details','detail');add(d,el('summary','',q.scene+' · '+q.kind),el('p','','判斷重點：'+(q.reasons[c.records[q.id]]||q.explain)),el('p','','防護行動：'+q.explain));card.append(d);});const related=el('div','scam-related');related.append(el('h3','','依主題繼續探索'));[...new Set(qs.map(q=>q.knowledge))].forEach(type=>{const q=qs.find(x=>x.knowledge===type);related.append(add(el('div','scam-related-row'),el('strong','',q.kind),actions(link('相關知識','knowledge.html?type='+type),link('案例','cases.html?type='+type+(q.related?.case?'#'+q.related.case:'')),link('情境','simulation.html?type='+type))));});card.append(related);card.append(actions(button('再體驗五個情境',landing),link('了解詐騙危害','statistics.html','btn btn-outline-secondary'),link('體驗紀錄','results.html','btn btn-outline-secondary')));root.replaceChildren(card);focusHeading(root);}
landing();
