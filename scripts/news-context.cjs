const fs=require('node:fs'),path=require('node:path');
const sources={
  cop:['Liên Hợp Quốc','https://www.un.org/en/desa/cop31-ends-without-climate-pact-as-un-chief-warns-there-is-no-ambiguity-in-science'],
  water:['Liên Hợp Quốc','https://www.un.org/sustainabledevelopment/blog/2026/12/closing-press-release-2026-un-water-conference/'],
  nasa:['NASA','https://www.nasa.gov/mission/artemis-ii/'],
  fifa:['FIFA','https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/spain-argentina-final-report-highlights'],
  ioc:['IOC','https://www.olympics.com/ioc/news/the-countdown-towards-milano-cortina-2026-begins'],
  who:['WHO','https://www.who.int/news-room/events/detail/2026/05/18/default-calendar/health-and-climate-change-at-the-79th-world-health-assembly']
};
function populate(add){
  const text=fs.readFileSync(path.resolve(__dirname,'../content/banks/news-context.txt'),'utf8').replace(/^\uFEFF/,'');
  for(const line of text.trim().split(/\r?\n/)){
    const [topic,q,a,b,c,d,ex,key]=line.split('|');
    if(!sources[key])throw Error('Thiếu nguồn: '+line);
    add('news',[topic,q,a,b,c,d,ex,...sources[key]]);
  }
}
module.exports={populate};
