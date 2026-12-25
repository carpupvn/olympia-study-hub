/* Ngân hàng được tải theo môn khi cần. */
const BASE_COUNTS=Object.fromEntries(SUBJECTS.map(s=>[s.id,QUESTIONS.filter(q=>q.subject===s.id).length]));
const loadedBanks=new Set(),pendingBanks=new Map(),bankFailures=new Set();
const questionById=new Map(QUESTIONS.map(q=>[q.id,q]));
function registerBank(subject,rows) {
  if(loadedBanks.has(subject))return;
  rows.forEach((r,i)=>{
    const q=makeQuestion(subject,r[0],r[1],r[2],r.slice(3,6),r[6],i,{
      id:'bank-'+subject+'-'+i,source:r[7]||'',url:r[8]||''
    });
    QUESTIONS.push(q);questionById.set(q.id,q);
  });
  loadedBanks.add(subject);bankFailures.delete(subject);
}
function bankCount(subject){return (BASE_COUNTS[subject]||0)+(BANK_COUNTS[subject]||0);}
function ensureBank(subject) {
  if(subject==='all')return Promise.all(SUBJECTS.map(s=>ensureBank(s.id)));
  if(loadedBanks.has(subject)||!BANK_COUNTS[subject])return Promise.resolve();
  if(pendingBanks.has(subject))return pendingBanks.get(subject);
  bankFailures.delete(subject);
  const promise=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='./banks/'+subject+'.js';
    script.onload=()=>{
      pendingBanks.delete(subject);script.remove();
      if(loadedBanks.has(subject))resolve();
      else {bankFailures.add(subject);reject(Error('Ngân hàng chưa sẵn sàng'));}
    };
    script.onerror=()=>{
      pendingBanks.delete(subject);bankFailures.add(subject);script.remove();
      reject(Error('Không tải được ngân hàng'));
    };
    document.head.appendChild(script);
  });
  pendingBanks.set(subject,promise);return promise;
}
