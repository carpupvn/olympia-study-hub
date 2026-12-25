/* Bộ đề dự đoán độc lập cho Quý II, tuần 1. */
const FORECAST_EXTRA=[
  ['geo','Karst','Yếu tố nào góp phần tạo nhiều hang động ở Phong Nha – Kẻ Bàng?','Đá vôi bị hòa tan',['Băng hà hiện đại','Cát biển tích tụ','Núi lửa đang hoạt động'],'Nước chứa CO₂ hòa tan đá vôi, tạo địa hình karst.'],
  ['soc','Di sản','Theo UNESCO, Tràng An thuộc loại di sản thế giới nào?','Hỗn hợp văn hóa và thiên nhiên',['Chỉ văn hóa','Chỉ thiên nhiên','Di sản phi vật thể'],'Tràng An được ghi danh là di sản hỗn hợp năm 2014.','UNESCO','https://whc.unesco.org/en/list/1438/'],
  ['art','Di sản','Quần thể di tích Cố đô Huế được UNESCO ghi danh năm nào?','1993',['1999','2010','2014'],'Quần thể di tích Cố đô Huế được ghi danh năm 1993.','UNESCO','https://whc.unesco.org/en/list/678/'],
  ['history','Mốc lịch sử','Sự kiện nào diễn ra sớm nhất?','Dời đô ra Thăng Long',['Thành lập triều Nguyễn','Tuyên ngôn Độc lập 1945','Hiệp định Genève 1954'],'Việc dời đô diễn ra năm 1010.'],
  ['geo','Karst','Địa hình karst ở Tràng An thường gắn với loại đá nào?','Đá vôi',['Đá granit','Đá bazan','Đá phiến'],'Đá vôi hòa tan tạo nhiều dạng địa hình karst.'],
  ['geo','Phân vùng','Dakar nằm ở khu vực nào của châu Phi?','Tây Phi',['Bắc Phi','Đông Phi','Nam Phi'],'Dakar là thủ đô Senegal ở Tây Phi.'],
  ['news','COP31','Hội nghị khí hậu COP31 năm 2026 diễn ra tại thành phố nào?','Antalya',['Paris','Dubai','Glasgow'],'Liên Hợp Quốc ghi nhận COP31 diễn ra tại Antalya, Türkiye.','Liên Hợp Quốc','https://www.un.org/en/node/250808'],
  ['news','Hội nghị Nước','Hội nghị Nước Liên Hợp Quốc tháng 12/2026 được đồng tổ chức bởi UAE và nước nào?','Senegal',['Brazil','Nhật Bản','Canada'],'UAE và Senegal đồng tổ chức hội nghị tại Abu Dhabi.','Liên Hợp Quốc','https://www.un.org/sustainabledevelopment/blog/2026/12/closing-press-release-2026-un-water-conference/'],
  ['soc','Phát triển bền vững','SDG 6 của Liên Hợp Quốc tập trung vào lĩnh vực nào?','Nước sạch và vệ sinh',['Giáo dục chất lượng','Năng lượng sạch','Bình đẳng giới'],'SDG 6 hướng tới nước sạch và vệ sinh cho mọi người.','Liên Hợp Quốc','https://sdgs.un.org/goals/goal6'],
  ['econ','Ngoại thương','Khi giá trị xuất khẩu lớn hơn nhập khẩu, cán cân thương mại hàng hóa ở trạng thái nào?','Xuất siêu',['Nhập siêu','Cân bằng','Giảm phát'],'Xuất siêu xảy ra khi giá trị xuất khẩu lớn hơn nhập khẩu.'],
  ['soc','Dân số','Một nơi có 120.000 dân trên 300 km². Mật độ dân số là bao nhiêu?','400 người/km²',['40 người/km²','360 người/km²','600 người/km²'],'120.000 chia 300 bằng 400 người/km².'],
  ['econ','Chỉ số giá','Giỏ hàng giá 100 ở năm gốc và 108 ở năm sau. Chỉ số giá năm sau với năm gốc bằng 100 là bao nhiêu?','108',['8','100','208'],'Chỉ số giá = 108/100 × 100 = 108.'],
  ['math','Tỉ lệ','Một lớp có 40 học sinh, 60% tham gia câu lạc bộ. Có bao nhiêu học sinh tham gia?','24',['20','26','30'],'40 × 60/100 = 24.'],
  ['geo','Đô thị hóa','Chỉ số nào trực tiếp phản ánh tỷ trọng dân cư đô thị?','Tỉ lệ dân thành thị',['Mật độ sông ngòi','Biên độ nhiệt năm','Số giờ nắng'],'Tỉ lệ dân thành thị là dân số đô thị chia tổng dân số.'],
  ['soc','Dân số','Tăng tự nhiên của dân số bằng đại lượng nào?','Số sinh trừ số tử',['Số nhập cư trừ số xuất cư','Số sinh cộng số tử','Dân số chia diện tích'],'Gia tăng tự nhiên không bao gồm di cư.'],
  ['science','Ánh sáng','Ánh sáng từ Mặt Trăng đến Trái Đất gần đúng mất bao lâu nếu khoảng cách 384.000 km và tốc độ 300.000 km/s?','1,28 giây',['12,8 giây','0,128 giây','128 giây'],'Thời gian = quãng đường / tốc độ, gần 1,28 giây.'],
  ['science','Khí hậu','Khí nào đóng góp lớn vào hiệu ứng nhà kính do hoạt động của con người?','CO₂',['O₂','N₂','Ar'],'Carbon dioxide hấp thụ bức xạ hồng ngoại và góp phần làm ấm khí hậu.'],
  ['science','Điện học','Một điện trở 5 Ω có dòng điện 2 A chạy qua. Hiệu điện thế là bao nhiêu?','10 V',['2,5 V','7 V','20 V'],'Theo định luật Ohm, U = IR = 10 V.']
];
const FORECASTS=[
  {name:'Lịch sử và di sản',focus:'Lịch sử Việt Nam, địa lý và văn hóa',ids:['history-2','lit-4','@0','@3','@2','@1','history-1','@4','econ-4']},
  {name:'Việt Nam và thế giới 2026',focus:'Thời sự có nguồn và kiến thức nền liên quan',ids:['news-0','news-4','@5','@6','@16','@8','@7','@15','@9']},
  {name:'Xã hội và phát triển',focus:'Dân số, kinh tế, công dân và suy luận',ids:['@10','@11','soc-4','econ-2','@12','@13','soc-1','econ-0','@14']},
  {name:'Văn hóa và khoa học',focus:'Văn học, nghệ thuật, khoa học và tiếng Anh',ids:['lit-3','art-5','@17','history-5','science-1','english-5','lit-6','art-4','math-2']}
];
function forecastQuestions(index){
  return FORECASTS[index].ids.map((id,i)=>{
    if(!id.startsWith('@'))return QUESTIONS.find(q=>q.id===id);
    const r=FORECAST_EXTRA[Number(id.slice(1))];
    return makeQuestion(r[0],r[1],r[2],r[3],r[4],r[5],i,{id:'forecast-'+index+'-'+i,source:r[6]||'',url:r[7]||''});
  });
}
