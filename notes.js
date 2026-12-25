const NOTES = {
  history:[
    ['Thời kỳ dựng nước và Bắc thuộc','Văn Lang gắn với các vua Hùng, Âu Lạc gắn với An Dương Vương và thành Cổ Loa. Chiến thắng Bạch Đằng năm 938 do Ngô Quyền chỉ huy là mốc mở ra thời kỳ độc lập lâu dài.'],
    ['Các triều đại độc lập','Năm 1010, Lý Thái Tổ dời đô ra Đại La và đặt tên Thăng Long. Nhà Trần ba lần kháng chiến chống Nguyên trong thế kỷ XIII, nổi bật là Bạch Đằng 1288.'],
    ['Lịch sử hiện đại Việt Nam','Cách mạng tháng Tám thành công năm 1945. Hiệp định Genève năm 1954 lập giới tuyến quân sự tạm thời gần vĩ tuyến 17. Ngày 30/4/1975, chiến dịch Hồ Chí Minh kết thúc.'],
    ['Văn minh thế giới','Lưỡng Hà phát triển giữa sông Tigris và Euphrates, Ai Cập cổ đại gắn với sông Nile. Các dòng sông hỗ trợ nông nghiệp, giao thông và hình thành đô thị.']
  ],
  geo:[
    ['Bản đồ và tỉ lệ','Tỉ lệ 1:n cho biết một đơn vị trên bản đồ tương ứng n đơn vị ngoài thực địa. Ví dụ 1:100.000 nghĩa là 1 cm tương ứng 1 km.'],
    ['Khí hậu Việt Nam','Khí hậu chịu ảnh hưởng gió mùa và địa hình. Mùa đông miền Bắc có gió mùa Đông Bắc; mùa hạ nhiều nơi chịu tác động của gió mùa Tây Nam.'],
    ['Địa hình và sông ngòi','Đồng bằng sông Hồng và sông Cửu Long là hai đồng bằng châu thổ lớn. Dãy Bạch Mã vươn ra biển tại khu vực đèo Hải Vân.'],
    ['Trái Đất','Xích đạo chia Trái Đất thành hai bán cầu Bắc và Nam. Thái Bình Dương là đại dương lớn nhất. Đường kinh tuyến nối hai cực, vĩ tuyến song song với xích đạo.']
  ],
  lit:[
    ['Văn học trung đại','Truyện Kiều của Nguyễn Du sử dụng thể lục bát. Nguyễn Trãi nổi bật với Bình Ngô đại cáo và Quốc âm thi tập. Khi ôn, hãy ghép tác giả với tác phẩm và bối cảnh.'],
    ['Thơ hiện đại','Đây thôn Vĩ Dạ của Hàn Mặc Tử gắn với cảnh sắc Huế. Bầm ơi của Tố Hữu thể hiện tình cảm với người mẹ nông dân.'],
    ['Truyện ngắn','Làng của Kim Lân xây dựng nhân vật ông Hai. Những ngôi sao xa xôi của Lê Minh Khuê kể về Phương Định, Nho và Thao trên tuyến Trường Sơn.'],
    ['Biện pháp tu từ','Ẩn dụ dựa trên nét tương đồng, hoán dụ dựa trên quan hệ gần gũi. Nhân hóa gán đặc điểm của con người cho sự vật. Điệp ngữ lặp từ để nhấn mạnh.']
  ],
  art:[
    ['Âm nhạc Việt Nam','Văn Cao sáng tác Tiến quân ca. Nhã nhạc cung đình Huế gắn với đời sống âm nhạc cung đình, đặc biệt dưới triều Nguyễn.'],
    ['Hội họa','Tô Ngọc Vân là tác giả Thiếu nữ bên hoa huệ. Sơn mài truyền thống Việt Nam sử dụng sơn ta trong nhiều công đoạn, kết hợp các lớp màu và vật liệu trang trí.'],
    ['Sân khấu dân gian','Chèo sử dụng hát, múa và diễn xuất, với những nhân vật như Thị Mầu trong Quan Âm Thị Kính. Ca trù là một loại hình nghệ thuật âm nhạc truyền thống có lối hát và nhạc đệm đặc trưng.'],
    ['Nghệ thuật thế giới','Leonardo da Vinci vẽ Mona Lisa. Bản giao hưởng số 3 của Beethoven thường được gọi là Anh hùng. Một quãng tám trong hệ 12 âm bình quân gồm 12 bán âm.']
  ],
  econ:[
    ['GDP và GNI','GDP đo giá trị hàng hóa, dịch vụ cuối cùng sản xuất trong lãnh thổ một nền kinh tế. GNI điều chỉnh GDP theo thu nhập sơ cấp ròng từ nước ngoài của các chủ thể cư trú.'],
    ['Cung và cầu','Trong mô hình thị trường thông thường, cầu tăng khi cung giữ nguyên làm giá và lượng cân bằng tăng. Cung tăng khi cầu giữ nguyên thường làm giá cân bằng giảm.'],
    ['Lạm phát','Lạm phát là sự tăng lên của mức giá chung theo thời gian. Khi giá tăng, sức mua của một đơn vị tiền giảm. Chỉ số giá tiêu dùng thường được dùng để theo dõi biến động giá.'],
    ['Lựa chọn và phát triển','Chi phí cơ hội là giá trị phương án tốt nhất bị bỏ qua. HDI tổng hợp các chiều sức khỏe, giáo dục và mức sống theo thu nhập.']
  ],
  soc:[
    ['Dân số','Tỷ suất sinh thô là số trẻ sinh sống trên 1.000 dân trung bình trong một năm. Mật độ dân số bằng dân số chia diện tích. Tăng tự nhiên phụ thuộc chênh lệch sinh và tử.'],
    ['An sinh xã hội','Bảo hiểm y tế giúp chia sẻ chi phí khám chữa bệnh. Bảo hiểm thất nghiệp hỗ trợ người tham gia đủ điều kiện khi mất việc, cùng các biện pháp hỗ trợ tìm việc theo quy định.'],
    ['Công dân và pháp luật','Hiến pháp là văn bản có hiệu lực pháp lý cao nhất ở Việt Nam. Quyền và nghĩa vụ công dân được xác định trong Hiến pháp và pháp luật.'],
    ['Hợp tác quốc tế','UNESCO hoạt động trong giáo dục, khoa học và văn hóa. Danh mục Di sản thế giới giúp nhận diện các di sản có giá trị nổi bật toàn cầu.']
  ],
  math:[
    ['Phần trăm và tỉ lệ','Muốn tính p% của a, lấy a × p / 100. Hai đại lượng tỉ lệ thuận có dạng y = kx với k không đổi.'],
    ['Đại số','Giải phương trình bằng các phép biến đổi tương đương. Với ax² + bx + c = 0 và a khác 0, biệt thức Δ = b² − 4ac giúp xác định số nghiệm thực.'],
    ['Hình học','Tam giác vuông có a² + b² = c² với c là cạnh huyền. Diện tích hình tròn là πr², chu vi là 2πr.'],
    ['Xác suất','Với các kết quả đồng khả năng, xác suất bằng số kết quả thuận lợi chia tổng số kết quả. Gieo xúc xắc cân đối có xác suất ra số chẵn là 3/6.']
  ],
  science:[
    ['Vật lý','Cường độ dòng điện đo bằng ampe, hiệu điện thế bằng vôn, điện trở bằng ôm. Công suất có đơn vị oát. Lực được đo bằng niutơn.'],
    ['Hóa học','Nguyên tố gồm các nguyên tử cùng số proton. Nước có công thức H₂O. Natri có ký hiệu Na, oxygen có ký hiệu O.'],
    ['Sinh học','Quang hợp ở thực vật diễn ra chủ yếu trong lục lạp, sử dụng năng lượng ánh sáng để tổng hợp chất hữu cơ. DNA mang thông tin di truyền ở phần lớn sinh vật.'],
    ['Thiên văn','Hệ Mặt Trời có tám hành tinh. Sao Thủy gần Mặt Trời nhất. Mặt Trăng là vệ tinh tự nhiên của Trái Đất và phản xạ ánh sáng Mặt Trời.']
  ],
  english:[
    ['Hiện tại đơn','Dùng hiện tại đơn cho thói quen và sự thật phổ biến. Với he, she, it, động từ thường thêm -s hoặc -es. Ví dụ she goes to school every day.'],
    ['Quá khứ đơn','Dùng quá khứ đơn cho sự việc đã kết thúc trong quá khứ. Động từ có quy tắc thêm -ed, còn động từ bất quy tắc cần học riêng, như go thành went.'],
    ['Hiện tại hoàn thành','Cấu trúc have hoặc has + phân từ quá khứ. Since đi với mốc thời gian, for đi với khoảng thời gian.'],
    ['Từ vựng và giới từ','Essential gần nghĩa với necessary. Interested đi cùng in. Chọn a hoặc an theo âm đầu của từ đứng sau, như an hour và a university.']
  ]
};
