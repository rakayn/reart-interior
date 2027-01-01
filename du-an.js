/* ============================================================
   DANH SÁCH DỰ ÁN: sửa file này để thêm, bớt, cập nhật dự án.
   - Mỗi dự án nằm trong một cặp { ... }, cách nhau bằng dấu phẩy.
   - Ảnh đặt trong thư mục "anh", tên là: ma-1.webp, ma-2.webp, ...
     "soAnh" là số ảnh của dự án. Ảnh số 1 là ảnh bìa.
   - nhom: "office" | "house" | "apartment" | "design"
   - Không có năm, diện tích hoặc thời gian thì bỏ dòng đó đi.
   - vi là tiếng Việt, en là tiếng Anh.
   ============================================================ */

const DU_AN = [
  // ---------- Văn phòng ----------
  {
    ma: "whistle", nhom: "office", ten: "Whistle Office", nam: 2024, dienTich: 300, soAnh: 6,
    noi: { vi: "Nam Kỳ Khởi Nghĩa, Quận 3", en: "Nam Ky Khoi Nghia Street, District 3" },
    moTa: {
      vi: "Công trình nằm trên một trục đường lớn nên cần mặt tiền ấn tượng và sảnh đón khách thật cuốn hút. ReArt đã tạo nên không gian lễ tân vừa tinh tế vừa giàu chất nghệ thuật cho khách hàng.",
      en: "The project sits on a major thoroughfare, calling for an impressive façade and an inviting reception area. ReArt created a reception space that is both sophisticated and artistic.",
    },
  },
  {
    ma: "galaxy", nhom: "office", ten: "Galaxy Digital Office", nam: 2022, dienTich: 600, soAnh: 5,
    noi: { vi: "Tầng 3, toà nhà PVGas, Quận 7", en: "3rd floor, PVGas Building, District 7" },
    moTa: {
      vi: "Dự án mở rộng văn phòng, được ReArt thực hiện như một công trình hoàn toàn mới. Thiết kế táo bạo mang lại sức sống và năng lượng, khơi lại sự hào hứng cho nhân viên làm việc tại đây.",
      en: "An office expansion that ReArt approached as an entirely new endeavour. The bold design infuses the space with vibrancy and energy, renewing enthusiasm among the people who work there.",
    },
  },
  {
    ma: "brandup", nhom: "office", ten: "BrandUp Office", nam: 2022, dienTich: 180, soAnh: 1,
    noi: { vi: "Toà nhà I'Mak, Quận Bình Thạnh", en: "I'Mak Building, Binh Thanh District" },
    moTa: {
      vi: "Thiết kế tối giản với những đường cong mềm mại, đáp ứng đủ công năng của một agency hiện đại. Không gian làm việc năng động nhưng vẫn ấm áp, thân thuộc như trong gia đình.",
      en: "A minimalist design with graceful curved lines, fully functional for a modern agency. The workspace is dynamic yet warm and welcoming, reminiscent of a family environment.",
    },
  },

  // ---------- Shophouse, nhà phố ----------
  {
    ma: "tata", nhom: "house", ten: "TATA Bakery", nam: 2023, dienTich: 350, soAnh: 5,
    noi: { vi: "130 Huỳnh Văn Bánh, Phú Nhuận", en: "130 Huynh Van Banh Street, Phu Nhuan" },
    moTa: {
      vi: "Tiệm bánh kết hợp xưởng sản xuất của một khách hàng lâu năm, theo phong cách retro tinh tế: hoài niệm mà vẫn thanh lịch. ReArt đang tiếp tục thực hiện cửa hàng thứ hai của chị.",
      en: "A bakery with its own production workshop for a long-time client, in a refined retro style that blends nostalgia with elegance. ReArt is currently working on her second store.",
    },
  },
  {
    ma: "maison", nhom: "house", ten: "Maison D'An Hotel", thoiGian: { vi: "3 tháng", en: "3 months" }, soAnh: 7,
    noi: { vi: "Trung tâm Đà Lạt", en: "Central Da Lat" },
    moTa: {
      vi: "Cải tạo một khách sạn cũ giữa trung tâm Đà Lạt, chỉ giữ lại khung kết cấu. Thiết kế và thi công hoàn tất trong ba tháng, bàn giao đúng tiến độ và được khách hàng đánh giá cao.",
      en: "Renovation of an old hotel in the heart of Da Lat, keeping only the structural frame. Design and construction took just three months, delivered on schedule to high praise from the client.",
    },
  },
  {
    ma: "mimosa", nhom: "house", ten: "Mimosa Villa", nam: 2022, dienTich: 800, thoiGian: { vi: "30 ngày", en: "30 days" }, soAnh: 5,
    noi: { vi: "Khu villa An Phú, Thảo Điền", en: "An Phu Villa Area, Thao Dien" },
    moTa: {
      vi: "Thiết kế hiện đại, tối giản, toát lên vẻ thanh lịch và tinh tế. Toàn bộ căn villa được cải tạo xong chỉ trong 30 ngày, một tiến độ đầy thử thách.",
      en: "A modern, minimalist design that exudes elegance and sophistication. The comprehensive renovation was completed within a challenging timeline of just 30 days.",
    },
  },
  {
    ma: "saigonese", nhom: "house", ten: "Saigonese Baguette", nam: 2022, dienTich: 240, soAnh: 5,
    noi: { vi: "54 Trương Định, Quận 1", en: "54 Truong Dinh, District 1" },
    moTa: {
      vi: "Tiệm bánh kết hợp xưởng sản xuất. Thiết kế hoà quyện hồn Sài Gòn xưa với nét hiện đại, tạo nên không khí ấm áp và mời gọi.",
      en: "A bakery combined with a production workshop. The design blends the essence of old Saigon with modernity, creating a warm and inviting atmosphere.",
    },
  },
  {
    ma: "tps", nhom: "house", ten: "TPS Building", nam: 2022, dienTich: 400, soAnh: 5,
    noi: { vi: "Penthouse, đường Phạm Văn Đồng", en: "Penthouse, Pham Van Dong Street" },
    moTa: {
      vi: "Căn penthouse cao cấp kết hợp phong cách tân cổ điển với những đường nét hiện đại.",
      en: "A luxury penthouse in a style that combines neoclassical and modern elements.",
    },
  },
  {
    ma: "nguyenxi", nhom: "house", ten: "Nguyen Xi House", nam: 2024, dienTich: 640, thoiGian: { vi: "4 tháng", en: "4 months" }, soAnh: 6,
    noi: { vi: "201 Nguyễn Xí, Quận Bình Thạnh", en: "201 Nguyen Xi Street, Binh Thanh District" },
    moTa: {
      vi: "Nhà ở kết hợp căn hộ dịch vụ, gồm một hầm và bốn tầng. Thiết kế và thi công chỉ trong bốn tháng. Diện tích phòng hạn chế nhưng bố cục thông minh, đủ đầy công năng.",
      en: "A residence combined with serviced apartments: one basement and four floors, designed and built in just four months. Rooms are compact, yet the layout is smart and fully functional.",
    },
  },
  {
    ma: "lequangdinh", nhom: "house", ten: "Le Quang Dinh House", dienTich: 120, soAnh: 6,
    noi: { vi: "Lê Quang Định, Quận Bình Thạnh", en: "Le Quang Dinh Street, Binh Thanh District" },
    moTa: {
      vi: "Một căn nhà phố cũ kỹ, xuống cấp được lột xác hoàn toàn: nâng thêm tầng, hoàn thiện kỹ lưỡng và trang bị trọn bộ nội thất.",
      en: "An aging, dilapidated townhouse completely transformed: expanded with additional floors, meticulously finished and comprehensively furnished.",
    },
  },

  // ---------- Căn hộ ----------
  {
    ma: "marq", nhom: "apartment", ten: "The Marq", nam: 2021, dienTich: 80, thoiGian: { vi: "40 ngày", en: "40 days" }, soAnh: 4,
    noi: { vi: "Quận 1", en: "District 1" },
    moTa: {
      vi: "Một phòng ngủ được chuyển thành phòng thay đồ. Thử thách lớn là gộp hai phòng tắm thành một không gian liền mạch trong hệ thống cơ điện. Hoàn thành trong 40 ngày, căn hộ hiện đại, tối giản mà ấm cúng.",
      en: "One bedroom became a walk-in closet, and two bathrooms were merged into a single cohesive space within the MEP system. Completed in just 40 days: modern, minimalist, warm and comfortable.",
    },
  },
  {
    ma: "landmark", nhom: "apartment", ten: "Landmark 81", nam: 2024, dienTich: 100, thoiGian: { vi: "30 ngày", en: "30 days" }, soAnh: 5,
    noi: { vi: "TP. Hồ Chí Minh", en: "Ho Chi Minh City" },
    moTa: {
      vi: "Căn hộ cao cấp với thiết kế hiện đại, lấy phòng khách làm không gian tiếp đón chính. Hoàn thành trong 30 ngày; khách hàng ấn tượng với tiến độ và sự tỉ mỉ trong từng chi tiết hoàn thiện.",
      en: "A luxury apartment with a modern design that centres on the living room as the main reception area. Completed within 30 days, impressing the client with its timeline and attention to detail.",
    },
  },
  {
    ma: "estella", nhom: "apartment", ten: "Estella", nam: 2021, dienTich: 120, thoiGian: { vi: "40 ngày", en: "40 days" }, soAnh: 6,
    noi: { vi: "Estella Residence, Quận 2", en: "Estella Residence, District 2" },
    moTa: {
      vi: "Cải tạo căn hộ, trọn gói thiết kế và thi công trong 40 ngày. Không gian mới hiện đại, đầy đủ công năng, được chăm chút kỹ trong từng chi tiết thi công.",
      en: "An apartment renovation, fully designed and constructed within 40 days. The transformed space is modern and highly functional, with meticulous attention to detail.",
    },
  },
  {
    ma: "cantavil", nhom: "apartment", ten: "The Cantavil", nam: 2022, dienTich: 120, soAnh: 5,
    noi: { vi: "Quận 2, 3 phòng ngủ", en: "District 2, 3 bedrooms" },
    moTa: {
      vi: "Cải tạo căn hộ cho một khách hàng quay lại với ReArt, hướng tới không gian sống ấm áp và gần gũi. Nổi bật nhất là phòng ngủ của con gái với thiết kế cá tính, hợp xu hướng.",
      en: "A renovation for a returning client, aiming for a warm and welcoming living space. The daughter's bedroom, with its bold and trendy design, truly stands out.",
    },
  },
  {
    ma: "riviera", nhom: "apartment", ten: "Riviera Point", nam: 2023, dienTich: 75, thoiGian: { vi: "30 ngày", en: "30 days" }, soAnh: 3,
    noi: { vi: "Quận 7, 2 phòng ngủ", en: "District 7, 2 bedrooms" },
    moTa: {
      vi: "Thiết kế và thi công trong 30 ngày. Không gian sống trở nên tươi mới, trẻ trung, đồng thời tận dụng tối đa công năng và diện tích sẵn có.",
      en: "Designed and built within 30 days. The home gained a fresh, youthful atmosphere while making the most of its function and available area.",
    },
  },

  // ---------- Thiết kế ----------
  {
    ma: "country", nhom: "design", ten: "Country House", soAnh: 5,
    noi: { vi: "Quy Nhơn, Bình Định", en: "Quy Nhon, Binh Dinh" },
    moTa: {
      vi: "Thiết kế nhà vườn. Diện tích đất không lớn nhưng vẫn đủ phòng khách, phòng sinh hoạt chung và các khu tiện ích, được sắp đặt hợp lý để thoải mái và tiện dụng nhất.",
      en: "A garden house design. Although the land is not large, it includes a living room, family room and utility areas, all thoughtfully arranged to maximise comfort and usability.",
    },
  },
  {
    ma: "swanbay", nhom: "design", ten: "Swanbay Apartment", dienTich: 80, soAnh: 5,
    noi: { vi: "Swanbay City, Nhơn Trạch", en: "Swanbay City, Nhon Trach" },
    moTa: {
      vi: "Thiết kế lấy cảm hứng Nhật Bản, mang lại cảm giác thư thái và ấm áp cho cả gia đình, như một căn hộ nghỉ dưỡng.",
      en: "A Japanese-inspired design that fosters relaxation and warmth for the whole family, capturing the essence of a resort-like apartment.",
    },
  },
  {
    ma: "solbar", nhom: "design", ten: "Sol Bar", dienTich: 50, soAnh: 5,
    noi: { vi: "Trung tâm Quận 1", en: "Heart of District 1" },
    moTa: {
      vi: "Thiết kế và thi công quầy bar giữa trung tâm Quận 1. Diện tích nhỏ nhưng được chăm chút để có không khí sôi động, phong cách, cân bằng giữa thẩm mỹ và công năng.",
      en: "Design and build of a bar in the heart of District 1. Despite its compact size, it delivers a vibrant and stylish atmosphere, optimised for both aesthetics and functionality.",
    },
  },
  {
    ma: "rakus", nhom: "design", ten: "Rakus Office", dienTich: 200, soAnh: 5,
    noi: { vi: "Toà nhà HAT, Phú Nhuận", en: "HAT Building, Phu Nhuan District" },
    moTa: {
      vi: "Văn phòng phong cách Nhật, tối giản và tinh tế. Khách hàng đánh giá cao cách bố trí mặt bằng thông minh và công năng tối ưu.",
      en: "A Japanese-style office, minimalist and refined. The client truly appreciated the smart spatial layout and optimal functionality.",
    },
  },
  {
    ma: "btaskee", nhom: "design", ten: "Btaskee Office", dienTich: 300, soAnh: 3,
    noi: { vi: "Trần Não, Quận 2", en: "Tran Nao Street, District 2" },
    moTa: {
      vi: "Thiết kế văn phòng cho một startup công nghệ trong lĩnh vực vệ sinh, sử dụng màu sắc rực rỡ của thương hiệu. Phương án đã được duyệt để triển khai thi công.",
      en: "An office design for a technology startup focused on cleaning and sanitation, built around its vibrant brand colours. The design has been approved to move forward with construction.",
    },
  },
  {
    ma: "opal", nhom: "design", ten: "Opal Boulevard", dienTich: 85, soAnh: 2,
    noi: { vi: "Bình Dương", en: "Binh Duong" },
    moTa: {
      vi: "Căn hộ do ReArt thiết kế và thi công, phong cách nhẹ nhàng, tối giản mà tinh tế. Khách hàng rất hài lòng với chất lượng thi công và tay nghề xử lý vật liệu.",
      en: "An apartment designed and built by ReArt in a gentle, minimalist yet highly sophisticated style. The client was very satisfied with the construction quality and skilled material handling.",
    },
  },
];
