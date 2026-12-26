/* Thẻ kiến thức nhìn nhanh và chế độ tự nhớ. */
const QUICK_READING={
  history:'https://baotanglichsu.vn/vi/',
  geo:'https://education.nationalgeographic.org/',
  lit:'https://baotangvanhoc.vn/',
  art:'https://vnfam.vn/',
  econ:'https://openstax.org/details/books/principles-economics-3e',
  soc:'https://sdgs.un.org/goals',
  math:'https://www.khanacademy.org/math',
  science:'https://openstax.org/subjects/science',
  english:'https://learnenglish.britishcouncil.org/'
};
let studyView='quick',quickMode='scan',quickFilter='all',quickLimit=18,quickOrder=null,quickKnown=null;
const quickRevealed=new Set();
function quickKnownSet(){
  if(!quickKnown){
    const saved=readStore('quick-known',[]);
    quickKnown=new Set(Array.isArray(saved)?saved:[]);
  }
  return quickKnown;
}
function quickFactId(note,index){return note.id+'-'+index;}
function quickMatches(){
  const learned=quickKnownSet(),query=fold(studySearch).trim();
  let notes=QUICK_NOTES.filter(n=>(studySubject==='all'||n.subject===studySubject)&&
    (!query||fold(n.topic+' '+n.facts.flat().join(' ')).includes(query))&&
    n.facts.some((_,i)=>quickFilter==='all'||(quickFilter==='known')===learned.has(quickFactId(n,i))));
  if(quickOrder){
    const positions=new Map(quickOrder.map((id,i)=>[id,i]));
    return notes.sort((a,b)=>positions.get(a.id)-positions.get(b.id));
  }
  if(studySubject!=='all')return notes;
  const groups=SUBJECTS.map(s=>notes.filter(n=>n.subject===s.id));
  const result=[];
  for(let i=0;i<Math.max(0,...groups.map(g=>g.length));i++)
    for(const group of groups)if(group[i])result.push(group[i]);
  return result;
}
function quickProgress(){
  const total=QUICK_NOTES.reduce((n,c)=>n+c.facts.length,0);
  const learned=QUICK_NOTES.reduce((n,c)=>n+c.facts.filter((_,i)=>quickKnownSet().has(quickFactId(c,i))).length,0);
  return {total,learned};
}
function quickCountText(){
  const notes=quickMatches();
  return notes.length+' thẻ · '+notes.reduce((n,c)=>n+c.facts.filter((_,i)=>
    quickFilter==='all'||(quickFilter==='known')===quickKnownSet().has(quickFactId(c,i))).length,0)+' ý kiến thức';
}
function quickCards(){
  const notes=quickMatches(),learned=quickKnownSet();
  if(!notes.length)return '<div class="empty">Chưa tìm thấy thẻ phù hợp.</div>';
  const cards=notes.slice(0,quickLimit).map(n=>{
    const s=subject(n.subject);
    const rows=n.facts.map(([term,value],i)=>{
      const id=quickFactId(n,i),isKnown=learned.has(id),revealed=quickMode==='scan'||quickRevealed.has(id);
      if(quickFilter!=='all' && (quickFilter==='known')!==isKnown)return '';
      return '<div class="quick-fact"><div class="quick-fact-copy"><strong>'+escapeHTML(term)+'</strong>'+
        (revealed?'<span>'+escapeHTML(value)+'</span>':'<button class="quick-reveal" data-action="quick-reveal" data-key="'+id+'">Hiện kiến thức</button>')+
        '</div><button class="quick-check '+(isKnown?'is-known':'')+'" data-action="quick-known" data-key="'+id+'" aria-pressed="'+isKnown+'" aria-label="'+escapeHTML((isKnown?'Bỏ đánh dấu: ':'Đánh dấu đã nhớ: ')+term)+'">'+icon('check')+'</button></div>';
    }).join('');
    return '<article class="quick-note"><div class="quick-note-head"><span class="tag '+s.color+'">'+escapeHTML(s.name)+'</span>'+
      '<span class="quick-note-count">'+n.facts.filter((_,i)=>learned.has(quickFactId(n,i))).length+'/'+n.facts.length+' đã nhớ</span></div>'+
      '<h3>'+escapeHTML(n.topic)+'</h3><div class="quick-facts">'+rows+'</div></article>';
  }).join('');
  return cards+(notes.length>quickLimit?'<button class="btn btn-ghost quick-more" data-action="quick-more">Xem thêm thẻ</button>':'');
}
function quickToolbar(){
  const p=quickProgress();
  return '<div class="quick-progress"><div><strong>Tiến độ ghi nhớ</strong><span id="quick-progress-text">'+p.learned+' / '+p.total+' ý</span></div>'+
    '<div class="track"><span id="quick-progress-bar" style="width:'+Math.round(100*p.learned/Math.max(1,p.total))+'%"></span></div></div>'+
    '<div class="quick-controls"><div class="segmented" aria-label="Cách học">'+
      [['scan','Nhìn nhanh'],['recall','Tự nhớ']].map(([id,label])=>'<button data-action="quick-mode" data-id="'+id+'" aria-pressed="'+(quickMode===id)+'" class="'+(quickMode===id?'active':'')+'">'+label+'</button>').join('')+'</div>'+
    '<div class="segmented" aria-label="Lọc tiến độ">'+[['all','Tất cả'],['learning','Cần nhớ'],['known','Đã nhớ']].map(([id,label])=>'<button data-action="quick-filter" data-id="'+id+'" aria-pressed="'+(quickFilter===id)+'" class="'+(quickFilter===id?'active':'')+'">'+label+'</button>').join('')+'</div>'+
    '<button class="btn btn-ghost" data-action="quick-shuffle">'+icon('rotate')+' Trộn thẻ</button></div>';
}
function refreshQuick(){
  const cards=$('#study-cards'),count=$('#study-count'),progress=quickProgress();
  if(cards)cards.innerHTML=quickCards();
  if(count)count.textContent=quickCountText();
  const label=$('#quick-progress-text'),bar=$('#quick-progress-bar');
  if(label)label.textContent=progress.learned+' / '+progress.total+' ý';
  if(bar)bar.style.width=Math.round(100*progress.learned/Math.max(1,progress.total))+'%';
}
function handleQuickAction(el){
  const action=el.dataset.action,id=el.dataset.id,key=el.dataset.key;
  if(action==='study-view'){studyView=id;if(id==='quick'&&studySubject==='news')studySubject='all';quickLimit=18;render();return true;}
  if(action==='quick-mode'){quickMode=id;quickRevealed.clear();render();return true;}
  if(action==='quick-filter'){quickFilter=id;quickLimit=18;render();return true;}
  if(action==='quick-shuffle'){quickOrder=shuffle(QUICK_NOTES.map(n=>n.id));quickLimit=18;render();return true;}
  if(action==='quick-more'){quickLimit+=18;refreshQuick();return true;}
  if(action==='quick-reveal'){
    if(quickRevealed.has(key))quickRevealed.delete(key);else quickRevealed.add(key);
    refreshQuick();return true;
  }
  if(action==='quick-known'){
    const set=quickKnownSet();
    if(set.has(key))set.delete(key);else set.add(key);
    if(!writeStore('quick-known',[...set]))toast('Chưa lưu được tiến độ trên thiết bị.');
    refreshQuick();return true;
  }
  return false;
}
