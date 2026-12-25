/* Các mốc có năm xác định. Câu liên hệ được tính từ chính những mốc này. */
const VN='https://baotanglichsu.vn/vi/Articles/4011/viet-nam-tu-the-ky-1-djen-the-ky-10';
const MOD='https://baotanglichsu.vn/vi/Articles/4052/cuoc-djau-tranh-gianh-djoc-lap-cua-dan-toc-viet-nam-1858-1945';
const UN='https://www.un.org/en/about-us/history-of-the-un';
const groups=[
 ['Việt Nam thời đầu',VN,[
  [40,'Khởi nghĩa Hai Bà Trưng'],[248,'Khởi nghĩa Bà Triệu'],[544,'Lý Nam Đế lập nước Vạn Xuân'],
  [602,'Nhà Tùy đánh bại Lý Phật Tử'],[905,'Khúc Thừa Dụ giành quyền tự chủ'],[931,'Dương Đình Nghệ giành lại quyền tự chủ'],
  [938,'Chiến thắng Bạch Đằng của Ngô Quyền'],[968,'Đinh Bộ Lĩnh lập nước Đại Cồ Việt'],[970,'Đinh Tiên Hoàng đặt niên hiệu Thái Bình'],
  [980,'Lê Hoàn lên ngôi'],[1009,'Lý Công Uẩn lên ngôi'],[1010,'Dời đô ra Thăng Long']
 ]],
 ['Việt Nam thời trung đại',VN,[
  [1054,'Nhà Lý đổi quốc hiệu thành Đại Việt'],[1070,'Dựng Văn Miếu thời Lý'],[1076,'Lập Quốc Tử Giám theo niên đại thường dùng'],
  [1225,'Nhà Trần bắt đầu cai trị'],[1258,'Kháng chiến chống Mông Cổ lần thứ nhất của nhà Trần'],
  [1285,'Kháng chiến chống Nguyên lần thứ hai'],[1288,'Chiến thắng Bạch Đằng thời Trần'],
  [1306,'Huyền Trân kết hôn với vua Chăm Pa Chế Mân'],[1400,'Hồ Quý Ly lên ngôi'],
  [1418,'Khởi nghĩa Lam Sơn bắt đầu'],[1428,'Lê Lợi lên ngôi hoàng đế'],[1460,'Lê Thánh Tông lên ngôi']
 ]],
 ['Việt Nam thế kỷ XVI–XIX',MOD,[
  [1471,'Lê Thánh Tông mở rộng lãnh thổ về phía nam'],[1497,'Thành lập hội Tao Đàn theo niên đại thường dùng'],
  [1527,'Mạc Đăng Dung lập nhà Mạc'],[1533,'Lê Trang Tông lên ngôi'],[1592,'Quân Trịnh chiếm lại Thăng Long từ nhà Mạc'],
  [1627,'Xung đột Trịnh – Nguyễn bùng nổ'],[1672,'Trịnh và Nguyễn ngừng giao tranh'],[1771,'Phong trào Tây Sơn bùng nổ'],
  [1786,'Nguyễn Huệ tiến ra Thăng Long lần đầu'],[1788,'Nguyễn Huệ lên ngôi hoàng đế'],[1789,'Chiến thắng Ngọc Hồi – Đống Đa'],
  [1802,'Gia Long lên ngôi và lập triều Nguyễn'],[1804,'Nhà Nguyễn chính thức sử dụng quốc hiệu Việt Nam']
 ]],
 ['Việt Nam 1858–1945',MOD,[
  [1858,'Liên quân Pháp – Tây Ban Nha tấn công Đà Nẵng'],[1862,'Ký Hiệp ước Nhâm Tuất'],[1874,'Ký Hiệp ước Giáp Tuất'],
  [1884,'Ký Hiệp ước Patenôtre'],[1885,'Phong trào Cần Vương bắt đầu'],[1905,'Phong trào Đông Du bắt đầu'],
  [1907,'Đông Kinh Nghĩa Thục thành lập'],[1911,'Nguyễn Tất Thành ra đi tìm đường cứu nước'],
  [1920,'Nguyễn Ái Quốc dự Đại hội Tours'],[1925,'Hội Việt Nam Cách mạng Thanh niên thành lập'],
  [1930,'Đảng Cộng sản Việt Nam thành lập'],[1941,'Mặt trận Việt Minh thành lập'],[1945,'Tuyên ngôn Độc lập được đọc tại Ba Đình']
 ]],
 ['Việt Nam từ 1945', 'https://baotanglichsu.vn/vi/Articles/1555/35673/hoat-djong-trung-bay.html',[
  [1946,'Tổng tuyển cử đầu tiên bầu Quốc hội Việt Nam'],[1954,'Ký kết Hiệp định Genève về Đông Dương'],
  [1973,'Ký Hiệp định Paris về Việt Nam'],[1975,'Thống nhất lãnh thổ sau sự kiện 30 tháng 4'],
  [1976,'Việt Nam thống nhất về mặt nhà nước'],[1986,'Đại hội VI đề ra đường lối Đổi mới'],
  [1995,'Việt Nam gia nhập ASEAN'],[1999,'Phố cổ Hội An và Mỹ Sơn được UNESCO ghi danh'],
  [2007,'Việt Nam gia nhập WTO'],[2010,'Hoàng thành Thăng Long được UNESCO ghi danh'],
  [2014,'Tràng An được UNESCO ghi danh'],[2025,'Quần thể Yên Tử – Vĩnh Nghiêm – Côn Sơn, Kiếp Bạc được UNESCO ghi danh']
 ]],
 ['Lịch sử khoa học', 'https://science.nasa.gov/',[
  [1543,'Copernicus xuất bản Bàn về sự vận hành của các thiên thể'],[1609,'Galileo thực hiện các quan sát thiên văn bằng kính thiên văn'],
  [1687,'Newton xuất bản Principia'],[1789,'Lavoisier xuất bản chuyên luận hóa học'],[1800,'Volta công bố pin điện'],
  [1831,'Faraday phát hiện cảm ứng điện từ'],[1859,'Darwin xuất bản Nguồn gốc các loài'],
  [1869,'Mendeleev trình bày bảng tuần hoàn'],[1895,'Röntgen phát hiện tia X'],
  [1897,'Thomson công bố nghiên cứu xác định electron'],[1905,'Einstein công bố các công trình năm kỳ diệu'],
  [1927,'Lemaître công bố mô hình vũ trụ giãn nở'],[1953,'Mô hình xoắn kép DNA được công bố'],
  [1969,'Apollo 11 đưa người đầu tiên đặt chân lên Mặt Trăng'],[2026,'Artemis II thực hiện chuyến bay có người quanh Mặt Trăng']
 ]],
 ['Lịch sử tổ chức quốc tế',UN,[
  [1864,'Ủy ban Chữ thập đỏ quốc tế tổ chức hội nghị dẫn tới Công ước Genève đầu tiên'],[1919,'Hội nghị hòa bình Paris khai mạc'],
  [1920,'Hội Quốc Liên bắt đầu hoạt động'],[1945,'Liên Hợp Quốc chính thức ra đời'],[1946,'Đại hội đồng Liên Hợp Quốc họp khóa đầu'],
  [1948,'Tuyên ngôn Quốc tế Nhân quyền được thông qua'],[1948,'Tổ chức Y tế Thế giới ra đời'],
  [1951,'Công ước về quy chế người tị nạn được thông qua'],[1957,'Cộng đồng Kinh tế châu Âu được thành lập theo Hiệp ước Roma'],
  [1960,'Đại hội đồng Liên Hợp Quốc thông qua tuyên bố về trao trả độc lập cho các nước thuộc địa'],
  [1972,'Hội nghị Liên Hợp Quốc về Môi trường con người tại Stockholm'],[1992,'Hội nghị Trái Đất tại Rio de Janeiro'],
  [1995,'Tổ chức Thương mại Thế giới bắt đầu hoạt động'],[2015,'Liên Hợp Quốc thông qua Chương trình nghị sự 2030'],
  [2016,'Thỏa thuận Paris về khí hậu có hiệu lực']
 ]],
 ['Lịch sử thế giới cận đại','https://www.metmuseum.org/toah/',[
  [1453,'Constantinople thất thủ trước Ottoman'],[1492,'Đoàn thám hiểm của Columbus đến vùng Caribe'],
  [1498,'Đoàn của Vasco da Gama đến Ấn Độ'],[1517,'Martin Luther công bố 95 luận đề'],
  [1521,'Đoàn thám hiểm Magellan đến Philippines'],[1519,'Đoàn Magellan khởi hành đi vòng quanh thế giới'],
  [1588,'Hạm đội Armada của Tây Ban Nha thất bại'],[1600,'Công ty Đông Ấn Anh thành lập'],
  [1602,'Công ty Đông Ấn Hà Lan thành lập'],[1648,'Hòa ước Westphalia được ký kết'],
  [1688,'Cách mạng Vinh quang ở Anh bắt đầu'],[1776,'Tuyên ngôn Độc lập Hoa Kỳ được thông qua'],
  [1789,'Cách mạng Pháp bắt đầu'],[1815,'Hội nghị Vienna kết thúc'],[1871,'Đế quốc Đức được tuyên bố thành lập']
 ]],
 ['Thế giới thế kỷ XX','https://www.un.org/en/about-us/history-of-the-un',[
  [1903,'Anh em Wright thực hiện chuyến bay có động cơ đầu tiên'],[1914,'Chiến tranh thế giới thứ nhất bắt đầu'],
  [1917,'Cách mạng Tháng Mười Nga'],[1918,'Chiến tranh thế giới thứ nhất kết thúc'],[1922,'Liên Xô được thành lập'],
  [1929,'Khủng hoảng kinh tế thế giới bắt đầu'],[1939,'Chiến tranh thế giới thứ hai bùng nổ ở châu Âu'],
  [1945,'Liên Hợp Quốc ra đời'],[1947,'Ấn Độ giành độc lập khỏi Anh'],[1949,'Nước Cộng hòa Nhân dân Trung Hoa thành lập'],
  [1957,'Sputnik 1 được phóng'],[1961,'Yuri Gagarin bay vào vũ trụ'],[1969,'Apollo 11 đổ bộ Mặt Trăng'],
  [1989,'Bức tường Berlin sụp đổ'],[1991,'Liên Xô giải thể']
 ]],
 ['Di sản và thế giới đương đại','https://whc.unesco.org/en/statesparties/vn/',[
  [1993,'Quần thể di tích Cố đô Huế được UNESCO ghi danh'],[1994,'Vịnh Hạ Long lần đầu được UNESCO ghi danh'],
  [1999,'Phố cổ Hội An được UNESCO ghi danh'],[2000,'Vịnh Hạ Long được ghi danh bổ sung tiêu chí địa chất'],
  [2003,'Phong Nha – Kẻ Bàng lần đầu được UNESCO ghi danh'],[2010,'Hoàng thành Thăng Long được UNESCO ghi danh'],
  [2011,'Thành nhà Hồ được UNESCO ghi danh'],[2014,'Tràng An được UNESCO ghi danh'],
  [2015,'Phong Nha – Kẻ Bàng được ghi danh bổ sung tiêu chí'],[2023,'Vịnh Hạ Long – Quần đảo Cát Bà được ghi danh mở rộng'],
  [2025,'Quần thể Yên Tử – Vĩnh Nghiêm – Côn Sơn, Kiếp Bạc được ghi danh'],[2025,'Vườn quốc gia Hin Nam No được ghi danh mở rộng cùng Phong Nha – Kẻ Bàng']
 ]]
];
function format(n){return n.toLocaleString('vi-VN');}
function numbers(a){return [a+1,a+5,a+10,a+2].map(n=>format(n)+' năm');}
function populate(add){
  const pending=[];
  for(const [topic,url,events] of groups){
    const source='Mốc biên soạn · nguồn đối chiếu';
    for(const [year,event] of events){
      const other=[year-10,year+10,year+20,year-20,year+1].filter(y=>y>0&&y!==year).slice(0,3);
      add([topic,'Sự kiện «'+event+'» diễn ra năm nào?',String(year),...other.map(String),
        'Mốc được dùng trong trục thời gian là năm '+year+'.',source,url]);
    }
    const sorted=events.slice().sort((a,b)=>a[0]-b[0]);
    for(let gap=1;gap<sorted.length;gap++)for(let i=0;i+gap<sorted.length;i++){
      const [a,x]=sorted[i],[b,y]=sorted[i+gap];
      if(a===b)continue;
      const n=b-a,opts=numbers(n);
      pending.push([gap,[topic,'Tính theo năm, «'+x+'» cách «'+y+'» bao nhiêu năm?',
        format(n)+' năm',...opts.slice(0,3),'Lấy '+b+' − '+a+' = '+n+' năm.',source,url]]);
    }
  }
  /* Ưu tiên các sự kiện gần nhau trong cùng giai đoạn. */
  pending.sort((a,b)=>a[0]-b[0]);
  for(const [,row] of pending)add(row);
}
module.exports={populate};
