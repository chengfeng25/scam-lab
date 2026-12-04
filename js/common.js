'use strict';
// 共用 DOM 工具。資料透過 textContent 放入畫面，避免將文字當 HTML 執行。
const $=id=>document.getElementById(id);
function el(tag,cls='',text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function add(parent,...children){parent.append(...children);return parent;}
function button(text,fn,cls='btn btn-primary'){const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
function link(text,href,cls='text-link',external=false){const a=el('a',cls,text);a.href=href;if(external){a.target='_blank';a.rel='noopener noreferrer';}return a;}
function actions(...children){return add(el('div','actions'),...children);}
// 本地向量插圖：僅作視覺輔助，文字仍由原有資料提供。
function visual(name,cls='visual-icon',alt=''){const img=el('img',cls);img.src='assets/images/'+name+'.svg';img.alt=alt;img.width=100;img.height=100;img.decoding='async';return img;}
function panel(...children){return add(el('article','panel'),...children);}
function note(text){return el('p','notice',text);}
function progress(value,total,label='進度'){const p=el('div','progress');p.setAttribute('role','progressbar');p.setAttribute('aria-label',label);p.setAttribute('aria-valuemin','0');p.setAttribute('aria-valuemax',String(total||1));p.setAttribute('aria-valuenow',String(value));const b=el('div','progress-bar');b.style.width=(total?value/total*100:0)+'%';return add(p,b);}
function status(left,right){return add(el('div','status-row'),el('span','',left),el('strong','',right));}
function choices(q,selected,onChoose){const list=el('div','choice-list');q.options.forEach((opt,i)=>{const b=button('',()=>onChoose(i),'choice');add(b,el('span','choice-letter',String.fromCharCode(65+i)),el('span','',opt));if(selected!==null&&selected!==undefined){b.disabled=true;if(i===q.answer){b.classList.add('correct');b.append(el('span','mark','✓ 建議做法'));}else if(i===selected){b.classList.add('wrong');b.append(el('span','mark','✕ 已選'));}}list.append(b);});return list;}
const riskByType={phishing:'個人資料或帳戶可能遭冒用。',investment:'可能失去本金或面臨追加損失。',service:'可能發生未授權交易或財務損失。',shopping:'可能付了款卻收不到商品，或失去平台保障。',romance:'可能遭受金錢損失與情緒壓力。',identity:'可能因信任遭冒用而發生財務或資料損失。'};
function feedback(q,selected){const correct=selected===q.answer;const f=add(el('div','feedback'+(correct?'':' incorrect')),el('strong','',correct?'✓ 這是較安全的判斷':'! 這個選擇可能有風險'),el('p','','建議做法／正確判斷：'+q.options[q.answer]),el('p','mt-2','解析：'+q.explain));f.setAttribute('role','status');if(riskByType[q.knowledge]&&q.id!=='f7')f.append(el('p','mt-2','若未查證就操作，可能的後果：'+riskByType[q.knowledge]));return f;}
function facts(entries){const dl=el('dl','fact');entries.forEach(([k,v])=>add(dl,el('dt','',k),el('dd','',v)));return dl;}
function pct(n,d){return d?Math.round(n/d*100):0;}
function query(key){return new URLSearchParams(location.search).get(key);}
function formatDate(v){return new Date(v).toLocaleString('zh-TW',{timeZone:'Asia/Taipei',hour12:false});}
function empty(title,desc,...buttons){return add(el('div','empty'),el('h2','',title),el('p','muted',desc),actions(...buttons));}
function focusHeading(root){const h=root.querySelector('h2,h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
function warnStorage(){if(!Store.available()&&!$('storage-warning')){const n=el('p','storage-warning','此瀏覽器無法使用本機儲存；學習紀錄僅暫存於目前頁面，離開後可能消失。');n.id='storage-warning';n.setAttribute('role','status');document.body.prepend(n);}}
warnStorage();document.addEventListener('scam-storage-error',warnStorage);
// 搜尋及分類共用控制器；URL type 可連到對應知識/案例類型。
function setupFilter(items,render){const select=$('category'),search=$('search');for(const item of items){const value=item.knowledge||item.id;const o=el('option','',item.kind);o.value=value;if(![...select.options].some(x=>x.value===value))select.append(o);}if([...select.options].some(o=>o.value===query('type')))select.value=query('type');function refresh(){const word=search.value.trim().toLowerCase();const filtered=items.filter(x=>(!select.value||(x.knowledge||x.id)===select.value)&&(!word||JSON.stringify(x).toLowerCase().includes(word)));$('count').textContent=`顯示 ${filtered.length} / ${items.length} 筆`;$('list').replaceChildren(...filtered.map(render));if(!filtered.length)$('list').append(empty('找不到符合的內容','試試其他關鍵字，或清除篩選。',button('清除篩選',()=>{search.value='';select.value='';refresh();})));}search.addEventListener('input',refresh);select.addEventListener('change',refresh);refresh();}
