/* ================= UX+ : tabbar "Thêm" · dark mode đồng bộ · phát âm 🔊 · phím tắt · tra cứu nhanh · sao lưu JSON ================= */
(function(){
'use strict';
const D=document,H=D.documentElement;
const $1=(s,r)=>(r||D).querySelector(s),$all=(s,r)=>[...(r||D).querySelectorAll(s)];
const escH=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const visible=el=>!!el&&el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden';
const ICON_SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

/* ---------- 0. Dark mode: lớp html.eh-dark luôn khớp data-theme + prefers-color-scheme ---------- */
const mq=matchMedia('(prefers-color-scheme: dark)');
function syncDark(){const t=H.dataset.theme,dark=t==='dark'||(t!=='light'&&mq.matches);H.classList.toggle('eh-dark',dark)}
syncDark();
new MutationObserver(syncDark).observe(H,{attributes:true,attributeFilter:['data-theme']});
mq.addEventListener?mq.addEventListener('change',syncDark):mq.addListener(syncDark);

/* ---------- 1. Tabbar mobile: menu "Thêm ▾" ---------- */
const more=$1('nav.tabbar .tb-more'),moreBtn=more&&$1('.tb-morebtn',more),menu=more&&$1('.tb-menu',more);
function closeMore(focusBtn){if(!menu||menu.hidden)return;menu.hidden=true;more.parentElement.classList.remove('tb-open');moreBtn.setAttribute('aria-expanded','false');if(focusBtn)moreBtn.focus()}
function openMore(){menu.hidden=false;more.parentElement.classList.add('tb-open');moreBtn.setAttribute('aria-expanded','true');const a=$1('a[aria-current="page"],a.on',menu)||$1('a',menu);a&&a.focus({preventScroll:true})}
function syncMore(){if(!more)return;
  const h=location.hash.replace(/^#\/?/,'').split('/')[0];
  const vid=h==='english'&&(()=>{const b=$1('#v-english [data-s="x"]');return b&&b.getAttribute('aria-selected')==='true'})();
  $all('a[data-video]',menu).forEach(a=>a.classList.toggle('on',!!vid));
  const en=$1('a[data-nav="english"]',menu);if(en&&vid)en.removeAttribute('aria-current');
  more.classList.toggle('on',!!$1('a[aria-current="page"],a.on',menu))}
if(more){
  moreBtn.addEventListener('click',e=>{e.stopPropagation();menu.hidden?openMore():closeMore()});
  menu.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;
    if(a.hasAttribute('data-video')){e.preventDefault();openVideo()}
    else if(a.dataset.nav==='english'){const b=$1('#v-english [data-s="g"]');if(location.hash.startsWith('#/english')&&b)b.click()}
    closeMore();setTimeout(syncMore,60)});
  menu.addEventListener('keydown',e=>{const items=$all('a',menu),i=items.indexOf(D.activeElement);
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();items[(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()}
    else if(e.key==='Escape'){e.preventDefault();closeMore(true)}});
  D.addEventListener('click',e=>{if(!more.contains(e.target))closeMore()});
  addEventListener('hashchange',()=>{closeMore();setTimeout(syncMore,30)});
  D.addEventListener('click',e=>{if(e.target.closest('#v-english [data-s]'))setTimeout(syncMore,30)});
  setTimeout(syncMore,0);
}
function openVideo(){
  const go=()=>{const b=$1('#v-english [data-s="x"]');if(b){b.click();const s=$1('#x-s-x');s&&s.scrollIntoView({block:'start'})}syncMore()};
  if(location.hash.startsWith('#/english'))go();else{location.hash='#/english';setTimeout(go,60)}
}

/* ---------- 2. Phát âm (Web Speech API, en-US) ---------- */
const TTS='speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
if(!TTS)H.classList.add('eh-notts');
let voice=null;
function pickVoice(){if(!TTS)return;const vs=speechSynthesis.getVoices().filter(v=>/^en[-_]US/i.test(v.lang));
  voice=vs.find(v=>/google|samantha|aria|jenny|natural/i.test(v.name))||vs[0]||null}
if(TTS){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
let speakingBtn=null;
function ehSay(text,btn){
  text=String(text||'').trim();if(!text||!TTS)return false;
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';if(voice)u.voice=voice;u.rate=.92;u.pitch=1;
    if(speakingBtn)speakingBtn.classList.remove('speaking');speakingBtn=btn||null;if(btn)btn.classList.add('speaking');
    const done=()=>{if(btn)btn.classList.remove('speaking');if(speakingBtn===btn)speakingBtn=null};u.onend=done;u.onerror=done;setTimeout(done,Math.max(2500,text.length*140));
    speechSynthesis.speak(u);return true}catch(e){return false}}
window.ehSay=ehSay;
const sayBtn=(term,extra)=>'<button type="button" class="eh-say'+(extra?' '+extra:'')+'" data-say="'+escH(term)+'" aria-label="Phát âm: '+escH(term)+'" title="Nghe phát âm (en-US)">'+ICON_SPK+'</button>';
/* Click ở pha capture để không lật thẻ / không kích hoạt thẻ cha */
D.addEventListener('click',e=>{const b=e.target.closest('.eh-say');if(!b)return;e.preventDefault();e.stopPropagation();
  let t=b.dataset.say;
  if(b.hasAttribute('data-say-flash')){const f=$1('.flash .front b',b.closest('.fcrow')&&b.closest('.fcrow').parentElement);t=f&&f.textContent}
  if(b.hasAttribute('data-say-input')){const i=b.parentElement&&b.parentElement.querySelector('input[aria-label="Từ tiếng Anh"]');t=i&&i.value}
  ehSay(t,b)},true);
/* Gắn nút 🔊 vào: Key terms (bài học), Flashcards, thẻ từ vựng Tiếng Anh, kết quả "Học từ video" */
function decorate(root){
  root=root&&root.querySelectorAll?root:D;
  $all('.term > b[lang="en"]',root).forEach(b=>{if(b.nextElementSibling&&b.nextElementSibling.classList.contains('eh-say'))return;b.insertAdjacentHTML('afterend',sayBtn(b.textContent))});
  $all('.fcrow',root).forEach(r=>{if(!r.parentElement||!$1(':scope > .flash',r.parentElement)||$1('.eh-say-fc',r))return;
    r.insertAdjacentHTML('beforeend','<button type="button" class="eh-say eh-say-fc" data-say-flash aria-label="Phát âm thuật ngữ trên thẻ" title="Nghe phát âm (en-US)">'+ICON_SPK+'<span>Nghe</span></button>');
    if(!r.nextElementSibling||!r.nextElementSibling.classList.contains('eh-kbdhint'))r.insertAdjacentHTML('afterend','<p class="eh-kbdhint">Phím tắt: <kbd>Space</kbd> lật thẻ · <kbd>←</kbd> <kbd>→</kbd> chuyển thẻ</p>')});
  $all('#x-vg .pc .front > b',root).forEach(b=>{if($1('.eh-say',b.parentElement))return;b.insertAdjacentHTML('afterend',sayBtn(b.textContent))});
  $all('#x-xl .xr2 .xe',root).forEach(x=>{if($1('.eh-say',x))return;x.insertAdjacentHTML('beforeend','<button type="button" class="eh-say" data-say-input aria-label="Phát âm từ tiếng Anh" title="Nghe phát âm (en-US)">'+ICON_SPK+'</button>')});
}
let decoT=0;
new MutationObserver(()=>{if(decoT)return;decoT=requestAnimationFrame(()=>{decoT=0;decorate(D)})}).observe(D.body,{childList:true,subtree:true});
decorate(D);

/* ---------- 3. Phím tắt thông minh ---------- */
const typing=t=>!!t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||!!t.closest('[contenteditable=""],[contenteditable="true"]'));
const activeView=()=>$1('.view.on')||D;
function openModal(){return $all('[aria-modal="true"],.egmodal,#x-otM').find(m=>visible(m)&&!m.closest('.eh-gl'))}
function visibleFlash(){const v=activeView();return $all('.flash',v).find(visible)}
function quizButtons(){
  const m=openModal();
  if(m){const b=$all('[data-o],.opt,.egopts button',m).filter(x=>visible(x)&&!x.disabled);if(b.length)return b}
  if(m)return [];
  const v=activeView();
  for(const sel of ['.opt','#x-qo button','#x-go button','.egopts button']){const b=$all(sel,v).filter(visible);if(b.length)return b}
  return []}
let spaceHandled=false;
D.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
  if(typing(e.target))return;
  const gl=$1('.eh-gl');if(gl&&!gl.hidden)return;
  if(e.key==='/'&&!openModal()){e.preventDefault();openGlossary();return}
  const f=visibleFlash();
  if(f&&!openModal()){
    if(e.key===' '||e.code==='Space'){e.preventDefault();spaceHandled=true;if(!e.repeat)f.click();return}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){const host=f.parentElement,b=host&&$1('[data-d="'+(e.key==='ArrowLeft'?'-1':'1')+'"]',host);if(b){e.preventDefault();b.click()}return}
  }
  if(/^[1-4]$/.test(e.key)){const bs=quizButtons(),b=bs[+e.key-1];if(b&&!b.disabled){e.preventDefault();b.click();b.focus({preventScroll:true})}}
});
D.addEventListener('keyup',e=>{if(spaceHandled&&(e.key===' '||e.code==='Space')){e.preventDefault();spaceHandled=false}});

/* ---------- 4. Từ điển tra cứu nhanh (Quick Glossary) ---------- */
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').trim();
function glossary(){
  const map=new Map(),add=(en,vi,note)=>{en=String(en||'').trim();if(!en)return;const k=en.toLowerCase(),o=map.get(k);
    if(!o)map.set(k,{en,vi:vi||'',note:note||''});else{if(!o.vi&&vi)o.vi=vi;if(!o.note&&note)o.note=note}};
  try{(typeof TERMS!=='undefined'?TERMS:[]).forEach(t=>add(t.en,t.vi,t.def||''))}catch(e){}
  try{(window.__ehVocab?window.__ehVocab():[]).forEach(v=>add(v.en,v.vi,v.ex||''))}catch(e){}
  try{(window.__ehDict?window.__ehDict():[]).forEach(d=>add(d[0],d[1],''))}catch(e){}
  return [...map.values()].sort((a,b)=>a.en.localeCompare(b.en))}
const ICON_SEARCH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
D.body.insertAdjacentHTML('beforeend','<button type="button" class="eh-glfab" id="ehGlFab" aria-haspopup="dialog" aria-controls="ehGl" title="Tra cứu nhanh thuật ngữ (phím /)" aria-label="Mở từ điển tra cứu nhanh">'+ICON_SEARCH+'</button>'+
 '<div class="eh-gl" id="ehGl" hidden><div class="eh-glbox" role="dialog" aria-modal="true" aria-labelledby="ehGlT">'+
 '<div class="eh-glhead"><h2 id="ehGlT">📖 Tra cứu nhanh thuật ngữ</h2><button type="button" class="eh-glx" aria-label="Đóng tra cứu">×</button></div>'+
 '<div class="eh-glsearch">'+ICON_SEARCH+'<input type="search" id="ehGlQ" placeholder="Gõ từ tiếng Anh hoặc nghĩa tiếng Việt…" autocomplete="off" aria-label="Tìm thuật ngữ kinh tế"></div>'+
 '<p class="eh-glmeta" id="ehGlM" aria-live="polite"></p><ul class="eh-gllist" id="ehGlL"></ul>'+
 '<div class="eh-glfoot">Mở nhanh bằng phím <kbd>/</kbd> · <kbd>Esc</kbd> để đóng · bấm 🔊 để nghe phát âm</div></div></div>');
const fab=$1('#ehGlFab'),gl=$1('#ehGl'),gq=$1('#ehGlQ'),gm=$1('#ehGlM'),gL=$1('#ehGlL');
let GLOSS=[];
function hl(text,q){if(!q)return escH(text);const n=norm(text),i=n.indexOf(q);if(i<0||n.length!==text.length)return escH(text);
  return escH(text.slice(0,i))+'<mark>'+escH(text.slice(i,i+q.length))+'</mark>'+escH(text.slice(i+q.length))}
function renderGl(){
  const q=norm(gq.value);
  let rows=GLOSS;
  if(q){rows=GLOSS.map(t=>{const e=norm(t.en),v=norm(t.vi);const s=e===q?0:e.startsWith(q)?1:v.startsWith(q)?2:e.includes(q)?3:v.includes(q)?4:-1;return [s,t]}).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
  gm.textContent=q?('Tìm thấy '+rows.length+' thuật ngữ'):('Có '+GLOSS.length+' thuật ngữ kinh tế – gõ để lọc');
  gL.innerHTML=rows.length?rows.slice(0,60).map(t=>'<li><div class="gl-t"><b lang="en">'+hl(t.en,q)+'</b><span>'+hl(t.vi||'—',q)+'</span>'+(t.note?'<small lang="en">'+escH(t.note)+'</small>':'')+'</div>'+sayBtn(t.en)+'</li>').join('')
    :'<li><span class="gl-empty">Không tìm thấy “'+escH(gq.value)+'”. Thử từ khác hoặc gõ không dấu.</span></li>'}
let lastFocus=null;
function openGlossary(){GLOSS=glossary();lastFocus=D.activeElement;gl.hidden=false;fab.setAttribute('aria-expanded','true');renderGl();gq.focus();gq.select()}
function closeGlossary(){gl.hidden=true;fab.setAttribute('aria-expanded','false');(lastFocus&&lastFocus.focus?lastFocus:fab).focus({preventScroll:true})}
window.ehGlossary={open:openGlossary,close:closeGlossary};
fab.addEventListener('click',openGlossary);
$1('.eh-glx',gl).addEventListener('click',closeGlossary);
gl.addEventListener('click',e=>{if(e.target===gl)closeGlossary()});
gq.addEventListener('input',renderGl);
gl.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();closeGlossary();return}
  if(e.key==='Enter'&&e.target===gq){const b=$1('.eh-say',gL);if(b){e.preventDefault();ehSay(b.dataset.say,b)}return}
  if(e.key==='Tab'){const f=$all('button,input',gl).filter(visible),i=f.indexOf(D.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});

/* ---------- 5. Sao lưu & khôi phục dữ liệu (JSON) ---------- */
const SKIP=k=>/^sb-|supabase\.auth|^__/i.test(k);  // không xuất phiên đăng nhập
function collect(){const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&!SKIP(k))data[k]=localStorage.getItem(k)}return data}
function bkMsg(t,cls){const m=$1('#ehBkMsg');if(m){m.className='eh-bkmsg '+(cls||'');m.textContent=t}}
/* Trong trình xem Artifact của Claude, tải file phải đi qua capability "downloads"; ngoài đó dùng link blob thường */
const dlCap=(window.claude&&typeof window.claude.use==='function')?Promise.resolve(window.claude.use('downloads')).catch(()=>null):Promise.resolve(null);
async function exportBackup(){
  const data=collect(),n=Object.keys(data).length;
  const d=new Date(),pad=x=>String(x).padStart(2,'0'),stamp=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'-'+pad(d.getHours())+pad(d.getMinutes());
  const name='econhub-sao-luu-'+stamp+'.json';
  const json=JSON.stringify({app:'EconHub',kind:'localStorage-backup',version:1,exportedAt:d.toISOString(),count:n,data},null,2);
  const okMsg=()=>bkMsg('Đã xuất '+n+' mục dữ liệu (tiến độ, chuỗi ngày, EconCoins, vật phẩm…) vào file '+name+'.','ok');
  const dl=await dlCap;
  if(dl&&typeof dl.save==='function'){
    try{await dl.save({filename:name,data:json});okMsg()}
    catch(e){const c=e&&e.code;bkMsg(c==='declined'?'Bạn đã hủy lưu file sao lưu.':c==='rate_limited'?'Đang có một hộp thoại lưu file mở – thử lại sau giây lát.':'Không lưu được file ở chế độ xem này ('+(c||'lỗi')+').','bad')}
    return}
  const a=D.createElement('a');a.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));a.download=name;D.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);okMsg()}
let pending=null;
function readBackup(file){
  pending=null;const box=$1('#ehBkConfirm');box.hidden=true;
  if(!file)return;
  if(file.size>15*1024*1024){bkMsg('File quá lớn (tối đa 15 MB).','bad');return}
  const r=new FileReader();
  r.onload=()=>{let j;try{j=JSON.parse(r.result)}catch(e){bkMsg('File không phải JSON hợp lệ.','bad');return}
    const data=j&&j.app==='EconHub'&&j.data&&typeof j.data==='object'&&!Array.isArray(j.data)?j.data:null;
    if(!data){bkMsg('Đây không phải file sao lưu EconHub (thiếu "app":"EconHub" hoặc mục "data").','bad');return}
    const keys=Object.keys(data).filter(k=>!SKIP(k)&&typeof data[k]==='string');
    if(!keys.length){bkMsg('File sao lưu không có dữ liệu để khôi phục.','bad');return}
    pending={data,keys};
    const when=j.exportedAt?new Date(j.exportedAt).toLocaleString('vi-VN'):'không rõ thời điểm';
    $1('#ehBkInfo').innerHTML='Khôi phục <b>'+keys.length+' mục</b> từ bản sao lưu lúc <b>'+escH(when)+'</b>? Dữ liệu hiện tại trùng tên sẽ bị ghi đè, sau đó trang sẽ tải lại.';
    box.hidden=false;bkMsg('');$1('#ehBkYes').focus()};
  r.onerror=()=>bkMsg('Không đọc được file.','bad');
  r.readAsText(file)}
function applyBackup(){
  if(!pending)return;let ok=0;
  try{pending.keys.forEach(k=>{localStorage.setItem(k,pending.data[k]);ok++})}catch(e){bkMsg('Bộ nhớ trình duyệt đầy – mới khôi phục được '+ok+'/'+pending.keys.length+' mục.','bad');return}
  bkMsg('Đã khôi phục '+ok+' mục. Đang tải lại…','ok');pending=null;setTimeout(()=>location.reload(),700)}
function wireBackup(){
  const card=$1('#ehBackup');if(!card||card.dataset.wired)return;card.dataset.wired='1';
  $1('#ehBkExport').addEventListener('click',exportBackup);
  const fi=$1('#ehBkFile');
  $1('#ehBkImport').addEventListener('click',()=>{fi.value='';fi.click()});
  fi.addEventListener('change',()=>readBackup(fi.files[0]));
  $1('#ehBkYes').addEventListener('click',applyBackup);
  $1('#ehBkNo').addEventListener('click',()=>{pending=null;$1('#ehBkConfirm').hidden=true;bkMsg('Đã hủy khôi phục.')})}
wireBackup();
window.ehBackup={collect,exportBackup,readBackup,applyBackup};
})();
