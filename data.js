/* Nội dung ôn luyện do biên soạn và tuyển chọn. Mỗi dòng gồm chủ đề,
   câu hỏi, đáp án đúng, ba phương án nhiễu và giải thích. */
const SUBJECTS = [
  {id:'history', name:'Lịch sử', icon:'landmark', color:'ochre', description:'Các mốc lịch sử Việt Nam và thế giới', guide:['Lập trục thời gian từ các triều đại đến lịch sử hiện đại.', 'Gắn mỗi sự kiện với nguyên nhân, nhân vật và kết quả.', 'Ôn các mốc 938, 1010, 1288, 1945, 1954 và 1975.']},
  {id:'geo', name:'Địa lý', icon:'globe', color:'blue', description:'Bản đồ, khí hậu và các vùng lãnh thổ', guide:['Đọc bản đồ theo phương hướng, tỉ lệ và chú giải.', 'Phân biệt gió mùa, địa hình và mạng lưới sông ngòi.', 'Liên hệ vị trí địa lý với khí hậu và hoạt động kinh tế.']},
  {id:'lit', name:'Văn học', icon:'book', color:'rose', description:'Tác giả, tác phẩm và thể loại', guide:['Ghép tác giả với tác phẩm và giai đoạn văn học.', 'Nhận biết thể thơ, người kể chuyện và biện pháp tu từ.', 'Ôn các tác phẩm tiêu biểu của văn học trung đại và hiện đại.']},
  {id:'art', name:'Nghệ thuật', icon:'palette', color:'purple', description:'Mỹ thuật, âm nhạc và di sản', guide:['Ghi nhớ tên tác giả của các tác phẩm tiêu biểu.', 'Phân biệt chất liệu hội họa và các loại hình sân khấu.', 'Liên hệ di sản nghệ thuật với bối cảnh lịch sử.']},
  {id:'econ', name:'Kinh tế', icon:'chart', color:'mint', description:'Cung cầu, lạm phát và phát triển', guide:['Phân biệt GDP, GNI và chỉ số phát triển con người.', 'Hiểu tác động của cung, cầu và lạm phát.', 'Nhận biết vai trò cơ bản của tiền, thuế và tiết kiệm.']},
  {id:'soc', name:'Xã hội', icon:'people', color:'orange', description:'Công dân, dân số và đời sống xã hội', guide:['Phân biệt quyền, nghĩa vụ và trách nhiệm công dân.', 'Ôn các khái niệm dân số và an sinh xã hội.', 'Liên hệ giáo dục, y tế và mức sống với phát triển con người.']},
  {id:'math', name:'Toán', icon:'sigma', color:'blue', description:'Đại số, hình học và xác suất', guide:['Ôn phép tính phần trăm, phương trình và hàm số.', 'Nhớ công thức diện tích, thể tích và định lý Pythagore.', 'Phân biệt xác suất và tần suất thực nghiệm.']},
  {id:'science', name:'Khoa học', icon:'flask', color:'mint', description:'Vật lý, hóa học và sinh học', guide:['Ôn đơn vị SI và các định luật vật lý cơ bản.', 'Phân biệt nguyên tố, hợp chất và hỗn hợp.', 'Nắm các quá trình quang hợp, hô hấp và di truyền.']},
  {id:'english', name:'Tiếng Anh', icon:'language', color:'purple', description:'Từ vựng và ngữ pháp nền tảng', guide:['Ôn các thì cơ bản và dấu hiệu nhận biết.', 'Học từ theo cụm và theo chủ đề.', 'Chú ý hòa hợp chủ ngữ, động từ và giới từ.']},
  {id:'news', name:'Thời sự 2026', icon:'spark', color:'ochre', description:'Sự kiện Việt Nam và thế giới năm 2026', guide:['Ghi nhớ thời điểm, địa điểm và tổ chức liên quan.', 'Đối chiếu nguồn chính thức ở từng sự kiện.', 'Liên hệ sự kiện với kiến thức lịch sử, địa lý và khoa học.']}
];

const ROWS = {
history:[
['Bạch Đằng 938','Ai chỉ huy quân ta đánh bại quân Nam Hán trên sông Bạch Đằng năm 938?','Ngô Quyền','Lê Hoàn','Lý Thường Kiệt','Trần Hưng Đạo','Ngô Quyền dùng bãi cọc và thủy triều để đánh bại quân Nam Hán.'],
['Hiệp định Genève','Ranh giới quân sự tạm thời ở Việt Nam theo Hiệp định Genève 1954 gần vĩ tuyến nào?','Vĩ tuyến 17','Vĩ tuyến 16','Vĩ tuyến 18','Vĩ tuyến 20','Giới tuyến quân sự tạm thời ở gần vĩ tuyến 17, dọc sông Bến Hải.'],
['Thăng Long','Vua nào ban Chiếu dời đô năm 1010?','Lý Thái Tổ','Lý Thánh Tông','Trần Thái Tông','Đinh Tiên Hoàng','Lý Thái Tổ dời đô từ Hoa Lư ra Đại La và đổi tên thành Thăng Long.'],
['Bạch Đằng 1288','Ai là vị tổng chỉ huy quân Trần trong chiến thắng Bạch Đằng năm 1288?','Trần Quốc Tuấn','Trần Thủ Độ','Trần Nhân Tông','Trần Quang Khải','Trần Quốc Tuấn, tức Hưng Đạo Vương, chỉ huy cuộc kháng chiến chống Nguyên năm 1288.'],
['Quốc hiệu','Quốc hiệu Việt Nam được nhà Nguyễn chính thức sử dụng từ năm nào?','1804','1789','1802','1858','Năm 1804, vua Gia Long chính thức sử dụng quốc hiệu Việt Nam.'],
['Cách mạng tháng Tám','Tuyên ngôn Độc lập được đọc tại địa điểm nào ngày 2/9/1945?','Quảng trường Ba Đình','Quảng trường Đông Kinh Nghĩa Thục','Bến Nhà Rồng','Tân Trào','Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, Hà Nội.'],
['Thống nhất','Chiến dịch kết thúc ngày 30/4/1975 mang tên gì?','Chiến dịch Hồ Chí Minh','Chiến dịch Điện Biên Phủ','Chiến dịch Việt Bắc','Chiến dịch Biên giới','Chiến dịch Hồ Chí Minh kết thúc với sự kiện giải phóng Sài Gòn ngày 30/4/1975.'],
['Văn minh thế giới','Nền văn minh Lưỡng Hà hình thành chủ yếu giữa hai con sông nào?','Tigris và Euphrates','Nile và Congo','Indus và Hằng','Hoàng Hà và Trường Giang','Lưỡng Hà nằm giữa sông Tigris và Euphrates, thuộc Tây Á.'],
['Văn hóa Đông Sơn','Hiện vật bằng đồng nào tiêu biểu cho văn hóa Đông Sơn?','Trống đồng','Ấm trà men lam','Bia đá tiến sĩ','Tượng gỗ nhà mồ','Trống đồng thể hiện kỹ thuật đúc đồng và đời sống của cư dân Đông Sơn.']
],
geo:[
['Khí hậu Việt Nam','Gió mùa Đông Bắc gây rét rõ nhất ở miền Bắc vào mùa nào?','Mùa đông','Mùa hạ','Mùa thu','Mùa mưa','Gió mùa Đông Bắc mang không khí lạnh tới miền Bắc trong mùa đông.'],
['Hồ tự nhiên','Hồ nào thường được biết đến là hồ nước ngọt tự nhiên lớn nhất Việt Nam?','Hồ Ba Bể','Hồ Trị An','Hồ Thác Bà','Hồ Dầu Tiếng','Ba Bể là hồ tự nhiên ở Bắc Kạn theo địa danh quen thuộc trước sắp xếp hành chính. Các hồ còn lại là hồ chứa.'],
['Địa hình','Đèo Hải Vân nằm trên dãy núi nào?','Bạch Mã','Hoàng Liên Sơn','Tam Đảo','Con Voi','Đèo Hải Vân nằm trên dãy Bạch Mã, một nhánh của Trường Sơn.'],
['Đồng bằng','Hai đồng bằng châu thổ lớn nhất Việt Nam là gì?','Sông Hồng và sông Cửu Long','Thanh Hóa và sông Cả','Sông Mã và sông Thu Bồn','Sông Hương và sông Ba','Hai đồng bằng lớn được bồi tụ chủ yếu bởi hệ thống sông Hồng và sông Mekong.'],
['Châu lục','Đường xích đạo đi qua lưu vực sông Congo thuộc châu lục nào?','Châu Phi','Châu Âu','Châu Nam Cực','Châu Mỹ','Lưu vực sông Congo nằm ở Trung Phi và được đường xích đạo đi qua.'],
['Đại dương','Đại dương nào có diện tích lớn nhất?','Thái Bình Dương','Đại Tây Dương','Ấn Độ Dương','Bắc Băng Dương','Thái Bình Dương là đại dương lớn nhất trên Trái Đất.'],
['Tỉ lệ bản đồ','Trên bản đồ tỉ lệ 1:100.000, 1 cm ứng với bao nhiêu ngoài thực địa?','1 km','100 m','10 km','100 km','100.000 cm bằng 1 km, nên 1 cm trên bản đồ tương ứng 1 km thực tế.'],
['Khí hậu','Càng lên cao trong tầng đối lưu, nhiệt độ trung bình thường thay đổi thế nào?','Giảm dần','Tăng đều','Không đổi','Luôn bằng 0°C','Nhiệt độ tầng đối lưu thường giảm theo độ cao, dù có thể xuất hiện nghịch nhiệt.']
],
lit:[
['Truyện Kiều','Trong Truyện Kiều, nhân vật nào được miêu tả có sắc đẹp khiến hoa ghen, liễu hờn?','Thúy Kiều','Thúy Vân','Hoạn Thư','Đạm Tiên','Nguyễn Du dùng hình ảnh thiên nhiên để làm nổi bật sắc đẹp của Thúy Kiều.'],
['Đây thôn Vĩ Dạ','Bài thơ Đây thôn Vĩ Dạ gắn với địa danh nào?','Vĩ Dạ, Huế','Hội An','Hà Nội','Đà Lạt','Vĩ Dạ là địa danh ở Huế, gắn với bài thơ của Hàn Mặc Tử.'],
['Truyện ngắn','Phương Định, Nho và chị Thao xuất hiện trong tác phẩm nào?','Những ngôi sao xa xôi','Làng','Chiếc lược ngà','Bến quê','Truyện ngắn của Lê Minh Khuê khắc họa các nữ thanh niên xung phong trên tuyến Trường Sơn.'],
['Tác giả','Ai viết Truyện Kiều?','Nguyễn Du','Nguyễn Trãi','Nguyễn Đình Chiểu','Hồ Xuân Hương','Truyện Kiều là kiệt tác của đại thi hào Nguyễn Du.'],
['Thể thơ','Một cặp lục bát gồm bao nhiêu tiếng?','14','12','16','18','Câu lục có 6 tiếng, câu bát có 8 tiếng, tổng cộng 14 tiếng.'],
['Tố Hữu','Bài thơ Bầm ơi là sáng tác của ai?','Tố Hữu','Xuân Diệu','Huy Cận','Chế Lan Viên','Bầm ơi thể hiện tình cảm của Tố Hữu với người mẹ nông dân.'],
['Tu từ','Gọi sự vật bằng tên của sự vật khác có nét tương đồng là biện pháp nào?','Ẩn dụ','Hoán dụ','Điệp ngữ','Liệt kê','Ẩn dụ dựa trên sự tương đồng giữa hai đối tượng.'],
['Tác phẩm','Ai là tác giả truyện ngắn Làng?','Kim Lân','Nam Cao','Nguyễn Tuân','Tô Hoài','Làng của Kim Lân kể về tình yêu làng và lòng yêu nước của ông Hai.']
],
art:[
['Âm nhạc Việt Nam','Ai sáng tác Tiến quân ca?','Văn Cao','Phạm Tuyên','Đỗ Nhuận','Hoàng Việt','Văn Cao sáng tác Tiến quân ca, bài hát được chọn làm Quốc ca Việt Nam.'],
['Hội họa Việt Nam','Thiếu nữ bên hoa huệ là tranh của họa sĩ nào?','Tô Ngọc Vân','Bùi Xuân Phái','Nguyễn Gia Trí','Mai Trung Thứ','Tô Ngọc Vân là tác giả bức tranh sơn dầu Thiếu nữ bên hoa huệ.'],
['Giao hưởng','Bản giao hưởng số 3 Anh hùng của Beethoven ban đầu gắn với ý định đề tặng ai?','Napoleon Bonaparte','Mozart','Joseph Haydn','Johann Goethe','Beethoven từng dự định đề tặng Napoleon, sau đó thay đổi khi Napoleon xưng đế.'],
['Sơn mài','Chất liệu nào gắn với kỹ thuật tranh sơn mài truyền thống Việt Nam?','Sơn ta','Màu nước','Phấn màu','Mực in laser','Sơn ta được dùng trong nhiều công đoạn của kỹ thuật sơn mài truyền thống.'],
['Sân khấu','Loại hình nào thường có nhân vật Thị Mầu?','Chèo','Cải lương','Ca trù','Rối nước','Thị Mầu là nhân vật trong vở chèo Quan Âm Thị Kính.'],
['Hội họa thế giới','Bức Mona Lisa do ai sáng tác?','Leonardo da Vinci','Pablo Picasso','Vincent van Gogh','Claude Monet','Mona Lisa là bức chân dung nổi tiếng của Leonardo da Vinci.'],
['Kiến trúc','Cố đô Huế nổi bật với quần thể kiến trúc của triều đại nào?','Nhà Nguyễn','Nhà Lý','Nhà Trần','Nhà Đinh','Quần thể di tích Cố đô Huế gắn với kinh đô của triều Nguyễn.'],
['Nhạc lý','Một quãng tám trong hệ 12 âm bình quân có bao nhiêu bán âm?','12','7','8','10','Một quãng tám gồm 12 nửa cung trong hệ bình quân 12 âm.']
],
econ:[
['Lạm phát','Khi mức giá chung tăng, sức mua của một đơn vị tiền thường thế nào?','Giảm','Tăng','Không đổi','Tăng gấp đôi','Lạm phát làm cùng một số tiền mua được ít hàng hóa và dịch vụ hơn.'],
['Cung cầu','Nếu đường cung giữ nguyên và đường cầu dịch sang phải, giá cân bằng thường thế nào?','Tăng','Giảm','Không đổi trong mọi trường hợp','Bằng 0','Với đường cung dốc lên thông thường, cầu tăng làm giá cân bằng tăng.'],
['GDP và GNI','Chỉ tiêu nào đo giá trị hàng hóa và dịch vụ cuối cùng sản xuất trong lãnh thổ một nước?','GDP','GNI','CPI','HDI','GDP đo sản lượng cuối cùng sản xuất trong lãnh thổ trong một thời kỳ.'],
['HDI','Bên cạnh sức khỏe và thu nhập, HDI còn xét khía cạnh nào?','Giáo dục','Diện tích','Dân số','Xuất khẩu','HDI tổng hợp tuổi thọ, giáo dục và thu nhập bình quân theo phương pháp của UNDP.'],
['Chi phí cơ hội','Chi phí cơ hội là gì?','Giá trị phương án tốt nhất bị bỏ qua','Tổng mọi khoản đã chi','Chỉ là tiền mặt đã trả','Doanh thu bán hàng','Khi lựa chọn, ta từ bỏ lợi ích của phương án thay thế tốt nhất.'],
['Tiền tệ','Chức năng nào của tiền giúp biểu thị giá trị hàng hóa bằng đơn vị tiền?','Thước đo giá trị','Cất trữ hiện vật','Vận chuyển hàng hóa','Sản xuất hàng hóa','Tiền làm thước đo giá trị khi biểu hiện giá của hàng hóa.'],
['Thuế','Khoản thu bắt buộc theo luật để tài trợ ngân sách nhà nước thường gọi là gì?','Thuế','Tiền lương','Tiền gửi','Lợi nhuận','Thuế là khoản nộp theo quy định của pháp luật vào ngân sách nhà nước.'],
['Tiết kiệm','Lãi đơn của 1 triệu đồng với lãi suất 5% một năm là bao nhiêu sau một năm?','50.000 đồng','5.000 đồng','500.000 đồng','105.000 đồng','Lãi đơn bằng vốn nhân lãi suất và thời gian: 1.000.000 × 0,05 = 50.000 đồng.']
],
soc:[
['An sinh xã hội','Loại bảo hiểm hỗ trợ người đủ điều kiện khi mất việc làm là gì?','Bảo hiểm thất nghiệp','Bảo hiểm tài sản','Bảo hiểm hàng hóa','Bảo hiểm xe cơ giới','Bảo hiểm thất nghiệp có chế độ trợ cấp và hỗ trợ việc làm theo điều kiện luật định.'],
['Bảo hiểm y tế','Mục đích cơ bản của bảo hiểm y tế là gì?','Chia sẻ chi phí khám chữa bệnh','Thay thế mọi loại thuế','Tăng lợi nhuận doanh nghiệp','Cấp vốn chứng khoán','Bảo hiểm y tế giúp chia sẻ rủi ro và chi phí chăm sóc sức khỏe.'],
['Dân số','Số trẻ sinh sống trên 1.000 dân trong một năm là chỉ số nào?','Tỷ suất sinh thô','Tỷ suất tử thô','Mật độ dân số','Tỷ lệ đô thị hóa','Tỷ suất sinh thô thường được tính trên 1.000 dân trung bình trong năm.'],
['Thể chế','Trong mô hình tam quyền phân lập, quyền xét xử gắn với cơ quan nào?','Tòa án','Nghị viện','Chính phủ','Ngân hàng trung ương','Quyền tư pháp gắn với hệ thống tòa án trong mô hình này.'],
['Pháp luật','Văn bản có hiệu lực pháp lý cao nhất ở Việt Nam là gì?','Hiến pháp','Nghị định','Thông tư','Quyết định cá biệt','Hiến pháp là luật cơ bản, có hiệu lực pháp lý cao nhất.'],
['Dân cư','Mật độ dân số thường được tính bằng cách nào?','Dân số chia diện tích','Diện tích chia dân số','Dân số nhân diện tích','Số sinh chia số tử','Mật độ dân số biểu thị số người trung bình trên một đơn vị diện tích.'],
['Di sản','Tổ chức nào của Liên Hợp Quốc gắn với danh mục Di sản thế giới?','UNESCO','WHO','ILO','IMF','UNESCO thúc đẩy hợp tác giáo dục, khoa học và văn hóa, trong đó có bảo tồn di sản.'],
['Đô thị hóa','Đô thị hóa thường đi kèm xu hướng nào?','Tăng tỷ trọng dân cư đô thị','Giảm mọi hoạt động dịch vụ','Mọi người rời thành phố','Giảm số lượng đô thị trong mọi trường hợp','Đô thị hóa thường thể hiện qua tăng dân số đô thị và mở rộng không gian đô thị.']
],
math:[
['Phần trăm','25% của 40 bằng bao nhiêu?','10','8','12','15','40 × 25 / 100 = 10.'],
['Hình học','Diện tích hình vuông cạnh 6 cm là bao nhiêu?','36 cm²','12 cm²','24 cm²','48 cm²','Diện tích hình vuông bằng cạnh bình phương, tức 6² = 36 cm².'],
['Pythagore','Tam giác vuông có hai cạnh góc vuông 3 và 4. Cạnh huyền dài bao nhiêu?','5','6','7','4','Theo định lý Pythagore, cạnh huyền bằng √(3² + 4²) = 5.'],
['Phương trình','Nghiệm của 2x + 3 = 11 là bao nhiêu?','4','3','5','7','Trừ 3 hai vế rồi chia 2 được x = 4.'],
['Xác suất','Gieo một xúc xắc cân đối. Xác suất ra mặt chẵn là bao nhiêu?','1/2','1/3','1/6','2/3','Có 3 mặt chẵn trong 6 mặt đồng khả năng, nên xác suất là 3/6.'],
['Hàm số','Nếu f(x) = 3x − 2 thì f(4) bằng bao nhiêu?','10','8','12','14','Thay x = 4 vào biểu thức được 3 × 4 − 2 = 10.'],
['Hình tròn','Chu vi đường tròn bán kính r có công thức nào?','2πr','πr²','πr','2πr²','Chu vi đường tròn bằng 2πr.'],
['Dãy số','Số hạng tiếp theo của dãy 2, 5, 8, 11 là gì nếu cộng đều 3?','14','13','15','16','Dãy tăng 3 mỗi bước, nên số tiếp theo là 14.']
],
science:[
['Điện học','Đơn vị SI của cường độ dòng điện là gì?','Ampe','Vôn','Ôm','Oát','Ampe đo cường độ dòng điện, ký hiệu A.'],
['Quang hợp','Ở tế bào thực vật, quang hợp chủ yếu diễn ra trong bào quan nào?','Lục lạp','Ti thể','Nhân','Không bào','Lục lạp chứa diệp lục và là nơi diễn ra quang hợp.'],
['Hóa học','Ký hiệu hóa học của natri là gì?','Na','Ni','N','Ne','Natri có ký hiệu Na, bắt nguồn từ tên Latin natrium.'],
['Vật lý','Đơn vị SI của lực là gì?','Newton','Joule','Watt','Pascal','Newton (N) là đơn vị đo lực.'],
['Sinh học','Phân tử nào thường mang thông tin di truyền ở sinh vật?','DNA','Tinh bột','Cellulose','Glucose','DNA lưu giữ thông tin di truyền ở phần lớn sinh vật.'],
['Thiên văn','Hành tinh nào gần Mặt Trời nhất?','Sao Thủy','Sao Kim','Trái Đất','Sao Hỏa','Sao Thủy là hành tinh có quỹ đạo gần Mặt Trời nhất.'],
['Nhiệt học','Nước tinh khiết sôi khoảng bao nhiêu ở áp suất khí quyển tiêu chuẩn?','100°C','0°C','50°C','273°C','Ở áp suất 1 atm, nước tinh khiết sôi gần 100°C.'],
['Hóa học','Công thức hóa học của nước là gì?','H₂O','CO₂','O₂','NaCl','Một phân tử nước gồm hai nguyên tử hydro và một nguyên tử oxygen.']
],
english:[
['Vocabulary','Choose the word closest in meaning to essential.','necessary','optional','temporary','unusual','Essential và necessary đều mang nghĩa cần thiết.'],
['Present simple','She ___ to school by bus every day.','goes','go','going','gone','Chủ ngữ she dùng goes ở thì hiện tại đơn.'],
['Past simple','They ___ the museum yesterday.','visited','visit','visiting','visits','Yesterday thường đi với quá khứ đơn, visited là dạng quá khứ của visit.'],
['Articles','Choose the correct phrase.','an hour','a hour','an university','an useful book','Hour có âm đầu là nguyên âm vì h câm, nên dùng an.'],
['Vocabulary','What is the opposite of increase?','decrease','improve','expand','develop','Decrease có nghĩa là giảm, trái nghĩa với increase.'],
['Prepositions','He is interested ___ science.','in','on','at','for','Cụm đúng là interested in.'],
['Comparatives','This book is ___ than that one.','more interesting','most interesting','interestingest','the interesting','Tính từ dài interesting dùng more khi so sánh hơn.'],
['Present perfect','I have lived here ___ 2020.','since','for','during','from','Since đi với một mốc thời gian cụ thể.']
]
};

const CURRENT = [
{topic:'Artemis II', question:'Sứ mệnh Artemis II của NASA năm 2026 đưa phi hành đoàn bay quanh thiên thể nào?', correct:'Mặt Trăng', other:['Sao Hỏa','Sao Kim','Sao Thổ'], explanation:'Artemis II đưa bốn phi hành gia bay vòng quanh Mặt Trăng và trở về Trái Đất. Đây là chuyến bay có người đầu tiên của chương trình Artemis.', source:'NASA', url:'https://www.nasa.gov/mission/artemis-ii/', date:'04/2026'},
{topic:'Đại hội XIV', question:'Đại hội đại biểu toàn quốc lần thứ XIV của Đảng diễn ra tại thành phố nào vào tháng 1/2026?', correct:'Hà Nội', other:['Huế','Đà Nẵng','Cần Thơ'], explanation:'Đại hội XIV diễn ra tại Hà Nội từ ngày 19 đến 23/1/2026.', source:'Cổng TTĐT Chính phủ', url:'https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-dai-hoi-dai-bieu-toan-quoc-lan-thu-xiv-cua-dang-119260206221643667.htm', date:'01/2026'},
{topic:'Đại dương', question:'Hiệp định BBNJ có hiệu lực tháng 1/2026 tập trung vào lĩnh vực nào?', correct:'Đa dạng sinh học biển ngoài vùng tài phán quốc gia', other:['Thương mại hàng không','Sản xuất điện hạt nhân','Du lịch đường bộ'], explanation:'Hiệp định BBNJ bảo tồn và sử dụng bền vững đa dạng sinh học ở các vùng biển ngoài quyền tài phán quốc gia.', source:'Liên Hợp Quốc', url:'https://www.un.org/bbnjagreement/en', date:'01/2026'},
{topic:'World Cup 2026', question:'Đội tuyển nào vô địch FIFA World Cup 2026 theo FIFA?', correct:'Tây Ban Nha', other:['Argentina','Pháp','Anh'], explanation:'Tây Ban Nha thắng Argentina 1–0 sau hiệp phụ trong trận chung kết.', source:'FIFA', url:'https://www.fifa.com/en/articles/final-tournament-standings', date:'07/2026'},
{topic:'Dakar 2026', question:'Thế vận hội trẻ Dakar 2026 diễn ra ở quốc gia nào?', correct:'Senegal', other:['Kenya','Ai Cập','Maroc'], explanation:'Dakar 2026 là sự kiện Olympic đầu tiên tổ chức trên lục địa châu Phi.', source:'Ủy ban Olympic quốc tế', url:'https://newsroom.olympics.com/record/3845', date:'10–11/2026'},
{topic:'Hội nghị Nước', question:'Hội nghị Nước Liên Hợp Quốc tháng 12/2026 diễn ra tại đâu?', correct:'Abu Dhabi', other:['Geneva','Paris','Tokyo'], explanation:'Hội nghị diễn ra tại Abu Dhabi, do Các Tiểu vương quốc Ả Rập Thống nhất và Senegal đồng tổ chức.', source:'Liên Hợp Quốc', url:'https://www.un.org/en/desa/un-water-conference-delivers-major-outcomes-for-global-water-action', date:'12/2026'},
{topic:'Bầu cử Việt Nam', question:'Cuộc bầu cử đại biểu Quốc hội khóa XVI được ấn định vào ngày nào năm 2026?', correct:'15/3', other:['2/9','30/4','20/11'], explanation:'Nghị quyết 199/2025/QH15 ấn định ngày bầu cử đại biểu Quốc hội khóa XVI và HĐND các cấp là 15/3/2026.', source:'Công báo Chính phủ', url:'https://congbao.chinhphu.vn/tai-ve-van-ban-so-199-2025-qh15-44902-56355', date:'03/2026'}
];

function makeQuestion(subject, topic, question, correct, other, explanation, index, extra={}) {
  const position = (index * 3 + subject.length) % 4;
  const options = other.slice();
  options.splice(position, 0, correct);
  return {id:subject+'-'+index, subject, topic, question, options, answer:position, explanation, ...extra};
}
const QUESTIONS = Object.entries(ROWS).flatMap(([subject, rows]) => rows.map((r,i) =>
  makeQuestion(subject,r[0],r[1],r[2],r.slice(3,6),r[6],i)));
CURRENT.forEach((r,i) => QUESTIONS.push(makeQuestion('news',r.topic,r.question,r.correct,r.other,r.explanation,i,
  {source:r.source,url:r.url,date:r.date})));
