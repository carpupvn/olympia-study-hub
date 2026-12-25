const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({});
const run=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['data.js','notes.js','study-notes.js','study-notes-extra.js','bank-index.js','bank-loader.js'])run(f);
for(const subject of Object.keys(vm.runInContext('BANK_COUNTS',ctx)))run('banks/'+subject+'.js');
const {SUBJECTS,QUESTIONS,NOTES,STUDY_NOTES}=vm.runInContext('({SUBJECTS,QUESTIONS,NOTES,STUDY_NOTES})',ctx);
const out=path.join(root,'materials');
fs.mkdirSync(out,{recursive:true});
const cell=s=>'"'+String(s??'').replace(/"/g,'""')+'"';
const rows=[['Môn','Chủ đề','Câu hỏi','A','B','C','D','Đáp án','Giải thích','Nguồn']];
for(const q of QUESTIONS)rows.push([SUBJECTS.find(s=>s.id===q.subject).name,q.topic,q.question,...q.options,String.fromCharCode(65+q.answer),q.explanation,q.url||'']);
fs.writeFileSync(path.join(out,'question-bank.csv'),'\uFEFF'+rows.map(r=>r.map(cell).join(',')).join('\r\n')+'\r\n','utf8');
for(const s of SUBJECTS){
  const lines=['# '+s.name,'','## Trọng tâm ôn tập','',...s.guide.map(g=>'- '+g),'','## Tư liệu theo chủ đề',''];
  const notes=STUDY_NOTES.filter(n=>n[1]===s.id);
  for(const n of notes){
    lines.push('### '+n[2],'',n[3],'','Ví dụ: '+n[4],'','Câu hỏi tự kiểm tra: '+n[5],'','Gợi ý: '+n[6],'');
    if(n[8])lines.push('Nguồn tham khảo: '+n[8],'');
  }
  if(!notes.length)for(const n of NOTES[s.id]||[])lines.push('### '+n[0],'',n[1],'');
  lines.push('## Câu hỏi mẫu','');
  const examples=QUESTIONS.filter(q=>q.subject===s.id&&!q.id.startsWith('bank-')).slice(0,12);
  examples.forEach((q,i)=>{
    lines.push('### '+(i+1)+'. '+q.topic,'',q.question,'',...q.options.map((o,j)=>String.fromCharCode(65+j)+'. '+o),'','**Đáp án:** '+String.fromCharCode(65+q.answer),'',q.explanation,'');
    if(q.url)lines.push('Nguồn: '+q.url,'');
  });
  fs.writeFileSync(path.join(out,s.id+'.md'),lines.join('\n'),'utf8');
}
console.log('Đã xuất '+QUESTIONS.length+' câu và '+SUBJECTS.length+' tài liệu.');
