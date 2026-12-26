const PATHS = {
  home:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
  cards:'<rect x="6" y="5" width="15" height="15" rx="3"/><path d="M3 15V5a3 3 0 0 1 3-3h10M10 10h7M10 14h5"/>',
  book:'<path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v13"/>',
  trophy:'<path d="M8 3h8v6a4 4 0 0 1-8 0zM8 5H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4M12 13v5m-5 3h10m-8-3h6"/>',
  clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v5l3 2M9 2h6m-3 0v3m7 2 2-2"/>',
  chart:'<path d="M4 20h16M7 16v-5m5 5V6m5 10V9"/>',
  landmark:'<path d="m3 9 9-6 9 6zM5 19h14M3 21h18M7 11v6m5-6v6m5-6v6"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18m0-18c5 5 5 13 0 18"/>',
  palette:'<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-3 2 2 0 0 1 2-3h1a5 5 0 0 0 4-5c-1-4-5-7-9-7z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1"/>',
  sigma:'<path d="M19 4H6l7 8-7 8h13"/>',
  flask:'<path d="M9 3h6m-5 0v7l-6 9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2l-6-9V3M7 15h10"/>',
  language:'<path d="M3 6h12M8 3v3m4 0c-1 5-4 8-8 10m1-8c2 4 5 7 8 8m1 5 4-10 4 10m-6-4h4"/>',
  spark:'<path d="m12 2 2.4 6.8L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.2zM19 17l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  chevron:'<path d="m9 6 6 6-6 6"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  rotate:'<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/>',
  star:'<path d="m12 2 3 6.3 7 .9-5 5 1.2 7-6.2-3.4-6.2 3.4L7 14.2l-5-5 7-.9z"/>',
  play:'<path d="m8 4 12 8-12 8z"/>',
  pause:'<path d="M8 4v16m8-16v16"/>',
  search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-4 0h8"/>'
};
function icon(name, cls='ico') {
  return '<svg class="'+cls+'" viewBox="0 0 24 24" aria-hidden="true">'+(PATHS[name]||PATHS.spark)+'</svg>';
}
function logo() {
  return '<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="#123c35"/><path d="M8 47 25 24l10 12 7-9 14 20Z" fill="#d7e6cb"/><path d="m25 24 6 8-6-3-5 3Z" fill="#fff4d8"/><path d="m43 8 2.2 5.8 6.2.3-4.8 3.9 1.6 6-5.2-3.4-5.2 3.4 1.6-6-4.8-3.9 6.2-.3Z" fill="#f5bd66"/></svg>';
}
const NAV = [
  ['home','Tổng quan','home'],['flash','Flashcard','cards'],['library','Thư viện','book'],
  ['mock','Thi thử','trophy'],['timer','Đồng hồ','clock'],['results','Đánh giá','chart'],
  ['study','Tư liệu để học','layers'],['rounds','Luyện theo vòng','target'],['profile','Trang cá nhân','people'],['stats','Thống kê','chart'],['history','Lịch sử','clock'],['settings','Cài đặt','palette'],['login','Đăng nhập','people']
];
const ROUNDS = [
  {name:'Khởi động',time:20,points:10,desc:'Làm nóng với kiến thức nền.'},
  {name:'Vượt chướng ngại vật',time:25,points:20,desc:'Mở các gợi ý và tìm từ khóa.'},
  {name:'Tăng tốc',time:30,points:30,desc:'Xử lý câu hỏi trong thời gian giới hạn.'},
  {name:'Về đích',time:25,points:40,desc:'Dùng Ngôi sao may mắn để nhân đôi điểm câu đúng.'}
];
const $ = s => document.querySelector(s);
const escapeHTML = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const subject = id => SUBJECTS.find(s=>s.id===id);
const answerText = q => q.options[q.answer];
const shuffle = arr => {
  const a=arr.slice();
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
};
function readStore(key, fallback) {
  try {const x=JSON.parse(localStorage.getItem('olympia-v1-'+key));return x===null?fallback:x;} catch {return fallback;}
}
function writeStore(key, value) {
  try {localStorage.setItem('olympia-v1-'+key,JSON.stringify(value));return true;} catch {return false;}
}
let known = new Set(readStore('known',[]));
let historyLog = readStore('history',[]);
if(!Array.isArray(historyLog)) historyLog=[];
let page='home', subjectFilter='all', librarySubject='history', searchTerm='', flashOrder=[], flashIndex=0, flipped=false;
let session=null, timerInterval=null, timerState={duration:25*60,remaining:25*60,running:false,deadline:0,mode:25};
let mobileOpen=false, toastTimeout, libraryLimit=30, studySubject='all', studySearch='', lastRenderedPage=null;
function toast(message) {
  const el=document.createElement('div');el.className='toast';el.setAttribute('role','status');el.textContent=message;
  document.querySelectorAll('.toast').forEach(e=>e.remove());
  document.body.appendChild(el);clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.remove(),2400);
}
function navItem(n) {
  const active=page===n[0]||(page==='practice'&&n[0]==='library');
  return '<button class="nav-item '+(active?'active':'')+'" data-go="'+n[0]+'" '+(active?'aria-current="page"':'')+'>'+icon(n[2])+n[1]+'</button>';
}
function renderShell(content) {
  const enter=page!==lastRenderedPage;lastRenderedPage=page;
  const navigation=visibleNavigation(),authenticated=isAuthenticated();
  const current=NAV.find(n=>n[0]===(page==='practice'?'library':page))||NAV[0];
  const total=SUBJECTS.reduce((n,s)=>n+bankCount(s.id),0);
  const mode=themeMode(),account=authenticated?'Học viên':'Đăng nhập';
  $('#app').innerHTML='<div class="shell"><aside class="sidebar"><button class="brand" data-go="home">'+logo()+
    '<span class="brand-name">Olympia<span class="brand-sub">STUDY HUB</span></span></button>'+
    '<div class="nav-label">'+(authenticated?'Không gian học':'Chế độ khách')+'</div><nav class="nav-list" aria-label="Điều hướng chính">'+navigation.map(navItem).join('')+'</nav>'+
    (authenticated?'<div class="side-progress"><div class="mini-title">'+icon('target')+' Tiến độ thẻ</div><p>'+known.size+' / '+total+' thẻ đã thuộc</p><div class="track"><span style="width:'+Math.min(100,Math.round(known.size/Math.max(1,total)*100))+'%"></span></div></div>':'')+'</aside>'+
    '<div class="workspace"><header class="topbar"><div class="crumb">Không gian học tập '+icon('chevron')+' <strong>'+current[1]+'</strong></div>'+
    '<button class="mobile-brand" data-go="home">'+logo()+'<span>Olympia Hub</span></button>'+
    '<div class="top-right"><span class="local-badge"><i class="live-dot"></i> '+(authenticated?'Phiên cá nhân':'Thi thử khách')+'</span>'+
    '<button class="theme-control" data-action="theme-cycle" aria-label="Đổi giao diện, hiện tại '+themeModeLabel(mode)+'" title="Giao diện: '+themeModeLabel(mode)+'">'+icon('palette')+' '+themeModeLabel(mode)+'</button>'+
    '<button class="account-link" data-go="'+(authenticated?'profile':'login')+'">'+(authenticated?'<span class="avatar" aria-hidden="true">O</span><span class="account-name">'+escapeHTML(account)+'</span>':'Đăng nhập')+'</button>'+
    '<button class="mobile-menu" data-action="menu" aria-label="Mở menu" aria-expanded="'+mobileOpen+'">'+icon('menu')+'</button></div></header>'+
    (mobileOpen?'<div class="mobile-dropdown"><nav class="nav-list">'+navigation.map(navItem).join('')+'</nav></div>':'')+
    '<main class="content '+(enter?'page-enter':'')+'" id="main-content">'+content+'</main></div>'+
    '<nav class="bottom-nav" aria-label="Điều hướng nhanh">'+navigation.slice(0,5).map(n=>'<button class="'+(page===n[0]||(page==='practice'&&n[0]==='library')?'active':'')+'" data-go="'+n[0]+'">'+icon(n[2])+n[1]+'</button>').join('')+'</nav></div>';
}
function go(next) {
  if(!NAV.some(n=>n[0]===next) && next!=='practice') next='home';
  next=guardRoute(next);
  mobileOpen=false;
  if(location.hash.slice(1)!==next){location.hash=next;return;}
  page=next;render();preparePage();window.scrollTo(0,0);
}
function onRoute() {
  const requested=NAV.some(n=>n[0]===location.hash.slice(1))||location.hash.slice(1)==='practice'?location.hash.slice(1):'home';
  page=guardRoute(requested);
  if(page!==requested)location.hash=page;
  mobileOpen=false;render();preparePage();window.scrollTo(0,0);
}
function preparePage(){
  const route=page, filter=route==='flash'?subjectFilter:route==='library'?librarySubject:null;
  if(!filter)return;
  const needed=filter==='all'?SUBJECTS.some(s=>BANK_COUNTS[s.id]&&!loadedBanks.has(s.id)):BANK_COUNTS[filter]&&!loadedBanks.has(filter);
  if(!needed)return;
  ensureBank(filter).then(()=>{
    if(page!==route || (route==='flash'?subjectFilter:librarySubject)!==filter)return;
    if(route==='flash')resetFlash();
    render();
  }).catch(()=>{if(page===route){render();toast('Chưa tải được ngân hàng. Bạn có thể thử lại.');}});
}
function bankStatus(filter) {
  const ids=filter==='all'?SUBJECTS.map(s=>s.id):[filter];
  if(ids.some(id=>bankFailures.has(id)))return '<div class="empty" role="status">Chưa tải được câu hỏi. <button class="btn btn-ghost" data-action="retry-bank">Thử lại</button></div>';
  return ids.some(id=>BANK_COUNTS[id]&&!loadedBanks.has(id))?'<p class="muted" role="status">Đang tải câu hỏi của môn học…</p>':'';
}
function tile(s) {return '<span class="tile-icon '+s.color+'">'+icon(s.icon)+'</span>';}
function heading(title, text) {return '<div class="page-heading"><h1>'+title+'</h1><p>'+text+'</p></div>';}
function sectionHead(kicker,title,desc) {
  return '<div class="section-head"><div><div class="section-kicker">'+kicker+'</div><h2>'+title+'</h2><p>'+desc+'</p></div></div>';
}
function guestHome() {
  return heading('Thi thử Olympia','Bạn đang ở chế độ khách. Bắt đầu một lượt mô phỏng hoặc đăng nhập để mở hồ sơ và lưu tiến độ.')+
    '<section class="panel guest-panel"><span class="tag gold">'+icon('trophy')+' Thi thử (Khách)</span>'+
    '<h2>Vào phòng thi mô phỏng</h2><p class="muted">Lượt khách không lưu kết quả sau khi đóng trang.</p>'+
    '<div class="actions"><button class="btn btn-primary" data-go="mock">'+icon('play')+' Bắt đầu thi thử</button>'+
    '<button class="btn btn-ghost" data-go="login">Đăng nhập</button></div></section>';
}
function dashboard() {
  const quick=[['flash','cards','mint','Thẻ ghi nhớ','Lật thẻ và tự đánh giá'],['study','layers','blue','Tư liệu để học','Hiểu ý chính và liên hệ giữa các môn'],['timer','clock','orange','Đồng hồ tập trung','Hẹn giờ cho phiên học']];
  return '<section class="hero"><img class="hero-art" src="./peak.svg" alt=""><div class="hero-copy">'+
    '<span class="eyebrow">'+icon('spark')+' Phòng luyện Olympia</span><h1>Chinh phục đỉnh tri thức</h1>'+
    '<p>Ôn kiến thức nền, mở rộng hiểu biết xã hội và thử sức trên đấu trường mô phỏng.</p>'+
    '<div class="actions"><button class="btn btn-gold" data-go="mock">'+icon('trophy')+' Vào phòng thi thử</button>'+
    '<button class="btn btn-ghost" data-go="flash">'+icon('cards')+' Ôn flashcard</button></div></div></section>'+
    '<section class="section">'+sectionHead('Bắt đầu','Chọn cách luyện','Chọn một chế độ để bắt đầu phiên học của bạn.')+
    '<div class="quick-grid">'+quick.map(q=>'<button class="quick" data-go="'+q[0]+'"><span class="tile-icon '+q[2]+'">'+icon(q[1])+'</span><span><strong>'+q[3]+'</strong><small>'+q[4]+'</small></span>'+icon('chevron','chev')+'</button>').join('')+'</div></section>'+
    '<section class="section">'+sectionHead('Kho kiến thức','Khám phá theo môn','Ưu tiên xã hội, củng cố nền tảng và cập nhật thời sự.')+
    '<div class="subject-grid">'+SUBJECTS.map(s=>'<button class="subject-card" data-subject="'+s.id+'"><span class="subject-top">'+tile(s)+icon('chevron','chev')+'</span><strong>'+s.name+'</strong><small>'+bankCount(s.id).toLocaleString('vi-VN')+' câu ôn luyện</small></button>').join('')+'</div></section>'+
    '<section class="section">'+sectionHead('Cập nhật 2026','Điểm tin cần nhớ','Các sự kiện có liên kết tới nguồn tham khảo.')+
    '<div class="news-grid">'+QUESTIONS.filter(q=>q.subject==='news').slice(0,3).map(q=>'<button class="news-card" data-subject="news"><span class="tag gold">'+icon('spark','chev')+' '+q.date+'</span><h3>'+q.topic+'</h3><p>'+q.explanation+'</p><span class="source-link">Xem thẻ thời sự →</span></button>').join('')+'</div></section>'+
    '<p class="footnote">Olympia Study Hub là công cụ ôn luyện độc lập. Nội dung và luật thi thử được biên soạn cho mục đích học tập.</p>';
}
function selectSubjects(value, includeAll=true) {
  return (includeAll?'<option value="all" '+(value==='all'?'selected':'')+'>Tất cả môn</option>':'')+
    SUBJECTS.map(s=>'<option value="'+s.id+'" '+(s.id===value?'selected':'')+'>'+s.name+'</option>').join('');
}
function resetFlash() {
  flashOrder=QUESTIONS.filter(q=>subjectFilter==='all'||q.subject===subjectFilter).map(q=>q.id);
  flashIndex=0;flipped=false;
}
function flashLabel(q) {
  return flipped?'Mặt đáp án. '+answerText(q)+'. '+q.explanation+'. Lật về câu hỏi.':
    'Mặt câu hỏi. '+q.question+' Lật thẻ xem đáp án.';
}
function setFlashFace() {
  flipped=!flipped;
  const card=$('#flash-card');
  if(!card){render();return;}
  const q=questionById.get(flashOrder[flashIndex]);
  card.classList.toggle('is-flipped',flipped);
  card.setAttribute('aria-pressed',String(flipped));
  if(q)card.setAttribute('aria-label',flashLabel(q));
  const actions=$('#flash-actions'),source=$('#flash-source');
  if(actions)actions.hidden=!flipped;
  if(source)source.hidden=!flipped;
}
function flashPage() {
  if(!flashOrder.length) resetFlash();
  const q=questionById.get(flashOrder[flashIndex]);
  if(!q) return heading('Flashcard','Chưa có thẻ phù hợp.');
  const s=subject(q.subject);
  const count=flashOrder.filter(id=>known.has(id)).length;
  return heading('Thẻ ghi nhớ','Chạm vào thẻ để lật, rồi tự đánh dấu mức độ ghi nhớ.')+
    '<div class="toolbar"><label class="field">Môn học<select id="flash-subject">'+selectSubjects(subjectFilter)+'</select></label>'+
    '<button class="btn btn-ghost" data-action="shuffle">'+icon('rotate')+' Trộn thẻ</button></div>'+
    bankStatus(subjectFilter)+'<div class="study-layout"><div class="stack">'+
    '<div class="flash-scene"><button type="button" id="flash-card" class="flash-card '+(flipped?'is-flipped':'')+'" data-action="flip" aria-pressed="'+flipped+'" aria-label="'+escapeHTML(flashLabel(q))+'">'+
    '<span class="flash-card-inner">'+
      '<span class="flash-face flash-front" aria-hidden="true"><span class="tag '+s.color+'">'+escapeHTML(s.name+' · '+q.topic)+'</span>'+
      '<span class="question-text">'+escapeHTML(q.question)+'</span><span class="flip-hint">'+icon('rotate')+' Lật thẻ xem đáp án</span></span>'+
      '<span class="flash-face flash-back" aria-hidden="true"><span class="flip-label">Đáp án</span>'+
      '<span class="answer-text">'+escapeHTML(answerText(q))+'</span><span class="explanation">'+escapeHTML(q.explanation)+'</span>'+
      '<span class="flip-hint">'+icon('rotate')+' Lật về câu hỏi</span></span>'+
    '</span></button></div>'+
    '<div class="actions flash-actions" id="flash-actions" '+(flipped?'':'hidden')+'><button class="btn btn-primary" data-action="known">'+icon('check')+' Đã thuộc</button>'+
    '<button class="btn btn-ghost" data-action="again">Cần ôn lại</button></div>'+
    '<div class="flash-source" id="flash-source" '+(flipped?'':'hidden')+'>'+sourceLink(q)+'</div>'+
    '<div class="actions"><button class="btn btn-ghost" data-action="prev" '+(flashIndex===0?'disabled':'')+'>← Trước</button>'+
    '<span class="muted">'+(flashIndex+1)+' / '+flashOrder.length+'</span>'+
    '<button class="btn btn-ghost" data-action="next-card" '+(flashIndex===flashOrder.length-1?'disabled':'')+'>Sau →</button></div></div>'+
    '<aside class="panel"><h3>Tiến độ bộ thẻ</h3><p class="muted">'+count+' / '+flashOrder.length+' thẻ đã thuộc</p>'+
    '<div class="track"><span style="width:'+Math.round(count/flashOrder.length*100)+'%"></span></div>'+
    '<p class="subtle" style="margin-top:14px">Đánh dấu sau khi tự trả lời. Tiến độ được lưu trên trình duyệt này.</p></aside></div>';
}
function sourceLink(q) {
  return q.url?'<a class="source-link" href="'+escapeHTML(q.url)+'" target="_blank" rel="noopener noreferrer">Nguồn: '+escapeHTML(q.source)+' ↗</a>':'';
}
function libraryPage() {
  const s=subject(librarySubject)||SUBJECTS[0];
  const matches=QUESTIONS.filter(q=>q.subject===s.id && (!searchTerm||fold(q.question+' '+q.topic+' '+q.explanation).includes(fold(searchTerm))));
  return heading('Thư viện tài liệu','Đọc gợi ý ôn tập và tra cứu câu hỏi theo từng môn.')+
    '<div class="toolbar"><label class="field">Chọn môn<select id="library-subject">'+selectSubjects(s.id,false)+'</select></label>'+
    '<label class="field">Tìm trong môn<input id="library-search" type="search" placeholder="Nhập chủ đề hoặc từ khóa" value="'+escapeHTML(searchTerm)+'"></label></div>'+
    bankStatus(s.id)+'<div class="study-layout"><div><div class="panel"><span class="tile-icon '+s.color+'">'+icon(s.icon)+'</span>'+
    '<h2 style="margin-top:12px">'+s.name+'</h2><p class="muted">'+s.description+'</p><ul class="guide-list">'+s.guide.map(g=>'<li>'+g+'</li>').join('')+'</ul>'+
    '<div class="actions" style="margin-top:18px"><button class="btn btn-primary" data-action="subject-quiz" data-id="'+s.id+'">'+icon('target')+' Luyện trắc nghiệm</button>'+
    '<button class="btn btn-ghost" data-action="subject-flash" data-id="'+s.id+'">'+icon('cards')+' Ôn thẻ</button></div></div>'+
    '<section class="section"><div class="section-head"><div><h2>Tóm tắt kiến thức</h2><p>Ghi chú theo các chủ đề trọng tâm.</p></div></div>'+
    '<div class="library-list">'+(NOTES[s.id]||QUESTIONS.filter(q=>q.subject==='news').map(q=>[q.topic,q.explanation,q])).map(n=>
      '<details class="result-item"><summary><strong>'+escapeHTML(n[0])+'</strong></summary><p class="muted">'+escapeHTML(n[1])+'</p>'+(n[2]?sourceLink(n[2]):'')+'</details>').join('')+'</div>'+
    '<div class="actions" style="margin-top:12px"><button class="btn btn-primary" data-action="study-subject" data-id="'+s.id+'">Đọc tư liệu theo chủ đề</button><a class="btn btn-ghost" href="./materials/'+s.id+'.md" download> Tải tài liệu (.md)</a>'+
    '<a class="btn btn-ghost" href="./materials/question-bank.csv" download> Tải ngân hàng (.csv)</a></div></section>'+
    '<section class="section"><div class="section-head"><div><h2>Câu hỏi và giải thích</h2><p id="match-count">'+matches.length+' kết quả</p></div></div>'+
    '<div class="library-list" id="library-items">'+libraryItems(matches)+'</div></section></div>'+
    '<aside class="panel"><h3>Danh mục môn</h3><div class="stack">'+SUBJECTS.map(x=>'<button class="nav-item '+(x.id===s.id?'active':'')+'" data-subject="'+x.id+'">'+icon(x.icon)+x.name+'</button>').join('')+'</div></aside></div>';
}
function libraryItems(matches) {
  return matches.length?matches.slice(0,libraryLimit).map(q=>'<details class="result-item"><summary><span class="tag">'+escapeHTML(q.topic)+'</span> '+escapeHTML(q.question)+'</summary>'+
      '<p><strong>Đáp án</strong> · '+escapeHTML(answerText(q))+'</p><p class="muted">'+escapeHTML(q.explanation)+'</p>'+sourceLink(q)+'</details>').join('')+
      (matches.length>libraryLimit?'<button class="btn btn-ghost" data-action="more-library">Xem thêm câu hỏi</button>':''):'<div class="empty">Không tìm thấy câu phù hợp.</div>';
}
function fold(s) {return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d');}
function studyMatches(){
  return STUDY_NOTES.filter(n=>(studySubject==='all'||n[1]===studySubject)&&
    (!studySearch||fold(n[2]+' '+n[3]+' '+n[4]).includes(fold(studySearch))));
}
function studyCards(){
  const notes=studyMatches();
  return notes.length?notes.map(n=>{
    const s=subject(n[1]);
    return '<article class="study-note" id="note-'+n[0]+'"><span class="tag '+s.color+'">'+escapeHTML(s.name)+'</span>'+
      '<h3>'+escapeHTML(n[2])+'</h3><p>'+escapeHTML(n[3])+'</p><p class="note-example"><strong>Ví dụ</strong> · '+escapeHTML(n[4])+'</p>'+
      '<details><summary>Tự hỏi và xem gợi ý</summary><p><strong>'+escapeHTML(n[5])+'</strong></p><p>'+escapeHTML(n[6])+'</p></details>'+
      '<div class="note-links"><span class="subtle">Liên hệ</span>'+n[7].map(id=>{
        const other=STUDY_NOTES.find(x=>x[0]===id);
        return other?'<button class="chip" data-study-id="'+id+'">'+escapeHTML(other[2])+'</button>':'';
      }).join('')+'</div>'+
      (n[8]?'<a class="source-link" href="'+escapeHTML(n[8])+'" target="_blank" rel="noopener noreferrer">Nguồn tham khảo ↗</a>':'')+'</article>';
  }).join(''):'<div class="empty">Chưa tìm thấy tư liệu phù hợp.</div>';
}
function studyPage(){
  const quick=studyView==='quick';
  return heading('Tư liệu để học','Ghi nhớ bằng từ khóa ngắn, tự kiểm tra và mở bài đọc chi tiết khi cần.')+
    '<div class="study-view-tabs segmented" aria-label="Kiểu tư liệu">'+
      [['quick','Kiến thức nhìn nhanh'],['deep','Đọc chi tiết']].map(([id,label])=>'<button data-action="study-view" data-id="'+id+'" aria-pressed="'+(studyView===id)+'" class="'+(studyView===id?'active':'')+'">'+label+'</button>').join('')+'</div>'+
    '<div class="toolbar"><label class="field">Môn học<select id="study-subject">'+selectSubjects(studySubject)+'</select></label>'+
    '<label class="field">Tìm tư liệu<input id="study-search" type="search" placeholder="Ví dụ: dân số, khí hậu" value="'+escapeHTML(studySearch)+'"></label></div>'+
    (quick?quickToolbar():'')+
    '<p class="muted" id="study-count">'+(quick?quickCountText():studyMatches().length+' tư liệu')+'</p>'+
    '<div class="'+(quick?'quick-notes-grid':'study-notes-grid')+'" id="study-cards">'+(quick?quickCards():studyCards())+'</div>';
}
const PUZZLES = [
  {word:'Hà Nội',aliases:['ha noi'], clues:[
    ['Ai ban Chiếu dời đô năm 1010?','Lý Thái Tổ',['Lý Thánh Tông','Trần Thái Tông','Đinh Tiên Hoàng']],
    ['Truyền thuyết Hồ Hoàn Kiếm gắn với vị vua nào?','Lê Lợi',['Quang Trung','Gia Long','Lý Công Uẩn']],
    ['Cầu Long Biên bắc qua sông nào?','Sông Hồng',['Sông Mã','Sông Đà','Sông Lam']]]},
  {word:'Huế',aliases:['hue'],clues:[
    ['Kinh đô triều Nguyễn đặt ở đâu?','Phú Xuân',['Hoa Lư','Thăng Long','Tây Đô']],
    ['Dòng sông nào chảy qua thành phố có chùa Thiên Mụ?','Sông Hương',['Sông Thu Bồn','Sông Đà','Sông Mã']],
    ['Nhã nhạc cung đình Việt Nam gắn với triều đại nào ở Phú Xuân?','Nhà Nguyễn',['Nhà Đinh','Nhà Hồ','Nhà Lý']]]},
  {word:'Hội An',aliases:['hoi an'],clues:[
    ['Chùa Cầu là biểu tượng của thương cảng nào ở Quảng Nam?','Hội An',['Tam Kỳ','Thanh Hà','Đà Nẵng']],
    ['Sông nào gắn với phố cổ Hội An?','Thu Bồn',['Sông Hương','Sông Hồng','Sông Lô']],
    ['Thương cảng Hội An phát triển mạnh dưới thời các chúa nào?','Chúa Nguyễn',['Chúa Trịnh','Chúa Bầu','Chúa Bầu và chúa Trịnh']]]}
];
function setupMock() {
  return heading('Phòng thi thử','Một trận mô phỏng bốn vòng với MC, ba thí sinh ảo và đồng hồ đếm ngược.')+
    '<div class="quiz-layout"><div class="panel"><span class="tag gold">'+icon('trophy','chev')+' Quý II · Tuần 1</span>'+
    '<h2 style="margin-top:14px">Đề dự đoán</h2><p class="muted">Các bộ đề tập trung kiến thức nền, xã hội và thời sự 2026. Đây là dự đoán phục vụ ôn tập, chưa có đề chính thức để đối chiếu.</p>'+
    '<form id="mock-form" class="stack"><label class="field">Tên thí sinh<input name="player" maxlength="24" placeholder="Thí sinh" value="Thí sinh" required></label>'+
    '<label class="field">Chế độ<select name="pack">'+
    FORECASTS.map((f,i)=>'<option value="'+i+'">Dự đoán '+(i+1)+' · '+escapeHTML(f.name)+'</option>').join('')+
    '<option value="random">Luyện tổng hợp ngẫu nhiên</option></select></label>'+
    '<button class="btn btn-primary" type="submit">'+icon('play')+' Bắt đầu trận thi</button></form></div>'+
    '<aside class="panel"><h3>Thể thức mô phỏng</h3><div class="rounds">'+ROUNDS.map((r,i)=>'<div class="round"><b>'+(i+1)+'</b><span><strong>'+r.name+'</strong><br>'+r.time+' giây / câu · '+r.points+' điểm</span></div>').join('')+'</div>'+
    '<p class="subtle">Luật được giản lược để luyện tập. Mỗi câu sai hoặc hết giờ nhận 0 điểm.</p></aside></div>'+
    '<section class="section">'+sectionHead('Định hướng','Các bộ dự đoán','Mỗi bộ có trọng tâm riêng để bạn chọn ôn trước.')+
    '<div class="forecast-grid">'+FORECASTS.map((f,i)=>'<div class="panel"><span class="tag gold">Đề '+(i+1)+'</span><h3>'+escapeHTML(f.name)+'</h3><p class="muted">'+escapeHTML(f.focus)+'</p></div>').join('')+'</div></section>';
}
function mixOptions(q) {
  const order=shuffle(q.options.map((_,i)=>i));
  return {...q,options:order.map(i=>q.options[i]),answer:order.indexOf(q.answer)};
}
function balancedQuestions(count) {
  const groups=shuffle(SUBJECTS.map(s=>QUESTIONS.filter(q=>q.subject===s.id)).filter(g=>g.length));
  const selected=groups.slice(0,count).map(g=>g[Math.floor(Math.random()*g.length)]);
  return selected.length===count?selected:[...selected,...shuffle(QUESTIONS.filter(q=>!selected.includes(q))).slice(0,count-selected.length)];
}
function createMock(name,pack='0') {
  const puzzle=shuffle(PUZZLES)[0];
  const special=puzzle.clues.map((r,i)=>makeQuestion('history','Gợi ý '+(i+1),r[0],r[1],r[2],
    'Từ khóa của vòng này là '+puzzle.word+'. Hãy liên hệ các địa danh và sự kiện trong gợi ý.',i,{id:'puzzle-'+i}));
  const predicted=pack!=='random'&&FORECASTS[Number(pack)];
  const selected=predicted?forecastQuestions(Number(pack)):balancedQuestions(9);
  session={mode:'mock',name:name.trim().slice(0,24)||'Thí sinh',questions:[...selected.slice(0,3),...special,...selected.slice(3)].map(mixOptions),
    puzzle, forecastName:predicted?predicted.name:'Luyện tổng hợp', index:0,answers:[],score:0,opponents:[0,0,0],starUsed:false,starActive:false,guessUsed:false,phase:'intro',round:0,deadline:0};
  render();window.scrollTo(0,0);
}
function createPractice(id, reviewQuestions=null) {
  const pool=reviewQuestions||QUESTIONS.filter(q=>id==='all'||q.subject===id);
  const questions=shuffle(pool).slice(0,10).map(mixOptions);
  if(!questions.length){toast('Chưa có câu để luyện.');return;}
  session={mode:reviewQuestions?'review':'practice',name:'Thí sinh',questions,index:0,answers:[],score:0,
    opponents:[],phase:'question',deadline:Date.now()+35000,starUsed:false,starActive:false};
  go('practice');
}
function roundIndex() {return Math.min(3,Math.floor(session.index/3));}
function startRound() {
  session.phase='question';
  session.deadline=Date.now()+ROUNDS[roundIndex()].time*1000;
  render();window.scrollTo(0,0);
}
function formatTime(seconds) {
  const n=Math.max(0,Math.ceil(seconds));
  return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
}
function scoreboard() {
  if(!session||session.mode!=='mock') return '';
  const scores=[{name:session.name,score:session.score,you:true},...['Minh Anh','Hoàng Nam','Gia Linh'].map((n,i)=>({name:n,score:session.opponents[i]}))].sort((a,b)=>b.score-a.score);
  return '<aside class="panel"><h3>Bảng điểm</h3><div class="score-list">'+scores.map((s,i)=>
    '<div class="score-row '+(s.you?'you':'')+'"><span>'+(i+1)+'. '+escapeHTML(s.name)+(s.you?' (bạn)':'')+'</span><b>'+s.score+'</b></div>').join('')+'</div>'+
    '<p class="subtle" style="margin-top:12px">Thí sinh ảo tự trả lời sau mỗi câu.</p></aside>';
}
function roundIntro() {
  const r=ROUNDS[roundIndex()];
  return '<div class="quiz-layout"><div class="panel"><span class="tag gold">'+icon('mic','chev')+' MC · Vòng '+(roundIndex()+1)+'</span>'+
    '<h2 style="margin-top:15px">'+r.name+'</h2><div class="mc">Xin mời các thí sinh bước vào phần thi '+r.name+'! '+r.desc+'</div>'+
    '<p class="muted" style="margin-top:15px">3 câu · '+r.time+' giây mỗi câu · '+r.points+' điểm mỗi đáp án đúng.</p>'+
    (roundIndex()===1?'<p class="subtle">Bạn có một lần đoán từ khóa trong cả vòng. Đoán đúng được thêm 40 điểm.</p>':'')+
    (roundIndex()===3?'<p class="subtle">Ngôi sao may mắn dùng một lần trước khi chọn đáp án và nhân đôi điểm nếu trả lời đúng.</p>':'')+
    '<button class="btn btn-primary" data-action="start-round">'+icon('play')+' Bắt đầu vòng</button></div>'+scoreboard()+'</div>';
}
function quizPage(mode) {
  if(!session || (mode==='mock' && session.mode!=='mock') || (mode==='practice' && session.mode==='mock')) {
    return mode==='mock'?setupMock():heading('Luyện trắc nghiệm','Chọn môn trong thư viện để bắt đầu.')+
      '<button class="btn btn-primary" data-go="library">Mở thư viện</button>';
  }
  if(session.phase==='done') return sessionSummary();
  if(session.phase==='intro') return heading('Phòng thi thử','Trận đấu mô phỏng đang diễn ra.')+roundIntro();
  const q=session.questions[session.index];
  const mock=session.mode==='mock', r=mock?ROUNDS[roundIndex()]:null, feedback=session.phase==='feedback';
  const last=feedback?session.answers[session.answers.length-1]:null;
  const s=subject(q.subject);
  return heading(mock?'Phòng thi thử':'Luyện trắc nghiệm',mock?escapeHTML(session.forecastName)+' · '+escapeHTML(session.name):'Chọn một đáp án cho mỗi câu và xem giải thích ngay sau đó.')+
    '<div class="quiz-layout"><div class="question-panel"><div class="quiz-meta"><span class="tag">'+
    (mock?'Vòng '+(roundIndex()+1)+' · '+r.name:s.name)+' · Câu '+(session.index+1)+'/'+session.questions.length+'</span>'+
    '<span class="timer-pill" id="quiz-clock">'+icon('clock')+' <span>'+(feedback?'Đã chốt':formatTime((session.deadline-Date.now())/1000))+'</span></span></div>'+
    (mock?'<div class="mc" style="margin-top:14px">MC · '+(roundIndex()===1?'Hãy kết nối các gợi ý để tìm từ khóa.':roundIndex()===3?'Ngôi sao may mắn có thể nhân đôi điểm ở một câu.':'Mời bạn chọn đáp án trong thời gian quy định!')+'</div>':'')+
    '<h2>'+escapeHTML(q.question)+'</h2><div class="options">'+q.options.map((o,i)=>
      '<button class="option '+(feedback?(i===q.answer?'correct':last.choice===i?'wrong':''):'')+'" data-choice="'+i+'" '+(feedback?'disabled':'')+'><span class="letter">'+String.fromCharCode(65+i)+'</span>'+escapeHTML(o)+'</button>').join('')+'</div>'+
    (!feedback && mock && roundIndex()===3?'<button class="btn '+(session.starActive?'btn-gold':'btn-ghost')+'" data-action="star" '+(session.starUsed&&!session.starActive?'disabled':'')+'>'+icon('star')+' '+(session.starActive?'Đã chọn Ngôi sao':session.starUsed?'Đã dùng Ngôi sao':'Dùng Ngôi sao may mắn')+'</button>':'')+
    (!feedback && mock && roundIndex()===1 && !session.guessUsed?'<form id="guess-form" class="toolbar" style="margin-top:15px"><label class="field">Đoán từ khóa<input name="guess" maxlength="50" required placeholder="Một lần đoán cho cả vòng"></label><button class="btn btn-ghost" type="submit">Đoán</button></form>':'')+
    (mock && roundIndex()===1 && session.guessUsed?'<p class="subtle">'+(session.guessCorrect?'Đã giải đúng từ khóa · +40 điểm':'Bạn đã dùng lượt đoán từ khóa.')+'</p>':'')+
    (feedback?'<div class="feedback '+(last.correct?'':'bad')+'" role="status"><strong>'+(last.correct?'Chính xác!'+(mock?' +'+last.points+' điểm':''):(last.choice===-1?'Hết giờ.':'Chưa chính xác.'))+'</strong>'+
      'Đáp án · '+escapeHTML(answerText(q))+'. '+escapeHTML(q.explanation)+'<br>'+sourceLink(q)+'</div>'+
      '<button class="btn btn-primary" data-action="next-question">'+(session.index===session.questions.length-1?'Xem kết quả':'Câu tiếp theo')+' '+icon('arrow')+'</button>':'')+
    '</div><div class="stack">'+(mock?scoreboard():'<aside class="panel"><h3>Phiên luyện</h3><p class="muted">Trả lời đúng để củng cố kiến thức.</p></aside>')+
    (mock?'<aside class="panel"><h3>Tiến trình</h3><div class="rounds">'+ROUNDS.map((x,i)=>'<div class="round '+(i===roundIndex()?'current':i<roundIndex()?'done':'')+'"><b>'+(i<roundIndex()?'✓':i+1)+'</b>'+x.name+'</div>').join('')+'</div></aside>':'')+
    '<button class="btn btn-ghost" data-action="exit-quiz">Kết thúc phiên</button></div></div>';
}
function answerQuestion(choice) {
  if(!session || session.phase!=='question')return;
  const q=session.questions[session.index], correct=choice===q.answer;
  const mock=session.mode==='mock';
  const base=mock?ROUNDS[roundIndex()].points:10;
  const points=correct?base*(mock&&session.starActive?2:1):0;
  session.answers.push({qid:q.id,question:q,choice,correct,points});
  session.score+=points;
  if(mock) {
    const rates=[.75,.64,.54];
    session.opponents=session.opponents.map((v,i)=>v+(Math.random()<rates[i]?base:0));
  }
  session.phase='feedback';session.starActive=false;
  if((mock&&page==='mock')||(!mock&&page==='practice'))render();
}
function nextQuestion() {
  if(!session||session.phase!=='feedback')return;
  if(session.index===session.questions.length-1) {finishSession();return;}
  const previous=roundIndex();
  session.index++;
  if(session.mode==='mock' && roundIndex()!==previous)session.phase='intro';
  else {
    session.phase='question';
    session.deadline=Date.now()+(session.mode==='mock'?ROUNDS[roundIndex()].time:35)*1000;
  }
  render();window.scrollTo(0,0);
}
function finishSession() {
  if(!session||session.phase==='done')return;
  session.phase='done';
  const record={date:new Date().toISOString(),mode:session.mode,score:session.score,
    correct:session.answers.filter(a=>a.correct).length,total:session.answers.length,answers:session.answers};
  if(session.mode==='mock')record.rank=1+session.opponents.filter(s=>s>session.score).length;
  if(isAuthenticated()){historyLog.unshift(record);historyLog=historyLog.slice(0,30);writeStore('history',historyLog);}
  render();window.scrollTo(0,0);
}
function sessionSummary() {
  const correct=session.answers.filter(a=>a.correct).length,authenticated=isAuthenticated();
  return heading('Kết quả phiên luyện','Xem lại đáp án và những phần cần ôn thêm.')+
    '<div class="stat-grid"><div class="stat-card"><span class="subtle">Điểm</span><b>'+session.score+'</b></div>'+
    '<div class="stat-card"><span class="subtle">Trả lời đúng</span><b>'+correct+'/'+session.answers.length+'</b></div>'+
    '<div class="stat-card"><span class="subtle">'+(session.mode==='mock'?'Xếp hạng':'Chính xác')+'</span><b>'+
    (session.mode==='mock'?'#'+(1+session.opponents.filter(s=>s>session.score).length):Math.round(correct/Math.max(1,session.answers.length)*100)+'%')+'</b></div></div>'+
    '<div class="actions">'+(authenticated?'<button class="btn btn-primary" data-go="stats">Mở thống kê</button><button class="btn btn-ghost" data-action="review-last">Ôn câu sai</button>':'<span class="muted">Kết quả này chỉ hiển thị trong lượt hiện tại.</span><button class="btn btn-ghost" data-go="login">Đăng nhập</button>')+
    '<button class="btn btn-ghost" data-action="new-session">Phiên mới</button></div>'+
    '<section class="section"><h2>Chi tiết đáp án</h2>'+answerList(session.answers)+'</section>';
}
function answerList(answers) {
  return '<div class="result-list">'+answers.map((a,i)=>'<details class="result-item"><summary><span class="tag '+(a.correct?'':'gold')+'">'+(a.correct?'Đúng':'Cần ôn')+'</span> '+
    (i+1)+'. '+escapeHTML(a.question.question)+'</summary><p><strong>Đáp án đúng</strong> · '+escapeHTML(answerText(a.question))+'</p>'+
    '<p class="muted">'+escapeHTML(a.question.explanation)+'</p>'+sourceLink(a.question)+'</details>').join('')+'</div>';
}

function timerPage() {
  return heading('Đồng hồ tập trung','Chọn thời lượng và bắt đầu một phiên học tập trung.')+
    '<div class="study-layout"><div class="panel center"><div class="timer-modes">'+[25,5,45].map((m,i)=>
      '<button class="chip '+(timerState.mode===m?'active':'')+'" data-minutes="'+m+'">'+['Tập trung 25′','Nghỉ 5′','Học sâu 45′'][i]+'</button>').join('')+
    '</div><div class="timer-face" id="timer-face"><div class="timer-inner"><div class="timer-number" id="timer-number">'+formatTime(timerState.remaining)+'</div>'+
    '<span class="subtle" id="timer-label">'+(timerState.running?'Đang đếm':'Sẵn sàng')+'</span></div></div>'+
    '<div class="actions" style="justify-content:center"><button class="btn btn-primary" data-action="timer-toggle">'+icon(timerState.running?'pause':'play')+' '+(timerState.running?'Tạm dừng':'Bắt đầu')+'</button>'+
    '<button class="btn btn-ghost" data-action="timer-reset">'+icon('rotate')+' Đặt lại</button></div></div>'+
    '<aside class="panel"><h3>Tùy chỉnh thời lượng</h3><form id="custom-timer" class="stack"><label class="field">Số phút (1–180)'+
    '<input name="minutes" type="number" min="1" max="180" value="'+Math.round(timerState.duration/60)+'" required></label>'+
    '<button class="btn btn-ghost" type="submit">Áp dụng</button></form><p class="subtle" style="margin-top:14px">Đồng hồ tiếp tục chạy khi bạn chuyển mục trong trang.</p></aside></div>';
}
function resultsPage() {
  const total=historyLog.reduce((n,r)=>n+r.total,0);
  const correct=historyLog.reduce((n,r)=>n+r.correct,0);
  const wrongBySubject={};
  historyLog.forEach(r=>r.answers.forEach(a=>{if(!a.correct)wrongBySubject[a.question.subject]=(wrongBySubject[a.question.subject]||0)+1;}));
  const weak=Object.entries(wrongBySubject).sort((a,b)=>b[1]-a[1]).slice(0,4);
  return heading('Đánh giá học tập','Theo dõi kết quả các phiên luyện được lưu trên trình duyệt này.')+
    '<div class="stat-grid"><div class="stat-card"><span class="subtle">Phiên đã hoàn thành</span><b>'+historyLog.length+'</b></div>'+
    '<div class="stat-card"><span class="subtle">Câu đã trả lời</span><b>'+total+'</b></div>'+
    '<div class="stat-card"><span class="subtle">Tỷ lệ đúng</span><b>'+(total?Math.round(correct/total*100)+'%':'—')+'</b></div></div>'+
    (weak.length?'<div class="panel"><h2>Nên ôn thêm</h2><div class="actions">'+weak.map(([id,n])=>
      '<button class="chip" data-subject="'+id+'">'+escapeHTML(subject(id)?.name||id)+' · '+n+' câu sai</button>').join('')+'</div>'+
      '<button class="btn btn-primary" style="margin-top:14px" data-action="review-history">'+icon('rotate')+' Luyện lại câu sai</button></div>':'')+
    '<section class="section"><h2>Lịch sử luyện tập</h2>'+
    (historyLog.length?'<div class="result-list">'+historyLog.map(r=>'<details class="result-item"><summary><strong>'+
      (r.mode==='mock'?'Thi thử':r.mode==='review'?'Ôn câu sai':'Trắc nghiệm')+'</strong> · '+
      new Date(r.date).toLocaleDateString('vi-VN')+' · '+r.correct+'/'+r.total+' đúng'+
      (r.rank?' · Hạng #'+r.rank:'')+'</summary>'+answerList(r.answers)+'</details>').join('')+'</div>':
      '<div class="panel empty">Chưa có phiên hoàn thành. Hãy bắt đầu một bài trắc nghiệm hoặc thi thử.</div>')+
    '<div class="actions" style="margin-top:16px"><button class="btn btn-primary" data-go="mock">'+icon('trophy')+' Vào thi thử</button>'+
    '<button class="btn btn-ghost" data-go="library">Mở thư viện</button></div></section>';
}
function loginPage() {
  return heading('Đăng nhập','Đăng nhập để lưu kết quả và mở các công cụ học tập cá nhân.')+
    '<section class="panel login-panel"><form id="login-form" class="stack">'+
    '<label class="field">Mật khẩu<input name="password" type="password" autocomplete="current-password" required></label>'+
    '<p class="muted" id="login-status" role="status" aria-live="polite">Phiên đăng nhập tự hết hạn sau 8 giờ.</p>'+
    '<button class="btn btn-primary" type="submit">Đăng nhập</button></form></section>';
}
function profilePage() {
  const joined=readStore('joined-at',null)||new Date().toISOString();
  if(!readStore('joined-at',null))writeStore('joined-at',joined);
  const total=historyLog.reduce((n,r)=>n+r.total,0),correct=historyLog.reduce((n,r)=>n+r.correct,0);
  return heading('Trang cá nhân','Hồ sơ và tiến độ được lưu trên trình duyệt hiện tại.')+
    '<section class="panel profile-card"><span class="avatar profile-avatar" aria-hidden="true">O</span><div><h2>Học viên</h2><p class="muted">Tham gia từ '+new Date(joined).toLocaleDateString('vi-VN')+'</p></div></section>'+
    '<div class="stat-grid"><div class="stat-card"><span class="subtle">Phiên đã lưu</span><b>'+historyLog.length+'</b></div><div class="stat-card"><span class="subtle">Câu đã làm</span><b>'+total+'</b></div><div class="stat-card"><span class="subtle">Tỷ lệ đúng</span><b>'+(total?Math.round(correct/total*100)+'%':'—')+'</b></div></div>'+
    '<div class="actions"><button class="btn btn-primary" data-go="stats">Thống kê tiến độ</button><button class="btn btn-ghost" data-go="history">Lịch sử làm bài</button><button class="btn btn-ghost" data-go="settings">Cài đặt</button><button class="btn btn-ghost" data-action="logout">Đăng xuất</button></div>';
}
function historyPage() {
  return heading('Lịch sử làm bài','Các phiên đã lưu trên thiết bị này.')+
    (historyLog.length?'<div class="result-list">'+historyLog.map(r=>'<details class="result-item"><summary><strong>'+(r.mode==='mock'?'Thi thử':r.mode==='review'?'Ôn câu sai':'Trắc nghiệm')+'</strong> · '+new Date(r.date).toLocaleDateString('vi-VN')+' · '+r.correct+'/'+r.total+' đúng'+(r.rank?' · Hạng #'+r.rank:'')+'</summary>'+answerList(r.answers)+'</details>').join('')+'</div>':'<div class="panel empty">Chưa có phiên hoàn thành được lưu.</div>')+
    '<div class="actions"><button class="btn btn-primary" data-go="mock">Vào thi thử</button><button class="btn btn-ghost" data-go="stats">Mở thống kê</button></div>';
}
function settingsPage() {
  return heading('Cài đặt','Tùy chỉnh giao diện và dữ liệu học trên thiết bị này.')+
    '<section class="panel settings-panel"><label class="field">Giao diện<select id="theme-setting">'+
    ['auto','light','dark'].map(mode=>'<option value="'+mode+'" '+(themeMode()===mode?'selected':'')+'>'+themeModeLabel(mode)+'</option>').join('')+
    '</select></label><label class="setting-toggle"><input id="voice-setting" type="checkbox" '+(readStore('voiceEnabled',true)?'checked':'')+'> Đọc câu hỏi thành tiếng khi nhấn nút đọc</label>'+
    '<button class="btn btn-ghost" data-action="reset-data">Xóa tiến độ và lịch sử đã lưu</button>'+
    '<p class="muted">Dữ liệu học tập nằm trong bộ nhớ trình duyệt. Xóa dữ liệu trình duyệt cũng xóa tiến độ này.</p></section>'+
    '<section class="panel"><h2>Giới hạn xác thực</h2><p class="muted">Đây là trang tĩnh; đăng nhập chỉ phân quyền giao diện phía trình duyệt và không bảo vệ dữ liệu nhạy cảm.</p></section>';
}
function render() {
  let content;
  switch(page) {
    case 'login': content=loginPage();break;
    case 'profile': content=profilePage();break;
    case 'stats': case 'results': content=resultsPage();break;
    case 'history': content=historyPage();break;
    case 'settings': content=settingsPage();break;
    case 'flash': content=flashPage();break;
    case 'library': content=libraryPage();break;
    case 'mock': content=quizPage('mock');break;
    case 'practice': content=quizPage('practice');break;
    case 'timer': content=timerPage();break;
    case 'study': content=studyPage();break;
    case 'rounds': content=roundDrillPage();break;
    default: content=isAuthenticated()?dashboard():guestHome();
  }
  renderShell(content);
  updateClocks();
  if(window.__olympia?.check)window.__olympia.check();
}
function updateClocks() {
  const authorizedRoute=guardRoute(page);
  if(authorizedRoute!==page){page=authorizedRoute;if(location.hash.slice(1)!==page)location.hash=page;render();return;}
  tickDrill();
  if(timerState.running) {
    timerState.remaining=Math.max(0,Math.ceil((timerState.deadline-Date.now())/1000));
    if(timerState.remaining===0) {
      timerState.running=false;
      if(page==='timer') {render();toast('Phiên hẹn giờ đã kết thúc.');return;}
    }
  }
  const number=$('#timer-number');
  if(number) number.textContent=formatTime(timerState.remaining);
  const face=$('#timer-face');
  if(face) face.style.setProperty('--pct',(timerState.remaining/timerState.duration*100)+'%');
  if(session && session.phase==='question') {
    const remain=Math.max(0,Math.ceil((session.deadline-Date.now())/1000));
    const clock=$('#quiz-clock');
    if(clock) {clock.querySelector('span').textContent=formatTime(remain);clock.classList.toggle('urgent',remain<=5);}
    if(remain===0)answerQuestion(-1);
  }
}
function setTimer(minutes) {
  timerState={duration:minutes*60,remaining:minutes*60,running:false,deadline:0,mode:minutes};
  render();
}
function reviewFrom(answers) {
  const unique=new Map();
  answers.filter(a=>!a.correct).forEach(a=>unique.set(a.question.id+':'+a.question.question,a.question));
  if(!unique.size){toast('Chưa có câu sai để ôn lại.');return;}
  createPractice('all',Array.from(unique.values()));
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button');
  if(!el||el.disabled)return;
  if(el.dataset.go) {go(el.dataset.go);return;}
  if(el.dataset.subject) {librarySubject=el.dataset.subject;searchTerm='';libraryLimit=30;go('library');return;}
  if(el.dataset.studyId){
    studySubject='all';studySearch='';render();
    const card=document.getElementById('note-'+el.dataset.studyId);
    if(card)card.scrollIntoView({behavior:'smooth',block:'start'});
    return;
  }
  if(el.dataset.minutes) {setTimer(Number(el.dataset.minutes));return;}
  if(el.dataset.choice!==undefined) {
    if(session && session.phase==='question' && Date.now()>=session.deadline)answerQuestion(-1);
    else answerQuestion(Number(el.dataset.choice));
    return;
  }
  if(handleQuickAction(el))return;
  if(handleDrillAction(el))return;
  switch(el.dataset.action) {
    case 'menu': mobileOpen=!mobileOpen;render();break;
    case 'theme-cycle': cycleThemeMode();render();break;
    case 'logout': authLogout();session=null;drillState=null;go('mock');toast('Đã đăng xuất.');break;
    case 'reset-data': {
      if(!window.confirm('Xóa toàn bộ tiến độ, kết quả và lịch sử đã lưu trên thiết bị này?'))break;
      ['olympia-v1-known','olympia-v1-history','olympia-v1-drill-results','olympia-v1-joined-at'].forEach(key=>localStorage.removeItem(key));
      known=new Set();historyLog=[];drillState=null;render();toast('Đã xóa dữ liệu học tập.');break;
    }
    case 'flip': setFlashFace();break;
    case 'shuffle': resetFlash();flashOrder=shuffle(flashOrder);render();break;
    case 'prev': if(flashIndex>0){flashIndex--;flipped=false;render();}break;
    case 'next-card': if(flashIndex<flashOrder.length-1){flashIndex++;flipped=false;render();}break;
    case 'known':
    case 'again': {
      const id=flashOrder[flashIndex];
      if(el.dataset.action==='known')known.add(id);else known.delete(id);
      writeStore('known',Array.from(known));
      flipped=false;
      if(flashIndex<flashOrder.length-1)flashIndex++;else toast('Đã đến cuối bộ thẻ.');
      render();break;
    }
    case 'study-subject': studySubject=el.dataset.id;studySearch='';go('study');break;
    case 'subject-flash': subjectFilter=el.dataset.id;resetFlash();go('flash');break;
    case 'subject-quiz':
      ensureBank(el.dataset.id).then(()=>createPractice(el.dataset.id)).catch(()=>toast('Chưa tải được câu hỏi. Hãy thử lại.'));
      break;
    case 'retry-bank': render();preparePage();break;
    case 'more-library': libraryLimit+=30;render();break;
    case 'start-round': startRound();break;
    case 'star':
      if(session && !session.starUsed){session.starUsed=true;session.starActive=true;render();toast('Ngôi sao đã kích hoạt cho câu này.');}
      break;
    case 'next-question': nextQuestion();break;
    case 'exit-quiz':
      if(window.confirm('Kết thúc phiên luyện hiện tại? Kết quả đã trả lời sẽ được lưu.'))finishSession();
      break;
    case 'review-last': if(session)reviewFrom(session.answers);break;
    case 'review-history': reviewFrom(historyLog.flatMap(r=>r.answers));break;
    case 'new-session': {const mock=session?.mode==='mock';session=null;go(mock?'mock':'library');break;}
    case 'timer-toggle':
      if(timerState.running){timerState.running=false;}
      else {
        if(!timerState.remaining)timerState.remaining=timerState.duration;
        timerState.deadline=Date.now()+timerState.remaining*1000;timerState.running=true;
      }
      render();break;
    case 'timer-reset': timerState.running=false;timerState.remaining=timerState.duration;render();break;
  }
});
document.addEventListener('change',e=>{
  if(e.target.id==='flash-subject'){subjectFilter=e.target.value;resetFlash();render();preparePage();}
  if(e.target.id==='library-subject'){librarySubject=e.target.value;searchTerm='';libraryLimit=30;render();preparePage();}
  if(e.target.id==='study-subject'){studySubject=e.target.value;quickLimit=18;if(studySubject==='news')studyView='deep';render();}
  if(e.target.id==='drill-subject'){drillSubject=e.target.value;render();}
  if(e.target.id==='theme-setting'){setThemeMode(e.target.value);render();}
  if(e.target.id==='voice-setting'){writeStore('voiceEnabled',e.target.checked);}
});
document.addEventListener('input',e=>{
  if(e.target.id==='library-search') {
    searchTerm=e.target.value;libraryLimit=30;
    const matches=QUESTIONS.filter(q=>q.subject===librarySubject && (!searchTerm||fold(q.question+' '+q.topic+' '+q.explanation).includes(fold(searchTerm))));
    $('#library-items').innerHTML=libraryItems(matches);
    $('#match-count').textContent=matches.length+' kết quả';
  }
  if(e.target.id==='study-search'){
    studySearch=e.target.value;quickLimit=18;
    if(studyView==='quick')refreshQuick();
    else {
      $('#study-cards').innerHTML=studyCards();
      $('#study-count').textContent=studyMatches().length+' tư liệu';
    }
  }
});
document.addEventListener('submit',async e=>{
  if(handleDrillSubmit(e))return;
  if(e.target.id==='login-form'){
    e.preventDefault();const form=e.target,status=form.querySelector('#login-status'),button=form.querySelector('button[type=submit]');
    const values=new FormData(form);button.disabled=true;status.textContent='Đang kiểm tra thông tin đăng nhập…';
    const result=await authenticate(values.get('password'));button.disabled=false;
    if(result.ok){if(!readStore('joined-at',null))writeStore('joined-at',new Date().toISOString());go('profile');toast('Đã đăng nhập.');}
    else if(result.unavailable)status.textContent='Hãy mở trang qua HTTPS hoặc localhost để bật xác thực trình duyệt.';
    else if(result.locked)status.textContent='Đã khóa thử đăng nhập trong 5 phút.';
    else status.textContent='Sai tài khoản hoặc mật khẩu.';
    return;
  }
  if(e.target.id==='mock-form') {
    e.preventDefault();const form=new FormData(e.target),name=form.get('player')||'',pack=form.get('pack')||'0';
    if(pack==='random'&&!isAuthenticated()){toast('Hãy đăng nhập để dùng ngân hàng đầy đủ.');return;}
    if(pack==='random')ensureBank('all').then(()=>createMock(name,pack)).catch(()=>toast('Chưa tải được ngân hàng.'));
    else createMock(name,pack);
  }
  if(e.target.id==='custom-timer') {e.preventDefault();const m=Number(new FormData(e.target).get('minutes'));if(Number.isInteger(m)&&m>=1&&m<=180)setTimer(m);}
  if(e.target.id==='guess-form') {
    e.preventDefault();
    if(!session||session.guessUsed||session.phase!=='question')return;
    if(Date.now()>=session.deadline){answerQuestion(-1);return;}
    const guess=fold(new FormData(e.target).get('guess')).trim().replace(/\s+/g,' ');
    if(!guess)return;
    session.guessUsed=true;
    session.guessCorrect=session.puzzle.aliases.includes(guess);
    if(session.guessCorrect)session.score+=40;
    render();toast(session.guessCorrect?'Đúng từ khóa! +40 điểm.':'Chưa đúng từ khóa.');
  }
});
document.addEventListener('keydown',e=>{
  if(!['1','2','3','4'].includes(e.key)||!session||session.phase!=='question'||!['mock','practice'].includes(page))return;
  if(e.target.closest('input,textarea,select,button,[contenteditable="true"]'))return;
  const choice=document.querySelector('[data-choice="'+(Number(e.key)-1)+'"]');
  if(choice&&!choice.disabled)choice.click();
});
window.addEventListener('hashchange',onRoute);
resetFlash();
onRoute();
setInterval(updateClocks,250);
