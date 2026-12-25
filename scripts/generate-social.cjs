/* Bài tập định lượng với dữ kiện giả định, phục vụ liên hệ kinh tế và xã hội. */
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(__dirname,'../content/generated');
const fmt=n=>Number(n.toFixed(3)).toLocaleString('vi-VN',{maximumFractionDigits:3});
const banks={econ:JSON.parse(fs.readFileSync(path.join(dir,'econ.json'))),soc:JSON.parse(fs.readFileSync(path.join(dir,'soc.json')))};
function add(s,t,q,a,ex,u=''){
  const unit=u?' '+u:'',d=Math.max(1,Math.abs(a)*.1);
  const opts=[a+d,a-d,a+2*d,a+3*d].map(x=>fmt(x)+unit);
  banks[s].push([t,q+' Làm tròn đến 3 chữ số thập phân nếu cần.',fmt(a)+unit,...opts.slice(0,3),ex,'Bài luyện tham số','']);
}
for(let i=0;i<50;i++){
  const a=100+10*i,b=2+i%9,c=3+i%7,d=20+i;
  const e=(t,q,v,x,u='')=>add('econ',t,q,v,x,u);
  e('Lãi kép','Gửi '+a+' triệu đồng với lãi kép '+b+'%/năm trong 3 năm, nhập lãi hằng năm. Tổng tiền cuối kỳ là bao nhiêu?',a*(1+b/100)**3,'A = P(1 + r)³.','triệu đồng');
  e('Sức mua','Lương danh nghĩa tăng '+b+'%, mức giá chung tăng '+c+'%. Mức thay đổi lương thực xấp xỉ bao nhiêu phần trăm theo công thức chính xác?',100*((1+b/100)/(1+c/100)-1),'Tốc độ tăng thực = (1 + tăng danh nghĩa)/(1 + lạm phát) − 1.','%');
  e('Chỉ số sản lượng','Sản lượng năm gốc là '+a+', năm sau là '+(a+d)+'. Chỉ số sản lượng năm sau với năm gốc = 100 là bao nhiêu?',100*(a+d)/a,'Chỉ số = sản lượng kỳ sau / kỳ gốc × 100.');
  e('Co giãn cầu','Giá tăng 10% và lượng cầu giảm '+b+'% so với ban đầu. Độ co giãn của cầu theo giá tính theo phần trăm ban đầu là bao nhiêu?',-b/10,'Độ co giãn = % thay đổi lượng cầu / % thay đổi giá.');
  e('Chi phí cận biên','Chi phí sản xuất '+a+' sản phẩm là '+(a*10)+' nghìn đồng, '+(a+1)+' sản phẩm là '+(a*10+b)+' nghìn đồng. Chi phí tăng thêm của sản phẩm cuối là bao nhiêu?',b,'Lấy chi phí mới trừ chi phí cũ.','nghìn đồng');
  e('Doanh thu tăng thêm','Bán '+a+' sản phẩm thu '+(a*20)+' nghìn đồng, bán thêm 1 sản phẩm thu tổng '+(a*20+c)+' nghìn đồng. Doanh thu tăng thêm là bao nhiêu?',c,'Lấy doanh thu mới trừ doanh thu cũ.','nghìn đồng');
  e('Điểm hòa vốn','Một cơ sở có chi phí cố định '+(a*10)+' nghìn đồng, chi phí biến đổi 2 nghìn đồng/sản phẩm, giá bán 7 nghìn đồng/sản phẩm. Cần bán bao nhiêu sản phẩm để hòa vốn?',a*2,'Số lượng hòa vốn = chi phí cố định / (giá bán − biến phí đơn vị).','sản phẩm');
  e('Tỉ suất lợi nhuận','Một cơ sở có doanh thu '+(a*10)+' triệu đồng, lợi nhuận '+(a*b/10)+' triệu đồng. Tỉ suất lợi nhuận trên doanh thu là bao nhiêu?',b,'Tỉ suất = lợi nhuận / doanh thu × 100.','%');
  e('Cán cân thương mại','Một nền kinh tế xuất khẩu '+(a+d)+' triệu USD, nhập khẩu '+a+' triệu USD. Cán cân thương mại bằng bao nhiêu?',d,'Cán cân thương mại = xuất khẩu − nhập khẩu.','triệu USD');
  e('GDP chi tiêu','Tiêu dùng '+a+', đầu tư '+b+', chi chính phủ '+c+', xuất khẩu '+d+' và nhập khẩu 10, cùng đơn vị. GDP theo chi tiêu bằng bao nhiêu?',a+b+c+d-10,'GDP = C + I + G + X − M.');
  e('GDP bình quân','GDP giả định là '+(a*100)+' triệu USD và dân số '+b+' triệu người. GDP bình quân đầu người bằng bao nhiêu?',a*100/b,'Chia GDP cho dân số cùng đơn vị.','USD/người');
  e('Tăng trưởng','GDP thực tăng từ '+a+' lên '+(a+b)+' tỉ đồng. Tốc độ tăng trưởng là bao nhiêu phần trăm?',100*b/a,'Tăng trưởng = (mới − cũ) / cũ × 100.','%');
  e('Năng suất lao động','Một nhóm '+b+' người làm được '+(a*b)+' sản phẩm trong một ngày. Năng suất bình quân mỗi người mỗi ngày là bao nhiêu?',a,'Năng suất bình quân = sản lượng / số người.','sản phẩm');
  e('Tỷ giá giả định','Tỷ giá giả định 1 đơn vị ngoại tệ = '+(d*1000)+' đồng. Đổi '+a+' đơn vị ngoại tệ được bao nhiêu đồng, chưa tính phí?',a*d*1000,'Nhân số ngoại tệ với tỷ giá.','đồng');
  e('Khấu hao','Một tài sản trị giá '+a+' triệu đồng giảm đều theo phương pháp đường thẳng về 0 sau '+b+' năm. Khấu hao mỗi năm bằng bao nhiêu?',a/b,'Khấu hao năm = giá trị ban đầu / số năm.','triệu đồng');
  e('Giá bình quân','Mua '+b+' sản phẩm giá '+a+' nghìn đồng mỗi chiếc và '+c+' sản phẩm giá '+(a+10)+' nghìn đồng mỗi chiếc. Giá bình quân là bao nhiêu?',(b*a+c*(a+10))/(b+c),'Giá bình quân = tổng chi phí / tổng số sản phẩm.','nghìn đồng');
  e('Ngân sách','Một ngân sách có thu '+(a+b)+' và chi '+a+' đơn vị. Số thặng dư bằng bao nhiêu?',b,'Thặng dư = thu − chi.');
  e('Tỉ lệ tiết kiệm','Thu nhập là '+a+' triệu đồng, tiêu dùng '+(a-b)+' triệu đồng. Nếu không có khoản khác, tỉ lệ tiết kiệm là bao nhiêu?',100*b/a,'Tiết kiệm = thu nhập − tiêu dùng, rồi chia thu nhập.','%');
  e('Giá sau thuế giả định','Một món hàng giá '+a+' nghìn đồng trước thuế, thuế giả định '+b+'%. Giá sau thuế bằng bao nhiêu?',a*(1+b/100),'Giá sau thuế = giá trước thuế × (1 + thuế suất).','nghìn đồng');
  e('Lãi thực hiện','Vốn '+a+' triệu đồng tăng lên '+(a+b)+' triệu đồng. Tỉ suất sinh lời chưa tính phí là bao nhiêu?',100*b/a,'Tỉ suất sinh lời = phần tăng / vốn ban đầu × 100.','%');
  e('Chi phí bình quân','Tổng chi phí gồm '+a+' nghìn đồng cố định và '+(b*c)+' nghìn đồng biến đổi cho '+b+' sản phẩm. Chi phí bình quân là bao nhiêu?',(a+b*c)/b,'Chi phí bình quân = (định phí + biến phí) / số lượng.','nghìn đồng');
  const s=(t,q,v,x,u='')=>add('soc',t,q,v,x,u);
  s('Di cư thuần','Một địa phương có '+(a*10)+' người đến và '+(b*10)+' người đi trong năm. Di cư thuần bằng bao nhiêu?',(a-b)*10,'Di cư thuần = số đến − số đi.','người');
  s('Tăng tự nhiên','Trong năm có '+(a*10)+' trẻ sinh và '+(b*10)+' người mất. Tăng tự nhiên bằng bao nhiêu?',(a-b)*10,'Tăng tự nhiên = số sinh − số tử.','người');
  s('Biến động dân số','Đầu năm có '+(a*1000)+' dân, tăng tự nhiên '+(b*100)+' người và di cư thuần '+c*10+' người. Cuối năm có bao nhiêu dân?',a*1000+b*100+c*10,'Cộng tăng tự nhiên và di cư thuần vào dân số đầu năm.','người');
  s('Tỉ lệ phụ thuộc','Một nơi có '+(a*10)+' người trong tuổi lao động và '+(b*a)+' người ngoài tuổi lao động. Tỉ số phụ thuộc là bao nhiêu người trên 100 người trong tuổi lao động?',10*b,'Tỉ số phụ thuộc = ngoài tuổi lao động / trong tuổi lao động × 100.');
  s('Bao phủ dịch vụ','Trong '+(a*100)+' hộ có '+(a*b)+' hộ dùng một dịch vụ. Tỉ lệ bao phủ là bao nhiêu?',b,'Tỉ lệ = số hộ được bao phủ / tổng số hộ × 100.','%');
  s('Mẫu khảo sát','Khảo sát '+(a*10)+' người, có '+(b*a)+' người chọn phương án A. Tỉ lệ chọn A là bao nhiêu?',10*b,'Tỉ lệ trong mẫu = số chọn A / cỡ mẫu × 100.','%');
  s('Lớp học','Một trường giả định có '+(a*b)+' học sinh chia đều vào '+b+' lớp. Trung bình mỗi lớp có bao nhiêu học sinh?',a,'Lấy tổng số học sinh chia số lớp.','học sinh');
  s('Tỉ lệ giáo viên','Có '+(a*b)+' học sinh và '+b+' giáo viên. Bình quân có bao nhiêu học sinh trên một giáo viên?',a,'Chia số học sinh cho số giáo viên.','học sinh');
  s('Tỉ lệ đi học','Một nhóm có '+(a*100)+' trẻ trong độ tuổi, '+(a*b)+' trẻ đi học. Tỉ lệ đi học là bao nhiêu?',b,'Tỉ lệ = số đi học / tổng số trong nhóm × 100.','%');
  s('Cơ cấu tuổi','Trong '+(a*100)+' dân có '+(a*c)+' người thuộc một nhóm tuổi. Tỉ trọng nhóm tuổi đó là bao nhiêu?',c,'Tỉ trọng = số người trong nhóm / tổng số × 100.','%');
  s('Chỗ ở','Một khu có '+(a*b)+' cư dân sống trong '+b+' hộ. Số người bình quân mỗi hộ là bao nhiêu?',a,'Số người bình quân = dân số / số hộ.','người/hộ');
  s('Mật độ','Một khu giả định rộng '+b+' km² và có '+(a*b*100)+' dân. Mật độ dân số là bao nhiêu?',a*100,'Mật độ = dân số / diện tích.','người/km²');
  s('Đô thị hóa','Một vùng có '+(a*1000)+' dân, trong đó '+(a*b*10)+' dân đô thị. Tỉ lệ dân đô thị là bao nhiêu?',b,'Tỉ lệ đô thị = dân đô thị / tổng dân × 100.','%');
  s('Khả năng phục vụ','Một cơ sở phục vụ '+(a*b)+' lượt trong '+b+' ngày với số lượt bằng nhau. Mỗi ngày phục vụ bao nhiêu lượt?',a,'Chia tổng số lượt cho số ngày.','lượt');
  s('Phân bổ ngân sách','Một quỹ giả định có '+a+' triệu đồng chia đều cho '+b+' đơn vị. Mỗi đơn vị nhận bao nhiêu?',a/b,'Chia tổng quỹ cho số đơn vị.','triệu đồng');
  s('Tỉ lệ hoàn thành','Một chương trình có '+(a*100)+' người tham gia, '+(a*b)+' người hoàn thành. Tỉ lệ hoàn thành là bao nhiêu?',b,'Chia số hoàn thành cho số tham gia rồi nhân 100.','%');
  s('Chênh lệch tiếp cận','Nhóm A có tỉ lệ tiếp cận '+(50+b)+'%, nhóm B '+(50-c)+'%. Chênh lệch là bao nhiêu điểm phần trăm?',b+c,'Lấy hai tỉ lệ trừ nhau theo đơn vị điểm phần trăm.','điểm phần trăm');
  s('Khảo sát nhiều nhóm','Có '+a+' người nhóm A và '+b+' người nhóm B, không trùng nhau. Tổng số người là bao nhiêu?',a+b,'Cộng số người của hai nhóm.','người');
  s('Tỉ lệ phản hồi','Gửi '+(a*100)+' phiếu, nhận lại '+(a*b)+' phiếu. Tỉ lệ phản hồi là bao nhiêu?',b,'Tỉ lệ phản hồi = số phiếu nhận / số phiếu gửi × 100.','%');
  s('Phân bố nguồn lực','Có '+(a*b)+' suất hỗ trợ chia đều cho '+b+' địa bàn. Mỗi địa bàn nhận bao nhiêu suất?',a,'Chia tổng số suất cho số địa bàn.','suất');
  s('Thời gian tiếp cận','Một tuyến đi '+(a*b)+' km với vận tốc trung bình '+b+' km/h. Thời gian đi là bao nhiêu?',a,'Thời gian = quãng đường / vận tốc.','giờ');
  s('Tăng số người tham gia','Năm trước có '+a+' người tham gia, năm sau có '+(a+b)+' người. Mức tăng là bao nhiêu phần trăm?',100*b/a,'Mức tăng = chênh lệch / số ban đầu × 100.','%');
  s('Mức sử dụng','Một cơ sở có '+(a*100)+' chỗ, hiện dùng '+(a*b)+' chỗ. Tỉ lệ sử dụng là bao nhiêu?',b,'Tỉ lệ sử dụng = số chỗ đang dùng / tổng số chỗ × 100.','%');
  s('Bình quân hộ','Một khu có '+(a*b*100)+' người và '+(b*100)+' hộ. Bình quân mỗi hộ có bao nhiêu người?',a,'Chia dân số cho số hộ.','người/hộ');
  s('Phân nhóm tuổi','Một nhóm có '+(a*b)+' người, chia đều thành '+b+' nhóm tuổi giả định. Mỗi nhóm có bao nhiêu người?',a,'Chia tổng số người cho số nhóm.','người');
  s('Tỉ lệ bao phủ tăng','Tỉ lệ tiếp cận tăng từ '+(50-c)+'% lên '+(50+b)+'%. Mức tăng là bao nhiêu điểm phần trăm?',b+c,'Lấy tỉ lệ sau trừ tỉ lệ trước.','điểm phần trăm');
  s('Trợ giúp bình quân','Quỹ hỗ trợ giả định có '+(a*b)+' nghìn đồng chia đều cho '+b+' người. Mỗi người nhận bao nhiêu?',a,'Chia tổng quỹ cho số người.','nghìn đồng');
}
for(const [s,r] of Object.entries(banks))fs.writeFileSync(path.join(dir,s+'.json'),JSON.stringify(r),'utf8');

