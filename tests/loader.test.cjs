const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
function setup(){
  let fail=true,attempts=0;
  const ctx=vm.createContext({document:{
    createElement:()=>({remove(){}}),
    head:{appendChild(script){
      attempts++;
      setImmediate(()=>{
        if(fail){fail=false;script.onerror();return;}
        const file=path.join(root,script.src);
        vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
        script.onload();
      });
    }}
  }});
  for(const f of ['data.js','bank-index.js','bank-loader.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
  return {run:code=>vm.runInContext(code,ctx),attempts:()=>attempts};
}
test('bank loading can retry after a failed request and shares pending requests',async()=>{
  const e=setup();
  const first=e.run('ensureBank("history")');
  assert.equal(first,e.run('ensureBank("history")'));
  await assert.rejects(first);
  assert.equal(e.run('bankFailures.has("history")'),true);
  await e.run('ensureBank("history")');
  assert.equal(e.attempts(),2);
  assert.equal(e.run('loadedBanks.has("history") && !bankFailures.has("history")'),true);
  assert.equal(e.run('QUESTIONS.filter(q=>q.subject==="history").length'),e.run('bankCount("history")'));
  await e.run('ensureBank("history")');
  assert.equal(e.attempts(),2);
});
