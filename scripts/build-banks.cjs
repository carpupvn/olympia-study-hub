/* Xây ngân hàng tĩnh từ dữ liệu đã lưu trong dự án. */
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8').replace(/^\uFEFF/,''));
const subjects=['history','geo','lit','art','econ','soc','math','science','english','news'];
const banks=Object.fromEntries(subjects.map(s=>[s,[]]));
const seen=Object.fromEntries(subjects.map(s=>[s,new Set()]));
const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
function add(s,r) {
  const [topic,q,a,...rest]=r;
  if(!topic||!q||!a||rest.length<4)return;
  const choices=[a,...rest.slice(0,3)].map(String);
  if(new Set(choices.map(norm)).size!==4||seen[s].has(norm(q)))return;
  seen[s].add(norm(q));banks[s].push(r);
}
function hash(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
const hashCache=new Map(); function cached(s){if(!hashCache.has(s))hashCache.set(s,hash(s));return hashCache.get(s);} function order(a,key){const k=cached(key);return a.map(x=>[x,(cached(String(x))^k)>>>0]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);}
function distract(pool,answer,key,exclude=[]) {
  const skip=new Set([answer,...exclude].map(norm));
  return order([...new Set(pool.filter(Boolean))],key).filter(x=>!skip.has(norm(x))).slice(0,3);
}
for(const s of subjects) {
  const file='content/generated/'+s+'.json';
  if(fs.existsSync(path.join(root,file)))read(file).forEach(r=>add(s,r));
}
const hfile=path.join(root,'content','banks','history-001.json');
if(fs.existsSync(hfile))read('content/banks/history-001.json').rows.forEach(r=>add('history',[...r,'DeepSeek, biên tập','']));
const c=read('content/facts/countries.json');
const regionNames={Africa:'Châu Phi',Asia:'Châu Á',Europe:'Châu Âu',Oceania:'Châu Đại Dương',Americas:'Châu Mỹ',Antarctic:'Nam Cực'};
const subNames={'Northern Africa':'Bắc Phi','Eastern Africa':'Đông Phi','Middle Africa':'Trung Phi','Southern Africa':'Nam Phi','Western Africa':'Tây Phi','Eastern Asia':'Đông Á','South-Eastern Asia':'Đông Nam Á','Southern Asia':'Nam Á','Central Asia':'Trung Á','Western Asia':'Tây Á','Eastern Europe':'Đông Âu','Northern Europe':'Bắc Âu','Southern Europe':'Nam Âu','Western Europe':'Tây Âu','Caribbean':'Caribe','Central America':'Trung Mỹ','Northern America':'Bắc Mỹ','South America':'Nam Mỹ','Melanesia':'Melanesia','Micronesia':'Micronesia','Polynesia':'Polynesia','Australia and New Zealand':'Australia và New Zealand'};
const rn=new Intl.DisplayNames(['vi'],{type:'region'}),ln=new Intl.DisplayNames(['vi'],{type:'language'}),cn=new Intl.DisplayNames(['vi'],{type:'currency'});
function safeName(d,k,f){try{return d.of(k)||f;}catch{return f;}}
const data=c.map(x=>({...x,n:safeName(rn,x.cca2,x.name.common),r:regionNames[x.region],sub:subNames[x.subregion],
  caps:x.capital||[],cur:Object.keys(x.currencies||{}),lang:Object.keys(x.languages||{})}));
const byCode=new Map(data.map(x=>[x.cca3,x]));
const caps=data.filter(x=>x.caps.length===1);
const capPool=caps.map(x=>x.caps[0]),names=data.map(x=>x.n);
const curLabel=k=>safeName(cn,k,k)+' ('+k+')';
const curPool=[...new Set(data.flatMap(x=>x.cur))].map(curLabel);
const langLabel=k=>safeName(ln,k,k);
const langPool=[...new Set(data.flatMap(x=>x.lang))].map(langLabel);
const geoSource='World Countries · ODbL',geoUrl='https://github.com/mledoze/countries';
function geo(topic,q,a,pool,ex,exclude=[]) {
  const d=distract(pool,a,q,exclude);
  if(d.length===3)add('geo',[topic,q,a,...d,ex,geoSource,geoUrl]);
}
for(const x of data) {
  if(x.caps.length===1 && caps.filter(y=>norm(y.caps[0])===norm(x.caps[0])).length===1){
    const cap=x.caps[0];
    geo('Thủ đô','Thủ đô của '+x.n+' là thành phố nào?',cap,capPool,'Thủ đô được ghi cho '+x.n+' là '+cap+'.');
    geo('Thủ đô','Thành phố '+cap+' là thủ đô của nước nào?',x.n,names,cap+' là thủ đô của '+x.n+'.');
  }
  if(x.r)geo('Khu vực địa lý','Theo phân vùng của bộ dữ liệu, '+x.n+' thuộc châu lục nào?',x.r,Object.values(regionNames),'Bộ dữ liệu xếp '+x.n+' vào '+x.r+'.');
  if(x.sub && x.r)geo('Tiểu vùng','Theo phân vùng của bộ dữ liệu, '+x.n+' nằm ở tiểu vùng nào?',x.sub,Object.values(subNames),'Tiểu vùng được ghi là '+x.sub+'.');
  if(x.cur.length){
    const a=curLabel(x.cur[0]);
    geo('Tiền tệ','Đơn vị tiền tệ nào được ghi cho '+x.n+'?',a,curPool,'Bộ dữ liệu ghi '+a+' cho '+x.n+'.',x.cur.map(curLabel));
  }
  if(x.lang.length){
    const a=langLabel(x.lang[0]);
    geo('Ngôn ngữ','Ngôn ngữ nào có trong danh sách ngôn ngữ của '+x.n+'?',a,langPool,'Danh sách ngôn ngữ của '+x.n+' có '+a+'.',x.lang.map(langLabel));
  }
  const neighbors=(x.borders||[]).map(k=>byCode.get(k)).filter(Boolean);
  if(neighbors.length){
    const a=neighbors[0].n;
    geo('Biên giới','Nước nào có chung biên giới trên bộ với '+x.n+'?',a,names,'Theo bộ dữ liệu, '+x.n+' và '+a+' có biên giới trên bộ.',[x.n,...neighbors.map(y=>y.n)]);
  }
  const same=data.find(y=>y.cca2!==x.cca2&&y.r===x.r&&y.sub===x.sub);
  if(same && x.r)geo('Liên hệ khu vực','Nước nào cùng tiểu vùng '+x.sub+' với '+x.n+'?',same.n,names,'Cả hai nước được xếp vào '+x.sub+'.',data.filter(y=>y.sub===x.sub||y.cca2===x.cca2).map(y=>y.n));
  const shared=data.find(y=>y.cca2!==x.cca2&&y.cur.some(k=>x.cur.includes(k)));
  if(shared){
    const overlapping=data.filter(y=>y.cur.some(k=>x.cur.includes(k))).map(y=>y.n);
    geo('Liên hệ tiền tệ','Nước nào trong các lựa chọn dùng chung một đơn vị tiền tệ với '+x.n+'?',shared.n,names,
      'Hai nước cùng có '+curLabel(shared.cur.find(k=>x.cur.includes(k)))+' trong danh sách tiền tệ.',[...overlapping,x.n,shared.n].filter(y=>y!==shared.n));
  }
}
function displayAuthor(s){const parts=s.split(', ');return parts.length===2?parts[1]+' '+parts[0]:s;}
function catalog(subject,items,kind,source,url,max) {
  const grouped=new Map(),byTitle=new Map();
  for(const x of items){
    const k=norm(x.title);
    if(!byTitle.has(k))byTitle.set(k,new Set());
    byTitle.get(k).add(norm(x.author));
  }
  const clean=items.filter(x=>byTitle.get(norm(x.title)).size===1);
  const unique=new Map();
  for(const x of clean){
    const k=norm(x.title)+'|'+norm(x.author);
    if(!unique.has(k))unique.set(k,x);
  }
  const ranked=[...unique.values()].sort((a,b)=>hash(a.title)-hash(b.title));
  const chosen=[];
  for(const x of ranked){
    const k=norm(x.author),n=grouped.get(k)||0;
    if(n>=max)continue;
    grouped.set(k,n+1);chosen.push(x);
  }
  const authors=[...new Set(chosen.map(x=>x.author))],titles=chosen.map(x=>x.title);
  for(const x of chosen){
    const a=subject==='lit'?displayAuthor(x.author):x.author;
    const allAuthors=authors.map(y=>subject==='lit'?displayAuthor(y):y);
    const q=subject==='lit'?'Theo danh mục Gutenberg, ai là tác giả của «'+x.title+'»?':
      'Theo danh mục The Met, ai là tác giả của tác phẩm «'+x.title+'»?';
    const d=distract(allAuthors,a,q);
    if(d.length===3)add(subject,[kind,q,a,...d,'Danh mục ghi '+a+' là tác giả của «'+x.title+'».',source,url+x.id]);
  }
  const groups=new Map();
  for(const x of chosen){const k=norm(x.author);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x);}
  const pairs=[];
  for(const group of groups.values())for(let i=0;i<group.length;i++)for(let j=i+1;j<group.length;j++){
    const x=group[i],y=group[j];
    if(x.title.length<=65&&y.title.length<=65)pairs.push([x,y]);
  }
  pairs.sort((a,b)=>hash(a[0].title+'|'+a[1].title)-hash(b[0].title+'|'+b[1].title));
  for(const [x,y] of pairs){
    if(banks[subject].length>=1500)break;
    const a=subject==='lit'?displayAuthor(x.author):x.author;
    const q='Theo '+(subject==='lit'?'Gutenberg':'The Met')+', ai được ghi là tác giả của cả «'+x.title+'» và «'+y.title+'»?';
    const d=distract(authors.map(y=>subject==='lit'?displayAuthor(y):y),a,q);
    if(d.length===3)add(subject,[kind,q,a,...d,'Cả hai nhan đề được danh mục gắn với '+a+'.',source,url+x.id]);
  }
  for(const x of chosen){
    const a=x.title, author=subject==='lit'?displayAuthor(x.author):x.author;
    const q='Theo '+(subject==='lit'?'danh mục Gutenberg':'danh mục The Met')+', nhan đề nào gắn với '+author+'?';
    /* Mỗi câu cần khác nhau và chỉ có một đáp án của tác giả trong các lựa chọn. */
    const key=q+' (tác phẩm '+x.id+')';
    const d=distract(chosen.filter(y=>norm(y.author)!==norm(x.author)).map(y=>y.title),a,key);
    if(d.length===3){
      const question='Trong danh sách sau, nhan đề nào gắn với '+author+'?';
      /* Phân nhóm theo tác giả, tránh lặp câu hỏi khi có nhiều tác phẩm. */
      add(subject,[kind,question,a,...d,'Danh mục ghi «'+a+'» gắn với '+author+'.',source,url+x.id]);
    }
  }
}
catalog('lit',read('content/facts/books.json').map(x=>({...x,author:x.author})),
  'Tác giả và tác phẩm','Project Gutenberg','https://www.gutenberg.org/ebooks/',15);
const arts=read('content/facts/art.json').filter(x=>!x.artist.includes('|')&&x.title.length<=75)
  .map(x=>({...x,author:x.artist,title:x.title.split('|').pop()}))
  .filter(x=>!/^untitled\b|^study (for|of)\b/i.test(x.title));
catalog('art',arts,'Mỹ thuật thế giới','The Metropolitan Museum of Art','https://www.metmuseum.org/art/collection/search/',18);
const manual=path.join(root,'content','banks','curated.json');
if(fs.existsSync(manual))for(const [s,rows] of Object.entries(read('content/banks/curated.json')))rows.forEach(r=>add(s,r));
const timeline=path.join(root,'scripts','history-timeline.cjs');
if(fs.existsSync(timeline))require(timeline).populate((r)=>add('history',r));
require('./history-context.cjs').populate(r=>add('history',r));
require('./english-context.cjs').populate(add);
require('./subject-context.cjs').populate(add);
require('./news-context.cjs').populate(add);
fs.mkdirSync(path.join(root,'banks'),{recursive:true});
for(const s of subjects)fs.writeFileSync(path.join(root,'banks',s+'.js'),'registerBank('+JSON.stringify(s)+','+JSON.stringify(banks[s])+');\n','utf8');
const counts=Object.fromEntries(subjects.map(s=>[s,banks[s].length]));
fs.writeFileSync(path.join(root,'bank-index.js'),'const BANK_COUNTS = '+JSON.stringify(counts)+';\n','utf8');
console.log(counts);

