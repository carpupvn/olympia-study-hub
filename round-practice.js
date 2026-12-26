/* Phòng luyện theo vòng. Luật và điểm dùng cho việc ôn tập cá nhân. */
let drillMode='quick',drillPack=20,drillSubject='all',drillState=null;
const DRILL_MODES=[
  ['quick','Khởi động','Đáp ngắn, phản xạ nhanh.','spark'],
  ['puzzle','Vượt chướng ngại vật','Mở bốn hàng ngang, tìm từ khóa chung.','layers'],
  ['speed','Tăng tốc','Quan sát và suy luận theo đồng hồ.','clock'],
  ['finish','Về đích','Chọn gói điểm và cân nhắc Ngôi sao.','trophy']
];
function drillLabel(mode){return DRILL_MODES.find(m=>m[0]===mode)?.[1]||'';}
function drillParse(row){
  const [subject,question,answers,explanation='Đáp án được đối chiếu theo kiến thức nền.']=row.split('|');
  return {subject,question,answers:answers.split('~'),explanation};
}
function drillNormalize(value){
  return fold(value).trim().replace(/\s+/g,' ').replace(/[.!?]+$/,'');
}
function drillCorrect(input,answers){
  const value=drillNormalize(input);
  return value!==''&&answers.some(a=>drillNormalize(a)===value);
}
function drillQuestions(mode){
  if(mode==='quick'||mode==='finish'){
    const rows=(mode==='quick'?DRILL_QUICK_ROWS:DRILL_FINISH_ROWS).map(drillParse)
      .filter(q=>drillSubject==='all'||q.subject===drillSubject||(drillSubject==='science'&&['physics','chemistry','biology'].includes(q.subject)));
    return shuffle(rows).slice(0,mode==='quick'?6:drillPack===20?2:3)
      .map(q=>({...q,seconds:mode==='quick'?15:30,type:mode}));
  }
  if(mode==='puzzle'){
    const [keyword,...clues]=shuffle(DRILL_PUZZLE_ROWS)[0].split('|');
    const aliases=keyword.split('~');
    return clues.map(clue=>{
      const [question,answers]=clue.split('~');
      return {question,answers:[answers],seconds:25,type:'puzzle',keyword:aliases};
    });
  }
  const questions=DRILL_SPEED_ROWS.map(row=>{
    const [type,seconds,question,answers,explanation,visual='']=row.split('|');
    return {type,seconds:Number(seconds),question,answers:answers.split('~'),explanation,visual};
  });
  const clues=shuffle(DRILL_CLUE_ROWS)[0].split('|');
  return [10,20,30].map(seconds=>shuffle(questions.filter(q=>q.seconds===seconds))[0])
    .concat([{type:'clue',seconds:40,question:'Đây là ai, ở đâu hay là gì?',answers:clues[0].split('~'),clues:clues.slice(1),explanation:'Đối chiếu từng dữ kiện để tìm đáp án.'}]);
}
function startDrill(){
  const questions=drillQuestions(drillMode);
  if(!questions.length)return;
  drillState={mode:drillMode,pack:drillPack,subject:drillSubject,questions,index:0,phase:'question',
    score:0,answers:[],starUsed:false,starActive:false,keywordUsed:false,deadline:Date.now()+questions[0].seconds*1000};
  render();
}
function currentDrill(){return drillState?.questions[drillState.index];}
function submitDrill(input,forceTimeout=false){
  const d=drillState,q=currentDrill();
  if(!d||d.phase!=='question'||!q)return;
  const timedOut=forceTimeout||Date.now()>=d.deadline;
  const correct=!timedOut&&drillCorrect(input,q.answers);
  let points=correct?(d.mode==='speed'?q.seconds:10):0;
  if(d.mode==='finish'&&d.starActive)points=correct?20:-20;
  d.score+=points;
  d.answers.push({question:q,input:timedOut?'':String(input),correct,points,timedOut});
  d.phase='feedback';d.starActive=false;
  render();
}
function submitDrillKeyword(input){
  const d=drillState,q=currentDrill();
  if(!d||d.mode!=='puzzle'||d.phase!=='question'||d.keywordUsed||!q)return;
  if(Date.now()>=d.deadline){submitDrill('',true);return;}
  d.keywordUsed=true;
  if(drillCorrect(input,q.keyword)){
    const points=40-d.index*10;
    d.score+=points;d.keywordCorrect=true;
    d.answers.push({question:{question:'Từ khóa chung',answers:q.keyword},input,correct:true,points,timedOut:false});
    finishDrill();
  }else{d.keywordCorrect=false;render();}
}
function finishDrill(){
  const d=drillState;if(!d||d.phase==='done')return;
  d.phase='done';
  const results=readStore('drill-results',[]);
  const record={mode:d.mode,pack:d.pack,subject:d.subject,score:d.score,
    correct:d.answers.filter(a=>a.correct).length,total:d.answers.length,date:new Date().toISOString()};
  writeStore('drill-results',[record,...(Array.isArray(results)?results:[])].slice(0,100));
  render();
}
function nextDrill(){
  const d=drillState;if(!d||d.phase!=='feedback')return;
  if(d.index+1>=d.questions.length){finishDrill();return;}
  d.index++;d.phase='question';d.deadline=Date.now()+currentDrill().seconds*1000;
  render();
}
function drillShape(name,x,y,size){
  const parts=name.split('-'),shape=parts[parts.length-1],color=parts[0]==='red'?'#c95849':'#297c89';
  const h=size/2;
  if(shape==='circle')return '<circle cx="'+x+'" cy="'+y+'" r="'+h+'" fill="'+color+'"/>';
  if(shape==='square')return '<rect x="'+(x-h)+'" y="'+(y-h)+'" width="'+size+'" height="'+size+'" rx="2" fill="'+color+'"/>';
  if(shape==='triangle')return '<polygon points="'+x+','+(y-h)+' '+(x+h)+','+(y+h)+' '+(x-h)+','+(y+h)+'" fill="'+color+'"/>';
  if(shape==='diamond')return '<polygon points="'+x+','+(y-h)+' '+(x+h)+','+y+' '+x+','+(y+h)+' '+(x-h)+','+y+'" fill="'+color+'"/>';
  return '<text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" font-size="24" fill="#52675a">?</text>';
}
function drillVisual(q){
  if(!q.visual)return '';
  let shapes=[];
  if(q.type==='visual-order'){
    const shape=q.question.includes('vuông')?'square':q.question.includes('tròn')?'circle':q.question.includes('tam giác')?'triangle':'diamond';
    shapes=q.visual.split(',').map((item,i)=>{
      const [label,rank]=item.split(':'),x=45+i*90;
      return drillShape(shape,x,39,12+Number(rank)*9)+'<text x="'+x+'" y="87" text-anchor="middle" font-size="15" fill="#29483b">'+label+'</text>';
    });
  }else{
    const items=q.visual.split(','),step=360/items.length;
    shapes=items.map((item,i)=>drillShape(item,step*(i+.5),48,Math.min(38,step-9)));
  }
  return '<div class="drill-visual"><svg viewBox="0 0 360 100" role="img" aria-label="Hình minh họa cho câu hỏi">'+shapes.join('')+'</svg></div>';
}
function drillMedia(q,show){
  if(q.type!=='clue')return '';
  const files={'Sao Thổ':'saturn','Sông Nile':'nile','Nguyễn Trãi':'nguyen-trai','Tràng An':'trang-an','Sao Hỏa':'mars','Hội An':'hoi-an','Mặt Trăng':'moon'};
  const file=files[q.answers[0]];
  if(!file)return '';
  return '<div class="drill-media" data-drill-media '+(show?'':'hidden')+'><video controls playsinline preload="none" aria-label="Đoạn minh họa gợi ý" src="./media/'+file+'.webm"></video><small>Đoạn minh họa tự vẽ</small></div>';
}
function drillRanking(){
  const rows=readStore('drill-results',[]).filter(r=>r.mode===drillMode&&(drillMode!=='finish'||r.pack===drillPack)&&
    ((drillMode!=='quick'&&drillMode!=='finish')||r.subject===drillSubject))
    .sort((a,b)=>b.score-a.score).slice(0,5);
  if(!rows.length)return '<p class="muted">Chưa có kết quả cho lựa chọn này.</p>';
  return '<ol class="drill-ranking">'+rows.map(r=>'<li><span>'+escapeHTML(new Date(r.date).toLocaleDateString('vi-VN'))+' · '+r.correct+'/'+r.total+' đúng</span><strong>'+r.score+' điểm</strong></li>').join('')+'</ol>';
}
function drillChooser(){
  const subjectOptions=[['all','Tất cả lĩnh vực'],...SUBJECTS.filter(s=>s.id!=='news').map(s=>[s.id,s.name]),['physics','Khoa học · Vật lý'],['chemistry','Khoa học · Hóa học'],['biology','Khoa học · Sinh học'],['it','Tin học cơ bản']];
  return '<div class="page-heading"><div class="eyebrow">PHÒNG LUYỆN</div><h1>Luyện theo vòng thi</h1><p>Chọn một vòng để luyện phản xạ với câu trả lời ngắn và đồng hồ riêng.</p></div>'+
    '<div class="drill-grid">'+DRILL_MODES.map(([id,label,desc,ic])=>'<button class="drill-choice '+(drillMode===id?'selected':'')+'" data-action="drill-mode" data-id="'+id+'" aria-pressed="'+(drillMode===id)+'">'+
      '<span class="drill-icon">'+icon(ic)+'</span><strong>'+label+'</strong><span>'+desc+'</span></button>').join('')+'</div>'+
    '<section class="panel drill-settings"><h2>Thiết lập lượt luyện</h2>'+
    ((drillMode==='quick'||drillMode==='finish')?'<label>Lĩnh vực <select id="drill-subject">'+subjectOptions.map(([id,label])=>'<option value="'+id+'" '+(drillSubject===id?'selected':'')+'>'+label+'</option>').join('')+'</select></label>':'')+
    (drillMode==='finish'?'<div class="segmented">'+[20,30].map(p=>'<button data-action="drill-pack" data-id="'+p+'" class="'+(drillPack===p?'active':'')+'">'+p+' điểm</button>').join('')+'</div>':'')+
    '<p class="muted">'+({quick:'Mỗi câu 15 giây, đúng được 10 điểm.',puzzle:'Mỗi hàng đúng được 10 điểm. Đoán từ khóa một lần để nhận điểm theo số hàng chưa mở.',speed:'Bốn câu lần lượt có 10, 20, 30 và 40 giây. Điểm đúng bằng số giây của câu.',finish:'Gói 20 điểm gồm 2 câu, gói 30 điểm gồm 3 câu. Ngôi sao một lần cho +20 khi đúng hoặc −20 khi sai.'})[drillMode]+'</p>'+
    '<button class="btn btn-primary" data-action="drill-start">'+icon('play')+' Bắt đầu luyện</button></section>'+
    '<section class="panel drill-settings"><h2>Thành tích trên thiết bị</h2>'+drillRanking()+'</section>'+
    '<p class="drill-disclaimer">Đây là luật luyện tập mô phỏng. Thể lệ cuộc thi thực tế có thể thay đổi theo mùa.</p>';
}
function drillQuestionPage(){
  const d=drillState,q=currentDrill(),remaining=Math.max(0,Math.ceil((d.deadline-Date.now())/1000));
  const revealed=q.type==='clue'?Math.min(4,1+Math.floor((q.seconds-remaining)/10)):0;
  const feedback=d.phase==='feedback',last=d.answers[d.answers.length-1];
  const puzzle=q.type==='puzzle';
  return heading(drillLabel(d.mode),'Lượt '+(d.index+1)+' / '+d.questions.length+' · '+d.score+' điểm')+
    '<div class="drill-session"><section class="panel drill-question">'+
    '<div class="drill-meta"><span class="tag">'+(puzzle?'Hàng ngang '+(d.index+1):q.type==='clue'?'Đoán qua dữ kiện':'Câu '+(d.index+1))+'</span>'+
    '<span id="drill-clock" class="drill-clock '+(remaining<=5?'urgent':'')+'">'+icon('clock')+' <b>'+remaining+'s</b></span></div>'+
    '<div class="drill-time-track"><span id="drill-time-bar" style="width:'+100*remaining/q.seconds+'%"></span></div>'+
    '<h2>'+escapeHTML(q.question)+'</h2>'+drillVisual(q)+drillMedia(q,feedback||revealed>=2)+
    (q.type==='clue'?'<ol class="drill-clues">'+q.clues.map((clue,i)=>'<li data-clue-index="'+i+'" '+(!feedback&&i>=revealed?'hidden':'')+'>'+escapeHTML(clue)+'</li>').join('')+'</ol>':'')+
    (!feedback?
      '<form id="drill-answer-form" class="stack"><label class="field">Câu trả lời<input name="answer" autocomplete="off" maxlength="120" required placeholder="Nhập đáp án"></label>'+
      (d.mode==='finish'?'<button type="button" class="btn btn-ghost" data-action="drill-star" '+(d.starUsed?'disabled':'')+'>'+icon('star')+' '+(d.starActive?'Đã chọn Ngôi sao':'Dùng Ngôi sao hy vọng')+'</button>':'')+
      '<button class="btn btn-primary" type="submit">Gửi đáp án '+icon('arrow')+'</button></form>'+
      (puzzle&&!d.keywordUsed?'<form id="drill-keyword-form" class="stack drill-keyword"><label class="field">Đoán từ khóa chung<input name="answer" autocomplete="off" maxlength="120" required></label><button class="btn btn-ghost" type="submit">Trả lời từ khóa</button></form>':'')+
      (puzzle&&d.keywordUsed&&!d.keywordCorrect?'<p class="muted">Từ khóa chưa đúng. Bạn vẫn có thể mở các hàng còn lại.</p>':'')
      :
      '<div class="drill-feedback '+(last.correct?'correct':'incorrect')+'"><strong>'+(last.timedOut?'Hết giờ':last.correct?'Chính xác':'Chưa chính xác')+
      ' · '+(last.points>0?'+':'')+last.points+' điểm</strong><p>Đáp án: '+escapeHTML(q.answers[0])+'</p>'+
      (q.explanation?'<p>'+escapeHTML(q.explanation)+'</p>':'')+'</div>'+
      '<button class="btn btn-primary" data-action="drill-next">'+(d.index+1===d.questions.length?'Xem kết quả':'Câu tiếp theo')+' '+icon('arrow')+'</button>')+
    '</section><aside class="panel drill-side"><h3>'+ (puzzle?'Các hàng ngang':'Tiến độ lượt luyện')+'</h3>'+
    '<div class="drill-steps">'+d.questions.map((item,i)=>'<div class="'+(i===d.index?'current':i<d.index||feedback&&i===d.index?'completed':'')+'">'+
      (puzzle?'Hàng ':'Câu ')+(i+1)+(i<d.answers.length?' · '+(d.answers[i].correct?'Đúng':'Sai'):'')+'</div>').join('')+'</div>'+
    (puzzle?'<p class="muted">Từ khóa: '+(d.keywordCorrect?'Đã đúng':d.keywordUsed?'Đã dùng lượt đoán':'Còn một lượt đoán')+'</p>':'')+
    '<button class="btn btn-ghost" data-action="drill-speak">'+icon('mic')+' Đọc câu hỏi</button>'+
    '<button class="btn btn-ghost" data-action="drill-exit">Kết thúc lượt</button></aside></div>';
}
function drillDonePage(){
  const d=drillState,correct=d.answers.filter(a=>a.correct).length;
  return heading('Kết quả · '+drillLabel(d.mode),'Đã lưu thành tích trên thiết bị này.')+
    '<section class="panel drill-settings"><div class="drill-score">'+d.score+' <span>điểm</span></div>'+
    '<p>'+correct+' / '+d.answers.length+' câu trả lời đúng</p>'+
    (d.mode==='puzzle'?'<p>Từ khóa: <strong>'+escapeHTML(d.questions[0].keyword[0])+'</strong></p>':'')+
    '<button class="btn btn-primary" data-action="drill-reset">Về phòng luyện</button></section>'+
    '<section class="panel drill-settings"><h2>Xem lại đáp án</h2><div class="drill-review">'+d.answers.map((a,i)=>
      '<div><strong>'+(i+1)+'. '+escapeHTML(a.question.question)+'</strong><p>'+(a.correct?'Đúng':'Chưa đúng')+
      ' · Đáp án: '+escapeHTML(a.question.answers[0])+'</p></div>').join('')+'</div></section>';
}
function roundDrillPage(){
  if(!drillState)return drillChooser();
  if(drillState.phase==='done')return drillDonePage();
  return drillQuestionPage();
}
function tickDrill(){
  const d=drillState;
  if(page!=='rounds'||!d||d.phase!=='question')return;
  const q=currentDrill(),remaining=Math.max(0,Math.ceil((d.deadline-Date.now())/1000));
  if(remaining===0){submitDrill('',true);return;}
  const clock=$('#drill-clock'),bar=$('#drill-time-bar');
  if(clock){clock.querySelector('b').textContent=remaining+'s';clock.classList.toggle('urgent',remaining<=5);}
  if(bar)bar.style.width=100*remaining/q.seconds+'%';
  if(q.type==='clue' && q.seconds-remaining>=10){const media=document.querySelector('[data-drill-media]');if(media)media.hidden=false;}
  if(q.type==='clue')document.querySelectorAll('[data-clue-index]').forEach(el=>{
    el.hidden=Number(el.dataset.clueIndex)>=Math.min(4,1+Math.floor((q.seconds-remaining)/10));
  });
}
function handleDrillAction(el){
  const action=el.dataset.action;
  if(action==='drill-mode'){drillMode=el.dataset.id;drillState=null;render();return true;}
  if(action==='drill-pack'){drillPack=Number(el.dataset.id);render();return true;}
  if(action==='drill-start'){startDrill();return true;}
  if(action==='drill-next'){nextDrill();return true;}
  if(action==='drill-star'){
    if(drillState?.phase==='question'&&!drillState.starUsed){drillState.starUsed=true;drillState.starActive=true;el.disabled=true;el.innerHTML=icon('star')+' Đã chọn Ngôi sao';}
    return true;
  }
  if(action==='drill-reset'){drillState=null;render();return true;}
  if(action==='drill-exit'){
    if(window.confirm('Kết thúc lượt hiện tại? Kết quả chưa hoàn thành sẽ không được lưu.')){drillState=null;render();}
    return true;
  }
  if(action==='drill-speak'){
    if(!readStore('voiceEnabled',true)){toast('Đọc câu hỏi đang tắt trong cài đặt.');return true;}
    const q=currentDrill();
    if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined'){toast('Trình duyệt chưa hỗ trợ đọc thành tiếng.');return true;}
    const text=q.question+(q.clues?' '+q.clues.filter((_,i)=>i<Math.min(4,1+Math.floor((q.seconds-Math.max(0,Math.ceil((drillState.deadline-Date.now())/1000)))/10))).join(' '):'');
    window.speechSynthesis.cancel();
    const voice=new SpeechSynthesisUtterance(text);voice.lang='vi-VN';window.speechSynthesis.speak(voice);return true;
  }
  return false;
}
function handleDrillSubmit(e){
  if(e.target.id!=='drill-answer-form'&&e.target.id!=='drill-keyword-form')return false;
  e.preventDefault();
  const answer=new FormData(e.target).get('answer');
  if(!String(answer??'').trim())return true;
  if(e.target.id==='drill-keyword-form')submitDrillKeyword(answer);
  else submitDrill(answer);
  return true;
}
