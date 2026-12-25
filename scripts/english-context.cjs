const fs=require('node:fs'),path=require('node:path');
function populate(add){
  const text=fs.readFileSync(path.resolve(__dirname,'../content/banks/english-context.txt'),'utf8').replace(/^\uFEFF/,'');
  for(const line of text.trim().split(/\r?\n/)){
    const row=line.split('|');
    if(row.length!==7)throw Error('Câu tiếng Anh không hợp lệ: '+line);
    const [topic,question,correct,b,c,d,explanation]=row;
    add('english',[topic,question,correct,b,c,d,explanation,'Biên soạn luyện tập','https://learnenglish.britishcouncil.org/']);
  }
}
module.exports={populate};
