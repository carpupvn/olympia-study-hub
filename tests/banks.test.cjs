const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
function load(){
  const ctx=vm.createContext({});
  const run=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
  for(const f of ['data.js','notes.js','bank-index.js','bank-loader.js','study-notes.js','study-notes-extra.js','forecast.js'])run(f);
  for(const subject of Object.keys(vm.runInContext('BANK_COUNTS',ctx)))run('banks/'+subject+'.js');
  return {ctx,run:code=>vm.runInContext(code,ctx)};
}
test('all subject banks load with correct counts and unique IDs',()=>{
  const e=load();
  assert.equal(e.run('QUESTIONS.length'),e.run('SUBJECTS.reduce((n,s)=>n+bankCount(s.id),0)'));
  assert.equal(e.run('new Set(QUESTIONS.map(q=>q.id)).size'),e.run('QUESTIONS.length'));
  assert.equal(e.run('questionById.size'),e.run('QUESTIONS.length'));
  assert.equal(e.run('SUBJECTS.reduce((n,s)=>n+QUESTIONS.filter(q=>q.subject===s.id).length-new Set(QUESTIONS.filter(q=>q.subject===s.id).map(q=>q.question.trim().toLowerCase())).size,0)'),0);
  assert.equal(e.run('QUESTIONS.filter(q=>q.options.length!==4 || new Set(q.options).size!==4 || !q.options[q.answer] || !q.explanation).length'),0);
  assert.equal(e.run('SUBJECTS.filter(s=>s.id!=="news"&&bankCount(s.id)<1000).length'),0);
  assert.equal(e.run('["history","geo","lit","art","econ","soc"].filter(s=>bankCount(s)<1500).length'),0);
});
test('study notes have unique IDs, complete content and valid links',()=>{
  const e=load();
  assert.equal(e.run('new Set(STUDY_NOTES.map(n=>n[0])).size'),e.run('STUDY_NOTES.length'));
  assert.equal(e.run('STUDY_NOTES.filter(n=>!SUBJECTS.some(s=>s.id===n[1])||!n[3]||!n[4]||!n[5]||!n[6]||n[7].some(id=>!STUDY_NOTES.some(x=>x[0]===id))).length'),0);
});
test('all forecast packs resolve to valid questions',()=>{
  const e=load();
  assert.equal(e.run('FORECASTS.filter((_,i)=>forecastQuestions(i).length!==9||forecastQuestions(i).some(q=>!q||!q.options[q.answer])).length'),0);
});
