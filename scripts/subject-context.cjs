const fs=require('node:fs'),path=require('node:path');
const sources={
  lit:'https://baotangvanhoc.vn/',
  art:'https://vnfam.vn/',
  geo:'https://education.nationalgeographic.org/resource/map/',
  econ:'https://openstax.org/details/books/principles-economics-3e',
  soc:'https://sdgs.un.org/goals',
  math:'https://www.khanacademy.org/math',
  science:'https://openstax.org/subjects/science'
};
function populate(add){
  const text=fs.readFileSync(path.resolve(__dirname,'../content/banks/subject-context.txt'),'utf8').replace(/^\uFEFF/,'');
  for(const line of text.trim().split(/\r?\n/)){
    const r=line.split('|');
    if(r.length!==8||!sources[r[0]])throw Error('Câu theo môn không hợp lệ: '+line);
    const [subject,topic,q,a,b,c,d,ex]=r;
    add(subject,[topic,q,a,b,c,d,ex,'Tài liệu đối chiếu',sources[subject]]);
  }
}
module.exports={populate};
