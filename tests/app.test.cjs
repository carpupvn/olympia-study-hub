const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
function environment() {
  const app={innerHTML:''};
  const storage=new Map();
  const sessionCookie=encodeURIComponent(JSON.stringify({issuedAt:Date.now(),expiresAt:Date.now()+30*24*60*60*1000,token:'a'.repeat(64)}));
  const sessionStorage=new Map();
  const rootElement={style:{},setAttribute(){},removeAttribute(){}};
  const document={documentElement:rootElement,cookie:'olympia_session='+sessionCookie,querySelector:s=>s==='#app'?app:null,addEventListener(){},querySelectorAll(){return [];}};
  const context=vm.createContext({document,location:{hash:''},window:{sessionStorage:{getItem:k=>sessionStorage.get(k)??null,setItem:(k,v)=>sessionStorage.set(k,v),removeItem:k=>sessionStorage.delete(k)},matchMedia(){return {matches:false,addEventListener(){}}},addEventListener(){},scrollTo(){},confirm(){return true;}},
    localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
    setInterval(){},setTimeout(){},clearTimeout(){},console,Date,Math});
  for(const f of ['config/auth.config.js','js/auth.js','js/guard.js','js/theme.js','data.js','notes.js','bank-index.js','bank-loader.js','study-notes.js','study-notes-extra.js','quick-notes.js','quick-study.js','round-data.js','round-practice.js','forecast.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
  return {run:code=>vm.runInContext(code,context),app,storage};
}
test('question bank has valid unique questions and notes',()=>{
  const e=environment();
  assert.equal(e.run('QUESTIONS.length'),80);
  assert.equal(e.run('new Set(QUESTIONS.map(q=>q.id)).size'),80);
  assert.equal(e.run('QUESTIONS.filter(q=>q.options.length!==4 || new Set(q.options).size!==4 || q.answer<0 || q.answer>3 || !q.explanation || !subject(q.subject)).length'),0);
  assert.equal(e.run('SUBJECTS.filter(s=>s.id!=="news"&&!NOTES[s.id]?.length).length'),0);
});
test('mock completes four rounds and saves results',()=>{
  const e=environment();
  e.run('page="mock";createMock("Bạn");');
  assert.equal(e.run('session.questions.length'),12);
  for(let i=0;i<12;i++){
    if(i%3===0)e.run('startRound()');
    if(i===9)e.run('session.starUsed=true;session.starActive=true');
    e.run('answerQuestion(session.questions[session.index].answer)');
    e.run('nextQuestion()');
  }
  assert.equal(e.run('session.phase'),'done');
  assert.equal(e.run('session.answers.length'),12);
  assert.equal(e.run('session.score'),340);
  assert.equal(e.run('historyLog.length'),1);
  assert.ok(e.storage.has('olympia-v1-history'));
});
test('practice records timeouts and supports reviewing wrong answers',()=>{
  const e=environment();
  e.run('createPractice("history");page="practice";session.deadline=Date.now()-1;updateClocks()');
  assert.equal(e.run('session.phase'),'feedback');
  assert.equal(e.run('session.answers[0].choice'),-1);
  e.run('finishSession();reviewFrom(session.answers)');
  assert.equal(e.run('session.mode'),'review');
  assert.equal(e.run('session.questions.length'),1);
});
test('flashcards render two faces and switch without replacing the card',()=>{
  const e=environment();
  const html=e.run('resetFlash();flashPage()');
  assert.match(html,/flash-front/);
  assert.match(html,/flash-back/);
  assert.match(html,/aria-pressed="false"/);
  assert.match(html,/id="flash-actions" hidden/);
  e.run(`
    const attributes={},classes=new Set();
    const card={
      classList:{toggle:(name,on)=>on?classes.add(name):classes.delete(name)},
      setAttribute:(name,value)=>attributes[name]=value
    };
    const actions={hidden:true},source={hidden:true};
    const originalQuery=document.querySelector;
    document.querySelector=s=>s==='#flash-card'?card:s==='#flash-actions'?actions:s==='#flash-source'?source:originalQuery(s);
    setFlashFace();
  `);
  assert.equal(e.run('classes.has("is-flipped") && attributes["aria-pressed"]==="true" && !actions.hidden'),true);
  e.run('setFlashFace()');
  assert.equal(e.run('!classes.has("is-flipped") && attributes["aria-pressed"]==="false" && actions.hidden'),true);
});
