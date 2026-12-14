/* ================= CẤU HÌNH ADMIN ================= */
const CFG = {
    url: "https://bhmzyxjkepedyyonghee.supabase.co",
    key: "sb_publishable_YsDcJvRkFb2oYzb2naiRMQ_dWihYIx5",
    bucket: "videos"
};
const COURSE_ORDER=["Microeconomics","Macroeconomics","Principles of Finance"];
const COURSE_VI={"Microeconomics":"Kinh tế vi mô","Macroeconomics":"Kinh tế vĩ mô","Principles of Finance":"Nguyên lý tài chính"};

/* Dữ liệu bài tập mẫu cho 3 môn */
const EXAMS = {
  "Microeconomics": {
    title: "Bài tập Kinh tế vi mô",
    mcq: [
      { q: "If the price of coffee increases by 10% and quantity demanded drops by 20%, demand is:", o: ["Inelastic (0.5)", "Elastic (2.0)", "Unitary elastic (1.0)", "Perfectly inelastic"], a: 1, exp: "<b>Lời giải chi tiết:</b> $E_d = \\frac{\\%\\Delta Q}{\\%\\Delta P} = \\frac{-20\\%}{10\\%} = -2$. Giá trị tuyệt đối là 2.0 > 1 nên cầu co giãn nhiều (Elastic)." },
      { q: "Which of the following will cause a SHIFT in the demand curve for tea?", o: ["A change in the price of tea", "An increase in consumer income", "A change in production cost of tea", "A tax on tea sellers"], a: 1, exp: "<b>Lời giải chi tiết:</b> Thu nhập người tiêu dùng thay đổi làm dịch chuyển toàn bộ đường cầu. Giá trà thay đổi chỉ gây di chuyển dọc đường cầu." }
    ],
    essay: [
      { q: "Distinguish between Opportunity Cost and Accounting Cost with a real-world example.", exp: "<b>Lời giải chi tiết:</b><br>- <b>Accounting Cost (Chi phí kế toán):</b> Chi phí tiền mặt thực tế chi ra.<br>- <b>Opportunity Cost (Chi phí cơ hội):</b> Giá trị của phương án tốt nhất bị bỏ qua (Ví dụ: Bỏ việc lương $1,000/tháng để đi học thì $1,000 đó là chi phí cơ hội)." }
    ]
  },
  "Macroeconomics": {
    title: "Bài tập Kinh tế vĩ mô",
    mcq: [
      { q: "Which item is directly included in the calculation of current year GDP?", o: ["Sale of a 2020 used car", "Government spending on a new public highway", "Purchase of company stocks", "Steel sold to an automobile manufacturer"], a: 1, exp: "<b>Lời giải chi tiết:</b> Chi tiêu chính phủ xây đường cao tốc mới ($G$) tạo ra sản phẩm/dịch vụ mới trong năm. Xe cũ và cổ phiếu không tính vào GDP." }
    ],
    essay: [
      { q: "Why does high inflation reduce real purchasing power if wages stay constant?", exp: "<b>Lời giải chi tiết:</b><br>Khi lạm phát cao mà tiền lương danh nghĩa không đổi, sức mua thực tế bị giảm vì $\\text{Real Wage} = \\frac{\\text{Nominal Wage}}{\\text{Price Level}}$. Cùng một số tiền lương sẽ mua được ít hàng hóa hơn." }
    ]
  },
  "Principles of Finance": {
    title: "Bài tập Nguyên lý tài chính",
    mcq: [
      { q: "If nominal interest rate is 8% and annual inflation is 3%, the real interest rate is approximately:", o: ["11%", "5%", "2.66%", "24%"], a: 1, exp: "<b>Lời giải chi tiết:</b> Theo công thức Fisher: $\\text{Lãi suất thực} \\approx \\text{Lãi suất danh nghĩa} - \\text{Lạm phát} = 8\\% - 3\\% = 5\\%$." }
    ],
    essay: [
      { q: "Explain the 3 primary functions of money in a modern economy.", exp: "<b>Lời giải chi tiết:</b><br>1. <b>Medium of Exchange:</b> Phương tiện trung gian thanh toán.<br>2. <b>Unit of Account:</b> Đơn vị đo lường định giá.<br>3. <b>Store of Value:</b> Phương tiện cất giữ giá trị theo thời gian." }
    ]
  }
};

/* Dữ liệu mẫu bài giảng */
const DEMO=[];
const STEPS=[
 {k:"video",t:"Video",goal:"Mục tiêu: hiểu khái niệm cốt lõi qua bài giảng ngắn."},
 {k:"terms",t:"Key terms",goal:"Mục tiêu: nắm thuật ngữ trọng tâm và hệ thống hóa nội dung bài."},
 {k:"check",t:"Check yourself",goal:"Mục tiêu: tự kiểm tra xem mình đã hiểu bài chưa."},
 {k:"cards",t:"Flashcards",goal:"Mục tiêu: củng cố ghi nhớ thuật ngữ."},
 {k:"quiz",t:"Quiz",goal:"Mục tiêu: đánh giá mức độ hiểu và vận dụng thuật ngữ."}
];

/* ================= TIỆN ÍCH ================= */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=x=>String(x==null?"":x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const toast=t=>{const e=$("#toast");e.textContent=t;e.style.display="block";clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.display="none",3500)};
const ytId = u => {
  u = String(u || "").trim();
  if (!u) return "";
  const m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/);
  if (m && m[1]) return m[1];
  return /^[\w-]{11}$/.test(u) ? u : "";
};
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ================= NỀN KINH TẾ (SVG) ================= */
(function(){
  let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  let h='<defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--brand)" stop-opacity=".22"/><stop offset="1" stop-color="var(--brand)" stop-opacity="0"/></linearGradient><pattern id="gp" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="var(--grid)" stroke-width="1"/></pattern></defs>';
  h+='<rect width="1440" height="900" fill="url(#gp)" opacity=".8"/>';
  for(let i=0;i<8;i++){const bh=40+i*i*5+rnd()*20;h+=`<rect x="${1090+i*40}" y="${230-bh}" width="26" height="${bh}" rx="3" fill="var(--ink)" opacity=".06"/>`}
  [["$",90,170,150],["%",1210,430,120],["€",640,120,110],["₫",300,330,120],["¥",1320,120,100],["GDP ↑",470,520,70],["CPI",900,330,70]].forEach(t=>{
    h+=`<text x="${t[1]}" y="${t[2]}" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="700" font-size="${t[3]}" fill="var(--ink)" opacity=".05">${t[0]}</text>`});
  let y=760,pts=[];
  for(let i=0;i<36;i++){
    const x=20+i*40,o=y;y=Math.max(260,y-(rnd()*38-9));const c=y;
    const hi=Math.min(o,c)-rnd()*24,lo=Math.max(o,c)+rnd()*24,col=c<o?"var(--brand)":"var(--amber)";
    h+=`<g opacity=".3"><line x1="${x}" x2="${x}" y1="${hi}" y2="${lo}" stroke="${col}" stroke-width="2"/><rect x="${x-8}" y="${Math.min(o,c)}" width="16" height="${Math.max(Math.abs(o-c),4)}" fill="${col}"/></g>`;
    pts.push(x+","+(c-10));
  }
  h+=`<polygon points="${pts.join(" ")} 1420,900 20,900" fill="url(#ag)"/>`;
  h+=`<polyline points="${pts.join(" ")}" fill="none" stroke="var(--brand)" stroke-width="3" stroke-linejoin="round" opacity=".45"/>`;
  document.getElementById("bgart").innerHTML=h;
})();

/* ================= ĐỒ THỊ CUNG – CẦU ================= */
function curve(){
  const s=+$("#shift").value,X=q=>40+q*3.4,Y=p=>250-p*1.55;
  const set=(id,q1,p1,q2,p2)=>{const e=$(id);e.setAttribute("x1",X(q1));e.setAttribute("y1",Y(p1));e.setAttribute("x2",X(q2));e.setAttribute("y2",Y(p2))};
  const dq1=Math.max(0,s-48),dq2=Math.min(95,100+s);set("#dL",dq1,100+s-dq1,dq2,100+s-dq2);set("#sL",0,20,95,115);
  const q=(80+s)/2,p=20+q;
  $("#pt").setAttribute("cx",X(q));$("#pt").setAttribute("cy",Y(p));
  set("#vq",q,0,q,p);set("#vp",0,p,q,p);
  const dql=Math.min(80,dq2);$("#dT").setAttribute("x",X(dql));$("#dT").setAttribute("y",Y(105+s-dql)-8);
  $("#sT").setAttribute("x",X(95));$("#sT").setAttribute("y",Y(115)-12);$("#sT").setAttribute("text-anchor","end");
  $("#eq").textContent="Equilibrium: price "+p.toFixed(0)+", quantity "+q.toFixed(0);
}
$("#shift").oninput=curve;curve();

/* ================= ÂM THANH ================= */
let AC=null,soundOn=store.get("econhub-sound2",false);
function tone(f,t0,d,type,vol){if(!soundOn)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+t0;o.type=type||"sine";o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.12,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
const SFX={ok:()=>{tone(523,0,.12);tone(784,.1,.2)},no:()=>{tone(260,0,.18,"triangle",.08)},flip:()=>tone(700,0,.05,"triangle",.05),done:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.22,"triangle",.12))};
function paintSound(){$("#snd").setAttribute("aria-pressed",soundOn);$("#snd").title="Âm thanh phản hồi ("+(soundOn?"đang bật":"đang tắt")+")";$("#snd").setAttribute("aria-label",soundOn?"Tắt âm thanh phản hồi":"Bật âm thanh phản hồi");$("#sndwave").setAttribute("d",soundOn?"M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14":"M22 9l-6 6M16 9l6 6")}
$("#snd").onclick=()=>{soundOn=!soundOn;store.set("econhub-sound2",soundOn);paintSound();SFX.ok()};paintSound();

/* ================= GIAO DIỆN SÁNG/TỐI ================= */
(function(){const t=store.get("econhub-theme",null);if(t)document.documentElement.dataset.theme=t})();
$("#theme").onclick=()=>{const dark=document.documentElement.dataset.theme?document.documentElement.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;const n=dark?"light":"dark";document.documentElement.dataset.theme=n;store.set("econhub-theme",n)};

/* ================= TIẾN ĐỘ HỌC TẬP ================= */
let P=store.get("econhub-progress",{steps:{},quiz:{},weak:{},last:null});
(function migrate(){const old=store.get("econhub-done",null);if(Array.isArray(old)&&old.length){old.forEach(id=>{P.steps[id]=[1,1,1,1,1]});store.set("econhub-done",[]);saveP()}})();
function saveP(){store.set("econhub-progress",P)}
const stepsOf=id=>P.steps[id]||[0,0,0,0,0];
const doneCount=id=>stepsOf(id).filter(Boolean).length;
const isDone=id=>doneCount(id)===5;
function markStep(id,i){const s=stepsOf(id).slice();s[i]=1;P.steps[id]=s;P.last=id;saveP()}

/* ================= DỮ LIỆU ================= */
let LESSONS=DEMO,COURSES=[],TERMS=[];
const courseIdx=c=>{const i=COURSE_ORDER.indexOf(c);return i>=0?i:COURSE_ORDER.length+COURSES.indexOf(c)};
const courseColor=c=>`var(--c${courseIdx(c)%3})`;
const courseVi=c=>COURSE_VI[c]||c;
function rebuild(){
  COURSES=[...new Set(LESSONS.map(l=>l.course))];
  COURSES.sort((a,b)=>courseIdx(a)-courseIdx(b));
  LESSONS.sort((a,b)=>courseIdx(a.course)-courseIdx(b.course)||a.id-b.id);
  TERMS=LESSONS.flatMap(l=>(l.terms||[]).map(t=>({en:t[0],vi:t[1]||"",def:t[2]||"",lesson:l.id,course:l.course})));
}
rebuild();

/* ================= ĐIỀU HƯỚNG (hash router) ================= */
function route(){
  const h=location.hash.replace(/^#\/?/,"");const [page,arg]=h.split("/");
  const name=page==="lesson"?"lesson":page==="practice"?"practice":page==="review"?"review":page==="progress"?"progress":page==="admin"?"admin":page==="teacher"?"teacher":page==="english"?"english":page==="study"?"study":page==="login"?"login":page==="tutor"?"tutor":"home";
  $$(".view").forEach(v=>v.classList.toggle("on",v.id==="v-"+name));
  const navName=name==="lesson"?"home":name;
  $$("[data-nav]").forEach(a=>{if(a.dataset.nav===navName)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(name==="home")renderHome();
  if(name==="lesson")openLesson(+arg,0);
  if(name==="practice")renderPractice();
  if(name==="review")renderReview();
  if(name==="progress"){renderProgress();window.xhProgress&&xhProgress()}
  if(name==="study"&&window.xhStudy)xhStudy();
  if(name==="login"&&window.xhLogin)xhLogin();
  if(name==="tutor"){window.xhTutor&&xhTutor()}else if(window.EHTutor)EHTutor.stop();
  if(name==="admin"||name==="teacher")renderAdm();
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);

/* ================= TRANG CHỦ ================= */
let filter="all";
function nextLesson(){
  if(P.last&&LESSONS.find(l=>l.id===P.last)&&!isDone(P.last))return LESSONS.find(l=>l.id===P.last);
  return LESSONS.find(l=>!isDone(l.id))||null;
}
function ring(pct,color){const r=22,c=2*Math.PI*r;return `<svg class="ring" width="56" height="56" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="${r}" fill="none" stroke="var(--soft)" stroke-width="6"/><circle cx="28" cy="28" r="${r}" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-pct)}" transform="rotate(-90 28 28)"/><text x="28" y="33" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${Math.round(pct*100)}%</text></svg>`}
function renderHome(){
  const n=nextLesson(),started=Object.keys(P.steps).length>0;
  $("#heroCta").innerHTML=n?`<a class="btn" href="#/lesson/${n.id}">${started?"Học tiếp":"Bắt đầu bài đầu tiên"}</a><a class="btn ghost" href="#lib">Xem tất cả bài học</a>`:`<a class="btn ghost" href="#lib">Xem tất cả bài học</a>`;
  $("#heroCta").querySelector('a[href="#lib"]').onclick=e=>{e.preventDefault();$("#lib").scrollIntoView({behavior:"smooth"})};
  $("#resume").innerHTML=n&&started?`<div class="resume" style="border-top:1px solid var(--line)">${ring(doneCount(n.id)/5,courseColor(n.course))}<div><span class="k">Đang học · ${esc(courseVi(n.course))}</span><h3>${esc(n.title)}</h3><span class="k">Bước tiếp theo: ${STEPS[stepsOf(n.id).findIndex(x=>!x)]?.t||"Quiz"}</span></div></div>`:"";
  $("#filters").innerHTML=[["all","Tất cả",LESSONS.length],...COURSES.map(c=>[c,courseVi(c),LESSONS.filter(l=>l.course===c).length])].map(([v,t,k])=>`<button class="chip" aria-pressed="${filter===v}" data-v="${esc(v)}">${esc(t)}<span class="n">${k}</span></button>`).join("");
  $$("#filters .chip").forEach(b=>b.onclick=()=>{filter=b.dataset.v;renderHome()});
  const list=LESSONS.filter(l=>filter==="all"||l.course===filter);
  $("#libCount").textContent=LESSONS.filter(l=>isDone(l.id)).length+"/"+LESSONS.length+" bài đã hoàn thành";
  $("#grid").innerHTML=list.map(cardHTML).join("")||'<div class="card empty">Chưa có bài học nào trong học phần này.</div>';
}
function cardHTML(l){
  const s=stepsOf(l.id),hasVid=l.videoId||l.videoUrl;
  const status=isDone(l.id)?'<span class="tag ok">✓ Đã hoàn thành</span>':!hasVid?'<span class="tag wait">Video đang sản xuất</span>':`<span class="tag">${l.min} phút</span>`;
  const no=LESSONS.filter(x=>x.course===l.course).indexOf(l)+1;
  const qCount = (l.questions && l.questions.length) ? l.questions.length : (l.q ? 1 : 0);
  return `<a class="card lcard" href="#/lesson/${l.id}" style="--cc:${courseColor(l.course)};text-decoration:none;color:inherit"><div class="top"></div><div class="in"><div class="meta"><span class="course">${esc(courseVi(l.course))} · Bài ${no}</span>${status}</div><h3>${esc(l.title)}</h3><span class="mute" style="font-size:13px">${(l.terms||[]).length} thuật ngữ · ${qCount} câu tự kiểm tra</span><div class="foot"><div class="dots" aria-label="Đã xong ${doneCount(l.id)}/5 bước">${s.map(x=>`<i class="${x?"on":""}"></i>`).join("")}</div><span>${doneCount(l.id)}/5 bước</span></div></div></a>`;
}

/* ================= BÀI HỌC (vòng học 5 bước) ================= */
let L=null,step=0;
function openLesson(id,startAt){
  L=LESSONS.find(l=>l.id===id);
  if(!L){$("#v-lesson").innerHTML='<div class="card empty">Không tìm thấy bài học. <a href="#/">Về thư viện</a></div>';return}
  const s=stepsOf(id);step=startAt||Math.max(0,s.findIndex(x=>!x));if(step<0||isDone(id))step=0;
  P.last=id;saveP();renderLesson();
}
function renderLesson(){
  const cc=courseColor(L.course),s=stepsOf(L.id);
  $("#v-lesson").style.setProperty("--cc",cc);
  $("#v-lesson").innerHTML=`
   <div class="lhead"><a class="iconbtn" href="#/" aria-label="Quay lại thư viện"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg></a>
   <div><small>${esc(courseVi(L.course))}</small><h1>${esc(L.title)}</h1></div></div>
   <nav class="stepper" aria-label="Các bước của bài học">${STEPS.map((st,i)=>`<button data-s="${i}" class="${s[i]?"done":""}" ${i===step?'aria-current="step"':""}><b>${s[i]&&i!==step?"✓":i+1}</b><span class="lbl">${st.t}</span></button>`).join("")}</nav>
   <div class="card stage" id="stage"></div>`;
  $$(".stepper button").forEach(b=>b.onclick=()=>{step=+b.dataset.s;renderLesson()});
  ({video:stVideo,terms:stTerms,check:stCheck,cards:stCards,quiz:stQuiz})[STEPS[step].k]($("#stage"));
}
function head(){return `<h2>Bước ${step+1}. ${STEPS[step].t}</h2><p class="goal">${STEPS[step].goal}</p>`}
function navBtns(nextLabel,disabled){return `<div class="nav">${step>0?'<button class="btn ghost" id="back">← Bước trước</button>':"<span></span>"}<button class="btn" id="next" ${disabled?"disabled":""}>${nextLabel||"Tiếp tục →"}</button></div>`}
function wireNav(){const b=$("#back");if(b)b.onclick=()=>{step--;renderLesson()};$("#next").onclick=()=>{markStep(L.id,step);step++;renderLesson()}}
function stVideo(el) {
  let yt = L.videoId || "";
  let mp4 = L.videoUrl || "";

  if (yt && (yt.startsWith("http") || yt.includes(".mp4"))) {
    if (yt.includes(".mp4") || yt.includes("/storage/v1/object/public/")) {
      mp4 = yt;
      yt = "";
    } else {
      yt = ytId(yt);
    }
  }

  const v = yt ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(yt)}?autoplay=0&rel=0" allowfullscreen title="${esc(L.title)}"></iframe>` :
            mp4 ? `<video controls preload="metadata" style="width:100%;height:100%;border-radius:8px;"><source src="${esc(mp4)}" type="video/mp4">Trình duyệt không hỗ trợ thẻ video.</video>` :
            `<div class="ph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3"/></svg><div style="font-weight:600">Video bài này đang được sản xuất</div><div style="font-size:13px;opacity:.8;margin-top:4px">Bạn vẫn có thể học tiếp thuật ngữ và tự kiểm tra ở các bước sau.</div></div>`;

  el.innerHTML = head() + `<div class="player">${v}</div>` + navBtns(yt || mp4 ? "Đã xem xong →" : "Bỏ qua, học thuật ngữ →");
  wireNav();
}
function stTerms(el){
  el.innerHTML=head()+`<div class="terms">${(L.terms||[]).map(t=>`<div class="term"><b lang="en">${esc(t[0])}</b> <span class="vi">· ${esc(t[1])}</span>${t[2]?`<p lang="en">${esc(t[2])}</p>`:""}</div>`).join("")||'<p class="mute">Bài này chưa có thuật ngữ.</p>'}</div>`+
   (L.sum?`<div class="summary"><h3>Summary</h3><p lang="en">${esc(L.sum)}</p></div>`:"")+navBtns();wireNav();
}
function optsHTML(arr){return arr.map((t,i)=>`<button class="opt" data-i="${i}"><span class="l">${"ABCD"[i]||i+1}</span><span lang="en">${esc(t)}</span></button>`).join("")}
function stCheck(el){
  const qList = (L.questions && L.questions.length) ? L.questions : (L.q ? [{q: L.q, o: L.o, a: L.a}] : []);
  if(!qList.length){el.innerHTML=head()+'<p class="mute">Bài này chưa có câu hỏi tự kiểm tra.</p>'+navBtns();wireNav();return}
  
  let qIdx = 0;
  function drawQ(){
    const currentQ = qList[qIdx];
    el.innerHTML = head() + `
      <p class="mute" style="font-size:13px;margin:0 0 4px">Câu ${qIdx+1}/${qList.length}</p>
      <p class="q" lang="en">${esc(currentQ.q)}</p>
      <div id="co">${optsHTML(currentQ.o)}</div>
      <div class="fb" id="cfb"></div>
      <div class="nav">
        ${step > 0 ? '<button class="btn ghost" id="back">← Bước trước</button>' : '<span></span>'}
        <button class="btn" id="next" disabled>${qIdx < qList.length - 1 ? 'Câu tiếp theo →' : 'Tiếp tục →'}</button>
      </div>`;
    
    if($("#back")) $("#back").onclick = () => { step--; renderLesson(); };
    
    $$("#co .opt").forEach(b => b.onclick = () => {
      const right = +b.dataset.i === currentQ.a;
      $$("#co .opt").forEach(x => { x.disabled = true; if(+x.dataset.i === currentQ.a) x.classList.add("ok"); });
      if(!right) b.classList.add("no");
      right ? SFX.ok() : SFX.no();window.xhAns&&xhAns(right);
      $("#cfb").className = "fb " + (right ? "ok" : "no");
      $("#cfb").textContent = right ? "Chính xác! Bạn đã hiểu ý chính của bài." : "Chưa đúng. Đáp án đúng được tô xanh – hãy xem lại phần Summary ở bước 2.";
      $("#next").disabled = false;
    });

    $("#next").onclick = () => {
      if(qIdx < qList.length - 1) {
        qIdx++;
        drawQ();
      } else {
        markStep(L.id, step);
        step++;
        renderLesson();
      }
    };
  }
  drawQ();
}

function flashWidget(host, terms, onFlip) {
  if (!terms || !terms.length) {
    host.innerHTML = '<p class="mute">Chưa có thuật ngữ để ôn.</p>';
    return;
  }

  let deck = [...terms];
  let i = 0;
  let isAuto = false;
  let isShuffled = false;
  let autoTimer = null;

  function clearAuto() {
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
  }

  function startAutoLoop() {
    clearAuto();
    if (!isAuto) return;

    autoTimer = setTimeout(() => {
      const cardBtn = host.querySelector(".flash");
      if (cardBtn && !cardBtn.classList.contains("flip")) {
        cardBtn.classList.add("flip");
        SFX.flip();
      }

      autoTimer = setTimeout(() => {
        i = (i + 1) % deck.length;
        draw(1);
        startAutoLoop();
      }, 3500);
    }, 3000);
  }

  function draw(direction = 0) {
    const t = deck[i];
    const slideClass = direction > 0 ? 'flash-slide-left' : direction < 0 ? 'flash-slide-right' : '';

    host.innerHTML = `
      <button class="flash ${slideClass}" aria-label="Thẻ: ${esc(t.en)}. Bấm để lật">
        <div class="face front">
          <b lang="en">${esc(t.en)}</b>
          <span class="hint">Bấm vào thẻ để xem nghĩa</span>
        </div>
        <div class="face back">
          <b>${esc(t.vi)}</b>
          ${t.def ? `<span lang="en">${esc(t.def)}</span>` : ""}
          <span class="hint">Bấm vào thẻ để lật lại</span>
        </div>
      </button>

      <!-- Thanh điều hướng dồn nút Play, Shuffle, Arrow về cùng 1 hàng -->
      <div class="fcrow" style="position:relative; margin-top:16px;">
        <!-- Nút Play & Shuffle nằm góc bên trái -->
        <div style="position:absolute; left:0; display:flex; gap:8px;">
          <button class="iconbtn ${isAuto ? 'active-tool' : ''}" id="btnAuto" title="${isAuto ? 'Dừng tự động' : 'Tự động chạy'}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:18px;height:18px">
              ${isAuto ? '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>' : '<polygon points="5 3 19 12 5 21 5 3"/>'}
            </svg>
          </button>
          <button class="iconbtn ${isShuffled ? 'active-tool' : ''}" id="btnShuffle" title="Trộn thứ tự thẻ">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:18px;height:18px">
              <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>
            </svg>
          </button>
        </div>

        <!-- Cụm mũi tên và số đếm nằm chính giữa -->
        <button class="iconbtn" data-d="-1" aria-label="Thẻ trước">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <span class="c" style="min-width:60px; text-align:center;">${i + 1} / ${deck.length}</span>
        <button class="iconbtn" data-d="1" aria-label="Thẻ tiếp">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
        </button>
      </div>`;

    const cardBtn = host.querySelector(".flash");
    cardBtn.onclick = () => {
      cardBtn.classList.toggle("flip");
      SFX.flip();
      if (onFlip) onFlip();
    };

    host.querySelectorAll("[data-d]").forEach(b => b.onclick = () => {
      clearAuto();
      const dir = +b.dataset.d;
      i = (i + dir + deck.length) % deck.length;
      draw(dir);
      if (isAuto) startAutoLoop();
    });

    host.querySelector("#btnShuffle").onclick = () => {
      clearAuto();
      isShuffled = !isShuffled;
      deck = isShuffled ? shuffle(terms) : [...terms];
      i = 0;
      draw(0);
      toast(isShuffled ? "Đã trộn thứ tự thẻ!" : "Đã khôi phục thứ tự ban đầu.");
      if (isAuto) startAutoLoop();
    };

    host.querySelector("#btnAuto").onclick = () => {
      isAuto = !isAuto;
      if (isAuto) {
        toast("Đã bật tự động phát!");
        startAutoLoop();
      } else {
        clearAuto();
        toast("Đã tắt tự động phát.");
      }
      draw(0);
    };
  }
  draw();
}

function stCards(el){
  el.innerHTML=head()+'<div id="lfc"></div>'+navBtns();wireNav();
  flashWidget($("#lfc"),(L.terms||[]).map(t=>({en:t[0],vi:t[1],def:t[2]})));
}
function makeQuestion(t,pool){
  const others=shuffle([...new Set(pool.filter(x=>x.en!==t.en).map(x=>x.en))]).slice(0,3);
  const useDef=t.def&&Math.random()<.5;
  return {prompt:useDef?t.def:t.vi,kind:useDef?"Định nghĩa tiếng Anh":"Nghĩa tiếng Việt",ans:t.en,opts:shuffle([t.en,...others]),term:t};
}
function stQuiz(el){
  const own=(L.terms||[]).map(t=>({en:t[0],vi:t[1],def:t[2]}));
  if(!own.length){el.innerHTML=head()+'<p class="mute">Bài này chưa có thuật ngữ để làm quiz.</p>'+navBtns("Hoàn thành bài ✓");$("#next").onclick=()=>{markStep(L.id,4);finish(null)};const b=$("#back");if(b)b.onclick=()=>{step--;renderLesson()};return}
  const qs=shuffle(own).map(t=>makeQuestion(t,TERMS.length>=4?TERMS:own));let k=0,score=0;
  function draw(){
    const q=qs[k];
    el.innerHTML=head()+`<div class="qbar"><i style="width:${k/qs.length*100}%"></i></div><p class="mute" style="font-size:13px;margin:0 0 4px">Câu ${k+1}/${qs.length} · ${q.kind}</p><p class="q" ${q.kind.includes("Anh")?'lang="en"':""}>${esc(q.prompt)}</p><div id="qo">${optsHTML(q.opts)}</div><div class="fb" id="qfb"></div><div class="nav">${step>0?'<button class="btn ghost" id="back">← Bước trước</button>':"<span></span>"}<button class="btn" id="qn" disabled>${k<qs.length-1?"Câu tiếp →":"Xem kết quả"}</button></div>`;
    $("#back").onclick=()=>{step--;renderLesson()};
    $$("#qo .opt").forEach(b=>b.onclick=()=>{
      const right=q.opts[+b.dataset.i]===q.ans;
      $$("#qo .opt").forEach(x=>{x.disabled=true;if(q.opts[+x.dataset.i]===q.ans)x.classList.add("ok")});
      if(right){score++;SFX.ok();window.xhAns&&xhAns(true);if(P.weak[q.ans]){delete P.weak[q.ans];saveP()}}else{b.classList.add("no");SFX.no();window.xhAns&&xhAns(false);P.weak[q.ans]=(P.weak[q.ans]||0)+1;saveP()}
      $("#qfb").className="fb "+(right?"ok":"no");$("#qfb").textContent=right?"Đúng rồi!":`Đáp án đúng: ${q.ans} (${q.term.vi}). Từ này đã được thêm vào mục Cần ôn.`;
      $("#qn").disabled=false;
    });
    $("#qn").onclick=()=>{k++;if(k<qs.length)draw();else{const pct=Math.round(score/qs.length*100);P.quiz[L.id]=Math.max(P.quiz[L.id]||0,pct);markStep(L.id,4);finish({score,total:qs.length,pct})}};
  }
  draw();
}
function finish(r){
  SFX.done();window.EHBoard&&EHBoard.markActivity();
  const idx=LESSONS.indexOf(L),nx=LESSONS.slice(idx+1).find(l=>!isDone(l.id))||LESSONS.find(l=>!isDone(l.id)&&l.id!==L.id);
  const all=isDone(L.id);
  $$(".stepper button").forEach((b,i)=>{b.classList.toggle("done",!!stepsOf(L.id)[i]);b.querySelector("b").textContent=stepsOf(L.id)[i]?"✓":i+1;b.removeAttribute("aria-current")});
  $("#stage").innerHTML=`<div class="finish">${r?`<div class="big">${r.score}/${r.total}</div><p style="font-weight:600;margin:4px 0">${r.pct>=80?"Xuất sắc! Bạn đã nắm vững bài này.":r.pct>=50?"Khá tốt! Ôn thêm vài thuật ngữ nhé.":"Hãy ôn lại thuật ngữ và làm lại quiz."}</p>`:""}
   <p class="mute" style="margin:0 0 18px">${all?"Bạn đã hoàn thành cả 5 bước của bài này.":"Bạn còn "+(5-doneCount(L.id))+" bước chưa hoàn thành – bấm vào thanh bước phía trên để quay lại."}</p>
   <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${nx?`<a class="btn" href="#/lesson/${nx.id}">Bài tiếp: ${esc(nx.title)} →</a>`:""}<button class="btn ghost" id="redo">Làm lại quiz</button><a class="btn ghost" href="#/review">Ôn thuật ngữ</a></div></div>`;
  $("#redo").onclick=()=>{step=4;renderLesson()};
}

/* ================= BÀI TẬP / KIỂM TRA ================= */
let currentExamCourse = "Microeconomics", examTimer = null, timeLeft = 900;
let pendingEditEx = null;
let EX_ROWS = [], exErr = null, exReady = false, currentExamId = null, admTab = "lessons";
const fromEx = r => ({ id: r.id, course: r.course, title: r.title, mcq: r.mcq || [], essay: r.essay || [], createdBy: r.created_by || null });
/* Danh sách đề của 1 học phần: ưu tiên dữ liệu trên Supabase; nếu chưa có bảng/chưa có đề nào thì dùng đề mẫu trong code */
function getExams(course) {
  if (!exErr && EX_ROWS.length) return EX_ROWS.filter(x => x.course === course);
  const b = EXAMS[course];
  return b ? [{ id: "builtin-" + course, course, title: b.title, mcq: b.mcq, essay: b.essay, raw: true }] : [];
}
const fmtExp = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
const expOut = (q, raw) => raw ? q.exp : (q.exp ? "<b>Lời giải chi tiết:</b> " + fmtExp(q.exp) : "");

function renderPractice() {
  $("#pCourseFilters").innerHTML = COURSE_ORDER.map(c => 
    `<button class="chip" aria-pressed="${currentExamCourse===c}" data-c="${c}">${courseVi(c)}</button>`
  ).join("");

  $$("#pCourseFilters .chip").forEach(b => b.onclick = () => {
    currentExamCourse = b.dataset.c;
    renderPractice();
  });

  const box = $("#pExamBox");
  if (!exReady) { box.innerHTML = '<div class="card p-card"><p class="mute" style="margin:0">Đang tải bài tập…</p></div>'; return; }
  const list = getExams(currentExamCourse);
  if (!list.length) { box.innerHTML = '<div class="card p-card"><p class="mute" style="margin:0">Chưa có bài tập cho học phần này.</p></div>'; return; }
  if (!list.some(x => String(x.id) === String(currentExamId))) currentExamId = list[0].id;
  const exam = list.find(x => String(x.id) === String(currentExamId));
  const pickHtml = list.length > 1
    ? `<div class="chips" id="pExamPick" role="group" aria-label="Chọn bài tập" style="margin-bottom:12px">${list.map(x => `<button class="chip" type="button" aria-pressed="${String(x.id) === String(currentExamId)}" data-id="${esc(x.id)}">${esc(x.title)}</button>`).join("")}</div>`
    : "";

  const admBar = (user && isStaff)
    ? `<div class="card" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:10px 14px;margin-bottom:12px"><span class="mute" style="font-size:13px">Chế độ ${isAdmin?"quản trị":"giảng dạy"}:</span>${
        !exam.raw ? (canEdit(exam) ? `<button class="btn ghost sm" type="button" id="pxEdit">Sửa bài này</button>` : "") : (!exErr && isAdmin ? `<button class="btn ghost sm" type="button" id="pxSeed">Nhập đề mẫu vào hệ thống để sửa</button>` : "")
      }<button class="btn sm" type="button" id="pxNew">+ Thêm bài tập</button></div>`
    : "";

  let html = admBar + pickHtml + `<div class="card p-card">
    <div style="margin-bottom:14px">
      <h2 style="font-size:18px">${esc(exam.title)}</h2>
    </div>
    <form id="examForm">
      <h3 style="font-size:16px;color:var(--brand);margin-bottom:10px">PHẦN 1: TRẮC NGHIỆM</h3>`;

  exam.mcq.forEach((q, i) => {
    html += `<div style="margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--line)">
      <p class="q" lang="en">Câu ${i+1}: ${esc(q.q)}</p>
      ${q.o.map((opt, oi) => `
        <label class="opt" style="cursor:pointer">
          <input type="radio" name="mcq_${i}" value="${oi}">
          <span><b>${"ABCDEF"[oi]}.</b> ${esc(opt)}</span>
        </label>
      `).join("")}
      <div class="explanation" id="exp_mcq_${i}">${expOut(q, exam.raw)}</div>
    </div>`;
  });

  html += `<h3 style="font-size:16px;color:var(--brand);margin:20px 0 10px">PHẦN 2: TỰ LUẬN</h3>`;
  exam.essay.forEach((q, i) => {
    html += `<div style="margin-bottom:16px">
      <p class="q" lang="en">Câu ${i+1}: ${esc(q.q)}</p>
      <textarea class="adm-form" style="width:100%;min-height:80px" placeholder="Nhập bài làm tự luận của bạn vào đây..."></textarea>
      <div class="explanation" id="exp_essay_${i}">${expOut(q, exam.raw)}</div>
    </div>`;
  });

  html += `<div style="margin-top:20px;display:flex;gap:10px">
    <button class="btn" type="submit">Nộp bài & Xem lời giải chi tiết</button>
  </div></form></div>`;

  $("#pExamBox").innerHTML = html;
  const goAdm = id => { admTab = "exercises"; pendingEditEx = id; location.hash = "#/admin"; };
  if ($("#pxEdit")) $("#pxEdit").onclick = () => goAdm(exam.id);
  if ($("#pxNew")) $("#pxNew").onclick = () => goAdm(null);
  if ($("#pxSeed")) $("#pxSeed").onclick = seedExercises;
  $$("#pExamPick .chip").forEach(b => b.onclick = () => { currentExamId = b.dataset.id; renderPractice(); });

  $("#examForm").onsubmit = (e) => {
    e.preventDefault();
    $$(".explanation").forEach(el => el.style.display = "block");
    toast("Đã hoàn thành! Xem đáp án chi tiết phía dưới.");
  };
}

/* ================= ÔN THUẬT NGỮ ================= */
let rf = "all";
let reviewMode = "cards";

function renderReview() {
  const weakN = TERMS.filter(t => P.weak[t.en]).length;
  const opts = [
    ["all", "Tất cả", TERMS.length],
    ["weak", "Cần ôn", weakN],
    ...COURSES.map(c => [c, courseVi(c), TERMS.filter(t => t.course === c).length])
  ];
  
  // 1. Vẽ các nút lọc học phần (Chips)
  $("#rFilters").innerHTML = opts.map(([v, t, k]) => 
    `<button class="chip" aria-pressed="${rf === v}" data-v="${esc(v)}">${esc(t)}<span class="n">${k}</span></button>`
  ).join("");
  
  $$("#rFilters .chip").forEach(b => b.onclick = () => {
    rf = b.dataset.v;
    renderReview();
  });

  // 2. Lọc danh sách thuật ngữ
  const uniq = [];
  const seen = new Set();
  TERMS.forEach(t => {
    if (!seen.has(t.en)) {
      seen.add(t.en);
      uniq.push(t);
    }
  });

  const list = uniq.filter(t => rf === "all" || (rf === "weak" ? P.weak[t.en] : t.course === rf));

  // 3. Xử lý chuyển Tab Flashcard / Quiz
  const tabF = $("#tabFlash"), tabQ = $("#tabQuiz");
  const boxF = $("#boxFlash"), boxQ = $("#boxQuiz");

  function switchMode(mode) {
    reviewMode = mode;
    if (mode === "cards") {
      tabF?.classList.add("active");
      tabQ?.classList.remove("active");
      if (boxF) boxF.style.display = "block";
      if (boxQ) boxQ.style.display = "none";
    } else {
      tabQ?.classList.add("active");
      tabF?.classList.remove("active");
      if (boxQ) boxQ.style.display = "block";
      if (boxF) boxF.style.display = "none";
    }
  }

  if (tabF && tabQ) {
    tabF.onclick = () => switchMode("cards");
    tabQ.onclick = () => switchMode("quiz");
    switchMode(reviewMode);
  }

  if (rf === "weak" && !list.length) {
    $("#rFlash").innerHTML = '<p class="mute">Chưa có từ nào cần ôn. Làm quiz ở cuối mỗi bài để hệ thống ghi nhận từ bạn hay nhầm.</p>';
    $("#rQuiz").innerHTML = '<p class="mute">Chưa có từ nào cần ôn.</p>';
    return;
  }

  // Khởi tạo giao diện Flashcard
  flashWidget($("#rFlash"), list);

  // Khởi tạo giao diện Quiz nhanh
  let sc = 0, tot = 0;
  function drawQuizQuestion() {
    if (new Set(uniq.map(x => x.en)).size < 4 || !list.length) {
      $("#rQuiz").innerHTML = '<p class="mute">Cần ít nhất 4 thuật ngữ để tạo quiz.</p>';
      return;
    }
    const t = list[Math.floor(Math.random() * list.length)];
    const Q = makeQuestion(t, uniq);
    $("#rQuiz").innerHTML = `
      <p class="mute" style="font-size:13px;margin:0 0 4px">${Q.kind}</p>
      <p class="q">${esc(Q.prompt)}</p>
      <div id="ro">${optsHTML(Q.opts)}</div>
      <div class="nav" style="justify-content: flex-end;">
        <button class="btn ghost" id="rn">Câu khác →</button>
      </div>`;

    $$("#ro .opt").forEach(b => b.onclick = () => {
      const right = Q.opts[+b.dataset.i] === Q.ans;
      tot++;
      $$("#ro .opt").forEach(x => {
        x.disabled = true;
        if (Q.opts[+x.dataset.i] === Q.ans) x.classList.add("ok");
      });

      if (right) {
        sc++;
        SFX.ok();window.xhAns&&xhAns(true);
        if (P.weak[Q.ans]) { delete P.weak[Q.ans]; saveP(); }
      } else {
        b.classList.add("no");
        SFX.no();window.xhAns&&xhAns(false);
        P.weak[Q.ans] = (P.weak[Q.ans] || 0) + 1;
        saveP();
      }
    });

    $("#rn").onclick = drawQuizQuestion;
  }
  drawQuizQuestion();
  
  window.onkeydown = (e) => {
    if (e.defaultPrevented) return; // đã xử lý bởi phím tắt chung (ux.js)
    // Chỉ chạy khi đang ở màn hình Ôn thuật ngữ
    if (!$("#v-review")?.classList.contains("on")) return;
    
    // Bỏ qua nếu đang gõ chữ trong ô input/textarea
    if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

    if (reviewMode === "cards") {
      // Điều khiển Flashcards
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        $("#rFlash")?.querySelector('[data-d="-1"]')?.click();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        $("#rFlash")?.querySelector('[data-d="1"]')?.click();
      } else if (e.key === " " || e.key === "Spacebar" || e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        $("#rFlash")?.querySelector(".flash")?.click();
      }
    } else if (reviewMode === "quiz") {
      // Chuyển câu Quiz nhanh bằng Mũi tên phải
      if (e.key === "ArrowRight") {
        e.preventDefault();
        $("#rn")?.click();
      }
    }
  };
}

/* ================= TIẾN ĐỘ ================= */
function renderProgress(){
  const done=LESSONS.filter(l=>isDone(l.id)).length,stepsDone=LESSONS.reduce((a,l)=>a+doneCount(l.id),0);
  const qv=LESSONS.map(l=>P.quiz[l.id]).filter(x=>x!=null),avg=qv.length?Math.round(qv.reduce((a,b)=>a+b,0)/qv.length):null;
  const weakN=Object.keys(P.weak).length;
  $("#pStats").innerHTML=[[`${done}/${LESSONS.length}`,"Bài đã hoàn thành"],[`${stepsDone}/${LESSONS.length*5}`,"Bước đã học"],[avg==null?"–":avg+"%","Điểm quiz trung bình"],[weakN,"Thuật ngữ cần ôn"]].map(([b,s])=>`<div class="card stat"><b>${b}</b><span>${s}</span></div>`).join("");
  $("#pCourses").innerHTML=COURSES.map(c=>{const ls=LESSONS.filter(l=>l.course===c),d=ls.reduce((a,l)=>a+doneCount(l.id),0),t=ls.length*5;return `<div class="row"><div><span>${esc(courseVi(c))}</span><span class="mute">${ls.filter(l=>isDone(l.id)).length}/${ls.length} bài</span></div><div class="pbar"><i style="width:${t?d/t*100:0}%;background:${courseColor(c)}"></i></div></div>`}).join("")||'<p class="mute">Chưa có học phần nào.</p>';
  const nexts=LESSONS.filter(l=>!isDone(l.id)).sort((a,b)=>doneCount(b.id)-doneCount(a.id)).slice(0,3);
  $("#pNext").innerHTML=nexts.map(cardHTML).join("")||'<div class="card empty">Bạn đã hoàn thành tất cả bài học. Tuyệt vời!</div>';
}

/* ================= BACKEND (Supabase) + QUẢN TRỊ ================= */
const sb = (CFG.url && CFG.key && typeof supabase !== "undefined") 
  ? supabase.createClient(CFG.url, CFG.key, {
      auth: { persistSession: true },
      global: { headers: { 'Cache-Control': 'no-cache, no-store' } }
    }) 
  : null;
let user=null, isAdmin=false, isStaff=false, userRole="student";
/* Ba vai trò: student (sinh viên, mặc định) · teacher (giáo viên) · editor (nhóm biên soạn).
   Vai trò lấy từ hàm my_role() trên Supabase (xem roles.sql). Nếu hàm chưa có hoặc lỗi thì coi là sinh viên (không mở quyền).
   Quyền ghi thật vẫn do policy (RLS) trên Supabase quyết định; giao diện chỉ ẩn/hiện nút cho gọn. */
const ROLE_VI={student:"Sinh viên",teacher:"Giáo viên",editor:"Nhóm biên soạn"};
async function checkAdmin(){
  userRole="student";
  if(sb&&user){
    try{const r=await sb.rpc("my_role");if(!r.error&&ROLE_VI[r.data])userRole=r.data}catch(e){}
  }
  isAdmin=userRole==="editor";
  isStaff=userRole==="editor"||userRole==="teacher";
  applyRoleUI();
}
/* Nhóm biên soạn sửa được mọi thứ; giáo viên chỉ sửa/xóa bài do chính mình đăng */
const canEdit=x=>!!x&&(isAdmin||(isStaff&&!!user&&x.createdBy===user.id));
function applyRoleUI(){
  $$("[data-staff]").forEach(a=>{a.style.display=isStaff?"":"none";a.textContent=isAdmin?"Quản trị":"Giảng dạy"});
  const w=$("#x-lrole");if(w)w.textContent=user?"Vai trò: "+ROLE_VI[userRole]:"";
  // Khu vực nhóm biên soạn giữ nguyên tiêu đề/nghiệp vụ gốc; giáo viên dùng route #/teacher riêng.
}
function rerenderAuth(){
  window.xhAuth&&xhAuth();applyRoleUI();
  if($("#v-admin").classList.contains("on")||$("#v-teacher").classList.contains("on"))renderAdm();
  if($("#v-practice").classList.contains("on"))renderPractice();
}
const fromRow=r=>({id:r.id,course:r.course,title:r.title,min:r.minutes,videoId:r.video_id||"",videoUrl:r.video_url||"",terms:r.terms||[],sum:r.sum||"",q:r.q||"",o:r.o||[],a:r.a||0,questions:r.questions||[],createdBy:r.created_by||null});
async function loadExercises(){
  if(!sb){exErr="chưa kết nối Supabase";EX_ROWS=[];return}
  try{
    const r=await sb.from("exercises").select("*").order("id");
    if(r.error){exErr=r.error.message;EX_ROWS=[]}else{exErr=null;EX_ROWS=r.data.map(fromEx)}
  }catch(e){exErr=String(e.message||e);EX_ROWS=[]}
}
async function loadData(){
  if(!sb){LESSONS=DEMO;await loadExercises();exReady=true;rebuild();route();return}
  await loadExercises();exReady=true;
  const r=await sb.from("lessons").select("*");
  if(r.error){toast("Không tải được dữ liệu, đang hiển thị bài mẫu.");LESSONS=DEMO}else LESSONS=r.data.length?r.data.map(fromRow):[];
  rebuild();route();
}

const DRAFT_KEY = "econhub_admin_draft";

function restoreDraft() {
  const draft = store.get(DRAFT_KEY, null);
  const form = $("#af");
  if (!draft || !form) return;
  const f = form.elements;
  if (draft.title && f.title) f.title.value = draft.title;
  if (draft.course && f.course) f.course.value = draft.course;
  if (draft.min && f.min) f.min.value = draft.min;
  if (draft.yt && f.yt) f.yt.value = draft.yt;
  if (draft.terms && f.terms) f.terms.value = draft.terms;
  if (draft.sum && f.sum) f.sum.value = draft.sum;
  if (draft.questions && f.questions) f.questions.value = draft.questions;
}

function setupAutoSave() {
  const form = $("#af");
  if (!form) return;
  form.oninput = () => {
    const f = form.elements;
    const draftData = {
      title: f.title ? f.title.value : "",
      course: f.course ? f.course.value : "",
      min: f.min ? f.min.value : "",
      yt: f.yt ? f.yt.value : "",
      terms: f.terms ? f.terms.value : "",
      sum: f.sum ? f.sum.value : "",
      questions: f.questions ? f.questions.value : ""
    };
    store.set(DRAFT_KEY, draftData);
  };
}

window.onbeforeunload = (e) => {
  const form = $("#af") || $("#ef");
  if (form && (form.elements.title?.value.trim() || form.elements.questions?.value.trim() || form.elements.mcq?.value.trim())) {
    e.preventDefault();
    return (e.returnValue = "Bạn có nội dung chưa lưu, bạn có chắc muốn rời đi?");
  }
};

function renderAdm(){
  const teacherRoute=location.hash.replace(/^#\/?/,"").split("/")[0]==="teacher";
  const b=teacherRoute?$("#admBox"):$("#editorBox");
  if(!sb){b.innerHTML='<div class="card adm-form"><p class="mute" style="margin:0">Chưa kết nối Supabase. Kiểm tra cấu hình máy chủ trong app.js.</p></div>';return}
  if(teacherRoute&&!user){
    b.innerHTML='<div class="card adm-form" style="max-width:480px"><p>Đây là khu vực giảng dạy dành riêng cho tài khoản Giáo viên.</p><a class="btn p" href="#/login">Đăng nhập / đăng ký</a></div>';return;
  }
  if(teacherRoute&&userRole!=="teacher"){
    b.innerHTML=`<div class="card adm-form" style="max-width:480px"><p><b>Tài khoản hiện tại: ${esc(ROLE_VI[userRole]||"Sinh viên")}.</b></p><p class="mute">Khu vực này chỉ dành cho Giáo viên. Nhóm biên soạn sử dụng khu vực riêng.</p><a class="btn" href="#/login">Đổi tài khoản</a></div>`;return;
  }
  if(!teacherRoute&&user&&userRole!=="editor"){
    b.innerHTML=`<div class="card adm-form" style="max-width:480px"><p><b>Tài khoản ${esc(user.email)} không thuộc nhóm biên soạn.</b></p><p class="mute">Giáo viên sử dụng khu vực giảng dạy riêng; sinh viên chỉ xem bài học và làm bài tập.</p><a class="btn p" href="${userRole==="teacher"?"#/teacher":"#/"}">${userRole==="teacher"?"Đến khu vực giảng dạy":"Về trang chủ"}</a></div>`;return;
  }
  if(!user){
    b.innerHTML='<form class="card adm-form" id="lf" style="max-width:400px"><label>Email nhóm biên soạn<input name="em" type="email" required autocomplete="username"></label><label>Mật khẩu<input name="pw" type="password" required autocomplete="current-password"></label><button class="btn" type="submit">Đăng nhập</button></form>';
    $("#lf").onsubmit=async e=>{e.preventDefault();const f=e.target.elements;const r=await sb.auth.signInWithPassword({email:f.em.value,password:f.pw.value});if(r.error)toast("Không có quyền đăng nhập: "+r.error.message)};
    return;
  }
  if(!isStaff){
    b.innerHTML=`<div class="card adm-form" style="max-width:480px"><p style="margin:0"><b>Tài khoản ${esc(user.email)} đang là Sinh viên.</b></p><p class="mute" style="margin:0">Sinh viên xem bài giảng và làm bài tập bình thường. Chỉ giáo viên và nhóm biên soạn mới được đăng bài. Nếu bạn là giáo viên, hãy nhờ nhóm biên soạn cấp quyền cho email này.</p><div><button class="btn ghost sm" id="lo">Đăng xuất</button></div></div>`;
    $("#lo").onclick=()=>sb.auth.signOut();
    return;
  }
  if(!isAdmin&&admTab!=="lessons"&&admTab!=="exercises")admTab="lessons";
  b.innerHTML=`<p class="mute">Đang đăng nhập: ${esc(user.email)} · ${ROLE_VI[userRole]} <button class="btn ghost sm" id="lo">Đăng xuất</button></p>
  <div class="mode-tabs" role="tablist" id="admTabs"><button class="mode-tab${admTab==="lessons"?" active":""}" role="tab" data-t="lessons">Thêm bài học</button><button class="mode-tab${admTab==="exercises"?" active":""}" role="tab" data-t="exercises">Thêm bài tập</button><button class="mode-tab${admTab==="en_g"?" active":""}" role="tab" data-t="en_g">Ngữ pháp</button><button class="mode-tab${admTab==="en_v"?" active":""}" role="tab" data-t="en_v">Từ vựng</button><button class="mode-tab${admTab==="en_q"?" active":""}" role="tab" data-t="en_q">Quiz Tiếng Anh</button><button class="mode-tab${admTab==="games"?" active":""}" role="tab" data-t="games">Trò chơi & phần thưởng</button><button class="mode-tab${admTab==="mini"?" active":""}" role="tab" data-t="mini">Shark Tank & Office</button><button class="mode-tab${admTab==="feedback"?" active":""}" role="tab" data-t="feedback">📬 Góp ý</button><button class="mode-tab${admTab==="studio"?" active":""}" role="tab" data-t="studio">🎬 Lecture Studio</button></div>
  <div id="admPane"></div>`;
  $("#lo").onclick=()=>sb.auth.signOut();
  if(isAdmin)$("#admTabs").insertAdjacentHTML("beforeend",'<button class="mode-tab'+(admTab==="roles"?" active":"")+'" role="tab" data-t="roles">👥 Vai trò</button>');
  else $$("#admTabs button").forEach(t=>{if(t.dataset.t!=="lessons"&&t.dataset.t!=="exercises")t.remove()});
  $("#admTabs").onclick=e=>{const t=e.target.closest("button");if(!t||t.dataset.t===admTab)return;admTab=t.dataset.t;renderAdm()};
  if(admTab==="roles"){renderAdmRoles()}else if(admTab==="studio"){window.xhStudio&&xhStudio($("#admPane"))}else if(admTab==="feedback"){window.xhFeedbackAdmin&&xhFeedbackAdmin($("#admPane"))}else if(/^en_|^games$|^mini$/.test(admTab)){window.xhAdmin&&xhAdmin(admTab,$("#admPane"))}else if(admTab==="exercises")renderAdmEx();else renderAdmLessons();
}

function renderAdmLessons(){
  const b=$("#admPane");
  b.innerHTML=`<form class="card adm-form" id="af"><input type="hidden" name="lid"><input type="hidden" name="old">
  <div class="adm-2"><label>Tên bài giảng<input name="title" required></label>
  <label>Học phần<select name="course" required>${[...new Set([...COURSE_ORDER,...COURSES])].map(c=>`<option value="${esc(c)}">${esc(courseVi(c))} (${esc(c)})</option>`).join("")}</select></label></div>
  <div class="adm-2"><label>Thời lượng video (phút)<input name="min" type="number" min="1" max="60" value="5" required></label><label>Link YouTube (hoặc ID)<input name="yt" placeholder="https://youtu.be/..."></label></div>
  <label>Tải video (.mp4, tối đa 50 MB)<input name="file" type="file" accept="video/*"></label>
  <label>Key terms (mỗi dòng: english = tiếng Việt = giải nghĩa tiếng Anh)<textarea name="terms" placeholder="demand = cầu = Quantity buyers want at each price."></textarea></label>
  <label>Summary<textarea name="sum"></textarea></label>

  <label>Danh sách câu hỏi trắc nghiệm (mỗi câu cách nhau 1 dòng trống; ghi "đúng" ở cuối đáp án đúng)
    <textarea name="questions" style="min-height:160px;" placeholder="Câu hỏi 1
A. Đáp án A
B. Đáp án B (đúng)
C. Đáp án C
D. Đáp án D

Câu hỏi 2
A. Đáp án A
B. Đáp án B
C. Đáp án C (đúng)
D. Đáp án D"></textarea>
  </label>

  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" type="submit">Lưu bài</button></div></form>
  <h2 style="font-size:18px;margin:0 0 10px">Bài đã đăng (${LESSONS.length})</h2><div id="al">${LESSONS.map(l=>`<div class="card adm-row"><span>${esc(l.title)} <small class="mute">· ${esc(courseVi(l.course))}${l.videoId||l.videoUrl?"":" · chưa có video"}</small></span><span style="display:flex;gap:6px">${canEdit(l)?`<button class="btn ghost sm" data-e="${l.id}">Sửa</button><button class="btn bad sm" data-d="${l.id}">Xóa</button>`:'<small class="mute">Bài của người khác</small>'}</span></div>`).join("")||'<p class="mute">Chưa có bài nào.</p>'}</div>`;
  
  $("#af").onsubmit=saveLesson;
  
  // Tự động kích hoạt lưu nháp & khôi phục dữ liệu
  setupAutoSave();
  restoreDraft();

  $("#al").onclick=e=>{const t=e.target.closest("button");if(!t)return;if(t.dataset.e)editLesson(+t.dataset.e);if(t.dataset.d)delLesson(+t.dataset.d)};
}

function editLesson(id){
  const l = LESSONS.find(x => x.id === id), f = $("#af").elements;
  if(!canEdit(l))return toast("Bạn chỉ sửa được bài do chính mình đăng.");
  f.lid.value = l.id; 
  f.old.value = l.videoUrl || ""; 
  f.title.value = l.title; 
  f.course.value = l.course; 
  f.min.value = l.min; 
  f.yt.value = l.videoId || "";
  f.terms.value = (l.terms || []).map(t => t.join(" = ")).join("\n");
  f.sum.value = l.sum || "";
  
  if (l.questions && l.questions.length) {
    f.questions.value = l.questions.map(q => {
      let text = q.q + "\n";
      q.o.forEach((opt, idx) => {
        text += `${"ABCD"[idx]}. ${opt}${idx === q.a ? " (đúng)" : ""}\n`;
      });
      return text.trim();
    }).join("\n\n");
  } else if (l.q) {
    let text = l.q + "\n";
    (l.o || []).forEach((opt, idx) => {
      text += `${"ABCD"[idx]}. ${opt}${idx === l.a ? " (đúng)" : ""}\n`;
    });
    f.questions.value = text.trim();
  } else {
    f.questions.value = "";
  }
  
  $("#af").scrollIntoView({behavior:"smooth"});
}

function videoPathFromUrl(url){
  const m=(url||"").match(/\/storage\/v1\/object\/public\/([^/]+)\/(.+)$/);
  return m && m[1]===CFG.bucket ? decodeURIComponent(m[2].split("?")[0]) : null;
}

async function delLesson(id){
  const l=LESSONS.find(x=>x.id===id);
  if(!canEdit(l))return toast("Bạn chỉ xóa được bài do chính mình đăng.");
  if(!confirm("Xóa bài giảng này?"))return;
  const path=videoPathFromUrl(l&&l.videoUrl);
  const r=await sb.from("lessons").delete().eq("id",id);
  if(r.error)return toast("Lỗi: "+r.error.message);
  if(path){
    const {data,error}=await sb.storage.from(CFG.bucket).remove([path]);
    if(error||!data||!data.length) toast("Đã xóa bài nhưng chưa xóa được video (kiểm tra policy Delete)",8000);
    else toast("Đã xóa bài và video");
  } else toast("Đã xóa bài");
  await loadData();
}

async function saveLesson(e) {
  e.preventDefault();
  const f = e.target.elements, btn = e.target.querySelector("[type=submit]");
  const btnTxt = btn.textContent; btn.disabled = true;
  
  try {
    if(f.lid.value&&!canEdit(LESSONS.find(x=>x.id===+f.lid.value)))throw new Error("Bạn chỉ sửa được bài do chính mình đăng.");
    let url = f.old.value;
    const file = f.file.files[0];
    
    if (file) {
      toast("Đang tải video lên... Vui lòng đợi!");
      
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;

      const { data: uploadData, error: urlError } = await sb.storage
        .from(CFG.bucket)
        .createSignedUploadUrl(fileName);

      if (urlError) throw urlError;

            const mb = n => (n / 1048576).toFixed(1);
      await new Promise((res, rej) => {
        const x = new XMLHttpRequest();
        x.open('PUT', uploadData.signedUrl);
        x.setRequestHeader('Content-Type', file.type || 'video/mp4');
        x.upload.onprogress = ev => {
          if (ev.lengthComputable) btn.textContent = 'Đang tải video… ' + Math.round(ev.loaded * 100 / ev.total) + '% (' + mb(ev.loaded) + '/' + mb(ev.total) + ' MB)';
        };
        x.onload = () => (x.status >= 200 && x.status < 300) ? res() : rej(new Error('Upload thất bại: ' + (x.statusText || x.status)));
        x.onerror = () => rej(new Error('Mất kết nối khi tải video lên'));
        x.send(file);
      });

      url = sb.storage.from(CFG.bucket).getPublicUrl(fileName).data.publicUrl;
    }

    const terms = f.terms.value.split("\n").map(s => s.split("=").map(x => x.trim())).filter(a => a.length >= 2 && a[0]).map(a => [a[0], a[1], a.slice(2).join("=")]);
    
    // Đọc danh sách nhiều câu hỏi
    const rawQuestions = f.questions.value.split(/\n\s*\n/).map(block => block.trim()).filter(Boolean);
    const parsedQuestions = rawQuestions.map(block => {
      const lines = block.split("\n").map(l => l.trim()).filter(Boolean);
      const qText = lines[0];
      const opts = [];
      let correctIdx = 0;
      
      const MARK = /\s*[\(\[]?\s*(đúng|dung|correct)\s*[\)\]]?\s*$/i;
      lines.slice(1).forEach((line, idx) => {
        let isCorrect = MARK.test(line) || /^\*/.test(line);
        // Chỉ bỏ nhãn "A." "A)" "A:" "A -" ở đầu dòng; KHÔNG cắt chữ cái đầu của đáp án (vd. "A firm…", "Buying…")
        let cleanOpt = line.replace(/^\*\s*/, "").replace(MARK, "").replace(/^[A-Da-d]\s*[.):]\s*|^[A-Da-d]\s+-\s+/, "").trim();
        opts.push(cleanOpt);
        if (isCorrect) correctIdx = idx;
      });
      
      return { q: qText, o: opts, a: correctIdx };
    });

    const row = { 
      title: f.title.value.trim(), 
      course: f.course.value.trim(), 
      minutes: +f.min.value, 
      video_id: ytId(f.yt.value), 
      video_url: url, 
      terms, 
      sum: f.sum.value.trim(), 
      questions: parsedQuestions,
      q: parsedQuestions[0]?.q || "",
      o: parsedQuestions[0]?.o || [],
      a: parsedQuestions[0]?.a || 0
    };
    
    const id = f.lid.value;
    const r = id ? await sb.from("lessons").update(row).eq("id", +id) : await sb.from("lessons").insert(row);
    if (r.error) throw r.error;
    
    // Xóa nháp sau khi lưu thành công
    store.set(DRAFT_KEY, null);
    
    toast(id ? "Đã cập nhật bài thành công!" : "Đã đăng bài thành công!");
    await loadData();
  } catch (err) {
    console.error(err);
    toast("Lỗi upload: " + (err.message || "Không thể tải file lên"));
  } finally {
    btn.disabled = false; btn.textContent = btnTxt;
  }
}

/* ================= QUẢN LÝ VAI TRÒ (chỉ nhóm biên soạn) ================= */
async function renderAdmRoles(){
  const b=$("#admPane");
  b.innerHTML='<div class="card adm-form"><p class="mute" style="margin:0">Đang tải danh sách tài khoản...</p></div>';
  const r=await sb.from("profiles").select("id,email,role,created_at").order("created_at",{ascending:false});
  if(r.error){
    b.innerHTML=`<div class="card adm-form"><p style="margin:0"><b>Chưa đọc được bảng "profiles".</b> (${esc(r.error.message)})</p><p class="mute" style="margin:0">Hãy chạy file <b>roles.sql</b> trong Supabase → SQL Editor, rồi tải lại trang.</p></div>`;
    return;
  }
  const rows=r.data||[];
  b.innerHTML=`<div class="card adm-form"><p class="mute" style="margin:0">Tài khoản mới đăng nhập mặc định là <b>Sinh viên</b>. Giáo viên cần đăng nhập bằng email ít nhất một lần thì mới xuất hiện ở đây; khi đó chọn vai trò <b>Giáo viên</b>. Bạn không thể tự đổi vai trò của chính mình.</p><input class="fld" id="rlq" placeholder="Tìm theo email..." style="margin:0"></div><h2 style="font-size:18px;margin:0 0 10px">Tài khoản (${rows.length})</h2><div id="rll"></div>`;
  const draw=()=>{
    const q=($("#rlq").value||"").trim().toLowerCase();
    $("#rll").innerHTML=rows.filter(p=>!q||(p.email||"").toLowerCase().includes(q)).map(p=>`<div class="card adm-row"><span>${esc(p.email||p.id)}</span><span>${p.id===user.id?`<small class="mute">${ROLE_VI[p.role]} (bạn)</small>`:`<select data-id="${p.id}">${Object.keys(ROLE_VI).map(k=>`<option value="${k}"${p.role===k?" selected":""}>${ROLE_VI[k]}</option>`).join("")}</select>`}</span></div>`).join("")||'<p class="mute">Không có tài khoản nào.</p>';
  };
  draw();
  $("#rlq").oninput=draw;
  $("#rll").onchange=async e=>{
    const sel=e.target.closest("select[data-id]");if(!sel)return;
    const p=rows.find(x=>x.id===sel.dataset.id),old=p.role;
    const res=await sb.rpc("set_user_role",{target:p.id,new_role:sel.value});
    if(res.error){sel.value=old;return toast("Lỗi: "+res.error.message)}
    p.role=sel.value;toast("Đã đổi "+(p.email||"tài khoản")+" thành "+ROLE_VI[p.role]);
  };
}

/* ================= BÀI TẬP (bảng "exercises") ================= */
const EX_DRAFT_KEY = "econhub_admin_ex_draft";
const EX_SQL = `create table public.exercises (
  id bigint generated always as identity primary key,
  course text not null,
  title text not null,
  mcq jsonb not null default '[]',
  essay jsonb not null default '[]',
  created_at timestamptz default now()
);
alter table public.exercises enable row level security;
create policy "exercises public read" on public.exercises for select using (true);
create policy "exercises admin write" on public.exercises for all to authenticated using (true) with check (true);
-- Sau khi tạo bảng, chạy thêm file roles.sql để phân quyền theo vai trò.`;

const LETTERS = "ABCDEF";
const OPT_RE = /^\s*\*?\s*[A-Fa-f]\s*[.):]\s*|^\s*\*?\s*[A-Fa-f]\s+-\s+/;
const MARK_RE = /\s*[\(\[]?\s*(đúng|dung|correct)\s*[\)\]]?\s*$/i;
const EXP_RE = /^\s*(giải thích|giai thich|lời giải|loi giai|đáp án|dap an|explanation|exp)\s*:\s*/i;
const QNUM_RE = /^\s*(câu|cau|question|q)\s*\d+\s*[:.)]\s*/i;

const splitBlocks = t => String(t || "").split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
const blockLines = b => b.split("\n").map(l => l.trim()).filter(Boolean);

function parseMcqText(text) {
  return splitBlocks(text).map((block, bi) => {
    const lines = blockLines(block);
    const hasLabels = lines.slice(1).some(l => OPT_RE.test(l));
    const q = [], o = [], exp = [];
    let a = -1, mode = "q";
    lines.forEach((line, i) => {
      if (mode === "exp") { exp.push(line); return; }
      if (i > 0 && EXP_RE.test(line)) {
        mode = "exp";
        const r = line.replace(EXP_RE, "");
        if (r) exp.push(r);
        return;
      }
      const isOpt = i > 0 && (hasLabels ? OPT_RE.test(line) : true);
      if (isOpt) {
        mode = "o";
        const correct = MARK_RE.test(line) || /^\s*\*/.test(line);
        const clean = line.replace(/^\s*\*\s*/, "").replace(MARK_RE, "").replace(OPT_RE, "").trim();
        o.push(clean);
        if (correct) {
          if (a >= 0) throw new Error(`Câu trắc nghiệm ${bi + 1}: có nhiều hơn 1 đáp án được đánh dấu (đúng).`);
          a = o.length - 1;
        }
      } else if (mode === "o") {
        o[o.length - 1] += " " + line;   
      } else {
        q.push(line);
      }
    });
    if (o.length < 2) throw new Error(`Câu trắc nghiệm ${bi + 1}: cần ít nhất 2 đáp án (A., B., ...).`);
    if (o.length > LETTERS.length) throw new Error(`Câu trắc nghiệm ${bi + 1}: tối đa ${LETTERS.length} đáp án.`);
    if (a < 0) throw new Error(`Câu trắc nghiệm ${bi + 1}: chưa ghi "(đúng)" ở đáp án đúng.`);
    return { q: q.join(" ").replace(QNUM_RE, "").trim(), o, a, exp: exp.join("\n") };
  });
}

function parseEssayText(text) {
  return splitBlocks(text).map(block => {
    const lines = blockLines(block);
    const rest = lines.slice(1);
    if (rest.length) rest[0] = rest[0].replace(EXP_RE, "");
    return { q: lines[0].replace(QNUM_RE, "").trim(), exp: rest.filter(Boolean).join("\n") };
  });
}

const oneLine = s => String(s || "").replace(/\s*\n\s*/g, " ");
const flatExp = s => String(s || "").replace(/\n\s*\n/g, "\n");
const mcqToText = list => (list || []).map(q =>
  oneLine(q.q) + "\n" +
  (q.o || []).map((x, i) => `${LETTERS[i]}. ${oneLine(x)}${i === q.a ? " (đúng)" : ""}`).join("\n") +
  (q.exp ? "\nGiải thích: " + flatExp(q.exp) : "")
).join("\n\n");
const essayToText = list => (list || []).map(q =>
  oneLine(q.q) + (q.exp ? "\nĐáp án: " + flatExp(q.exp) : "")
).join("\n\n");

/* Đổi lời giải HTML của đề mẫu sang văn bản thường để lưu vào CSDL */
const htmlToPlain = s => String(s || "")
  .replace(/<b>\s*Lời giải chi tiết:\s*<\/b>\s*(<br\s*\/?>)?\s*/i, "")
  .replace(/<br\s*\/?>/gi, "\n")
  .replace(/<b>(.*?)<\/b>/gi, "**$1**")
  .replace(/<[^>]+>/g, "")
  .trim();

function restoreExDraft() {
  const d = store.get(EX_DRAFT_KEY, null), form = $("#ef");
  if (!d || !form) return;
  const f = form.elements;
  ["eid", "title", "course", "mcq", "essay"].forEach(k => { if (d[k] != null && f[k]) f[k].value = d[k]; });
}
function setupExAutoSave() {
  const form = $("#ef");
  if (!form) return;
  form.oninput = () => {
    const f = form.elements;
    store.set(EX_DRAFT_KEY, { eid: f.eid.value, title: f.title.value, course: f.course.value, mcq: f.mcq.value, essay: f.essay.value });
  };
}

function renderAdmEx() {
  const b = $("#admPane");
  if (exErr) {
    b.innerHTML = `<div class="card adm-form"><p style="margin:0"><b>Chưa có bảng "exercises" trên Supabase</b> (${esc(exErr)}).</p>
      <p class="mute" style="margin:0">Vào Supabase → SQL Editor, dán đoạn lệnh dưới đây rồi bấm Run, sau đó tải lại trang:</p>
      <pre style="white-space:pre-wrap;font-size:12.5px;background:var(--soft);padding:12px;border-radius:8px;margin:0;user-select:all">${esc(EX_SQL)}</pre></div>`;
    return;
  }
  const opts = COURSE_ORDER.map(c => `<option value="${esc(c)}">${esc(courseVi(c))} (${esc(c)})</option>`).join("");
  const notice = EX_ROWS.length ? "" : `<div class="card adm-form"><p style="margin:0">Hiện chưa có bài tập nào trong hệ thống, nên trang Bài tập đang hiển thị <b>3 đề mẫu có sẵn</b> trong code.</p>
      <div><button class="btn ghost sm" type="button" id="exSeed">Nhập 3 đề mẫu vào hệ thống để chỉnh sửa</button></div></div>`;
  b.innerHTML = `${notice}
  <form class="card adm-form" id="ef"><input type="hidden" name="eid">
    <div class="adm-2"><label>Tên bài tập<input name="title" required placeholder="VD: Bài tập chương 1"></label>
    <label>Học phần<select name="course" required>${opts}</select></label></div>
    <label>Phần 1 – Trắc nghiệm (mỗi câu cách nhau 1 dòng trống; ghi "(đúng)" cuối đáp án đúng; dòng "Giải thích:" là lời giải, không bắt buộc)
      <textarea name="mcq" style="min-height:220px" placeholder="If nominal interest rate is 8% and inflation is 3%, the real rate is approximately:
A. 11%
B. 5% (đúng)
C. 2.66%
D. 24%
Giải thích: Theo công thức Fisher, r ≈ i − π = 8% − 3% = 5%.

Câu hỏi 2
A. ...
B. ...
C. ... (đúng)
D. ..."></textarea></label>
    <label>Phần 2 – Tự luận (mỗi câu cách nhau 1 dòng trống; dòng dưới câu hỏi là đáp án/lời giải, không bắt buộc)
      <textarea name="essay" style="min-height:160px" placeholder="Explain the 3 primary functions of money in a modern economy.
Đáp án: 1. Medium of Exchange: ...
2. Unit of Account: ...
3. Store of Value: ...

Câu tự luận 2
Đáp án: ..."></textarea></label>
    <p class="mute" style="margin:0;font-size:13px">Không cần gõ "Câu 1:", hệ thống tự đánh số. Trong lời giải có thể dùng **chữ đậm**.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" type="submit">Lưu bài tập</button><button class="btn ghost" type="button" id="exReset">Xóa form / thêm mới</button></div>
  </form>
  <h2 style="font-size:18px;margin:0 0 10px">Bài tập đã đăng (${EX_ROWS.length})</h2>
  <div id="exl">${EX_ROWS.map(x => `<div class="card adm-row"><span>${esc(x.title)} <small class="mute">· ${esc(courseVi(x.course))} · ${x.mcq.length} trắc nghiệm · ${x.essay.length} tự luận</small></span><span style="display:flex;gap:6px">${canEdit(x)?`<button class="btn ghost sm" data-e="${x.id}">Sửa</button><button class="btn bad sm" data-d="${x.id}">Xóa</button>`:'<small class="mute">Bài của người khác</small>'}</span></div>`).join("")}</div>`;

  $("#ef").onsubmit = saveExercise;
  $("#exReset").onclick = () => { $("#ef").reset(); $("#ef").elements.eid.value = ""; store.set(EX_DRAFT_KEY, null); };
  const seed = $("#exSeed"); if (seed) seed.onclick = seedExercises;
  $("#exl").onclick = e => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.e) editExercise(+t.dataset.e);
    if (t.dataset.d) delExercise(+t.dataset.d);
  };
  setupExAutoSave();
  restoreExDraft();
  if (pendingEditEx != null) { const id = pendingEditEx; pendingEditEx = null; editExercise(id); }
}

function editExercise(id) {
  const x = EX_ROWS.find(r => r.id === id); if (!x) return;
  if (!canEdit(x)) return toast("Bạn chỉ sửa được bài tập do chính mình đăng.");
  const f = $("#ef").elements;
  f.eid.value = x.id; f.title.value = x.title; f.course.value = x.course;
  f.mcq.value = mcqToText(x.mcq); f.essay.value = essayToText(x.essay);
  f.title.dispatchEvent(new Event("input", { bubbles: true }));
  $("#ef").scrollIntoView({ behavior: "smooth" });
}

async function delExercise(id) {
  if (!canEdit(EX_ROWS.find(r => r.id === id))) return toast("Bạn chỉ xóa được bài tập do chính mình đăng.");
  if (!confirm("Xóa bài tập này?")) return;
  const r = await sb.from("exercises").delete().eq("id", id);
  if (r.error) return toast("Lỗi: " + r.error.message);
  toast("Đã xóa bài tập");
  await loadData();
}

async function saveExercise(e) {
  e.preventDefault();
  const f = e.target.elements, btn = e.target.querySelector("[type=submit]");
  let mcq, essay;
  try { mcq = parseMcqText(f.mcq.value); essay = parseEssayText(f.essay.value); }
  catch (err) { return toast(err.message); }
  if (!mcq.length && !essay.length) return toast("Cần ít nhất 1 câu trắc nghiệm hoặc tự luận.");
  if (mcq.some(q => !q.q) || essay.some(q => !q.q)) return toast("Có câu chưa có nội dung câu hỏi.");
  btn.disabled = true;
  try {
    const row = { title: f.title.value.trim(), course: f.course.value, mcq, essay };
    const id = f.eid.value;
    if (id && !canEdit(EX_ROWS.find(r => r.id === +id))) throw new Error("Bạn chỉ sửa được bài tập do chính mình đăng.");
    const r = id ? await sb.from("exercises").update(row).eq("id", +id) : await sb.from("exercises").insert(row);
    if (r.error) throw r.error;
    store.set(EX_DRAFT_KEY, null);
    currentExamCourse = row.course;
    toast(id ? "Đã cập nhật bài tập!" : "Đã đăng bài tập!");
    await loadData();
  } catch (err) {
    console.error(err);
    toast("Lỗi: " + (err.message || "không lưu được"));
  } finally { btn.disabled = false; }
}

async function seedExercises() {
  const rows = COURSE_ORDER.filter(c => EXAMS[c]).map(c => ({
    course: c, title: EXAMS[c].title,
    mcq: EXAMS[c].mcq.map(q => ({ q: q.q, o: q.o, a: q.a, exp: htmlToPlain(q.exp) })),
    essay: EXAMS[c].essay.map(q => ({ q: q.q, exp: htmlToPlain(q.exp) }))
  }));
  const r = await sb.from("exercises").insert(rows);
  if (r.error) return toast("Lỗi: " + r.error.message);
  toast("Đã nhập 3 đề mẫu vào hệ thống.");
  await loadData();
}

/* ================= TIẾNG ANH & GÓC HỌC TẬP ================= */
(function(){
const $=id=>document.getElementById(id);
const ROOT=$('v-english');
let CT,GX;
const xuRule=()=>'mỗi '+GX.studyMin+' phút học được '+GX.studyXu+' xu, mỗi câu trả lời đúng được '+GX.xuCorrect+' xu, đúng '+GX.streakN+' câu liên tiếp được thưởng thêm '+GX.streakBonus+' xu.';
// English sub tabs
ROOT.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ROOT.querySelectorAll('[data-s]').forEach(x=>x.setAttribute('aria-selected',x===b));['g','v','q','x'].forEach(k=>$('x-s-'+k).style.display=k===b.dataset.s?'block':'none')});
// Picture vocabulary
const T=['Tất cả','Kinh tế vi mô','Kinh tế vĩ mô','Tài chính'];
const V=[
{en:'demand',vi:'nhu cầu',ex:'Demand rises when prices fall.',t:T[1],e:'🛒'},
{en:'supply',vi:'nguồn cung',ex:'Firms increase supply when profits rise.',t:T[1],e:'🏭'},
{en:'equilibrium',vi:'trạng thái cân bằng',ex:'The market reaches equilibrium here.',t:T[1],e:'svg:eq'},
{en:'shortage',vi:'thiếu hụt',ex:'A shortage occurs when demand exceeds supply.',t:T[1],e:'svg:sh'},
{en:'surplus',vi:'thặng dư',ex:'A surplus pushes prices down.',t:T[1],e:'svg:su'},
{en:'inflation',vi:'lạm phát',ex:'Inflation makes prices go up.',t:T[2],e:'🎈'},
{en:'unemployment',vi:'thất nghiệp',ex:'Unemployment rose during the crisis.',t:T[2],e:'💼🚫'},
{en:'GDP',vi:'tổng sản phẩm quốc nội',ex:'GDP measures a country’s total output.',t:T[2],e:'🏙️'},
{en:'exports',vi:'xuất khẩu',ex:'Vietnam exports rice and coffee.',t:T[2],e:'🚢'},
{en:'interest rate',vi:'lãi suất',ex:'The bank raised the interest rate.',t:T[2],e:'🏦'},
{en:'profit',vi:'lợi nhuận',ex:'The company made a profit this year.',t:T[3],e:'💰'},
{en:'stock',vi:'cổ phiếu',ex:'She bought stock in a tech firm.',t:T[3],e:'📈'},
{en:'bond',vi:'trái phiếu',ex:'A bond pays fixed interest.',t:T[3],e:'📜'},
{en:'budget',vi:'ngân sách',ex:'We must stay within the budget.',t:T[3],e:'🧾'},
{en:'risk',vi:'rủi ro',ex:'Higher returns come with higher risk.',t:T[3],e:'⚠️'}];
const CV='<path d="M14 8V76H112" stroke="var(--muted)" fill="none" stroke-width="2"/><path d="M22 66L100 14" stroke="var(--accent)" stroke-width="3" fill="none"/><path d="M22 14L100 66" stroke="var(--bad)" stroke-width="3" fill="none"/>';
const XT={eq:'<circle cx="61" cy="40" r="6" fill="var(--text)"/>',sh:'<path d="M14 56H112" stroke="var(--muted)" stroke-dasharray="4"/><path d="M37 56H84" stroke="var(--text)" stroke-width="5"/><circle cx="37" cy="56" r="3" fill="var(--text)"/><circle cx="84" cy="56" r="3" fill="var(--text)"/>',su:'<path d="M14 24H112" stroke="var(--muted)" stroke-dasharray="4"/><path d="M37 24H85" stroke="var(--text)" stroke-width="5"/><circle cx="37" cy="24" r="3" fill="var(--text)"/><circle cx="85" cy="24" r="3" fill="var(--text)"/>'};
const OV={};
const art=v=>OV[v.en]?(OV[v.en].startsWith('img:data:image/')?'<img src="'+OV[v.en].slice(4)+'" alt="'+v.en+'">':'<span class="emo">'+OV[v.en]+'</span>'):art0(v);
const art0=v=>/^img:data:image\//.test(v.e)?'<img src=+v.e.slice(4)+ alt=+v.en+>':v.e.startsWith('svg:')?'<svg viewBox="0 0 120 90">'+CV+XT[v.e.slice(4)]+'</svg>':v.e.startsWith('tile:')?(p=>'<svg viewBox="0 0 120 90"><rect x="30" y="10" width="60" height="70" rx="14" fill="'+p[1]+'"/><text x="60" y="58" font-size="40" font-weight="700" text-anchor="middle" fill="#fff">'+p[2]+'</text></svg>')(v.e.split(':')):'<span class="emo">'+v.e+'</span>';
const sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
let tf=0,gi=0,gs=0,gd=false;
const pool=()=>V.filter(v=>tf?v.t===T[tf]:!v.dup);
function rg(){$('x-tp').innerHTML=T.map((t,i)=>'<button role="tab" aria-selected="'+(i===tf)+'" data-t="'+i+'">'+t+'</button>').join('');
$('x-vg').innerHTML=pool().map(v=>'<div class="pc" tabindex="0"><div class="art">'+art(v)+'</div><div class="front"><b>'+v.en+'</b><small>Chạm để xem nghĩa</small></div><div class="back"><b>'+v.vi+'</b><small class="ex">'+v.ex+'</small></div></div>').join('')}
function rv(){const P=pool(),v=P[gi%P.length];gd=false;$('x-gn').disabled=true;$('x-gf').textContent='';$('x-gp').textContent='Nhìn hình và chọn từ tiếng Anh đúng · Điểm: '+gs;$('x-ga').innerHTML=art(v);$('x-go').innerHTML='';
sh([v,...sh(V.filter(x=>x!==v)).slice(0,2)]).forEach(x=>{const b=document.createElement('button');b.textContent=x.en;b.onclick=()=>{if(gd)return;gd=true;if(x===v){gs++;xhAns(true);b.classList.add('ok');$('x-gf').textContent='Chính xác! '+v.vi}else{xhAns(false);b.classList.add('no');[...$('x-go').children].find(c=>c.textContent===v.en).classList.add('ok');$('x-gf').textContent='Đáp án: '+v.en+' ('+v.vi+')'}$('x-gn').disabled=false};$('x-go').appendChild(b)})}
$('x-tp').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;tf=+b.dataset.t;gi=0;gs=0;rg();rv()};
$('x-vg').onclick=e=>{const c=e.target.closest('.pc');if(c)c.classList.toggle('fl')};
$('x-mp').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;ROOT.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-selected',x===b));const m=b.dataset.m;$('x-vg').style.display=m==='1'?'grid':'none';$('x-vq').style.display=m==='2'?'block':'none';$('x-va').style.display=m==='3'?'block':'none';gi=0;gs=0;if(m==='2')rv()};
$('x-gn').onclick=()=>{gi++;rv()};
const KW=[[/bank|loan|credit|interest|deposit/,'🏦'],[/money|cash|price|cost|income|wage|salary|profit|revenue/,'💰'],[/tax|tariff|duty|government|policy/,'🏛️'],[/trade|export|import|port|ship|deficit/,'🚢'],[/stock|share|market|invest|bond|fund/,'📈'],[/job|work|labou?r|employ/,'💼'],[/compet|rival|firm|company|business|brand/,'🏢'],[/growth|increase|rise|boom/,'📈'],[/fall|decline|recession|crisis|crash/,'📉'],[/risk|danger|loss/,'⚠️'],[/budget|account|bill|invoice|report/,'🧾'],[/consum|buy|shop|retail|demand/,'🛒'],[/produc|factory|manufactur|supply/,'🏭'],[/farm|rice|crop|agri/,'🌾'],[/energy|oil|fuel/,'⛽']];
const HUE=['#1f4fd8','#1b7a3d','#b3261e','#8a4fd8','#c47a00','#007a7a'];
function autoArt(en){const s=en.toLowerCase();const k=KW.find(x=>x[0].test(s));if(k)return k[1];let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%HUE.length;return 'tile:'+HUE[h]+':'+en[0].toUpperCase()}
const clean=s=>s.replace(/[<>&"]/g,'');
$('x-ad').onclick=()=>{const L=$('x-ta').value.split('\n').map(l=>l.split('|').map(s=>clean(s.trim()))).filter(p=>p[0]&&p[1]);if(!L.length){$('x-am').textContent='Chưa có dòng hợp lệ (cần ít nhất: từ | nghĩa).';return}
L.forEach(p=>{if(T.indexOf(p[3])<1){if(!T.includes('Từ mới'))T.push('Từ mới');p[3]='Từ mới'}V.push({en:p[0],vi:p[1],ex:p[2]||'',t:p[3],e:autoArt(p[0])})});
$('x-am').textContent='Đã thêm '+L.length+' từ, hình gắn tự động.';tf=0;rg();$('x-mp').querySelector('[data-m="1"]').click();$('x-vg').lastElementChild.scrollIntoView({block:'center'})};
rg();rv();
// Quiz
const Q=[["When supply exceeds demand, the market has a ___.",["shortage","surplus","monopoly"],1],["Demand ___ when prices rise. (fall)",["fall","falls","falling"],1],["Growth was ___ this year than last year.",["high","highest","higher"],2],["If the central bank raises rates, borrowing ___ costlier.",["will become","became","becomes"],0]];
let qi=0,sc=0,done=false;
let U=null;
const UK=()=>'eh_en_quiz:'+U.code;
const XK=()=>(U?U.code:'guest');
function renderUser(){
 $('x-ua').textContent=U?(U.name.split('@')[0]+' ▾'):'Đăng nhập';
 $('x-lf').style.display=U?'none':'block';
 $('x-lo').style.display=U?'block':'none';
 if(U)$('x-lw').textContent='Xin chào, '+U.name;
 const teacher=!!U&&userRole==='teacher';
 if($('x-teacher-link'))$('x-teacher-link').style.display=teacher?'':'none';
 if($('x-teacher-shortcut'))$('x-teacher-shortcut').style.display=teacher?'':'none';
 if(U&&$('x-lrole'))$('x-lrole').textContent='Vai trò: '+(ROLE_VI[userRole]||'Sinh viên');
}
function renderLogin(){renderUser()}
window.xhLogin=renderLogin;
function xhAuth(){
 const u=(typeof user!=='undefined')?user:null;
 U=u?{code:u.id,name:u.email||'tài khoản'}:null;
 renderUser();
 if($('v-study').classList.contains('on'))renderStudy();
 if($('v-progress').classList.contains('on'))showProgress();
}
window.xhAuth=xhAuth;

const authMessage=(message,ok=false)=>{
 const m=$('x-lm');m.style.color=ok?'var(--ok)':'var(--bad)';m.textContent=message;
};
$('x-login-form').onsubmit=e=>{e.preventDefault();$('x-login-btn').click()};
$('x-register-form').onsubmit=e=>{e.preventDefault();$('x-register-btn').click()};
$('x-login-btn').onclick=async()=>{
 const email=$('x-le').value.trim(),password=$('x-lp').value;
 if(!email||!password)return authMessage('Vui lòng nhập email và mật khẩu.');
 if(!sb)return authMessage('Chưa kết nối được máy chủ đăng nhập.');
 const btn=$('x-login-btn');btn.disabled=true;
 try{
  const {error}=await sb.auth.signInWithPassword({email,password});
  if(error)authMessage('Đăng nhập thất bại: '+error.message);
  else authMessage('Đăng nhập thành công.',true);
 }catch(e){authMessage('Có lỗi khi đăng nhập: '+(e.message||e))}
 finally{btn.disabled=false}
};
$('x-register-btn').onclick=async()=>{
 const email=$('x-re').value.trim(),password=$('x-rp').value,confirm=$('x-rpc').value,role=$('x-rrole').value;
 if(!email||!password||!confirm)return authMessage('Vui lòng điền đủ thông tin đăng ký.');
 if(password.length<8)return authMessage('Mật khẩu cần có ít nhất 8 ký tự.');
 if(password!==confirm)return authMessage('Mật khẩu xác nhận không khớp.');
 if(!['student','teacher'].includes(role))return authMessage('Vai trò đăng ký không hợp lệ.');
 if(!sb)return authMessage('Chưa kết nối được máy chủ đăng nhập.');
 const btn=$('x-register-btn');btn.disabled=true;
 try{
  const {data,error}=await sb.auth.signUp({email,password,options:{data:{role}}});
  if(error)authMessage('Đăng ký thất bại: '+error.message);
  else if(data.session)authMessage('Đăng ký thành công! Bạn đã đăng nhập.',true);
  else authMessage('Đã gửi email xác nhận tới '+email+'. Hãy xác nhận email, sau đó quay lại đăng nhập.',true);
 }catch(e){authMessage('Có lỗi khi đăng ký: '+(e.message||e))}
 finally{btn.disabled=false}
};
$('x-lx').onclick=async()=>{try{await sb.auth.signOut()}catch(e){}U=null;renderUser()};
$('x-show-register').onclick=()=>{
 $('x-login-form').style.display='none';$('x-register-form').style.display='block';
 $('x-show-login').classList.remove('active');$('x-show-register').classList.add('active');authMessage('');
};
$('x-show-login').onclick=()=>{
 $('x-register-form').style.display='none';$('x-login-form').style.display='block';
 $('x-show-register').classList.remove('active');$('x-show-login').classList.add('active');authMessage('');
};
function save(){markQ();if(sc===Q.length)confetti();if(!U){$('x-qf').textContent='Đăng nhập để lưu kết quả này vào tiến độ của bạn.';return}try{localStorage.setItem(UK(),JSON.stringify({sc,t:Q.length}))}catch(e){}}
function rq(){done=false;$('x-qf').textContent='';$('x-qn').disabled=true;$('x-qn').textContent=qi===Q.length-1?'Xem kết quả':'Câu tiếp theo';$('x-qp').textContent='Câu '+(qi+1)+' / '+Q.length+' · Điểm: '+sc;$('x-qq').textContent=Q[qi][0];$('x-qo').innerHTML='';
Q[qi][1].forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{if(done)return;done=true;const c=Q[qi][2];$('x-qo').children[c].classList.add('ok');if(i===c){sc++;xhAns(true);$('x-qf').textContent='Chính xác!'}else{xhAns(false);b.classList.add('no');$('x-qf').textContent='Chưa đúng. Đáp án: '+Q[qi][1][c]}$('x-qn').disabled=false};$('x-qo').appendChild(b)})}
$('x-qn').onclick=()=>{if(qi<Q.length-1){qi++;rq()}else{$('x-qq').textContent='Hoàn thành! Bạn đúng '+sc+' / '+Q.length+' câu.';$('x-qo').innerHTML='';$('x-qf').textContent='';$('x-qp').textContent='';$('x-qn').disabled=true;save()}};
$('x-qr').onclick=()=>{qi=0;sc=0;rq()};rq();
function showProgress(){if(!U){$('x-pg').textContent='Hãy đăng nhập để xem và lưu tiến độ học.';$('x-pb').style.width='0';return}$('x-pg').textContent='Chưa làm quiz.';$('x-pb').style.width='0';try{const d=JSON.parse(localStorage.getItem(UK())||'null');if(d){$('x-pg').textContent='Lần gần nhất: '+d.sc+' / '+d.t+' câu đúng';$('x-pb').style.width=(d.sc/d.t*100)+'%'}}catch(e){}}
// Study corner: streak, timer, planner
const pad=n=>String(n).padStart(2,'0');
const dk=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const SK=()=>'eh_study:'+(U?U.code:'guest');
function sd(){try{const d=JSON.parse(localStorage.getItem(SK())||'null');if(d&&d.days&&d.plan)return d}catch(e){}return{days:{},plan:[]}}
function ss(d){try{localStorage.setItem(SK(),JSON.stringify(d))}catch(e){}}
const act=x=>!!x&&(x.m>=5||x.q);
function day(d){const k=dk(new Date());d.days[k]=d.days[k]||{m:0,q:false};return d.days[k]}
function addMin(n){const d=sd();const td=day(d);td.m+=n;{const nb=Math.floor(td.m/GX.studyMin),ob=td.xb||0;if(nb>ob){const k=(nb-ob)*GX.studyXu;td.xb=nb;xuSet(xuGet()+k);setTimeout(()=>typeof toast==='function'&&toast('Học đủ '+nb*GX.studyMin+' phút hôm nay: +'+k+' '+xuIcon()),0)}}ss(d)}
function markQ(){const d=sd();day(d).q=true;ss(d)}
function renderStudy(){const d=sd(),now=new Date();let s=0,c=new Date(now);if(!act(d.days[dk(c)]))c.setDate(c.getDate()-1);while(act(d.days[dk(c)])){s++;c.setDate(c.getDate()-1)}
$('x-sk').textContent=s;const t=d.days[dk(now)];$('x-st').textContent=t?t.m:0;
const N=['CN','T2','T3','T4','T5','T6','T7'];let h='';for(let i=6;i>=0;i--){const x=new Date(now);x.setDate(x.getDate()-i);h+='<div><i class="'+(act(d.days[dk(x)])?'on':'')+(i===0?' today':'')+'"></i>'+N[x.getDay()]+'</div>'}$('x-wk').innerHTML=h;
$('x-sw').textContent=U?'Dữ liệu lưu theo tài khoản '+U.name+'.':'Bạn chưa đăng nhập, dữ liệu đang lưu tạm trên thiết bị này.';
if(!$('x-pd').value)$('x-pd').value=dk(now);
const P=d.plan.slice().sort((a,b)=>a.d.localeCompare(b.d));
$('x-pl').innerHTML=P.length?P.map(p=>'<div class="pi'+(p.x?' done':'')+'"><input type="checkbox" data-c="'+p.id+'"'+(p.x?' checked':'')+'><span>'+p.t+'</span><small>'+p.d.slice(8)+'/'+p.d.slice(5,7)+'</small><button data-del="'+p.id+'" aria-label="Xóa">×</button></div>').join(''):'<p class="sub" style="margin:0">Chưa có kế hoạch. Thêm việc đầu tiên ở trên.</p>';renderRewards()}
$('x-pa').onclick=()=>{const t=clean($('x-pt').value.trim());if(!t)return;const d=sd();d.plan.push({id:Date.now().toString(36),t:t,d:$('x-pd').value||dk(new Date()),x:false});ss(d);$('x-pt').value='';renderStudy()};
$('x-pl').onclick=e=>{const d=sd(),c=e.target.closest('[data-c]'),r=e.target.closest('[data-del]');if(c){const p=d.plan.find(x=>x.id===c.dataset.c);if(p)p.x=c.checked}else if(r){d.plan=d.plan.filter(x=>x.id!==r.dataset.del)}else return;ss(d);renderStudy()};
let tk='f',tot=1500,left=1500,run=null,end=0,cr=0;
const fmt=s=>pad(Math.floor(s/60))+':'+pad(s%60);
function rt(){$('x-ck').textContent=fmt(left);$('x-tg').textContent=run?'Tạm dừng':(left<tot&&left>0?'Tiếp tục':'Bắt đầu')}
function setT(){tot=left=Math.max(1,Math.min(120,+$('x-tmin').value||25))*60;cr=0;rt()}
function stopT(){clearInterval(run);run=null}
function tick(){left=Math.max(0,Math.round((end-Date.now())/1000));if(tk==='f'){const m=Math.floor((tot-left)/60);if(m>cr){addMin(m-cr);cr=m;renderStudy()}}if(left===0){stopT();if($('x-sauto').checked)pickSnd('off');chime();if(tk==='f')confetti();$('x-tf').textContent=tk==='f'?'Hết giờ tập trung! Nghỉ một chút nhé.':'Hết giờ nghỉ, quay lại học thôi.'}rt()}
$('x-tg').onclick=()=>{ac();if(run){stopT();rt();return}if(left===0)setT();renderUser();
window.xhStudy=renderStudy;window.xhProgress=showProgress;window.__ehVocab=()=>V;window.__ehDict=()=>DICT;$('x-tf').textContent='';end=Date.now()+left*1000;run=setInterval(tick,250);rt()};
$('x-tr').onclick=()=>{stopT();$('x-tf').textContent='';setT()};
$('x-tmin').onchange=()=>{if(!run)setT()};
$('x-tm').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;tk=b.dataset.k;document.querySelectorAll('#x-tm [data-k]').forEach(x=>x.setAttribute('aria-selected',x===b));stopT();$('x-tmin').value=tk==='f'?25:5;$('x-tf').textContent='';setT()};
// Study corner theme customizer
const THEMES={rose:{accent:'#d6336c',bg:'#fff0f5'},forest:{accent:'#2f9e44',bg:'#eef7ee'},ocean:{accent:'#1098ad',bg:'#e7f7fb'},sunset:{accent:'#e8590c',bg:'#fff3e6'},grape:{accent:'#7048e8',bg:'#f3eefc'}};
function hex2rgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16)||0;return[n>>16&255,n>>8&255,n&255]}
function mixHex(a,b,amt){const[r1,g1,b1]=hex2rgb(a),[r2,g2,b2]=hex2rgb(b);const f=v=>Math.round(v).toString(16).padStart(2,'0');return '#'+f(r1*(1-amt)+r2*amt)+f(g1*(1-amt)+g2*amt)+f(b1*(1-amt)+b2*amt)}
function applyTheme(t){const el=$('v-study');if(!t){el.style.removeProperty('--accent');el.style.removeProperty('--accent2');el.style.background='';el.style.padding='';el.style.borderRadius='';return}
el.style.setProperty('--accent',t.accent);el.style.setProperty('--accent2',mixHex(t.accent,'#ffffff',.88));el.style.background=t.bg;el.style.borderRadius='18px';el.style.padding='16px'}
function themeState(){try{return JSON.parse(localStorage.getItem('eh_study_theme')||'null')}catch(e){return null}}
function saveThemeState(s){try{if(!s)localStorage.removeItem('eh_study_theme');else localStorage.setItem('eh_study_theme',JSON.stringify(s))}catch(e){}}
function resolveTheme(s){if(!s)return null;if(s.type==='preset')return THEMES[s.key]||null;if(s.type==='custom')return{accent:s.accent,bg:s.bg};return null}
function applyThemeState(s){const t=resolveTheme(s);applyTheme(t);$('x-themeAccent').value=t?t.accent:'#1f4fd8';$('x-themeBg').value=t?t.bg:'#f6f7fb';
document.querySelectorAll('#x-themePreset [data-t]').forEach(b=>b.setAttribute('aria-selected',s&&s.type==='preset'&&s.key===b.dataset.t||(!s&&b.dataset.t==='default')))}
$('x-themePreset').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const s=b.dataset.t==='default'?null:{type:'preset',key:b.dataset.t};saveThemeState(s);applyThemeState(s)};
$('x-themeAccent').oninput=$('x-themeBg').oninput=()=>{const s={type:'custom',accent:$('x-themeAccent').value,bg:$('x-themeBg').value};saveThemeState(s);applyThemeState(s)};
$('x-themeReset').onclick=()=>{saveThemeState(null);applyThemeState(null)};
applyThemeState(themeState());
// Rewards: mini games unlocked by study time
let G1=30,G2=60,G3=90;
const todayMin=()=>{const t=sd().days[dk(new Date())];return t?t.m:0};
function xuGet(){try{return +localStorage.getItem('eh_xu:'+XK())||0}catch(e){return 0}}
function xuSet(n){try{localStorage.setItem('eh_xu:'+XK(),String(Math.max(0,n)))}catch(e){}}
function xuIcon(){try{return localStorage.getItem('eh_xu_icon')||'🪙'}catch(e){return '🪙'}}
function xuIconSet(e){try{if(e)localStorage.setItem('eh_xu_icon',e)}catch(e){}}
const XU_ICONS=['🪙','⭐','💎','🍬','🌟','❤️','🍀','🎀','🍪','🔥'];
function roomGet(){try{const d=JSON.parse(localStorage.getItem('eh_room:'+XK())||'null');if(d&&d.owned)return d}catch(e){}return{owned:[],outfit:null,room:[],wall:'lav'}}
function roomSet(d){try{localStorage.setItem('eh_room:'+XK(),JSON.stringify(d))}catch(e){}}
const SHOP=[{id:'cap',n:'Mũ len',e:'🧢',c:'outfit',p:10,s:'headwear'},{id:'scarf',n:'Khăn choàng',e:'🧣',c:'outfit',p:15,s:'neckwear'},{id:'glasses',n:'Kính râm',e:'🕶️',c:'outfit',p:15,s:'eyewear'},{id:'crown',n:'Vương miện',e:'👑',c:'outfit',p:35,s:'headwear'},{id:'desk',n:'Bàn học',e:'🪑',c:'room',p:15},{id:'lamp',n:'Đèn bàn',e:'💡',c:'room',p:10},{id:'plant',n:'Chậu cây',e:'🪴',c:'room',p:10},{id:'books',n:'Kệ sách',e:'📚',c:'room',p:20},{id:'sofa',n:'Ghế sofa',e:'🛋️',c:'room',p:25},{id:'bed',n:'Giường êm',e:'🛏️',c:'room',p:25},{id:'stars',n:'Cửa sổ sao đêm',e:'🌌',c:'room',p:20},{id:'pet',n:'Mèo cưng',e:'🐱',c:'room',p:35}];
const WALLS=[{id:'lav',n:'Tím lavender',v:'#e7e0fb'},{id:'mint',n:'Bạc hà',v:'#e3f7ee'},{id:'peach',n:'Đào',v:'#fdece2'},{id:'sky',n:'Xanh da trời',v:'#e4f1fb'}];
function renderRewards(){if($('x-xurule'))$('x-xurule').textContent=xuRule();$('x-rw1').textContent='🃏 Lật thẻ ghép từ · '+G1+' phút';$('x-rw2').textContent='🍋 Quầy nước chanh · '+G2+' phút';$('x-rw3').textContent='🛋️ Phòng học của tôi · '+G3+' phút';const m=todayMin(),demo=$('x-rwd').checked,u1=demo||m>=G1,u2=demo||m>=G2,u3=demo||m>=G3;
$('x-xuTag').textContent=xuGet()+' '+xuIcon();
$('x-rwb').style.width=Math.min(100,m/G3*100)+'%';
$('x-rwt').textContent=m>=G3?'Hôm nay bạn đã học '+m+' phút. Đã mở khóa cả ba phần thưởng!':m>=G2?'Hôm nay bạn đã học '+m+' phút. Học thêm '+(G3-m)+' phút để mở phòng trang trí.':m>=G1?'Hôm nay bạn đã học '+m+' phút. Học thêm '+(G2-m)+' phút để mở trò chơi thứ hai.':'Hôm nay bạn đã học '+m+' phút. Học thêm '+(G1-m)+' phút để mở trò chơi đầu tiên.';
[['x-rw1',u1],['x-rw2',u2],['x-rw3',u3]].forEach(([id,u])=>{const b=$(id);b.disabled=!u;b.style.opacity=u?1:.5;if(!u&&b.getAttribute('aria-selected')==='true'){b.setAttribute('aria-selected','false');$('x-rwx').innerHTML=''}})}
function game1(){const P=sh(V.filter(v=>!v.dup&&!/^(svg|tile|img):/.test(v.e))).slice(0,GX.pairs);const C=sh(P.flatMap(v=>[{k:v.en,t:v.e,w:0},{k:v.en,t:v.en,w:1}]));let a=null,lock=false,pairs=0,moves=0;
const head=()=>'Lật từng cặp: ghép hình với từ tiếng Anh đúng. Lượt: '+moves;
$('x-rwx').innerHTML='<p class="sub" id="x-mi" style="margin:10px 0"></p><div class="gm" id="x-mg"></div>';$('x-mi').textContent=head();
C.forEach((c,i)=>{const b=document.createElement('button');b.className='mc';b.setAttribute('aria-label','Thẻ '+(i+1));b.onclick=()=>{if(lock||b.classList.contains('up'))return;b.classList.add('up');b.textContent=c.t;if(c.w)b.style.fontSize='.85rem';if(!a){a={c,b};return}moves++;if(a.c.k===c.k&&a.c.w!==c.w){a.b.classList.add('ok');b.classList.add('ok');pairs++;a=null;$('x-mi').textContent=pairs===P.length?'Xong rồi! Bạn ghép đủ '+P.length+' cặp sau '+moves+' lượt.':head()}else{lock=true;const x=a.b;a=null;$('x-mi').textContent=head();setTimeout(()=>{[x,b].forEach(y=>{y.classList.remove('up');y.textContent='';y.style.fontSize=''});lock=false},800)}};$('x-mg').appendChild(b)})}
function game2(){let r=0,tot=0,w=null;const LM=GX.lemon,W=LM.weather,S=LM.cups,cost=LM.cost,RN=LM.rounds,box=$('x-rwx');
function round(){w=W[Math.floor(Math.random()*W.length)];box.innerHTML='<p class="sub" style="margin:10px 0">Vòng '+(r+1)+' / '+RN+' · Tổng lãi: <b>'+tot+'</b> nghìn</p><div class="card" style="margin:0"><b>'+w[0]+'</b><p class="sub" style="margin:4px 0 10px">Bạn có sẵn '+S+' ly, chi phí '+cost+' nghìn/ly. Chọn giá bán mỗi ly (nghìn đồng).</p><div class="pills" id="x-pp"></div><div class="fb" id="x-pf"></div></div>';
for(const p of LM.prices){const b=document.createElement('button');b.textContent=p;b.onclick=()=>pick(p);$('x-pp').appendChild(b)}}
function pick(p){const d=Math.max(0,Math.round(LM.base-LM.slope*p+w[1])),sold=Math.min(S,d),pr=(p-cost)*sold;tot+=pr;r++;$('x-pp').querySelectorAll('button').forEach(b=>b.disabled=true);
$('x-pf').innerHTML='Nhu cầu '+d+' ly, bán được '+sold+' ly, lãi '+pr+' nghìn. '+(d>S?'Cầu vượt cung (thiếu hụt): bạn có thể tăng giá.':d<S?'Cung vượt cầu (thặng dư): còn '+(S-d)+' ly ế, hãy giảm giá.':'Cung và cầu cân bằng.')+'<div style="margin-top:10px"><button class="btn p" id="x-pn">'+(r<RN?'Vòng tiếp':'Xem kết quả')+'</button></div>';
$('x-pn').onclick=()=>{if(r<RN){round();return}box.innerHTML='<div class="card" style="margin:10px 0 0"><h3>Kết thúc!</h3><p>Tổng lãi sau '+RN+' vòng: <b>'+tot+'</b> nghìn đồng.</p><p class="sub">Giá tốt nhất là mức khiến số ly cầu gần bằng số ly bạn có, tức điểm cân bằng.</p><button class="btn p" id="x-pq">Chơi lại</button></div>';$('x-pq').onclick=game2}}
round()}
function game3(){const box=$('x-rwx');
 if(!window.EHRoom){box.innerHTML='<p class="sub" style="margin:10px 0">Đang tải phòng học…</p>';return}
 box.innerHTML='<div id="eh-room" style="margin-top:10px"></div>';
 const tag=()=>{if($('x-xuTag'))$('x-xuTag').textContent=xuGet()+' '+xuIcon();try{coinsTag()}catch(e){}};
 EHRoom.render(document.getElementById('eh-room'),{shop:SHOP.map(s=>({...s})),walls:WALLS.map(w=>({...w})),storageKey:'eh_room:'+XK(),note:xuRule(),
  wallet:{get:xuGet,set:n=>{xuSet(n);tag()},icon:xuIcon},
  iconPicker:{icons:XU_ICONS,current:xuIcon(),onPick:ic=>{xuIconSet(ic);tag();game3()}},onChange:tag});
 if(!game3.shown&&innerWidth>=768){game3.shown=1;requestAnimationFrame(()=>{const r=document.getElementById('eh-room');r&&r.scrollIntoView({block:'start',behavior:'smooth'})})}}
function openG(n){if($('x-rw'+n).disabled)return;['x-rw1','x-rw2','x-rw3'].forEach(id=>$(id).setAttribute('aria-selected',id==='x-rw'+n));n===1?game1():n===2?game2():game3()}
$('x-rw1').onclick=()=>openG(1);$('x-rw2').onclick=()=>openG(2);$('x-rw3').onclick=()=>openG(3);$('x-rwd').onchange=renderRewards;
// Editor area: fix word pictures
let AD=false;
function loadOV(){try{const o=JSON.parse(localStorage.getItem('eh_img_ov')||'{}');return o&&typeof o==='object'?o:{}}catch(e){return{}}}
function saveOV(){try{localStorage.setItem('eh_img_ov',JSON.stringify(OV));$('x-aq').textContent='';return true}catch(e){$('x-aq').textContent='Bộ nhớ trình duyệt đầy, hãy dùng ảnh nhỏ hơn.';return false}}
// Sound and effects (synthesized, no audio files)
let AC=null,MG=null,SN=null,vol=.5;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=vol;MG.connect(AC.destination)}catch(e){return null}}if(AC.state==='suspended')AC.resume();return AC}
function noiseBuf(type){const n=AC.sampleRate*4,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(type==='brown'){l=(l+.02*w)/1.02;d[i]=l*3.5}else d[i]=w*.5}return b}
function stopSnd(){if(SN){SN.stop();SN=null}}
function startSnd(k){const c=ac();if(!c)return;stopSnd();const out=c.createGain();out.connect(MG);const nodes=[out];let iv=null;
if(k==='rain'||k==='wave'){const s=c.createBufferSource();s.buffer=noiseBuf(k==='rain'?'white':'brown');s.loop=true;const lp=c.createBiquadFilter(),g=c.createGain();lp.type='lowpass';
if(k==='rain'){const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=700;lp.frequency.value=7000;g.gain.value=.35;s.connect(hp);hp.connect(lp);nodes.push(hp)}
else{lp.frequency.value=800;g.gain.value=.55;const o=c.createOscillator(),od=c.createGain();o.frequency.value=.12;od.gain.value=.4;o.connect(od);od.connect(g.gain);o.start();s.connect(lp);nodes.push(o,od)}
lp.connect(g);g.connect(out);nodes.push(lp,g,s);s.start()}
else{const CH=[[220,261.63,329.63,392],[174.61,220,261.63,329.63],[261.63,329.63,392,493.88],[196,246.94,293.66,392]];let i=0;const play=()=>{const t=c.currentTime;CH[i++%CH.length].forEach(f=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='triangle';o.frequency.value=f;lp.type='lowpass';lp.frequency.value=1100;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+1.5);g.gain.linearRampToValueAtTime(0,t+6.5);o.connect(lp);lp.connect(g);g.connect(out);o.start(t);o.stop(t+6.6)})};play();iv=setInterval(play,6000)}
SN={stop(){if(iv)clearInterval(iv);try{out.gain.setTargetAtTime(0,c.currentTime,.2)}catch(e){}setTimeout(()=>{nodes.forEach(n=>{try{if(n.stop)n.stop()}catch(e){}try{n.disconnect()}catch(e){}})},800)}}}
function hideCustom(){$('x-svolRow').style.display='flex';$('x-sndCustom').style.display='none';$('x-sndEmbed').innerHTML='';$('x-sndErr').textContent=''}
function showCustom(){$('x-svolRow').style.display='none';$('x-sndCustom').style.display='block'}
function pickSnd(k){document.querySelectorAll('#x-snd [data-n]').forEach(x=>x.setAttribute('aria-selected',x.dataset.n===k));
if(k!=='custom')hideCustom();
if(k==='off')stopSnd();else if(k==='custom'){stopSnd();showCustom()}else startSnd(k)}
$('x-snd').onclick=e=>{const b=e.target.closest('[data-n]');if(b)pickSnd(b.dataset.n)};
$('x-svol').oninput=()=>{vol=$('x-svol').value/100;if(MG)MG.gain.value=vol};
// Custom music via YouTube/Spotify link
function parseMusicUrl(u){u=u.trim();let m;
if((m=u.match(/^(?:https?:\/\/)?(?:www\.|music\.)?youtube\.com\/watch\?[^#]*\bv=([\w-]{6,})/))||(m=u.match(/^(?:https?:\/\/)?youtu\.be\/([\w-]{6,})/))){
const id=m[1],lm=u.match(/[?&]list=([\w-]+)/);
return{type:'youtube',src:'https://www.youtube.com/embed/'+id+'?autoplay=1&playsinline=1'+(lm?'&list='+lm[1]:'')};}
if(m=u.match(/youtube\.com\/playlist\?[^#]*\blist=([\w-]+)/)){
return{type:'youtube',src:'https://www.youtube.com/embed/videoseries?list='+m[1]+'&autoplay=1&playsinline=1'};}
if(m=u.match(/open\.spotify\.com\/(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]+)/)){
return{type:'spotify',src:'https://open.spotify.com/embed/'+m[1]+'/'+m[2]+'?utm_source=generator'};}
if(m=u.match(/^(?:https?:\/\/)?(?:www\.|embed\.)?music\.apple\.com\/([a-z]{2}\/[^\s?#]+(?:\?[^\s#]*)?)/i)){
return{type:'apple',src:'https://embed.music.apple.com/'+m[1],tall:!/[?&]i=/.test(u)};}
return null}
function playCustom(){const u=$('x-sndUrl').value.trim();$('x-sndErr').textContent='';if(!u){$('x-sndErr').textContent='Hãy dán một link nhạc trước.';return}
const r=parseMusicUrl(u);if(!r){$('x-sndErr').textContent='Chưa nhận ra link này. Hãy dùng link bài hát/playlist trên YouTube, Spotify hoặc Apple Music.';return}
const h=r.type==='spotify'?152:r.type==='apple'?(r.tall?450:175):80;
$('x-sndEmbed').innerHTML='<iframe src="'+r.src+'" width="100%" height="'+h+'" frameborder="0" allow="autoplay; encrypted-media; clipboard-write; picture-in-picture" allowfullscreen loading="lazy" style="border-radius:12px;max-width:420px;display:block;margin:0 auto"></iframe>';
if(r.type==='apple')$('x-sndErr').style.color='var(--muted)',$('x-sndErr').textContent='Apple Music không tự phát được — hãy bấm nút Play ngay trong khung nhạc bên dưới.';else $('x-sndErr').style.color='var(--bad)';
try{localStorage.setItem('eh_sndlink',u)}catch(e){}}
$('x-sndPlay').onclick=playCustom;
$('x-sndUrl').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();playCustom()}};
$('x-sndPreset').onclick=e=>{const b=e.target.closest('[data-u]');if(!b)return;$('x-sndUrl').value=b.dataset.u;playCustom()};
function openSearch(platform){const q=$('x-sndUrl').value.trim();$('x-sndErr').style.color='var(--bad)';$('x-sndErr').textContent='';if(!q){$('x-sndErr').textContent='Hãy gõ tên bài hát bạn muốn tìm vào ô phía trên trước.';return}
const url=platform==='yt'?'https://www.youtube.com/results?search_query='+encodeURIComponent(q):platform==='sp'?'https://open.spotify.com/search/'+encodeURIComponent(q):'https://music.apple.com/us/search?term='+encodeURIComponent(q);
const w=window.open(url,'_blank','noopener');if(!w)$('x-sndErr').textContent='Trình duyệt đang chặn mở tab mới. Hãy cho phép pop-up rồi thử lại.'}
$('x-sndSearchYt').onclick=()=>openSearch('yt');
$('x-sndSearchSp').onclick=()=>openSearch('sp');
$('x-sndSearchAm').onclick=()=>openSearch('am');
try{const sv=localStorage.getItem('eh_sndlink');if(sv)$('x-sndUrl').value=sv}catch(e){}
function chime(){const c=AC;if(!c||c.state!=='running')return;const t=c.currentTime;[784,988,1318].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain(),s=t+i*.18;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.18,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+1.4);o.connect(g);g.connect(MG);o.start(s);o.stop(s+1.5)})}
function confetti(){const E=['🎉','✨','📚','💡','🌟'];for(let i=0;i<22;i++){const s=document.createElement('span');s.textContent=E[i%5];s.className='cf';s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';s.style.fontSize=(16+Math.random()*14)+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),3400)}}
// Video to vocabulary (demo)
const DICT=[['inflation','lạm phát'],['deflation','giảm phát'],['unemployment','thất nghiệp'],['GDP','tổng sản phẩm quốc nội'],['supply','nguồn cung'],['demand','nhu cầu'],['price','giá cả'],['market','thị trường'],['interest rate','lãi suất'],['budget','ngân sách'],['tax','thuế'],['tariff','thuế quan'],['export','xuất khẩu'],['import','nhập khẩu'],['trade deficit','thâm hụt thương mại'],['profit','lợi nhuận'],['revenue','doanh thu'],['cost','chi phí'],['investment','đầu tư'],['stock','cổ phiếu'],['bond','trái phiếu'],['risk','rủi ro'],['recession','suy thoái'],['economic growth','tăng trưởng kinh tế'],['central bank','ngân hàng trung ương'],['monetary policy','chính sách tiền tệ'],['fiscal policy','chính sách tài khóa'],['competition','cạnh tranh'],['monopoly','độc quyền'],['consumer','người tiêu dùng'],['producer','nhà sản xuất'],['income','thu nhập'],['wage','tiền lương'],['saving','tiết kiệm'],['loan','khoản vay'],['exchange rate','tỷ giá'],['opportunity cost','chi phí cơ hội'],['elasticity','độ co giãn'],['scarcity','sự khan hiếm'],['equilibrium','trạng thái cân bằng'],['shortage','thiếu hụt'],['surplus','thặng dư']];
const SAMPLE=[{en:'inflation',vi:'lạm phát',ex:'Inflation reduces the purchasing power of money.'},{en:'interest rate',vi:'lãi suất',ex:'The central bank raised the interest rate to slow inflation.'},{en:'central bank',vi:'ngân hàng trung ương',ex:'The central bank controls the money supply.'},{en:'purchasing power',vi:'sức mua',ex:'Higher prices lower our purchasing power.'},{en:'money supply',vi:'lượng cung tiền',ex:'The central bank controls the money supply.'}];
const XS=['Nhận video','Chuyển lời thoại thành chữ','AI trích thuật ngữ và ví dụ','Tạo bài học'];
let XMODE='t',XROWS=[];
function has(s,en){let i=s.indexOf(en);while(i>=0){const a=s[i-1],b=s[i+en.length],c=s[i+en.length+1];const okA=!a||!/[a-z]/.test(a),okB=!b||!/[a-z]/.test(b)||(b==='s'&&(!c||!/[a-z]/.test(c)));if(okA&&okB)return true;i=s.indexOf(en,i+1)}return false}
function extract(src){const S=src.match(/[^.!?]+[.!?]?/g)||[],out=[];DICT.forEach(([en,vi])=>{for(const s of S){if(has(s.toLowerCase(),en.toLowerCase())){out.push({en:en,vi:vi,ex:clean(s.trim()).slice(0,200)});break}}});return out}
$('x-xm').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;XMODE=b.dataset.x;document.querySelectorAll('#x-xm [data-x]').forEach(x=>x.setAttribute('aria-selected',x===b));['t','y','f'].forEach(k=>$('x-x'+k).style.display=k===XMODE?'block':'none')};
$('x-xg').onclick=()=>{const m=$('x-xm2');m.textContent='';let src='';
if(XMODE==='t'){src=$('x-xta').value.trim();if(src.length<30){m.textContent='Hãy dán lời thoại (ít nhất vài câu).';return}}
else if(XMODE==='y'){const u=$('x-xyu').value.trim();if(!(u.includes('youtube.com/')||u.includes('youtu.be/'))){m.textContent='Hãy dán link YouTube hợp lệ.';return}}
else if(!$('x-xfi').files[0]){m.textContent='Hãy chọn một file video hoặc âm thanh.';return}
if(!$('x-xk').checked){m.textContent='Bạn cần tích cam kết về quyền sử dụng video.';return}
runX(XMODE==='t'?src:null)};
function runX(src){const C=$('x-xp');$('x-xr').style.display='none';C.style.display='block';let i=0;
const draw=()=>{C.innerHTML='<h3>Đang xử lý video...</h3>'+XS.map((s,j)=>'<div class="stp'+(j<i?' done':j===i?' on':'')+'">'+(j<i?'✓ ':j===i?'… ':'○ ')+s+'</div>').join('')};draw();
const t=setInterval(()=>{i++;draw();if(i>=XS.length){clearInterval(t);C.style.display='none';showX(src)}},700)}
function showX(src){XROWS=src?extract(src):SAMPLE.map(x=>({en:x.en,vi:x.vi,ex:x.ex}));const R=$('x-xr');R.style.display='block';
R.innerHTML='<h3>Kết quả phân tích</h3><div class="note">'+(src?'Dò theo từ điển kinh tế có sẵn trong bản xem thử. Bản thật dùng AI để trích cả những từ ngoài từ điển.':'Kết quả mẫu để xem giao diện. Bản thật sẽ lấy từ lời thoại của video bạn đưa lên.')+'</div><div id="x-xl"></div><div class="row" style="margin-top:12px"><span class="sub" id="x-xc" style="margin:0"></span><button class="btn p" id="x-xa">Thêm các từ đã chọn vào thư viện</button></div><p class="sub" style="font-size:.85rem;margin:10px 0 0">Bản thật: từ do người học đẩy lên chỉ vào sổ từ vựng cá nhân; từ do nhóm biên soạn đẩy lên cần được duyệt trước khi xuất bản.</p>';
$('x-xa').onclick=addX;drawX()}
function cx(){const n=$('x-xl').querySelectorAll('input[type=checkbox]:checked').length;$('x-xc').textContent='Đã chọn '+n+' từ';$('x-xa').disabled=!n}
function drawX(){const L=$('x-xl');if(!XROWS.length){L.innerHTML='<p class="sub">Chưa tìm thấy thuật ngữ kinh tế nào trong đoạn này. Hãy thử lời thoại dài hơn.</p>';$('x-xa').disabled=true;$('x-xc').textContent='';return}
L.innerHTML=XROWS.map(r=>{const dup=V.some(v=>v.en.toLowerCase()===r.en.toLowerCase());return '<div class="xr2"><input type="checkbox" aria-label="Chọn từ"'+(dup?'':' checked')+'><div class="xb"><div class="xe"><input class="fld" value="'+r.en+'" aria-label="Từ tiếng Anh"><input class="fld" value="'+r.vi+'" aria-label="Nghĩa"></div><input class="fld" value="'+r.ex+'" aria-label="Ví dụ">'+(dup?'<small class="sub">Từ này đã có trong thư viện.</small>':'')+'</div><button aria-label="Bỏ từ">×</button></div>'}).join('');cx()}
$('x-xr').onchange=e=>{if(e.target.type==='checkbox')cx()};
$('x-xr').onclick=e=>{const b=e.target.closest('.xr2 button');if(b){b.closest('.xr2').remove();cx()}};
function addX(){const rows=[...$('x-xl').querySelectorAll('.xr2')].filter(r=>r.querySelector('input[type=checkbox]').checked);let n=0;
rows.forEach(r=>{const f=r.querySelectorAll('.fld'),en=clean(f[0].value.trim()),vi=clean(f[1].value.trim()),ex=clean(f[2].value.trim());if(!en||!vi)return;if(!T.includes('Từ video'))T.push('Từ video');V.push({en:en,vi:vi,ex:ex,t:'Từ video',e:autoArt(en)});n++});
if(!n){$('x-xc').textContent='Cần có cả từ và nghĩa.';return}
tf=0;rg();$('x-xl').innerHTML='';$('x-xa').disabled=true;$('x-xc').textContent='Đã thêm '+n+' từ vào thư viện.';
ROOT.querySelector('[data-s="v"]').click();$('x-mp').querySelector('[data-m="1"]').click();$('x-vg').lastElementChild.scrollIntoView({block:'center'})}
setT();renderUser();
window.xhStudy=renderStudy;window.xhProgress=showProgress;window.__ehVocab=()=>V;window.__ehDict=()=>DICT;
// ===== Nội dung do nhóm biên soạn quản lý (Tiếng Anh + Góc học tập) =====
const CMS_KEY='en_study',CMS_LS='eh_content';
const DEF={
 grammar:[
  {title:'Thì hiện tại đơn',tag:'Supply and Demand',body:'Dùng cho quy luật và sự thật kinh tế. Với he/she/it thêm **s/es**.',ex:'Demand falls when prices rise.'},
  {title:'Thì quá khứ đơn',tag:'Inflation',body:'Dùng cho sự kiện đã kết thúc trong quá khứ.',ex:'Inflation reached 9% in 2022.'},
  {title:'So sánh hơn',tag:'GDP',body:'Cấu trúc **adj-er + than** hoặc **more + adj + than**.',ex:'Growth was higher this year than last year.'},
  {title:'Câu điều kiện loại 1',tag:'Monetary Policy',body:'If + hiện tại đơn, will + V. Dùng cho kết quả có thể xảy ra.',ex:'If the central bank raises rates, borrowing will become costlier.'}],
 vocab:V.map(v=>({en:v.en,vi:v.vi,ex:v.ex,t:v.t,e:v.e})),
 quiz:Q.map(q=>({q:q[0],o:q[1].slice(),a:q[2]})),
 dict:DICT.map(d=>d.slice()),
 games:{unlock:[G1,G2,G3],studyMin:30,studyXu:30,xuCorrect:1,streakN:5,streakBonus:8,tutorXu:60,tutorXp:40,tutorPass:2,videoXu:50,videoXp:30,videoPass:4,videoDaily:3,feedbackXu:30,geminiOn:false,pairs:6,
  lemon:{cups:60,cost:2,rounds:5,base:100,slope:8,prices:[2,4,6,8,10,12],weather:[['☀️ Nắng nóng',30],['⛅ Trời mát',0],['🌧️ Trời mưa',-30]]},
  shop:SHOP.map(s=>({...s})),walls:WALLS.map(w=>({...w}))},
 shark:{time:60,reward:100,cases:[
  {title:'Eco-friendly coffee cups (Ly cà phê thân thiện môi trường)',text:'Our startup aims to reduce waste by producing eco-friendly cups. Our [1] is eco-conscious coffee shop owners. We will generate revenue using a [2] for monthly deliveries. We estimate to reach our [3] within 6 months.',answers:['target audience','subscription model','break-even point'],decoys:['market saturation']},
  {title:'Campus food delivery app (Ứng dụng giao đồ ăn trong trường)',text:'Students waste time queuing for lunch, so our app delivers meals to classrooms. Our [1] over rivals is 10-minute delivery. We keep our [2] low by using student couriers. With 2,000 orders a month, our [3] is already positive.',answers:['competitive advantage','burn rate','cash flow'],decoys:['market share','liability']},
  {title:'Second-hand textbook marketplace (Chợ sách giáo trình cũ)',text:'Every semester, students buy expensive new textbooks. We take a 10% [1] on each sale between students. Our [2] is 40,000 students in Hanoi. We are raising capital to [3] to other cities next year.',answers:['commission','total addressable market','scale up'],decoys:['tariff','monopoly']}]},
 office:{items:[
  {id:'desk',n:'Desk',e:'🖥️',p:100,x:46,y:76,q:{term:'Revenue',o:['The total income a company receives from sales.','The profit left after paying all taxes.','Money a company borrows from a bank.'],a:0}},
  {id:'bookshelf',n:'Bookshelf',e:'📚',p:250,x:14,y:52,q:{term:'Competitive advantage',o:["A company's ability to outperform competitors.",'A lack of resources in a favorable market.','A financial loss.'],a:0}},
  {id:'coffee',n:'Coffee Machine',e:'☕',p:150,x:78,y:70,q:{term:'Opportunity cost',o:['The price printed on a product.','The value of the next best alternative given up.','The cost of opening a new office.'],a:1}},
  {id:'plant',n:'Office Plant',e:'🪴',p:80,x:90,y:46,q:{term:'Sustainability',o:['Growing as fast as possible at any cost.','Cutting all marketing expenses.','Meeting present needs without harming future generations.'],a:2}}]}
};
const dcopy=o=>JSON.parse(JSON.stringify(o));
CT=dcopy(DEF);GX=CT.games;
const md=s=>clean(String(s||'')).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
function renderGrammar(){$('x-s-g').innerHTML=CT.grammar.map(g=>'<div class="card"><h3>'+clean(g.title)+(g.tag?' <span class="tag">'+clean(g.tag)+'</span>':'')+'</h3><p>'+md(g.body)+'</p>'+(g.ex?'<p class="ex">'+clean(g.ex)+'</p>':'')+'</div>').join('')||'<p class="sub">Chưa có nội dung ngữ pháp.</p>'}
function mergeCT(d){const o=dcopy(DEF);if(!d||typeof d!=='object')return o;['grammar','vocab','quiz','dict'].forEach(k=>{if(Array.isArray(d[k]))o[k]=d[k]});['shark','office'].forEach(k=>{if(d[k]&&typeof d[k]==='object')Object.assign(o[k],d[k])});if(d.games&&typeof d.games==='object'){Object.assign(o.games,d.games);o.games.lemon=Object.assign(dcopy(DEF.games.lemon),d.games.lemon||{})}return o}
function applyCT(){
 V.splice(0,V.length,...CT.vocab.map(v=>({en:v.en,vi:v.vi,ex:v.ex||'',t:v.t||'Khác',e:v.e||autoArt(v.en)})));
 T.splice(1);V.forEach(v=>{if(!T.includes(v.t))T.push(v.t)});tf=0;gi=0;gs=0;
 Q.splice(0,Q.length,...CT.quiz.map(q=>[q.q,q.o,q.a]));qi=0;sc=0;
 DICT.splice(0,DICT.length,...CT.dict);
 GX=CT.games;[G1,G2,G3]=GX.unlock.map(Number);
 SHOP.splice(0,SHOP.length,...GX.shop);WALLS.splice(0,WALLS.length,...GX.walls);
 renderGrammar();rg();window.xhMergeSaved&&xhMergeSaved();window.xhChat&&xhChat();if(V.length)rv();if(Q.length)rq();renderRewards();window.xhEgRefresh&&xhEgRefresh();
}
try{const l=JSON.parse(localStorage.getItem(CMS_LS)||'null');if(l){CT=mergeCT(l);applyCT()}else renderGrammar()}catch(e){renderGrammar()}
if(typeof sb!=='undefined'&&sb){try{sb.from('site_content').select('data').eq('key',CMS_KEY).maybeSingle().then(r=>{if(r&&!r.error&&r.data&&r.data.data){CT=mergeCT(r.data.data);applyCT()}},()=>{})}catch(e){}}
async function persistCT(){
 try{localStorage.setItem(CMS_LS,JSON.stringify(CT))}catch(e){}
 if(typeof sb==='undefined'||!sb)return{ok:false,msg:'Chưa kết nối Supabase, đã lưu tạm trên trình duyệt này.'};
 try{const r=await sb.from('site_content').upsert({key:CMS_KEY,data:CT});if(r&&r.error)return{ok:false,msg:'Chưa lưu được lên Supabase ('+r.error.message+'). Đã lưu tạm trên trình duyệt này. Kiểm tra bảng site_content và quyền admin.'};return{ok:true,msg:'Đã lưu và xuất bản. Sinh viên sẽ thấy nội dung mới khi tải lại trang.'}}
 catch(e){return{ok:false,msg:'Lỗi kết nối: '+(e.message||e)+'. Đã lưu tạm trên trình duyệt này.'}}
}
// ----- Giao diện biên soạn -----
const ea=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const inp=(k,v,ph,w)=>'<input class="fld" data-k="'+k+'" value="'+ea(v)+'" placeholder="'+ph+'" aria-label="'+ph+'"'+(w?' style="width:'+w+'"':'')+'>';
const del='<button class="btn" data-act="del" aria-label="Xóa" title="Xóa">×</button>';
const ROWS={
 en_g:g=>'<div class="cr card">'+'<div class="xe">'+inp('title',g.title,'Tên điểm ngữ pháp')+inp('tag',g.tag,'Chủ đề gắn kèm')+'</div><textarea class="fld" data-k="body" rows="2" placeholder="Giải thích (dùng **chữ đậm**)">'+ea(g.body)+'</textarea>'+inp('ex',g.ex,'Câu ví dụ')+'<div class="row" style="justify-content:flex-end">'+del+'</div></div>',
 en_v:v=>'<div class="cr ar" data-e="'+ea(v.e)+'"><div class="at">'+art0({en:v.en||'?',e:v.e||autoArt(v.en||'?')})+'</div><div class="ai"><div class="xe">'+inp('en',v.en,'Từ tiếng Anh')+inp('vi',v.vi,'Nghĩa tiếng Việt')+'</div><div class="xe">'+inp('ex',v.ex,'Câu ví dụ')+'<input class="fld" data-k="t" list="x-topics" value="'+ea(v.t)+'" placeholder="Chủ đề" aria-label="Chủ đề"></div><div class="ae"><input class="fld" data-k="emo" maxlength="8" placeholder="Emoji" aria-label="Emoji"><button class="btn" data-act="emo">Dùng emoji</button><label class="btn">Tải ảnh<input type="file" accept="image/*" hidden data-act="file"></label><button class="btn" data-act="auto">Hình tự động</button>'+del+'</div></div></div>',
 en_q:q=>'<div class="cr card">'+inp('q',q.q,'Câu hỏi')+'<div class="xe" style="grid-template-columns:1fr 150px">'+inp('o',(q.o||[]).join(' | '),'Các lựa chọn, cách nhau bằng |')+'<input class="fld" data-k="a" type="number" min="1" value="'+((+q.a||0)+1)+'" aria-label="Số thứ tự đáp án đúng" title="Số thứ tự đáp án đúng"></div><div class="row"><small class="sub">Ô số: thứ tự đáp án đúng (1, 2, 3...)</small>'+del+'</div></div>',
 shop:s=>'<div class="cr xr2" data-id="'+ea(s.id)+'"><div class="xb"><div class="xe" style="grid-template-columns:70px 1fr 120px 120px 80px">'+inp('e',s.e,'Emoji')+inp('n',s.n,'Tên món')+'<select class="fld" data-k="c" aria-label="Loại"><option value="outfit"'+(s.c==='outfit'?' selected':'')+'>Trang phục</option><option value="room"'+(s.c==='room'?' selected':'')+'>Đồ nội thất</option></select><select class="fld" data-k="s" aria-label="Lớp trang phục" title="Chỉ dùng cho Trang phục: món đeo ở đâu trên nhân vật"><option value="">Lớp: tự đoán</option>'+[['headwear','Mũ / Đầu'],['eyewear','Mắt'],['neckwear','Cổ']].map(([v,l])=>'<option value="'+v+'"'+(s.s===v?' selected':'')+'>'+l+'</option>').join('')+'</select><input class="fld" data-k="p" type="number" min="0" value="'+ea(s.p)+'" aria-label="Giá xu"></div></div>'+del+'</div>',
 skc:c=>'<div class="cr card">'+inp('title',c.title,'Tên case (VD: Eco-friendly coffee cups)')+'<textarea class="fld" data-k="text" rows="3" placeholder="Đoạn pitch, đánh dấu chỗ trống bằng [1], [2], [3]...">'+ea(c.text)+'</textarea><div class="xe">'+inp('answers',(c.answers||[]).join(' | '),'Đáp án theo thứ tự [1] | [2] | [3]')+inp('decoys',(c.decoys||[]).join(' | '),'Từ gây nhiễu, cách nhau bằng |')+'</div><div class="row" style="justify-content:flex-end">'+del+'</div></div>',
 oit:it=>'<div class="cr card" data-id="'+ea(it.id)+'"><div class="xe" style="grid-template-columns:70px 1fr 90px 70px 70px">'+inp('e',it.e,'Emoji')+inp('n',it.n,'Tên món (VD: Bookshelf)')+'<input class="fld" data-k="p" type="number" min="0" value="'+ea(it.p)+'" aria-label="Giá coin" title="Giá (coin)"><input class="fld" data-k="x" type="number" min="0" max="100" value="'+ea(it.x)+'" aria-label="Vị trí ngang %" title="Vị trí ngang trong phòng (%)"><input class="fld" data-k="y" type="number" min="0" max="100" value="'+ea(it.y)+'" aria-label="Vị trí dọc %" title="Vị trí dọc trong phòng (%)"></div><div class="xe" style="grid-template-columns:1fr 2fr 110px">'+inp('term',(it.q||{}).term,'Thuật ngữ cần định nghĩa')+inp('o',((it.q||{}).o||[]).join(' | '),'Các định nghĩa, cách nhau bằng |')+'<input class="fld" data-k="a" type="number" min="1" value="'+(((it.q||{}).a||0)+1)+'" aria-label="Thứ tự đáp án đúng" title="Thứ tự đáp án đúng"></div><div class="row"><small class="sub">Hàng 1: emoji · tên · giá · vị trí ngang % · vị trí dọc %. Hàng 2: câu đố mở khóa.</small>'+del+'</div></div>',
 walls:w=>'<div class="cr xr2" data-id="'+ea(w.id)+'"><div class="xb"><div class="xe" style="grid-template-columns:1fr 80px">'+inp('n',w.n,'Tên màu tường')+'<input class="fld" data-k="v" type="color" value="'+ea(w.v)+'" aria-label="Màu" style="height:40px;padding:2px"></div></div>'+del+'</div>'
};
const BLANK={skc:{title:'',text:'',answers:[],decoys:[]},oit:{id:'',n:'',e:'🎁',p:100,x:50,y:60,q:{term:'',o:[],a:0}},en_g:{title:'',tag:'',body:'',ex:''},en_v:{en:'',vi:'',ex:'',t:'',e:''},en_q:{q:'',o:[],a:0},shop:{id:'',n:'',e:'🎁',c:'room',p:10,s:''},walls:{id:'',n:'',v:'#eeeeee'}};
const num=(el,k,d)=>{const x=+((el.querySelector('[data-k="'+k+'"]')||{}).value);return isFinite(x)&&x>=0?x:d};
function listBox(type,items,addLbl){return '<div data-list="'+type+'">'+items.map(ROWS[type]).join('')+'</div><button class="btn" data-add="'+type+'" style="margin-top:8px">+ '+addLbl+'</button>'}
function adminView(tab){
 const g=CT.games,l=g.lemon,f=(k,v,lbl,t)=>'<label class="sub" style="margin:0">'+lbl+'<input class="fld" data-k="'+k+'" type="'+(t||'number')+'" min="0" value="'+ea(v)+'"></label>';
 if(tab==='en_g')return '<h3 style="margin:0 0 4px">Ngữ pháp</h3><p class="sub">Các thẻ ngữ pháp hiển thị ở tab Tiếng Anh. Viết **chữ** để in đậm.</p>'+listBox('en_g',CT.grammar,'Thêm điểm ngữ pháp');
 if(tab==='en_v')return '<h3 style="margin:0 0 4px">Từ vựng</h3><p class="sub">Từ vựng dùng cho Học thẻ hình, Đoán từ qua hình và trò Lật thẻ ghép từ. Chủ đề trùng tên sẽ gộp thành một nhóm lọc.</p><datalist id="x-topics">'+[...new Set(CT.vocab.map(v=>v.t))].map(t=>'<option value="'+ea(t)+'">').join('')+'</datalist>'+listBox('en_v',CT.vocab,'Thêm từ')
  +'<h3 style="margin:22px 0 4px">Từ điển dò lời thoại video</h3><p class="sub">Mỗi dòng: <b>từ tiếng Anh | nghĩa</b>. Dùng cho mục Từ video.</p><textarea class="fld" id="x-cdict" rows="8">'+ea(CT.dict.map(d=>d.join(' | ')).join('\n'))+'</textarea>';
 if(tab==='mini')return '<h3 style="margin:0 0 4px">🦈 Shark Tank Pitch</h3><div class="card" id="x-csk"><div class="xe">'+f('time',CT.shark.time,'Thời gian mỗi lượt (giây)')+f('reward',CT.shark.reward,'EconCoins khi thắng')+'</div><p class="sub" style="margin:0;font-size:.85rem">Mỗi case chỉ thưởng coin cho lần thắng đầu tiên trong ngày.</p></div>'+listBox('skc',CT.shark.cases,'Thêm case')
  +'<h3 style="margin:22px 0 4px">🏢 Office Tycoon</h3><p class="sub">Món đồ trong văn phòng ảo: giá, vị trí trên hình phòng và câu đố mở khóa. Rank (Intern → CEO) tăng theo số món đã mở.</p>'+listBox('oit',CT.office.items,'Thêm món');
 if(tab==='en_q')return '<h3 style="margin:0 0 4px">Quiz Tiếng Anh</h3><p class="sub">Câu hỏi trắc nghiệm ở tab Tiếng Anh → Quiz.</p>'+listBox('en_q',CT.quiz,'Thêm câu hỏi');
 return '<h3 style="margin:0 0 4px">Mốc mở khóa & phần thưởng</h3><div class="card" id="x-cg"><div class="xe" style="grid-template-columns:repeat(3,1fr)">'+f('u1',g.unlock[0],'Trò 1 (phút)')+f('u2',g.unlock[1],'Trò 2 (phút)')+f('u3',g.unlock[2],'Phòng học (phút)')+'</div></div>'
  +'<h3 style="margin:18px 0 4px">🪙 Cách kiếm xu</h3><div class="card" id="x-cxu"><div class="xe" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">'+f('studyMin',g.studyMin,'Mỗi … phút học')+f('studyXu',g.studyXu,'… được số xu')+f('xuCorrect',g.xuCorrect,'Xu mỗi câu đúng')+f('streakN',g.streakN,'Số câu đúng liên tiếp')+f('streakBonus',g.streakBonus,'Xu thưởng chuỗi')+'</div><p class="sub" style="margin:0;font-size:.85rem">Câu đúng được tính ở Check & Quiz trong bài học, Quiz nhanh (Ôn thuật ngữ), Quiz và Đoán từ qua hình (Tiếng Anh). Thưởng chuỗi cộng thêm ngoài xu mỗi câu.</p></div>'
  +'<h3 style="margin:18px 0 4px">🤖 AI Study & Tutor Hub</h3><div class="card" id="x-ctu"><p class="sub" style="margin:0 0 4px;font-weight:700">Tab 1 · Video Scanner – Quick Quiz 5 câu</p><div class="xe" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr))">'+f('videoXu',g.videoXu,'EconCoins khi đạt')+f('videoXp',g.videoXp,'Knowledge XP khi đạt')+f('videoPass',g.videoPass,'Số câu đúng tối thiểu (/5)')+f('videoDaily',g.videoDaily,'Số lượt thưởng mỗi ngày')+'</div><p class="sub" style="margin:10px 0 4px;font-weight:700">Tab 2 · Slide & Book Tutor – kiểm tra 3 câu</p><div class="xe" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr))">'+f('tutorXu',g.tutorXu,'EconCoins khi đạt')+f('tutorXp',g.tutorXp,'Knowledge XP khi đạt')+f('tutorPass',g.tutorPass,'Số câu đúng tối thiểu (/3)')+'</div><p class="sub" style="margin:10px 0 4px;font-weight:700">Shiba AI Assistant · Góp ý</p><div class="xe" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr))">'+f('feedbackXu',g.feedbackXu,'Xu thưởng góp ý (1 lần/ngày)')+'</div><label class="chk" style="display:flex;gap:8px;align-items:flex-start;margin-top:4px"><input type="checkbox" data-k="geminiOn"'+(g.geminiOn?' checked':'')+'> <span>Bật AI quét học liệu thật (Gemini) cho cả 2 tab. Chỉ bật sau khi đã triển khai Edge Function <code>gemini-tutor</code> trên Supabase; khi tắt, Hub chạy chế độ Demo.</span></label></div>'
  +'<h3 style="margin:18px 0 4px">🃏 Lật thẻ ghép từ</h3><div class="card" id="x-cg1">'+f('pairs',g.pairs,'Số cặp thẻ mỗi ván')+'<p class="sub" style="margin:6px 0 0;font-size:.85rem">Lấy ngẫu nhiên từ các từ vựng có hình emoji.</p></div>'
  +'<h3 style="margin:18px 0 4px">🍋 Quầy nước chanh</h3><div class="card" id="x-cg2"><div class="xe" style="grid-template-columns:repeat(3,1fr)">'+f('cups',l.cups,'Số ly có sẵn')+f('cost',l.cost,'Chi phí/ly (nghìn)')+f('rounds',l.rounds,'Số vòng')+f('base',l.base,'Cầu khi giá = 0')+f('slope',l.slope,'Cầu giảm khi giá +1')+f('prices',l.prices.join(', '),'Các mức giá','text')+'</div><label class="sub" style="margin:0">Thời tiết (mỗi dòng: <b>tên | cộng thêm vào cầu</b>)<textarea class="fld" data-k="weather" rows="3">'+ea(l.weather.map(w=>w.join(' | ')).join('\n'))+'</textarea></label><p class="sub" style="margin:0;font-size:.85rem">Số ly cầu = Cầu khi giá 0 − (Cầu giảm khi giá +1 × giá) + điểm thời tiết.</p></div>'
  +'<h3 style="margin:18px 0 4px">🛋️ Cửa hàng phòng học</h3><p class="sub">Emoji, tên món, loại, lớp trang phục và giá (xu). Mũ len, Vương miện, Kính râm, Khăn choàng và Bàn học, Đèn bàn, Kệ sách, Chậu cây, Sofa, Giường, Cửa sổ sao đêm, Mèo cưng có hình vẽ riêng trong phòng; món mới hiện bằng emoji đúng lớp (trang phục) hoặc trên kệ treo tường (nội thất).</p>'+listBox('shop',g.shop,'Thêm món')
  +'<h3 style="margin:18px 0 4px">Màu tường</h3>'+listBox('walls',g.walls,'Thêm màu tường');
}
function collect(tab,el){
 const rows=t=>[...el.querySelectorAll('[data-list="'+t+'"] > .cr')],val=(r,k)=>clean(((r.querySelector('[data-k="'+k+'"]')||{}).value||'').trim());
 if(tab==='en_g'){const a=rows('en_g').map(r=>({title:val(r,'title'),tag:val(r,'tag'),body:val(r,'body'),ex:val(r,'ex')})).filter(x=>x.title);CT.grammar=a;return ''}
 if(tab==='en_v'){const a=rows('en_v').map(r=>({en:val(r,'en'),vi:val(r,'vi'),ex:val(r,'ex'),t:val(r,'t')||'Khác',e:r.dataset.e||''})).filter(x=>x.en&&x.vi);
  if(a.length<3)return 'Cần ít nhất 3 từ có đủ từ tiếng Anh và nghĩa (để tạo đáp án nhiễu).';
  a.forEach(x=>{if(!x.e)x.e=autoArt(x.en)});CT.vocab=a;
  CT.dict=$('x-cdict').value.split('\n').map(s=>s.split('|').map(x=>clean(x.trim()))).filter(p=>p[0]&&p[1]).map(p=>[p[0],p[1]]);return ''}
 if(tab==='en_q'){const a=[];for(const r of rows('en_q')){const q=val(r,'q'),o=val(r,'o').split('|').map(s=>s.trim()).filter(Boolean),k=Math.round(num(r,'a',1))-1;if(!q)continue;if(o.length<2)return 'Câu "'+q.slice(0,40)+'" cần ít nhất 2 lựa chọn.';if(k<0||k>=o.length)return 'Câu "'+q.slice(0,40)+'": số đáp án đúng phải từ 1 đến '+o.length+'.';a.push({q:q,o:o,a:k})}
  if(!a.length)return 'Cần ít nhất 1 câu hỏi.';CT.quiz=a;return ''}
 if(tab==='mini'){const S=$('x-csk'),cs=[];for(const r of rows('skc')){const t=val(r,'title'),tx=val(r,'text'),an=val(r,'answers').split('|').map(s=>s.trim()).filter(Boolean),dc=val(r,'decoys').split('|').map(s=>s.trim()).filter(Boolean);if(!t&&!tx)continue;const nb=[...new Set((tx.match(/\[(\d+)\]/g)||[]))].length;if(!nb)return 'Case "'+t.slice(0,40)+'" cần có chỗ trống [1], [2]...';if(an.length!==nb)return 'Case "'+t.slice(0,40)+'" có '+nb+' chỗ trống nhưng '+an.length+' đáp án.';cs.push({title:t,text:tx,answers:an,decoys:dc})}
  const it=[];for(const r of rows('oit')){const n=val(r,'n');if(!n)continue;const o=val(r,'o').split('|').map(s=>s.trim()).filter(Boolean),k=Math.round(num(r,'a',1))-1;if(o.length<2)return 'Món "'+n+'" cần ít nhất 2 định nghĩa.';if(k<0||k>=o.length)return 'Món "'+n+'": thứ tự đáp án đúng phải từ 1 đến '+o.length+'.';it.push({id:r.dataset.id||'o'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),n:n,e:val(r,'e')||'🎁',p:Math.round(num(r,'p',100)),x:Math.min(95,Math.max(5,num(r,'x',50))),y:Math.min(92,Math.max(8,num(r,'y',60))),q:{term:val(r,'term'),o:o,a:k}})}
  CT.shark={time:Math.max(10,Math.round(num(S,'time',60))),reward:Math.round(num(S,'reward',100)),cases:cs};CT.office={items:it};return ''}
 const G=dcopy(CT.games),c=$('x-cg'),c2=$('x-cg2');
 G.unlock=[num(c,'u1',30),num(c,'u2',60),num(c,'u3',90)];if(!(G.unlock[0]<=G.unlock[1]&&G.unlock[1]<=G.unlock[2]))return 'Mốc phút phải tăng dần: trò 1 ≤ trò 2 ≤ phòng học.';
 const ct=$('x-ctu');G.tutorXu=Math.round(num(ct,'tutorXu',60));G.tutorXp=Math.round(num(ct,'tutorXp',40));G.tutorPass=Math.max(1,Math.min(3,Math.round(num(ct,'tutorPass',2))));G.videoXu=Math.round(num(ct,'videoXu',50));G.feedbackXu=Math.round(num(ct,'feedbackXu',30));G.videoXp=Math.round(num(ct,'videoXp',30));G.videoPass=Math.max(1,Math.min(5,Math.round(num(ct,'videoPass',4))));G.videoDaily=Math.round(num(ct,'videoDaily',3));G.geminiOn=!!ct.querySelector('[data-k="geminiOn"]').checked;const cx=$('x-cxu');G.studyMin=Math.max(1,Math.round(num(cx,'studyMin',30)));G.studyXu=Math.round(num(cx,'studyXu',30));G.xuCorrect=Math.round(num(cx,'xuCorrect',1));G.streakN=Math.max(1,Math.round(num(cx,'streakN',5)));G.streakBonus=Math.round(num(cx,'streakBonus',8));G.pairs=Math.max(2,Math.min(8,Math.round(num($('x-cg1'),'pairs',6))));
 const L=G.lemon;['cups','cost','rounds','base','slope'].forEach(k=>L[k]=num(c2,k,L[k]));L.rounds=Math.max(1,Math.round(L.rounds));
 L.prices=val(c2,'prices').split(/[,;\s]+/).map(Number).filter(x=>isFinite(x)&&x>0);if(!L.prices.length)return 'Cần ít nhất một mức giá.';
 L.weather=val(c2,'weather').split('\n').map(s=>s.split('|').map(x=>x.trim())).filter(p=>p[0]).map(p=>[p[0],+p[1]||0]);if(!L.weather.length)return 'Cần ít nhất một kiểu thời tiết.';
 G.shop=rows('shop').map(r=>({id:r.dataset.id||'s'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),n:val(r,'n'),e:val(r,'e')||'🎁',c:val(r,'c')==='outfit'?'outfit':'room',s:/^(headwear|eyewear|neckwear)$/.test(val(r,'s'))?val(r,'s'):'',p:Math.round(num(r,'p',10))})).filter(x=>x.n);
 G.walls=rows('walls').map(r=>({id:r.dataset.id||'w'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),n:val(r,'n'),v:val(r,'v')||'#eeeeee'})).filter(x=>x.n);if(!G.walls.length)return 'Cần ít nhất một màu tường.';
 CT.games=G;return '';
}
function xhAdmin(tab,el){
 el.innerHTML='<div class="xh" id="x-cms">'+adminView(tab)+'<div class="row" style="margin-top:16px;position:sticky;bottom:calc(76px + env(safe-area-inset-bottom,0px));background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px"><span class="sub" id="x-cmsMsg" style="margin:0;flex:1;min-width:180px"></span><span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="reset">Khôi phục mặc định</button><button class="btn p" data-act="save">Lưu & xuất bản</button></span></div></div>';
 const box=$('x-cms'),msg=(t,bad)=>{$('x-cmsMsg').textContent=t;$('x-cmsMsg').style.color=bad?'var(--bad)':'var(--ok)'};
 box.onclick=async e=>{const b=e.target.closest('[data-act],[data-add]');if(!b||b.tagName==='INPUT')return;
  if(b.dataset.add){const t=b.dataset.add,w=document.createElement('div');w.innerHTML=ROWS[t](dcopy(BLANK[t]));const n=w.firstElementChild;box.querySelector('[data-list="'+t+'"]').appendChild(n);const f=n.querySelector('input.fld');if(f)f.focus();return}
  const a=b.dataset.act,row=b.closest('.cr');
  if(a==='del'){row.remove();msg('Đã xóa khỏi danh sách. Bấm Lưu & xuất bản để áp dụng.');return}
  if(a==='emo'||a==='auto'){const en=clean(row.querySelector('[data-k="en"]').value.trim())||'?';const e=a==='auto'?autoArt(en):clean(row.querySelector('[data-k="emo"]').value.trim()).slice(0,8);if(!e)return;row.dataset.e=e;row.querySelector('.at').innerHTML=art0({en:en,e:e});return}
  if(a==='reset'){if(!confirmReset(b))return;const k={en_g:'grammar',en_v:'vocab',en_q:'quiz'}[tab];if(tab==='mini'){CT.shark=dcopy(DEF.shark);CT.office=dcopy(DEF.office)}else if(k){CT[k]=dcopy(DEF[k]);if(k==='vocab')CT.dict=dcopy(DEF.dict)}else CT.games=dcopy(DEF.games);xhAdmin(tab,el);$('x-cmsMsg').textContent='Đã đưa về nội dung mặc định. Bấm Lưu & xuất bản để áp dụng.';return}
  if(a==='save'){const err=collect(tab,box);if(err){msg(err,true);return}applyCT();b.disabled=true;msg('Đang lưu...');const r=await persistCT();b.disabled=false;msg(r.msg,!r.ok);if(typeof toast==='function')toast(r.ok?'Đã xuất bản nội dung mới':'Đã lưu tạm trên trình duyệt')}};
 box.onchange=e=>{const f=e.target;if(f.dataset.act!=='file'||!f.files[0])return;const row=f.closest('.cr'),rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,200/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);row.dataset.e='img:'+c.toDataURL('image/jpeg',.8);row.querySelector('.at').innerHTML=art0({en:'',e:row.dataset.e})};im.src=rd.result};rd.readAsDataURL(f.files[0])};
}
function confirmReset(b){if(b.dataset.sure)return true;b.dataset.sure='1';b.textContent='Bấm lần nữa để xác nhận';setTimeout(()=>{b.textContent='Khôi phục mặc định';delete b.dataset.sure},3000);return false}
window.xhAdmin=xhAdmin;

// ===== Xu: kiếm từ học tập =====
let XSTREAK=0;
function xhAns(ok){if(!GX)return;if(!ok){XSTREAK=0;return}XSTREAK++;let add=+GX.xuCorrect||0,msg='+'+add+' '+xuIcon()+' · chuỗi đúng '+(XSTREAK%GX.streakN||GX.streakN)+'/'+GX.streakN;
 if(GX.streakN>0&&XSTREAK%GX.streakN===0){add+=+GX.streakBonus||0;msg='🔥 '+GX.streakN+' câu đúng liên tiếp! +'+(+GX.xuCorrect+ +GX.streakBonus)+' '+xuIcon()}
 if(add>0){xuSet(xuGet()+add);if(typeof toast==='function')toast(msg);if($('x-xuTag'))$('x-xuTag').textContent=xuGet()+' '+xuIcon()}}
window.xhAns=xhAns;

// ===== Mini-game kinh tế: Shark Tank Pitch + Office Tycoon =====
const EGK=k=>'eh_'+k+':'+XK();
const egGet=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(EGK(k))||'null');return v==null?d:v}catch(e){return d}};
const egSet=(k,v)=>{try{localStorage.setItem(EGK(k),JSON.stringify(v))}catch(e){}};
const sfx=ok=>{try{if(typeof SFX!=='undefined')ok?SFX.ok():SFX.no()}catch(e){}};
const coinsTag=()=>{if($('x-xuTag'))$('x-xuTag').textContent=xuGet()+' '+xuIcon();if($('x-otCoins'))$('x-otCoins').textContent=xuGet()};
let EGT=null,EGMODE=0;
function egStop(){if(EGT){clearInterval(EGT);EGT=null}}
function egOpen(n){egStop();EGMODE=n;document.querySelectorAll('#x-egTabs [data-g]').forEach(b=>b.setAttribute('aria-selected',+b.dataset.g===n));n===1?sharkStart(egGet('sharkCase',0)):n===3?jadeDraw():officeDraw()}
/* 💎 Tiệm Bán Ngọc (React, window.EHJade) – ví dùng chung xu EconHub */
function jadeDraw(){const box=$('x-egBox');if(!window.EHJade){box.innerHTML='<p class="sub" style="margin:10px 0">Đang tải Tiệm Bán Ngọc…</p>';return}
 box.innerHTML='<div id="eh-jade" style="margin-top:12px"></div>';
 EHJade.render(document.getElementById('eh-jade'),{storageKey:'eh_jade:'+XK(),wallet:{get:xuGet,set:n=>{xuSet(n);coinsTag()},icon:xuIcon},onChange:coinsTag})}

// ---------- SHARK TANK ----------
let SK_={};
const SHARKS=[['Ms. Emerald','#10B981'],['Mr. Navy','#0F172A'],['Mrs. Gold','#F59E0B']];
function sharkStart(ci){const C=CT.shark.cases;if(!C.length){$('x-egBox').innerHTML='<div class="eg"><p class="egp">Chưa có case nào. Nhóm biên soạn có thể thêm trong khu biên soạn.</p></div>';return}
 ci=((+ci||0)%C.length+C.length)%C.length;egSet('sharkCase',ci);const c=C[ci];
 SK_={ci:ci,c:c,slots:c.answers.map(()=>null),bank:sh([...c.answers,...(c.decoys||[])].map((w,i)=>({id:i,w:w}))),left:+CT.shark.time||60,done:false,interest:50};
 const parts=String(c.text).split(/\[(\d+)\]/);let txt='';
 parts.forEach((p,i)=>{if(i%2===0)txt+=clean(p);else{const k=+p-1;txt+='<button class="egslot" data-slot="'+k+'" aria-label="Chỗ trống '+(k+1)+'"><i>'+(k+1)+'</i><span></span></button>'}});
 $('x-egBox').innerHTML='<div class="eg">'
  +'<div class="eghead"><b>🦈 SHARK TANK PITCH</b><span class="egtime" id="x-skT">⏱ '+SK_.left+'s</span></div>'
  +'<div class="egsharks">'+SHARKS.map(s=>'<div class="egshark"><div class="egav" style="--c:'+s[1]+'">🦈<em></em></div><small>'+s[0]+'</small></div>').join('')+'<div class="egdesk"></div></div>'
  +'<div class="egmeter"><div class="row"><span>Shark\'s Interest</span><b id="x-skPct">50%</b></div><div class="egbar"><i id="x-skBar" style="width:50%"></i></div></div>'
  +'<div class="egcard"><div class="egtitle">PITCH YOUR STARTUP!</div><div class="egcase">Case '+(ci+1)+'/'+C.length+': <b>'+clean(c.title)+'</b></div><p class="egtext" id="x-skTxt">'+txt+'</p></div>'
  +'<p class="egp" style="margin:12px 0 6px">Kéo hoặc chạm vào thuật ngữ để điền vào chỗ trống. Chạm vào chỗ đã điền để gỡ ra.</p>'
  +'<div class="egbank" id="x-skBank"></div>'
  +'<div class="egact"><button class="egbtn ghost" id="x-skReset">Làm lại</button><button class="egbtn" id="x-skSend">SEND PITCH 🚀</button></div>'
  +'<div class="egres" id="x-skRes" hidden></div></div>';
 skDraw();
 $('x-skTxt').onclick=e=>{const s=e.target.closest('[data-slot]');if(!s||SK_.done)return;const k=+s.dataset.slot;if(SK_.slots[k]){SK_.bank.push(SK_.slots[k]);SK_.slots[k]=null;skDraw()}else{SK_.sel=k;skDraw()}};
 $('x-skReset').onclick=()=>sharkStart(ci);
 $('x-skSend').onclick=()=>skSubmit(false);
 skDrag();
 EGT=setInterval(()=>{if(SK_.done){egStop();return}SK_.left--;const t=$('x-skT');if(!t){egStop();return}t.textContent='⏱ '+Math.max(0,SK_.left)+'s';t.classList.toggle('hot',SK_.left<=10);if(SK_.left<=0){egStop();skSubmit(true)}},1000)}
function skPlace(item,k){if(SK_.done)return;if(k==null){k=SK_.sel!=null&&!SK_.slots[SK_.sel]?SK_.sel:SK_.slots.findIndex(x=>!x)}if(k<0)return;
 if(SK_.slots[k])SK_.bank.push(SK_.slots[k]);SK_.slots[k]=item;SK_.bank=SK_.bank.filter(x=>x!==item);SK_.sel=null;skDraw()}
function skDraw(){const T=$('x-skTxt');if(!T)return;
 T.querySelectorAll('[data-slot]').forEach(s=>{const k=+s.dataset.slot,v=SK_.slots[k];s.classList.toggle('full',!!v);s.classList.toggle('sel',SK_.sel===k&&!v);s.querySelector('span').textContent=v?v.w:'';});
 $('x-skBank').innerHTML=SK_.bank.map(b=>'<button class="egchip" data-w="'+b.id+'">'+clean(b.w)+'</button>').join('')||'<span class="egp">Đã dùng hết thuật ngữ.</span>';
 $('x-skSend').disabled=SK_.done}
function skDrag(){const bank=$('x-skBank');let drag=null;
 bank.onpointerdown=e=>{const c=e.target.closest('[data-w]');if(!c||SK_.done)return;e.preventDefault();drag={c:c,x:e.clientX,y:e.clientY,g:null,id:+c.dataset.w};c.setPointerCapture&&c.setPointerCapture(e.pointerId)};
 bank.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.g&&Math.hypot(dx,dy)>6){drag.g=drag.c.cloneNode(true);drag.g.className='egchip egghost';document.body.appendChild(drag.g);drag.c.style.opacity=.35}
  if(drag.g){drag.g.style.left=e.clientX+'px';drag.g.style.top=e.clientY+'px';document.querySelectorAll('.egslot.over').forEach(s=>s.classList.remove('over'));drag.g.style.display='none';const t=document.elementFromPoint(e.clientX,e.clientY);drag.g.style.display='';const s=t&&t.closest('.egslot');if(s)s.classList.add('over')}};
 const end=e=>{if(!drag)return;const d=drag;drag=null;const item=SK_.bank.find(x=>x.id===d.id);
  if(d.g){d.g.remove();d.c.style.opacity='';document.querySelectorAll('.egslot.over').forEach(s=>s.classList.remove('over'));const t=document.elementFromPoint(e.clientX,e.clientY),s=t&&t.closest('.egslot');if(s&&item)skPlace(item,+s.dataset.slot)}
  else if(item)skPlace(item,null)};
 bank.onpointerup=end;bank.onpointercancel=()=>{if(drag&&drag.g)drag.g.remove();if(drag)drag.c.style.opacity='';drag=null}}
function skMeter(to){const b=$('x-skBar'),p=$('x-skPct');if(!b)return;const from=SK_.interest,t0=performance.now();SK_.interest=to;
 const step=n=>{const k=Math.min(1,(n-t0)/900),v=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));b.style.width=v+'%';p.textContent=v+'%';b.style.background=v>=70?'#10B981':v>=40?'#F59E0B':'#EF4444';if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
function skSubmit(timeout){if(SK_.done)return;SK_.done=true;egStop();const c=SK_.c;let wrong=0;
 $('x-skTxt').querySelectorAll('[data-slot]').forEach(s=>{const k=+s.dataset.slot,v=SK_.slots[k],ok=v&&v.w.trim().toLowerCase()===String(c.answers[k]).trim().toLowerCase();if(!ok)wrong++;s.classList.add(ok?'ok':'no');if(!ok)s.title='Đáp án: '+c.answers[k]});
 skDraw();const R=$('x-skRes');R.hidden=false;
 if(!wrong){skMeter(90);sfx(true);const day=dk(new Date()),log=egGet('sharkWin',{});const got=log.d===day&&(log.c||[]).includes(SK_.ci);
  let msg;if(!got){const rw=+CT.shark.reward||0;xuSet(xuGet()+rw);coinsTag();egSet('sharkWin',{d:day,c:log.d===day?[...(log.c||[]),SK_.ci]:[SK_.ci]});msg='Deal secured! You got '+rw+' EconCoins!';confetti();window.EHBoard&&EHBoard.addValuation(250000)}
  else msg='Deal secured! (Hôm nay bạn đã nhận thưởng cho case này, hãy thử case khác để nhận thêm EconCoins.)';
  R.className='egres win';R.innerHTML='<div class="egbig">🤝</div><b>'+msg+'</b><div class="egact"><button class="egbtn" id="x-skNext">Case tiếp theo →</button></div>'}
 else{skMeter(Math.max(5,35-8*(wrong-1)));sfx(false);R.className='egres lose';R.innerHTML='<div class="egbig">🙅</div><b>'+(timeout?'Time\'s up! ':'')+'The Sharks are out! Try again to improve your business terms.</b><p class="egp">Ô màu đỏ là chỗ chưa đúng ('+wrong+'/'+c.answers.length+'). Rê chuột hoặc giữ vào ô đỏ để xem đáp án.</p><div class="egact"><button class="egbtn ghost" id="x-skAns">Xem đáp án</button><button class="egbtn" id="x-skAgain">Thử lại</button></div>'}
 const nx=$('x-skNext'),ag=$('x-skAgain'),an=$('x-skAns');if(nx)nx.onclick=()=>sharkStart(SK_.ci+1);if(ag)ag.onclick=()=>sharkStart(SK_.ci);
 if(an)an.onclick=()=>{an.disabled=true;R.querySelector('.egp').innerHTML='Đáp án: '+c.answers.map((a,i)=>'<b>'+(i+1)+'.</b> '+clean(a)).join(' · ')};
 R.scrollIntoView({block:'nearest',behavior:'smooth'})}

// ---------- OFFICE TYCOON ----------
const RANKS=['Intern','Analyst','Manager','Director','CEO'];
const office=()=>egGet('office',[]);
function rankOf(n){const N=CT.office.items.length||1;return RANKS[Math.min(RANKS.length-1,Math.floor(n/N*(RANKS.length-1)+1e-9))]}
/* Phòng văn phòng: Flat Vector bo góc, đổ bóng nhẹ (đồng bộ phong cách Phòng học), không viền đen dày.
   Món có hình riêng: desk · bookshelf · coffee · plant. Món khác (CMS) hiện bằng emoji tại tọa độ x/y của món. */
const OT_SLOT={desk:[63,60],bookshelf:[15,56],coffee:[80,60],plant:[35,82]};
const OT_SHADOW=(cx,cy,rx)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+(rx*.14)+'" fill="#0F172A" opacity=".12"/>';
function otArt(id,own,hasDesk){
 if(id==='bookshelf')return OT_SHADOW(75,262,56)+'<rect x="26" y="96" width="98" height="164" rx="10" fill="#B7793F"/><rect x="34" y="104" width="82" height="148" rx="6" fill="#8A5A2B"/>'
  +[150,198].map(y=>'<rect x="34" y="'+y+'" width="82" height="6" rx="3" fill="#B7793F"/>').join('')
  +[[38,112,10,36,'#F87171'],[50,118,9,30,'#60A5FA'],[61,110,12,38,'#FBBF24'],[75,120,9,28,'#34D399'],[86,114,11,34,'#A78BFA'],[38,160,12,36,'#38BDF8'],[52,166,9,30,'#FB923C'],[63,158,11,38,'#4ADE80'],[88,184,24,10,'#F472B6'],[90,174,20,10,'#FDE68A'],[40,208,10,40,'#818CF8'],[52,214,13,34,'#2DD4BF'],[78,222,30,26,'#86EFAC']].map(([x,y,w,h,c])=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+c+'"/>').join('');
 if(id==='plant')return OT_SHADOW(168,272,26)+'<path d="M150 272l-5-34h46l-5 34z" fill="#F97316"/><rect x="142" y="232" width="52" height="9" rx="4" fill="#EA580C"/>'
  +[[168,232,-30,-52,'#16A34A'],[168,232,0,-68,'#22C55E'],[168,232,28,-50,'#15803D'],[168,232,-16,-34,'#4ADE80'],[168,232,16,-32,'#22C55E']].map(([x,y,dx,dy,c])=>'<path d="M'+x+' '+y+'q'+(dx*.2)+' '+(dy*.6)+' '+dx+' '+dy+'q'+(-dx*.5)+' '+(-dy*.1)+' '+(-dx)+' '+(-dy)+'z" fill="'+c+'"/>').join('');
 if(id==='desk')return OT_SHADOW(305,272,104)+'<path d="M222 204h168l18 14H204z" fill="#C98B4E"/><rect x="204" y="218" width="204" height="10" rx="3" fill="#A86B32"/>'
  +'<rect x="214" y="228" width="10" height="44" rx="3" fill="#8A5A2B"/><rect x="388" y="228" width="10" height="44" rx="3" fill="#8A5A2B"/><rect x="316" y="228" width="68" height="30" rx="5" fill="#B7793F"/><rect x="342" y="240" width="16" height="4" rx="2" fill="#FDE68A"/>'
  /* màn hình biểu đồ */+'<rect x="262" y="152" width="80" height="50" rx="6" fill="#1E293B"/><rect x="267" y="157" width="70" height="38" rx="3" fill="#E0F2FE"/><polyline points="272,188 286,178 298,182 312,168 330,162" fill="none" stroke="#10B981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="296" y="202" width="12" height="6" fill="#334155"/>'
  /* laptop */+'<path d="M352 202l6-22h40l-4 22z" fill="#475569"/><path d="M360 186h32l-3 14h-31z" fill="#BAE6FD"/><rect x="346" y="202" width="56" height="4" rx="2" fill="#64748B"/>';
 if(id==='coffee'){const onDesk=hasDesk,bx=onDesk?218:410,by=onDesk?204:224;
  return (onDesk?'':OT_SHADOW(432,272,32)+'<rect x="402" y="224" width="62" height="48" rx="8" fill="#94A3B8"/><rect x="408" y="232" width="50" height="16" rx="4" fill="#CBD5E1"/><rect x="408" y="252" width="50" height="16" rx="4" fill="#CBD5E1"/>')
  +'<g transform="translate('+(onDesk?bx-6:bx+6)+' '+(by-34)+')"><rect width="26" height="34" rx="6" fill="#334155"/><rect x="4" y="5" width="18" height="8" rx="3" fill="#F59E0B"/><rect x="8" y="18" width="10" height="4" rx="2" fill="#94A3B8"/></g>'
  +'<g transform="translate('+(onDesk?bx+24:bx+36)+' '+(by-14)+')"><rect width="14" height="14" rx="3" fill="#FFFFFF"/><path d="M14 4q6 0 6 4t-6 4" fill="none" stroke="#FFFFFF" stroke-width="2.5"/><path d="M4 -3q2-3 0-6M9 -3q2-3 0-6" stroke="#CBD5E1" stroke-width="1.6" fill="none" stroke-linecap="round" class="otsteam"/></g>'}
 return ''}
/* hình mờ nét đứt cho vị trí chưa mở khóa (biết trước món sẽ đặt ở đâu) */
function otGhost(id,hasDesk){const g={bookshelf:'<rect x="26" y="96" width="98" height="164" rx="10"/>',plant:'<path d="M150 272l-5-34h46l-5 34z"/><path d="M168 232q-6-30-30-52M168 232v-68M168 232q6-30 28-50"/>',desk:'<path d="M204 218h204v10H204zM214 228v44M398 228v44M262 152h80v50h-80z"/>',coffee:hasDesk?'<rect x="212" y="170" width="26" height="34" rx="6"/><rect x="242" y="190" width="14" height="14" rx="3"/>':'<rect x="402" y="224" width="62" height="48" rx="8"/><rect x="416" y="190" width="26" height="34" rx="6"/>'}[id];
 return g?'<g fill="none" stroke="#6366F1" stroke-width="2.5" stroke-dasharray="6 6" opacity=".55" class="otghost">'+g+'</g>':''}
function otRoom(I,own){const hasDesk=own.includes('desk');
 return '<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Văn phòng: '+own.length+'/'+I.length+' món">'
  +'<defs><linearGradient id="ot-floor" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#D9A066"/><stop offset="1" stop-color="#B7793F"/></linearGradient><linearGradient id="ot-sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#93C5FD"/><stop offset="1" stop-color="#E0F2FE"/></linearGradient><linearGradient id="ot-beam" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#FEF9C3" stop-opacity=".55"/><stop offset="1" stop-color="#FEF9C3" stop-opacity="0"/></linearGradient></defs>'
  /* tường + chân tường + sàn gỗ */+'<rect width="480" height="196" fill="#EEF2FF"/><rect y="186" width="480" height="12" fill="#FFFFFF"/><rect y="196" width="480" height="104" fill="url(#ot-floor)"/>'
  +[220,248,280].map(y=>'<path d="M0 '+y+'H480" stroke="#A0652F" stroke-width="1.5" opacity=".45"/>').join('')+[60,140,220,300,380,460].map(x=>'<path d="M'+x+' 198L'+(x+(x-240)*.3)+' 300" stroke="#A0652F" stroke-width="1.2" opacity=".3"/>').join('')
  /* cửa sổ kính lớn + rèm + nắng xiên */+'<rect x="180" y="26" width="150" height="118" rx="10" fill="url(#ot-sky)"/><circle cx="300" cy="54" r="12" fill="#FDE047"/><path d="M190 128q30-20 60 0t60 0v16H190z" fill="#BBF7D0"/><path d="M255 26v118M180 84h150" stroke="#FFFFFF" stroke-width="5"/><rect x="176" y="22" width="158" height="126" rx="12" fill="none" stroke="#FFFFFF" stroke-width="6"/>'
  +'<path d="M168 18q12 60 0 132h22q-10-66 0-132z" fill="#A5B4FC"/><path d="M342 18q-12 60 0 132h-22q10-66 0-132z" fill="#A5B4FC"/><rect x="160" y="12" width="190" height="8" rx="4" fill="#64748B"/>'
  +'<path d="M190 148h130l60 150H110z" fill="url(#ot-beam)" class="otbeam"/>'
  /* tranh biểu đồ tăng trưởng */+'<g transform="translate(372 44)"><rect width="76" height="56" rx="6" fill="#FFFFFF"/><rect x="5" y="5" width="66" height="46" rx="3" fill="#F8FAFC"/>'+[[12,34,8,12],[24,28,8,18],[36,22,8,24],[48,14,8,32]].map(([x,y,w,h],i)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+['#C7D2FE','#A5B4FC','#818CF8','#10B981'][i]+'"/>').join('')+'<polyline points="14,30 28,24 40,18 54,10" fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/></g>'
  /* đèn trần nhẹ */+'<path d="M90 0v18" stroke="#94A3B8" stroke-width="2"/><path d="M76 18h28l-6 12H82z" fill="#F59E0B"/>'
  +I.filter(it=>!own.includes(it.id)).map(it=>otGhost(it.id,hasDesk)).join('')
  +['bookshelf','plant','desk','coffee'].filter(id=>own.includes(id)&&I.some(i=>i.id===id)).map(id=>'<g class="otitem'+(id===otRoom.fresh?' fresh':'')+'" data-own="'+id+'">'+otArt(id,true,hasDesk)+'</g>').join('')
  +'</svg>'}
function officeDraw(){const I=CT.office.items,own=office().filter(id=>I.some(i=>i.id===id)),N=I.length||1,rk=rankOf(own.length);
 const usd=v=>v>=1e6?'$'+(v/1e6).toFixed(1).replace(/\.0$/,'')+'M':'$'+Math.round(v/1e3)+'K';
 const nextRank=i=>rankOf(Math.min(N,own.length+1));
 $('x-egBox').innerHTML='<div class="eg egot">'
  +'<div class="otcol">'
   +'<div class="eghead othead"><b class="ottitle">🏢 OFFICE TYCOON</b>'
    +'<span class="egrank" title="'+RANKS.join(' → ')+'">Rank: <b>'+rk+'</b></span>'
    +'<span class="otprog" aria-label="'+own.length+' trên '+I.length+' món đã mở khóa"><b>'+own.length+'/'+I.length+'</b> mở khóa<span class="otbar"><i style="width:'+(own.length/N*100)+'%"></i></span></span>'
    +'<span class="egtime gold">🪙 <span id="x-otCoins">'+xuGet()+'</span></span></div>'
   +'<div class="egroom otroom"><div class="otstage">'+otRoom(I,own)
    +I.map(it=>{const o=own.includes(it.id),known=OT_SLOT[it.id],pos=it.id==='coffee'?(own.includes('desk')?[47,52]:[86,90]):known||[+it.x||50,+it.y||60];
     if(o&&known)return '';
     return '<button class="eghot'+(o?' own':'')+'" data-it="'+ea(it.id)+'" style="left:'+pos[0]+'%;top:'+pos[1]+'%" aria-label="'+(o?clean(it.n):'Mở khóa '+clean(it.n)+' – '+it.p+' EconCoins')+'">'+(o?'<span class="egitem">'+clean(it.e)+'</span>':'<span class="otchip"><span aria-hidden="true">'+clean(it.e)+'</span> '+clean(it.n)+' · 🔒 '+it.p+'</span>')+'</button>'}).join('')
   +'</div></div>'
   +($('x-rwd')&&$('x-rwd').checked?'<p class="egp" style="margin-top:8px"><button class="egbtn ghost sm" id="x-otDemo">+500 EconCoins (chỉ ở bản xem thử)</button></p>':'')
  +'</div>'
  +'<div class="otcol otpanel"><div class="egtitle">NÂNG CẤP VĂN PHÒNG</div><p class="otsub">Trả lời đúng câu hỏi thuật ngữ để mở khóa. Mỗi món tăng định giá tập đoàn và đưa bạn lên hạng.</p><div class="otlist">'
   +I.map(it=>{const o=own.includes(it.id),can=xuGet()>=it.p;return '<div class="otsi'+(o?' own':'')+'"><span class="egsie">'+clean(it.e)+'</span><div class="otinfo"><b>'+clean(it.n)+'</b><small class="otben">📈 +'+usd((+it.p||0)*2000)+' định giá'+(o?'':' · lên '+nextRank())+'</small><small>'+(o?'Đã đặt trong văn phòng':'🪙 '+it.p+' EconCoins'+(can?'':' · thiếu '+(it.p-xuGet())))+'</small></div>'+(o?'<span class="egok">Đã mở ✓</span>':'<button class="egbtn sm'+(can?'':' ghost')+'" data-buy="'+ea(it.id)+'">Mở khóa</button>')+'</div>'}).join('')
  +'</div></div>'
  +'<div class="egmodal" id="x-otM" hidden></div><div class="egtoast" id="x-otT" hidden></div></div>';
 const box=$('x-egBox');box.onclick=e=>{const b=e.target.closest('[data-buy],[data-it]');if(b){const id=b.dataset.buy||b.dataset.it;if(office().includes(id)){otToast('Món này đã có trong văn phòng của bạn.','ok');return}otBuy(id)}};
 otRoom.fresh=null;
 const dm=$('x-otDemo');if(dm)dm.onclick=e=>{e.stopPropagation();xuSet(xuGet()+500);coinsTag();officeDraw()}}
function otToast(t,k){const e=$('x-otT');if(!e)return;e.textContent=t;e.className='egtoast '+(k||'');e.hidden=false;clearTimeout(otToast.h);otToast.h=setTimeout(()=>e.hidden=true,2600)}
function otBuy(id){const it=CT.office.items.find(i=>i.id===id);if(!it)return;
 if(xuGet()<it.p){sfx(false);otToast('Not enough EconCoins! Play more Shark Tank to earn coins.','bad');return}
 const q=it.q||{},L='ABCDEF';const M=$('x-otM');M.hidden=false;
 M.innerHTML='<div class="egdlg" role="dialog" aria-modal="true" aria-label="Quiz Challenge"><div class="egtitle">🔒 QUIZ CHALLENGE</div><p>To unlock the <b>'+clean(it.n).toUpperCase()+'</b> ('+it.p+' coins), choose the correct definition of <b>\''+clean(q.term||'').toUpperCase()+'\'</b>:</p><div class="egopts">'+(q.o||[]).map((o,i)=>'<button data-o="'+i+'"><b>['+L[i]+']</b> '+clean(o)+'</button>').join('')+'</div><div class="egfb" id="x-otFb"></div><div class="egact"><button class="egbtn ghost" id="x-otX">Đóng</button></div></div>';
 M.onclick=e=>{if(e.target===M){M.hidden=true;return}const b=e.target.closest('[data-o]');if(!b)return;e.stopPropagation();
  if(+b.dataset.o===+q.a){if(xuGet()<it.p){M.hidden=true;otToast('Not enough EconCoins! Play more Shark Tank to earn coins.','bad');return}
   xuSet(xuGet()-it.p);egSet('office',[...office(),it.id]);otRoom.fresh=it.id;coinsTag();window.EHBoard&&EHBoard.addValuation((+it.p||0)*2000);sfx(true);M.hidden=true;officeDraw();confetti();otToast('Upgraded successfully! '+it.e+' '+it.n+' đã vào văn phòng.','ok');
   const h=document.querySelector('#x-egBox [data-it="'+CSS.escape(it.id)+'"]');if(h)h.classList.add('pop')}
  else{sfx(false);b.classList.add('no');b.disabled=true;$('x-otFb').textContent='Incorrect! Try again to earn the upgrade.'}};
 $('x-otX').onclick=e=>{e.stopPropagation();M.hidden=true};M.querySelector('[data-o]').focus()}
document.querySelector('#x-egTabs').onclick=e=>{const b=e.target.closest('[data-g]');if(b)egOpen(+b.dataset.g)};
window.xhEgRefresh=()=>{if(EGMODE===2)officeDraw()};

// ===== AI Study & Tutor Hub (React bundle: window.EHTutor) =====
const XPK=()=>'eh_xp:'+XK(),TCK=()=>'eh_tutor_claimed:'+XK(),SVK=()=>'eh_savedVocab:'+XK();
const xpGet=()=>{try{return +localStorage.getItem(XPK())||0}catch(e){return 0}};
const tcGet=()=>{try{const a=JSON.parse(localStorage.getItem(TCK())||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const svGet=()=>{try{const a=JSON.parse(localStorage.getItem(SVK())||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
function hubKeys(){const u=XK();return{coins:'eh_xu:'+u,xp:'eh_xp:'+u,vocab:'eh_savedVocab:'+u,videoRewardLog:'eh_vidReward:'+u,claimedLessons:'eh_tutor_claimed:'+u}}
function tutorGemini(){
 if(!GX||!GX.geminiOn||typeof sb==='undefined'||!sb||typeof CFG==='undefined')return false; // false = chế độ Demo
 return{endpoint:CFG.url+'/functions/v1/gemini-tutor',headers:async()=>{const r=await sb.auth.getSession();const t=r&&r.data&&r.data.session&&r.data.session.access_token;
  if(!t)throw new Error('Hãy đăng nhập (mục Đăng nhập) để AI quét học liệu của bạn');return{Authorization:'Bearer '+t,apikey:CFG.key}}}}
let HUBG=null;
/* Bộ đếm giờ học của EconHub cho trình phát bài giảng: xem video → cộng phút vào eh_study (addMin) → đủ GX.studyMin phút mở game + thưởng xu */
const EH_STUDY={_acc:0,
 get goal(){try{return +GX.studyMin||30}catch(e){return 30}},
 get(){try{return day(sd()).m+this._acc/60}catch(e){return 0}},
 add(sec){this._acc+=sec;let n=0;while(this._acc>=60){this._acc-=60;n++}if(n){try{addMin(n)}catch(e){}try{window.xhStudyRefresh&&xhStudyRefresh()}catch(e){}}}};
function renderTutor(){const el=document.getElementById('eh-tutor');if(!el)return;
 if(!window.EHTutor){el.innerHTML='<p class="mute" style="padding:20px">Không tải được AI Study & Tutor Hub.</p>';return}
 const g=tutorGemini();if(JSON.stringify(!!g)!==JSON.stringify(!!HUBG))HUBG=g;
 window.EHTutor.render(el,{storageKeys:hubKeys(),refreshToken:XK()+':'+Date.now(),brand:'EconHub · Học tập',gemini:HUBG,lessonsKey:'eh_publishedLessons',study:EH_STUDY,share:{reward:GX&&GX.shareXu!=null?+GX.shareXu:100,dateKey:'eh_share:'+XK()},leaderboard:{stats:BOARD_STATS,playerName:boardName()},
  rewards:{video:{econCoins:+GX.videoXu||0,knowledgeXP:+GX.videoXp||0,pass:Math.max(1,Math.min(5,+GX.videoPass||4)),dailyLimit:Math.max(0,+GX.videoDaily||0)},
           tutor:{econCoins:+GX.tutorXu||0,knowledgeXP:+GX.tutorXp||0,pass:Math.max(1,Math.min(3,+GX.tutorPass||2))}}})}
window.xhTutor=renderTutor;
// Từ đã lưu trong Hub → xuất hiện ở Tiếng Anh › Từ vựng (chủ đề "Từ đã lưu")
const SAVED_T='Từ đã lưu';
function mergeSaved(){for(let i=V.length-1;i>=0;i--)if(V[i].t===SAVED_T)V.splice(i,1);
 const seen=new Set();svGet().forEach(w=>{const en=clean(String(w.term||'')).trim(),k=en.toLowerCase();if(!en||seen.has(k))return;seen.add(k);
  const ex=V.find(v=>v.en.toLowerCase()===k);V.push({en:en,vi:clean(String(w.vi||''))||(ex&&ex.vi)||'',ex:clean(String(w.example||''))||(ex&&ex.ex)||'',t:SAVED_T,e:ex?ex.e:autoArt(en),dup:!!ex})});
 const ti=T.indexOf(SAVED_T);if(V.some(v=>v.t===SAVED_T)){if(ti<0)T.push(SAVED_T)}else if(ti>0){T.splice(ti,1);if(tf>=T.length)tf=0}
 try{rg()}catch(e){}}
window.xhMergeSaved=mergeSaved;
const _sp=showProgress;
window.xhProgress=function(){_sp();const e=$('x-xpv');if(e)e.textContent=xpGet()+' XP · '+xuGet()+' '+xuIcon()+' · '+tcGet().length+' bài giảng AI đã hoàn thành · '+svGet().length+' từ trong sổ từ vựng'};
window.addEventListener('empire:store',()=>{if($('x-xuTag'))$('x-xuTag').textContent=xuGet()+' '+xuIcon();mergeSaved();if($('v-progress').classList.contains('on'))xhProgress()});
mergeSaved();
const _xa=window.xhAuth;
window.xhAuth=function(){try{_xa&&_xa()}catch(e){console.error(e)}mergeSaved();if($('v-tutor')&&$('v-tutor').classList.contains('on'))renderTutor()};

// ===== Shiba AI Assistant – chatbox nổi trên mọi trang =====
const FB_INBOX='eh_feedbackInbox';
function chatAppInfo(){const g=GX||{},sh=(CT&&CT.shark)||{};
 return{appName:'EconHub',
  earn:[['Học tập (đồng hồ ở Góc học tập)','+'+(g.studyXu||30)+' xu mỗi '+(g.studyMin||30)+' phút học'],
   ['Trả lời đúng câu hỏi (bài học, ôn thuật ngữ, Tiếng Anh)','+'+(g.xuCorrect||1)+' xu/câu, đúng '+(g.streakN||5)+' câu liên tiếp thưởng thêm +'+(g.streakBonus||8)],
   ['Quick Quiz từ vựng (AI Hub › Video Scanner)','+'+(g.videoXu||50)+' xu, +'+(g.videoXp||30)+' XP khi đúng ≥ '+(g.videoPass||4)+'/5 · tối đa '+(g.videoDaily||3)+' lần/ngày'],
   ['Bài giảng AI (AI Hub › Slide & Book Tutor)','+'+(g.tutorXu||60)+' xu, +'+(g.tutorXp||40)+' XP khi đúng ≥ '+(g.tutorPass||2)+'/3 · mỗi bài 1 lần'],
   ['Shark Tank Pitch (Góc học tập › Mini-game)','+'+(sh.reward||100)+' xu cho lần thắng đầu tiên của mỗi case trong ngày'],
   ['Góp ý cho nhóm biên soạn (ngay trong chatbox này)','+'+(g.feedbackXu!=null?g.feedbackXu:30)+' xu · 1 lần/ngày']],
  unlock:['Học đủ **'+G1+' phút**/ngày (đồng hồ ở Góc học tập) → mở **Lật thẻ ghép từ**','Đủ **'+G2+' phút** → mở **Quầy nước chanh**','Đủ **'+G3+' phút** → mở **Phòng học của tôi** (mua đồ bằng xu)','**Office Tycoon** (Góc học tập › Mini-game): đủ xu thì trả lời đúng câu đố để mở khóa món đồ'],
  tips:['Bật đồng hồ học ở Góc học tập: '+(g.studyMin||30)+' phút = +'+(g.studyXu||30)+' xu, lại mở khóa game.','Làm Quick Quiz ở AI Hub đủ '+(g.videoDaily||3)+' lượt mỗi ngày.','Thắng Shark Tank ở mỗi case một lần mỗi ngày.']}}
async function sendFeedbackRemote(e){
 if(typeof sb==='undefined'||!sb)throw new Error('offline');
 const r=await sb.from('site_feedback').insert({type:e.type,content:e.content,page:e.page,client_id:e.id});
 if(r&&r.error)throw new Error(r.error.message)}
let CHAT_MQ=null;
function renderChat(){let el=document.getElementById('eh-chat');
 if(!el){el=document.createElement('div');el.id='eh-chat';document.body.appendChild(el)}
 if(!window.EHChat)return;
 if(!CHAT_MQ){CHAT_MQ=window.matchMedia('(max-width:860px)');CHAT_MQ.addEventListener&&CHAT_MQ.addEventListener('change',renderChat)}
 const keys=Object.assign(hubKeys(),{feedbackRewardDate:'eh_fbReward:'+XK()});
 window.EHChat.render(el,{storageKeys:keys,refreshToken:XK(),gemini:tutorGemini(),appInfo:chatAppInfo(),
  feedbackReward:GX&&GX.feedbackXu!=null?+GX.feedbackXu:30,inboxKey:FB_INBOX,historyKey:'eh_shibaChat:'+XK(),
  userName:U?U.name.split('@')[0]:'',userId:U?U.code:'',onSubmitFeedback:sendFeedbackRemote,
  offset:{bottom:CHAT_MQ.matches?84:20,right:CHAT_MQ.matches?14:20}})}
window.xhChat=renderChat;

// ===== Hướng dẫn tân thủ (Shiba Onboarding) – tự bật lần đầu đăng nhập, mở lại bằng nút ❓ Hướng dẫn =====
function renderOnboard(){let el=document.getElementById('eh-onboard');
 if(!el){el=document.createElement('div');el.id='eh-onboard';document.body.appendChild(el)}
 if(!window.EHOnboard)return;
 const k=XK();let g1=30,g2=60,g3=90;try{[g1,g2,g3]=GX.unlock.map(Number)}catch(e){}
 window.EHOnboard.render(el,{storageKeys:hubKeys(),refreshToken:k,enabled:!!U,
  keys:{done:'eh_onboarded:'+k,starter:'eh_starter:'+k,gender:'eh_ceoGender:'+k,badges:'eh_badges:'+k},
  rewards:{starter:GX&&GX.starterXu!=null?+GX.starterXu:200,xp:20,share:GX&&GX.shareXu!=null?+GX.shareXu:100,feedback:GX&&GX.feedbackXu!=null?+GX.feedbackXu:30},
  games:[{name:'Lật thẻ ghép từ',emoji:'🃏',desc:'Góc học tập',tag:g1+'′'},{name:'Quầy nước chanh',emoji:'🍋',desc:'Góc học tập',tag:g2+'′'},{name:'Phòng học của tôi',emoji:'🛋️',desc:'Trang trí bằng xu',tag:g3+'′'},{name:'Shark Tank Pitch',emoji:'🦈',desc:'Gọi vốn nhà đầu tư'},{name:'Office Tycoon',emoji:'🏢',desc:'Quản lý văn phòng'},{name:'Tiệm Bán Ngọc',emoji:'💎',desc:'Định giá & bán ngọc'}],
  unlock:{minutes:g1,permanent:false,coins:false,coinsText:'Xu kiếm từ học tập dùng để mua đồ trong Cửa hàng và Phòng học.',
   note:'Mốc phút học trong ngày: '+g1+' phút mở trò 1, '+g2+' phút mở trò 2, '+g3+' phút mở Phòng học. Mỗi '+(GX&&GX.studyMin||30)+' phút học còn được +'+(GX&&GX.studyXu||30)+' xu.'},
  studyMinutes:()=>EH_STUDY.get(),
  targets:{games:'a[data-nav="study"]',hub:'a[data-nav="tutor"]',share:'[data-onboard="share"]',chat:'[data-onboard="chat"]'}})}
window.xhOnboard=renderOnboard;

// ===== Bảng xếp hạng CEO tuần & chuỗi ngày học =====
function boardKeys(){const k=XK();return{valuation:'eh_val:'+k,company:'eh_company:'+k,studyLog:'eh_studyLog:'+k,streak:'eh_streak:'+k,weekly:'eh_weekly:'+k,weeklyRewards:'eh_weeklyRw:'+k,inventory:'eh_inv:'+k,coins:'eh_xu:'+k,xp:'eh_xp:'+k}}
/* phút học trong tuần (thứ Hai → Chủ nhật) lấy từ bộ đếm giờ học của EconHub */
function weekStudyMin(){try{const D=sd().days||{},n=new Date(),dow=(n.getDay()+6)%7;let s=0;for(let i=0;i<7;i++){const d=new Date(n.getFullYear(),n.getMonth(),n.getDate()-dow+i);s+=(D[dk(d)]&&+D[dk(d)].m)||0}return s+EH_STUDY._acc/60}catch(e){return 0}}
const BOARD_STATS={weekMinutes:weekStudyMin,xp:()=>+localStorage.getItem('eh_xp:'+XK())||0};
function boardName(){return U?U.name.split('@')[0]:'Khách'}
function renderBoard(){let el=document.getElementById('eh-board');
 if(!el){el=document.createElement('div');el.id='eh-board';document.body.appendChild(el)}
 if(!window.EHBoard)return;
 EHBoard.configure(boardKeys());
 EHBoard.render(el,{storageKeys:hubKeys(),refreshToken:XK(),stats:BOARD_STATS,playerName:boardName(),gender:localStorage.getItem('eh_ceoGender:'+XK())||''})}
window.xhBoard=renderBoard;
const _xa4=window.xhAuth;window.xhAuth=function(){try{_xa4&&_xa4()}catch(e){console.error(e)}renderBoard()};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-eh-board]');if(b){e.preventDefault();window.EHBoard&&EHBoard.open('valuation')}});
const _xa3=window.xhAuth;window.xhAuth=function(){try{_xa3&&_xa3()}catch(e){console.error(e)}renderOnboard()};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-eh-help]');if(b){e.preventDefault();window.EHOnboard&&EHOnboard.open(0)}});
const _xa2=window.xhAuth;window.xhAuth=function(){try{_xa2&&_xa2()}catch(e){console.error(e)}renderChat()};

// ===== Khu biên soạn › tab Góp ý =====
async function renderFeedbackAdmin(el){
 const T={content:'📚 Đề xuất bài học / từ vựng',bug:'🐞 Báo lỗi web / game',idea:'💡 Ý tưởng mới'};
 el.innerHTML='<div class="xh"><h3 style="margin:0 0 4px">Hộp thư góp ý</h3><p class="sub" id="x-fbs">Đang tải góp ý…</p><div class="pills" id="x-fbf" style="margin:8px 0"></div><div id="x-fbl"></div></div>';
 let remote=[],remoteErr='';
 if(typeof sb!=='undefined'&&sb){try{const r=await sb.from('site_feedback').select('*').order('created_at',{ascending:false}).limit(300);if(r.error)remoteErr=r.error.message;else remote=(r.data||[]).map(x=>({id:x.id,type:x.type,content:x.content,page:x.page,createdAt:x.created_at,status:x.status||'new',remote:true,clientId:x.client_id}))}catch(e){remoteErr=String(e.message||e)}}
 const local=(window.EHChat?EHChat.inbox.read(FB_INBOX):[]).filter(x=>!remote.some(r=>r.clientId===x.id));
 let filt='new';
 const draw=()=>{const all=[...remote,...local].sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
  const n=all.filter(x=>x.status!=='done').length;
  $('x-fbs').textContent=n+' góp ý chưa xử lý · '+remote.length+' từ máy chủ, '+local.length+' chỉ lưu trên trình duyệt này'+(remoteErr?' · Chưa đọc được bảng site_feedback ('+remoteErr+'). Hãy chạy file SQL kèm theo.':'');
  $('x-fbf').innerHTML=[['new','Chưa xử lý'],['done','Đã xử lý'],['all','Tất cả']].map(([k,l])=>'<button data-f="'+k+'" aria-selected="'+(filt===k)+'">'+l+'</button>').join('');
  const list=all.filter(x=>filt==='all'||(filt==='done')===(x.status==='done'));
  $('x-fbl').innerHTML=list.length?list.map(x=>'<div class="card" style="padding:12px;margin-bottom:8px'+(x.status==='done'?';opacity:.6':'')+'"><div class="row" style="font-size:.8rem;color:var(--muted)"><span><b style="color:var(--text)">'+(T[x.type]||clean(String(x.type)))+'</b> · '+(x.createdAt?new Date(x.createdAt).toLocaleString('vi-VN'):'')+(x.page?' · '+clean(String(x.page)):'')+'</span><span class="tag">'+(x.remote?'máy chủ':'trình duyệt này')+'</span></div><p style="margin:6px 0;white-space:pre-wrap">'+clean(String(x.content))+'</p><div class="row" style="justify-content:flex-start;gap:6px"><button class="btn" data-done="'+x.id+'" data-r="'+(x.remote?1:0)+'">'+(x.status==='done'?'Mở lại':'✓ Đã xử lý')+'</button><button class="btn" data-del="'+x.id+'" data-r="'+(x.remote?1:0)+'">Xóa</button></div></div>').join(''):'<p class="sub">Không có góp ý nào.</p>'};
 draw();
 el.onclick=async e=>{const b=e.target.closest('[data-f],[data-done],[data-del]');if(!b)return;
  if(b.dataset.f){filt=b.dataset.f;draw();return}
  const id=b.dataset.done||b.dataset.del,isR=b.dataset.r==='1',arr=isR?remote:local,it=arr.find(x=>String(x.id)===id);if(!it)return;
  if(b.dataset.done){const st=it.status==='done'?'new':'done';
   if(isR){const r=await sb.from('site_feedback').update({status:st}).eq('id',id);if(r&&r.error){toast('Không cập nhật được: '+r.error.message);return}}else EHChat.inbox.update(id,{status:st},FB_INBOX);it.status=st}
  else{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Bấm lần nữa để xóa';setTimeout(()=>{delete b.dataset.sure;b.textContent='Xóa'},2500);return}
   if(isR){const r=await sb.from('site_feedback').delete().eq('id',id);if(r&&r.error){toast('Không xóa được: '+r.error.message);return}}else EHChat.inbox.remove(id,FB_INBOX);arr.splice(arr.indexOf(it),1)}
  draw()}}
window.xhFeedbackAdmin=renderFeedbackAdmin;
renderChat();renderOnboard();renderBoard();

// ===== Editorial Lecture Studio (khu biên soạn) + đồng bộ bài giảng video =====
const LESSONS_LK='eh_publishedLessons';
async function syncLessonsUp(list){
 if(typeof sb==='undefined'||!sb)throw new Error('chưa kết nối Supabase');
 const r=await sb.from('site_content').upsert({key:'published_lessons',data:list});
 if(r&&r.error)throw new Error(r.error.message)}
function pullLessons(){
 if(typeof sb==='undefined'||!sb)return;
 try{sb.from('site_content').select('data').eq('key','published_lessons').maybeSingle().then(r=>{
  if(r&&!r.error&&r.data&&Array.isArray(r.data.data)){try{localStorage.setItem(LESSONS_LK,JSON.stringify(r.data.data))}catch(e){}window.dispatchEvent(new Event('lessons:change'))}},()=>{})}catch(e){}}
function renderStudio(host){if(!window.EHStudio){host.innerHTML='<p class="sub">Không tải được Lecture Studio.</p>';return}
 window.EHStudio.render(host,{lessonsKey:LESSONS_LK,gemini:tutorGemini(),onPublishedChange:syncLessonsUp})}
window.xhStudio=renderStudio;
pullLessons();

})();
(async()=>{
  route();
  if(sb){try{const s=await sb.auth.getSession();user=s.data.session?s.data.session.user:null;await checkAdmin();window.xhAuth&&xhAuth();sb.auth.onAuthStateChange((_,s)=>{user=s?s.user:null;isAdmin=false;isStaff=false;userRole="student";rerenderAuth();setTimeout(()=>checkAdmin().then(rerenderAuth),0)})}catch(e){}}
  await loadData();
})();