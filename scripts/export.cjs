const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const context = vm.createContext({});
const source = ['data.js','notes.js'].map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n');
vm.runInContext(source+'\n;globalThis.exported={SUBJECTS,QUESTIONS,NOTES};',context);
const {SUBJECTS,QUESTIONS,NOTES}=context.exported;
const out=path.join(root,'materials');
fs.mkdirSync(out,{recursive:true});
const csvCell=s=>'"'+String(s??'').replace(/"/g,'""')+'"';
const rows=[['Môn','Chủ đề','Câu hỏi','A','B','C','D','Đáp án','Giải thích','Nguồn']];
for(const q of QUESTIONS) {
  rows.push([SUBJECTS.find(s=>s.id===q.subject).name,q.topic,q.question,...q.options,
    String.fromCharCode(65+q.answer),q.explanation,q.url||'']);
}
fs.writeFileSync(path.join(out,'question-bank.csv'),'\uFEFF'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')+'\r\n','utf8');
for(const s of SUBJECTS) {
  const questions=QUESTIONS.filter(q=>q.subject===s.id);
  const notes=NOTES[s.id]||questions.map(q=>[q.topic,q.explanation]);
  const lines=['# '+s.name,'','## Trọng tâm ôn tập','',...s.guide.map(g=>'- '+g),'','## Tóm tắt kiến thức',''];
  notes.forEach(n=>lines.push('### '+n[0],'',n[1],''));
  lines.push('## Câu hỏi tự luyện','');
  questions.forEach((q,i)=>{
    lines.push('### '+(i+1)+'. '+q.topic,'',q.question,'',
      ...q.options.map((o,j)=>String.fromCharCode(65+j)+'. '+o),'',
      '**Đáp án:** '+String.fromCharCode(65+q.answer),'',q.explanation,'');
    if(q.url)lines.push('Nguồn: ['+q.source+']('+q.url+')','');
  });
  fs.writeFileSync(path.join(out,s.id+'.md'),lines.join('\n'),'utf8');
}
console.log('Đã xuất '+QUESTIONS.length+' câu và '+SUBJECTS.length+' tài liệu vào materials/.');
