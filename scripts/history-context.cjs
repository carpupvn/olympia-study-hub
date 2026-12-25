const fs=require('node:fs'),path=require('node:path');
const file=path.resolve(__dirname,'../content/banks/history-context.txt');
const sources={
  vn:'https://baotanglichsu.vn/vi/Articles/4047/trieu-ly-tran-1009-1400',
  museum:'https://baotanglichsu.vn/vi/',
  unesco:'https://whc.unesco.org/en/statesparties/vn/',
  world:'https://www.metmuseum.org/toah/',
  un:'https://www.un.org/en/about-us/history-of-the-un',
  science:'https://www.si.edu/'
};
function populate(add){
  const blocks=fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n\s*\r?\n/);
  let vietnam=true;
  for(const block of blocks){
    const [topic,...lines]=block.split(/\r?\n/);
    if(topic==='Văn minh cổ đại')vietnam=false;
    const rows=lines.map(line=>line.split('|'));
    if(rows.length!==4||rows.some(r=>r.length!==4))throw Error('Nhóm lịch sử không hợp lệ: '+topic);
    const source=topic==='Di sản Việt Nam'?'unesco':vietnam?'museum':
      topic==='Liên Hợp Quốc và hợp tác'?'un':topic==='Khoa học và vũ trụ'?'science':'world';
    const tail=['Nguồn đối chiếu',sources[source]];
    const year=y=>y.replace(/^c\./,'khoảng ');
    const rank=y=>y.includes('TCN')?-Number(y.match(/\d+/)[0]):Number(y.match(/\d+/)[0]);
    for(let i=0;i<4;i++){
      const [y,event,clue,meaning]=rows[i];
      const others=[1,2,3].map(k=>rows[(i+k)%4]);
      add([topic,'Sự kiện nào phù hợp với mô tả sau? '+clue+'.',event,...others.map(r=>r[1]),meaning+'.',...tail]);
      add([topic,'Ý nào nêu ý nghĩa hoặc hệ quả của sự kiện «'+event+'»?',meaning,...others.map(r=>r[3]),clue+'. '+meaning+'.',...tail]);
      add([topic,'Sự kiện «'+event+'» gắn với mốc thời gian nào?',year(y),...others.map(r=>year(r[0])),clue+'. Mốc thường dùng là '+year(y)+'.',...tail]);
    }
    const ordered=rows.slice().sort((a,b)=>rank(a[0])-rank(b[0]));
    for(const [word,idx] of [['sớm nhất',0],['muộn nhất',3]]){
      const answer=ordered[idx][1],wrong=rows.filter(r=>r[1]!==answer).map(r=>r[1]);
      add([topic,'Trong nhóm «'+topic+'», sự kiện nào diễn ra '+word+'?',answer,...wrong,
        'Theo thứ tự thời gian của nhóm, «'+answer+'» gắn với mốc '+year(ordered[idx][0])+'.',...tail]);
    }
  }
}
module.exports={populate};
