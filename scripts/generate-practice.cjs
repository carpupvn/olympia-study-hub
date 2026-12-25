/* Câu luyện có tham số. Mỗi mẫu kiểm tra một phép tính hoặc cấu trúc cụ thể. */
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const out={math:[],science:[],english:[],econ:[],soc:[]};
const fmt=n=>Number(n.toFixed(3)).toLocaleString('vi-VN',{maximumFractionDigits:3});
function row(subject,topic,q,answer,wrong,ex,source='Bài luyện tham số',url='') {
  const a=String(answer), opts=[...new Set(wrong.map(String))].filter(x=>x!==a);
  if(opts.length<3)throw Error('Thiếu phương án: '+q);
  out[subject].push([topic,q,a,...opts.slice(0,3),ex,source,url]);
}
function num(subject,topic,q,a,ex,unit='') {
  const u=unit?' '+unit:'';
  const d=Math.max(1,Math.abs(a)*.1);
  const vals=[a+d,a-d,a+2*d,a+3*d].map(n=>fmt(n)+u);
  row(subject,topic,q,fmt(a)+u,vals,ex);
}
function frac(a,b) {
  const gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);
  const g=gcd(a,b);return (a/g)+'/'+(b/g);
}
for(let i=0;i<40;i++){
  const a=12+3*i,b=4+i,c=2+i%9,n=5+i;
  const m=(t,q,v,e,u='')=>num('math',t,q,v,e,u);
  m('Phần trăm','Tính '+c+'% của '+a+'.',a*c/100,a+' × '+c+'/100 = '+fmt(a*c/100)+'.');
  m('Tăng phần trăm','Giá trị '+a+' tăng '+c+'%. Giá trị mới là bao nhiêu?',a*(1+c/100),'Nhân giá trị ban đầu với 1 + '+c+'/100.');
  m('Giảm phần trăm','Giá trị '+a+' giảm '+c+'%. Giá trị mới là bao nhiêu?',a*(1-c/100),'Nhân giá trị ban đầu với 1 − '+c+'/100.');
  m('Tỉ lệ','Chia '+(a*c+b*c)+' theo tỉ lệ '+a+':'+b+'. Phần thứ nhất bằng bao nhiêu?',a*c,'Tổng số phần là '+(a+b)+', mỗi phần bằng '+c+'.');
  m('Trung bình','Trung bình cộng của '+a+', '+(a+b)+' và '+(a+2*b)+' là bao nhiêu?',a+b,'Cộng ba số rồi chia cho 3.');
  m('Cấp số cộng','Cấp số cộng có số đầu '+a+' và công sai '+c+'. Số hạng thứ '+n+' là gì?',a+(n-1)*c,'uₙ = u₁ + (n − 1)d.');
  m('Tổng cấp số cộng','Tổng '+n+' số đầu của cấp số cộng có u₁ = '+a+', d = '+c+' bằng bao nhiêu?',n*(2*a+(n-1)*c)/2,'Sₙ = n[2u₁ + (n − 1)d]/2.');
  m('Cấp số nhân','Cấp số nhân có u₁ = '+a+', công bội 2. Số hạng thứ '+(2+i%6)+' bằng bao nhiêu?',a*2**(1+i%6),'uₙ = u₁ × 2ⁿ⁻¹.');
  m('Phương trình','Giải '+b+'x + '+c+' = '+(b*a+c)+'. x bằng bao nhiêu?',a,'Trừ '+c+' rồi chia cho '+b+'.');
  m('Phương trình bậc hai','Phương trình x² − '+(a+b)+'x + '+(a*b)+' = 0 có tổng hai nghiệm bằng bao nhiêu?',a+b,'Theo hệ thức Viète, tổng hai nghiệm bằng '+(a+b)+'.');
  m('Phương trình bậc hai','Phương trình x² − '+(a+b)+'x + '+(a*b)+' = 0 có tích hai nghiệm bằng bao nhiêu?',a*b,'Theo hệ thức Viète, tích hai nghiệm bằng '+(a*b)+'.');
  m('Hình chữ nhật','Hình chữ nhật dài '+a+' cm, rộng '+b+' cm. Diện tích bằng bao nhiêu?',a*b,'Diện tích bằng dài nhân rộng.','cm²');
  m('Hình chữ nhật','Hình chữ nhật dài '+a+' cm, rộng '+b+' cm. Chu vi bằng bao nhiêu?',2*(a+b),'Chu vi bằng 2 × (dài + rộng).','cm');
  m('Tam giác','Tam giác có đáy '+a+' cm, chiều cao ứng với đáy '+b+' cm. Diện tích bằng bao nhiêu?',a*b/2,'Diện tích bằng đáy × chiều cao / 2.','cm²');
  m('Hình hộp','Hình hộp chữ nhật có ba kích thước '+a+', '+b+', '+c+' cm. Thể tích bằng bao nhiêu?',a*b*c,'Thể tích bằng tích ba kích thước.','cm³');
  m('Hình tròn','Hình tròn bán kính '+b+' cm có diện tích bao nhiêu? Lấy π ≈ 3,14.',3.14*b*b,'S = 3,14 × r².','cm²');
  m('Đường tròn','Đường tròn bán kính '+b+' cm có chu vi bao nhiêu? Lấy π ≈ 3,14.',2*3.14*b,'C = 2 × 3,14 × r.','cm');
  m('Chuyển động','Xe đi đều '+a+' km/h trong '+b+' giờ. Quãng đường bằng bao nhiêu?',a*b,'s = v × t.','km');
  m('Chuyển động','Một xe đi '+(a*b)+' km trong '+b+' giờ. Vận tốc trung bình bằng bao nhiêu?',a,'Vận tốc trung bình bằng quãng đường chia thời gian.','km/h');
  m('Năng suất','Một máy làm đều '+b+' sản phẩm mỗi giờ. Để làm '+(b*a)+' sản phẩm cần bao nhiêu giờ?',a,'Thời gian bằng số sản phẩm chia năng suất.','giờ');
  m('Hàm số','Cho f(x) = '+b+'x − '+c+'. Tính f('+a+').',b*a-c,'Thay x vào hàm rồi thực hiện phép tính.');
  m('Hệ số góc','Đường thẳng đi qua (0; '+c+') và (2; '+(c+2*b)+'). Hệ số góc bằng bao nhiêu?',b,'Hệ số góc bằng độ tăng tung độ chia độ tăng hoành độ.');
  m('Tập hợp','Hai nhóm có '+a+' và '+b+' người, trùng '+c+' người. Hợp hai nhóm có bao nhiêu người?',a+b-c,'Cộng số người hai nhóm rồi trừ phần giao.');
  m('Tổ hợp','Chọn 2 người từ nhóm '+n+' người. Có bao nhiêu cặp khác nhau?',n*(n-1)/2,'Số cách chọn là n(n − 1)/2.');
  m('Thể tích lập phương','Hình lập phương cạnh '+b+' cm có thể tích bao nhiêu?',b**3,'Thể tích bằng cạnh lập phương.','cm³');
  m('Diện tích toàn phần','Hình lập phương cạnh '+b+' cm có diện tích toàn phần bao nhiêu?',6*b*b,'Có 6 mặt vuông, mỗi mặt có diện tích r² với r là cạnh.','cm²');
  const red=b,blue=c+1,total=red+blue;
  row('math','Xác suất','Hộp có '+red+' bi đỏ và '+blue+' bi xanh. Lấy ngẫu nhiên 1 bi. Xác suất lấy bi đỏ là bao nhiêu?',frac(red,total),
    [frac(blue,total),frac(1,total),frac(red,total+1),frac(blue,total+1)],'Số kết quả thuận lợi chia tổng số bi, bằng '+frac(red,total)+'.');
}
for(let i=0;i<50;i++){
  const a=5+i,b=2+i%9,c=3+i%7;
  const p=(t,q,v,e,u='')=>num('science',t,q,v,e,u);
  p('Chuyển động','Một vật đi đều '+a+' m/s trong '+b+' s. Quãng đường bằng bao nhiêu?',a*b,'s = v × t.','m');
  p('Chuyển động','Một vật đi '+(a*b)+' m trong '+b+' s. Tốc độ trung bình bằng bao nhiêu?',a,'v = s/t.','m/s');
  p('Gia tốc','Vận tốc tăng đều từ 0 lên '+(a*b)+' m/s trong '+b+' s. Gia tốc bằng bao nhiêu?',a,'a = Δv/Δt.','m/s²');
  p('Định luật II Newton','Vật khối lượng '+a+' kg có gia tốc '+b+' m/s². Hợp lực có độ lớn bao nhiêu?',a*b,'F = m × a.','N');
  p('Động năng','Vật '+a+' kg chuyển động với tốc độ '+b+' m/s. Động năng bằng bao nhiêu?',a*b*b/2,'Wđ = mv²/2.','J');
  p('Thế năng','Vật '+a+' kg ở độ cao '+b+' m so với mốc. Lấy g = 10 m/s². Thế năng bằng bao nhiêu?',a*b*10,'Wt = mgh.','J');
  p('Công cơ học','Lực không đổi '+a+' N cùng hướng chuyển động trên '+b+' m. Công bằng bao nhiêu?',a*b,'A = F × s khi lực cùng hướng chuyển động.','J');
  p('Công suất','Máy thực hiện '+(a*b)+' J trong '+b+' s. Công suất trung bình bằng bao nhiêu?',a,'P = A/t.','W');
  p('Định luật Ohm','Điện trở '+a+' Ω có dòng điện '+b+' A. Hiệu điện thế bằng bao nhiêu?',a*b,'U = I × R.','V');
  p('Định luật Ohm','Hiệu điện thế '+(a*b)+' V đặt lên điện trở '+b+' Ω. Cường độ dòng điện bằng bao nhiêu?',a,'I = U/R.','A');
  p('Công suất điện','Thiết bị dùng hiệu điện thế '+a+' V và dòng điện '+b+' A. Công suất bằng bao nhiêu?',a*b,'P = U × I trong trường hợp dòng điện một chiều.','W');
  p('Mạch nối tiếp','Hai điện trở '+a+' Ω và '+b+' Ω mắc nối tiếp. Điện trở tương đương bằng bao nhiêu?',a+b,'R tương đương bằng tổng các điện trở.','Ω');
  p('Nhiệt lượng','Đun '+a+' kg nước tăng '+b+'°C, lấy c = 4200 J/(kg·°C). Nhiệt lượng cần bằng bao nhiêu?',a*b*4200,'Q = mcΔT.','J');
  p('Khối lượng riêng','Mẫu chất có khối lượng '+(a*b)+' g và thể tích '+b+' cm³. Khối lượng riêng bằng bao nhiêu?',a,'ρ = m/V.','g/cm³');
  p('Số mol','Có '+(18*a)+' g nước, khối lượng mol 18 g/mol. Số mol bằng bao nhiêu?',a,'n = m/M.','mol');
  p('Nồng độ mol','Dung dịch có '+b+' mol chất tan trong '+b+' lít. Nồng độ mol bằng bao nhiêu?',1,'C = n/V = 1 mol/lít.','mol/lít');
  /* Nồng độ được thay bằng thể tích 1 lít để mỗi câu có dữ kiện riêng. */
  out.science.pop();
  p('Nồng độ mol','Dung dịch có '+a+' mol chất tan trong '+b+' lít. Nồng độ mol bằng bao nhiêu? Làm tròn đến 3 chữ số thập phân.',a/b,'C = n/V, với V tính bằng lít.','mol/lít');
  p('Nồng độ phần trăm','Dung dịch có '+a+' g chất tan và '+b+' g nước. Nồng độ phần trăm theo khối lượng bằng bao nhiêu? Làm tròn 3 chữ số thập phân.',100*a/(a+b),'C% = m chất tan / m dung dịch × 100.','%');
  p('Tần số','Dao động thực hiện '+(a*b)+' chu kỳ trong '+b+' s. Tần số bằng bao nhiêu?',a,'f = số chu kỳ / thời gian.','Hz');
  p('Bước sóng','Sóng có tần số '+b+' Hz và tốc độ '+(a*b)+' m/s. Bước sóng bằng bao nhiêu?',a,'λ = v/f.','m');
  p('Thiên văn','Ánh sáng đi khoảng 300.000 km mỗi giây. Trong '+b+' giây, ánh sáng đi khoảng bao nhiêu km?',300000*b,'Quãng đường bằng tốc độ nhân thời gian.','km');
  p('Di truyền Mendel','Với phép lai Aa × Aa, giả sử trội hoàn toàn và có '+(4*a)+' con theo kỳ vọng, số con mang kiểu hình lặn kỳ vọng là bao nhiêu?',a,'Tỉ lệ kiểu hình lặn kỳ vọng là 1/4.');
  p('Sinh thái học','Một quần thể có '+(a*b)+' cá thể trên '+b+' ha. Mật độ trung bình bằng bao nhiêu?',a,'Mật độ bằng số cá thể chia diện tích.','cá thể/ha');
}
const verbs=[
['go','went','gone','goes','going','to school'],['write','wrote','written','writes','writing','a letter'],
['take','took','taken','takes','taking','a photo'],['make','made','made','makes','making','a plan'],
['see','saw','seen','sees','seeing','a bird'],['eat','ate','eaten','eats','eating','an apple'],
['drink','drank','drunk','drinks','drinking','water'],['speak','spoke','spoken','speaks','speaking','English'],
['give','gave','given','gives','giving','a gift'],['choose','chose','chosen','chooses','choosing','a book'],
['break','broke','broken','breaks','breaking','a glass'],['drive','drove','driven','drives','driving','a car'],
['forget','forgot','forgotten','forgets','forgetting','a name'],['find','found','found','finds','finding','a key'],
['build','built','built','builds','building','a bridge'],['send','sent','sent','sends','sending','a message'],
['speak','spoke','spoken','speaks','speaking','to a teacher'],['teach','taught','taught','teaches','teaching','a lesson'],
['think','thought','thought','thinks','thinking','about a problem'],['catch','caught','caught','catches','catching','a ball'],
['buy','bought','bought','buys','buying','a ticket'],['bring','brought','brought','brings','bringing','a notebook'],
['keep','kept','kept','keeps','keeping','a diary'],['sleep','slept','slept','sleeps','sleeping','well'],
['sing','sang','sung','sings','singing','a song'],['swim','swam','swum','swims','swimming','in the pool'],
['begin','began','begun','begins','beginning','a project'],['fly','flew','flown','flies','flying','to Hanoi'],
['know','knew','known','knows','knowing','the answer'],['wear','wore','worn','wears','wearing','a coat'],
['grow','grew','grown','grows','growing','vegetables'],['draw','drew','drawn','draws','drawing','a map'],
['fall','fell','fallen','falls','falling','asleep'],['speak','spoke','spoken','speaks','speaking','to a friend'],
['ride','rode','ridden','rides','riding','a bicycle'],['hide','hid','hidden','hides','hiding','a letter'],
['shake','shook','shaken','shakes','shaking','a bottle'],['steal','stole','stolen','steals','stealing','a bicycle'],
['throw','threw','thrown','throws','throwing','a ball'],['blow','blew','blown','blows','blowing','a whistle'],
['forget','forgot','forgotten','forgets','forgetting','an appointment'],['leave','left','left','leaves','leaving','the room'],
['feel','felt','felt','feels','feeling','tired'],['hold','held','held','holds','holding','a meeting'],
['meet','met','met','meets','meeting','a friend'],['lose','lost','lost','loses','losing','a wallet'],
['pay','paid','paid','pays','paying','a bill'],['stand','stood','stood','stands','standing','outside'],
['sit','sat','sat','sits','sitting','near the window'],['run','ran','run','runs','running','in the park']
];
const patterns=[
 ['Hiện tại đơn','Every day, she ___ {o}.',3,'Chủ ngữ she dùng động từ ngôi thứ ba số ít.'],
 ['Hiện tại đơn','Every day, they ___ {o}.',0,'Chủ ngữ they dùng động từ nguyên mẫu ở hiện tại đơn.'],
 ['Quá khứ đơn','Yesterday, she ___ {o}.',1,'Yesterday đặt hành động ở quá khứ đơn.'],
 ['Quá khứ đơn','Last week, they ___ {o}.',1,'Last week là dấu hiệu của quá khứ đơn.'],
 ['Hiện tại hoàn thành','She has already ___ {o}.',2,'Sau has dùng quá khứ phân từ.'],
 ['Hiện tại hoàn thành','They have already ___ {o}.',2,'Sau have dùng quá khứ phân từ.'],
 ['Quá khứ hoàn thành','By then, she had ___ {o}.',2,'Sau had dùng quá khứ phân từ.'],
 ['Quá khứ hoàn thành','Before that day, they had ___ {o}.',2,'Had + quá khứ phân từ diễn tả hành động xảy ra trước.'],
 ['Tương lai hoàn thành','By tomorrow, she will have ___ {o}.',2,'Sau will have dùng quá khứ phân từ.'],
 ['Tương lai hoàn thành','By next week, they will have ___ {o}.',2,'Cấu trúc tương lai hoàn thành là will have + quá khứ phân từ.'],
 ['Động từ khuyết thiếu','She can ___ {o}.',0,'Sau can dùng động từ nguyên mẫu không to.'],
 ['Động từ khuyết thiếu','They should ___ {o}.',0,'Sau should dùng động từ nguyên mẫu không to.'],
 ['Động từ khuyết thiếu','She must ___ {o}.',0,'Sau must dùng động từ nguyên mẫu không to.'],
 ['Động từ khuyết thiếu','They might ___ {o}.',0,'Sau might dùng động từ nguyên mẫu không to.'],
 ['Hiện tại tiếp diễn','Right now, she is ___ {o}.',4,'Hiện tại tiếp diễn dùng is + V-ing với she.'],
 ['Hiện tại tiếp diễn','At the moment, they are ___ {o}.',4,'Hiện tại tiếp diễn dùng are + V-ing với they.'],
 ['Quá khứ tiếp diễn','At that moment, she was ___ {o}.',4,'Quá khứ tiếp diễn dùng was + V-ing với she.'],
 ['Quá khứ tiếp diễn','At that moment, they were ___ {o}.',4,'Quá khứ tiếp diễn dùng were + V-ing với they.'],
 ['Động từ nguyên mẫu','She decided to ___ {o}.',0,'Sau decide to dùng động từ nguyên mẫu.'],
 ['Động từ nguyên mẫu','They plan to ___ {o}.',0,'Sau plan to dùng động từ nguyên mẫu.']
];
for(const v of verbs)for(const [topic,pat,idx,ex] of patterns){
  const q=pat.replace('{o}',v[5]),correct=v[idx];
  row('english',topic,q,correct,[...v.slice(0,5).filter(x=>x!==correct),'to '+v[0],'will '+v[0]],ex);
}
/* Các bài toán kinh tế và xã hội có dữ kiện giả định, tránh gán số liệu cho thực tế. */
for(let i=0;i<50;i++){
  const a=100+10*i,b=2+i%9,c=3+i%7;
  const e=(t,q,v,ex,u='')=>num('econ',t,q,v,ex,u);
  e('Lãi đơn','Gửi '+a+' triệu đồng, lãi đơn '+b+'%/năm trong 2 năm. Tiền lãi là bao nhiêu?',a*b*2/100,'Lãi đơn = vốn × lãi suất × thời gian.','triệu đồng');
  e('Doanh thu','Bán '+a+' sản phẩm với giá '+b+' nghìn đồng mỗi sản phẩm. Doanh thu là bao nhiêu?',a*b,'Doanh thu = số lượng × đơn giá.','nghìn đồng');
  e('Lợi nhuận','Doanh thu '+a+' triệu đồng, tổng chi phí '+(a-b)+' triệu đồng. Lợi nhuận là bao nhiêu?',b,'Lợi nhuận = doanh thu − chi phí.','triệu đồng');
  e('Chi phí bình quân','Sản xuất '+b+' sản phẩm với tổng chi phí '+(a*b)+' nghìn đồng. Chi phí bình quân là bao nhiêu?',a,'Chi phí bình quân = tổng chi phí / sản lượng.','nghìn đồng');
  e('Chỉ số giá','Giỏ hàng năm gốc giá '+a+' nghìn đồng, năm sau giá '+(a+b)+' nghìn đồng. Chỉ số giá năm sau là bao nhiêu nếu năm gốc = 100?',100*(a+b)/a,'Chỉ số giá = giá năm sau / giá năm gốc × 100.');
  e('Tỉ suất tăng','Doanh thu tăng từ '+a+' lên '+(a+b)+' triệu đồng. Mức tăng là bao nhiêu phần trăm?',100*b/a,'Tỉ lệ tăng = (mới − cũ) / cũ × 100.','%');
  e('Chiết khấu','Một đơn hàng giá '+a+' nghìn đồng được giảm '+b+'%. Số tiền phải trả là bao nhiêu?',a*(1-b/100),'Tiền trả = giá gốc × (1 − tỉ lệ giảm).','nghìn đồng');
  e('Năng suất','Một nhóm làm '+(a*b)+' sản phẩm trong '+b+' giờ. Bình quân mỗi giờ làm bao nhiêu?',a,'Năng suất = sản lượng / thời gian.','sản phẩm');
  e('Ngân sách','Một gia đình có thu nhập '+a+' đơn vị và dành '+b+'% để tiết kiệm. Số tiền tiết kiệm là bao nhiêu đơn vị?',a*b/100,'Tiết kiệm = thu nhập × tỉ lệ tiết kiệm.');
  e('Cân đối','Một quỹ có '+a+' đơn vị, chi '+(a-c)+' đơn vị. Số dư là bao nhiêu?',c,'Số dư bằng số tiền ban đầu trừ số đã chi.');
  const soc=(t,q,v,ex,u='')=>num('soc',t,q,v,ex,u);
  soc('Mật độ dân số','Một huyện giả định có '+(a*b*1000)+' người trên '+b+' km². Mật độ dân số là bao nhiêu?',a*1000,'Mật độ = dân số / diện tích.','người/km²');
  soc('Tỉ lệ dân số','Một địa phương có '+(a*1000)+' dân, trong đó '+(b*a*10)+' người ở đô thị. Tỉ lệ dân đô thị là bao nhiêu?',b,'Tỉ lệ = dân số đô thị / tổng dân số × 100.','%');
  soc('Tỷ suất sinh','Dân số trung bình là '+(a*1000)+' người, có '+(a*c)+' trẻ sinh sống trong năm. Tỷ suất sinh thô là bao nhiêu?',c,'Tỷ suất sinh thô = số sinh / dân số trung bình × 1.000.','‰');
  soc('Tỷ suất tử','Dân số trung bình là '+(a*1000)+' người, có '+(a*b)+' người chết trong năm. Tỷ suất tử thô là bao nhiêu?',b,'Tỷ suất tử thô = số tử / dân số trung bình × 1.000.','‰');
  soc('Biến động dân số','Dân số đầu năm '+(a*1000)+' người, sinh '+(b*100)+' và mất '+(c*100)+' người, không có di cư. Dân số cuối năm là bao nhiêu?',a*1000+b*100-c*100,'Cộng số sinh và trừ số tử vào dân số đầu năm.','người');
  soc('Tỉ lệ tham gia','Trong '+(a*10)+' học sinh có '+(b*a/10*10)+' học sinh tham gia một hoạt động. Tỉ lệ tham gia là bao nhiêu phần trăm?',10*b,'Lấy số tham gia chia tổng số rồi nhân 100.','%');
}
fs.mkdirSync(path.join(root,'content','generated'),{recursive:true});
for(const [s,rows] of Object.entries(out))fs.writeFileSync(path.join(root,'content','generated',s+'.json'),JSON.stringify(rows),'utf8');
console.log(Object.fromEntries(Object.entries(out).map(([s,r])=>[s,r.length])));

