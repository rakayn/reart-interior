/* ============================================================
   QUY TRÌNH DỰ ÁN: phần trình bày chi tiết từng bước của một dự án.
   - Tên mục (ví dụ "tata") phải trùng với "ma" trong file du-an.js.
   - Dự án nào không có ở đây thì trang hiện bộ ảnh bình thường.
   - Ảnh đặt trong thư mục anh/<ma>/, "f" là tên file không có đuôi .webp
   - rong: true là ảnh trải hết chiều ngang, baCot: true là xếp ảnh đứng ba cột.
   - vi là tiếng Việt, en là tiếng Anh.
   ============================================================ */

const QUY_TRINH = {
  tata: {
    // Ba ảnh mặt tiền chụp cùng một góc
    moDau: [
      { f: "truoc", chu: { vi: "Trước khi nhận nhà", en: "Before" } },
      { f: "dang", chu: { vi: "Đang thi công", en: "Under construction" } },
      { f: "sau", chu: { vi: "Hoàn thành", en: "Completed" } },
    ],

    buoc: [
      {
        ten: { vi: "Yêu cầu của khách hàng", en: "The client's brief" },
        ngan: { vi: "Yêu cầu", en: "Brief" },
        noiDung: {
          vi: "Chủ quán muốn gom cửa hàng bánh, bếp và văn phòng vào cùng một căn nhà phố, để vừa bán, vừa làm, vừa quản lý tại chỗ.",
          en: "The owner wanted the shop, the kitchen and the office in one townhouse, so that selling, baking and managing all happen in the same place.",
        },
        y: [
          { vi: "Tầng trệt là cửa hàng: quầy bánh, cà phê và chỗ ngồi cho khách", en: "Ground floor as the shop: bread counter, coffee and seating" },
          { vi: "Tầng trên có bếp hoàn thiện, kho bao bì và phòng nhân viên", en: "Upper floor with a finishing kitchen, packaging store and staff room" },
          { vi: "Văn phòng làm việc và góc studio chụp ảnh sản phẩm", en: "An office and a small studio for product photography" },
          { vi: "Đưa bánh từ bếp xuống quầy nhanh và gọn", en: "A quick, tidy way to bring bread from the kitchen to the counter" },
          { vi: "Phong cách retro thanh lịch, nhận ra ngay từ ngoài đường", en: "An elegant retro look, recognisable from the street" },
        ],
        anh: [],
      },
      {
        ten: { vi: "Khảo sát hiện trạng", en: "Site survey" },
        ngan: { vi: "Khảo sát", en: "Survey" },
        noiDung: {
          vi: "Căn nhà cũ hẹp ngang và chạy sâu. Đội ngũ đo đạc hiện trạng, rồi dán băng keo xanh lên sàn theo đúng kích thước thật để đánh dấu vị trí tường, tủ và lối đi.",
          en: "The old house is narrow and deep. The team measured it, then taped the real-size position of walls, cabinets and walkways onto the floor.",
        },
        ghiChu: {
          vi: "Nhìn mặt bằng ở tỉ lệ 1:1 ngay tại chỗ, chủ quán dễ hình dung và góp ý hơn là chỉ xem bản vẽ.",
          en: "Seeing the layout at full scale on site makes it easier for the owner to picture and comment on than a drawing alone.",
        },
        anh: [
          { f: "khaosat-1", chu: { vi: "Mặt bằng mới được dán lên sàn cũ", en: "The new layout taped onto the old floor" } },
          { f: "khaosat-2", chu: { vi: "Khu vực bếp tương lai", en: "The future kitchen area" } },
          { f: "khaosat-3", rong: true, chu: { vi: "Khu vực văn phòng tương lai", en: "The future office area" } },
        ],
      },
      {
        ten: { vi: "Hướng thiết kế", en: "Design direction" },
        ngan: { vi: "Thiết kế", en: "Design" },
        noiDung: {
          vi: "Xanh bạc hà làm màu chủ đạo, đi cùng tường trắng, gỗ nâu, đèn đồng và gạch bông đen trắng. Khung vòm lặp lại ở cửa, tủ và lối đi để nối các không gian thành một câu chuyện. Tầng trên đặt bếp cạnh thang hàng, văn phòng một đầu, phòng nhân viên một đầu.",
          en: "Mint green leads, with white walls, brown wood, brass lights and black-and-white patterned tiles. Arches repeat across doors, cabinets and passages to tie the rooms together. Upstairs, the kitchen sits beside the goods lift, with the office at one end and the staff room at the other.",
        },
        ghiChu: {
          vi: "Hồ sơ thiết kế được chỉnh từ bản R1 ngày 14/03/2023 đến bản R7 ngày 24/04/2023.",
          en: "The design set was refined from revision R1 on 14 March 2023 to R7 on 24 April 2023.",
        },
        anh: [
          { f: "3d-matbang", rong: true, chu: { vi: "Mặt bằng tầng trên: văn phòng, bếp, thang hàng, phòng nhân viên", en: "Upper floor plan: office, kitchen, goods lift, staff room" } },
          { f: "3d-bep", chu: { vi: "Bếp và góc chụp ảnh sản phẩm", en: "Kitchen and product photo corner" } },
          { f: "3d-vanphong", chu: { vi: "Văn phòng", en: "Office" } },
        ],
      },
      {
        ten: { vi: "Tháo dỡ và kết cấu", en: "Demolition and structure" },
        ngan: { vi: "Kết cấu", en: "Structure" },
        noiDung: {
          vi: "Tháo lớp hoàn thiện cũ, cắt sàn mở ô thang, đào hố thang và dựng khung thép từ tầng trệt lên tầng trên.",
          en: "Old finishes came out, the slab was cut for the lift shaft, the pit was dug, and a steel frame went up from the ground floor to the upper floor.",
        },
        ghiChu: {
          vi: "Thang hàng nối bếp với quầy bán. Đây là hạng mục can thiệp nhiều nhất vào căn nhà nên được làm trước các phần hoàn thiện.",
          en: "The goods lift links the kitchen to the counter. It was the most invasive part of the job, so it came before any finishing.",
        },
        anh: [
          { f: "thao-1", chu: { vi: "Tháo dỡ tầng trệt", en: "Clearing the ground floor" } },
          { f: "thao-2", chu: { vi: "Cắt sàn mở ô thang hàng", en: "Cutting the slab for the goods lift" } },
          { f: "thao-3", chu: { vi: "Đào hố thang", en: "Digging the lift pit" } },
          { f: "thao-5", chu: { vi: "Dựng khung thép thang hàng", en: "Raising the lift's steel frame" } },
        ],
      },
      {
        ten: { vi: "Cơ điện và phần thô", en: "MEP and rough work" },
        ngan: { vi: "Cơ điện", en: "MEP" },
        noiDung: {
          vi: "Đi mới đường điện, cấp thoát nước và máy lạnh. Trát lại tường, lắp khung trần và bọc kín hộp thang.",
          en: "New electrical, water, drainage and air-conditioning lines. Walls were re-plastered, ceiling grids installed and the lift shaft enclosed.",
        },
        anh: [
          { f: "codien-1", chu: { vi: "Đi ống cấp thoát nước", en: "Water and drainage pipes" } },
          { f: "codien-2", chu: { vi: "Kéo dây điện, trát lại tường", en: "Wiring and re-plastering" } },
          { f: "codien-3", rong: true, chu: { vi: "Lắp khung trần, bọc hộp thang", en: "Ceiling grid and lift enclosure" } },
        ],
      },
      {
        ten: { vi: "Hoàn thiện và lắp nội thất", en: "Finishing and furniture" },
        ngan: { vi: "Hoàn thiện", en: "Finishing" },
        noiDung: {
          vi: "Lát gạch bông, ốp gạch thật lên tường, dựng khung cửa vòm màu xanh, lắp tủ, quầy và bộ chữ TATA Corner.",
          en: "Patterned floor tiles, a real brick wall, green arched door frames, then the cabinets, the counter and the TATA Corner lettering.",
        },
        anh: [
          { f: "hoanthien-1", chu: { vi: "Gạch bông và tường gạch", en: "Patterned tiles and brick wall" } },
          { f: "hoanthien-2", chu: { vi: "Khung cửa vòm mặt tiền", en: "Arched shopfront frame" } },
          { f: "hoanthien-3", chu: { vi: "Lắp tủ và kệ", en: "Installing cabinets and shelves" } },
          { f: "hoanthien-4", chu: { vi: "Gắn bộ chữ TATA Corner", en: "Mounting the TATA Corner sign" } },
          { f: "hoanthien-5", rong: true, chu: { vi: "Khu bếp tầng trên: sàn gạch sáng, tường sơn hai màu", en: "Upstairs kitchen: bright floor tiles, two-tone walls" } },
        ],
      },
      {
        ten: { vi: "Bàn giao và khai trương", en: "Handover and opening" },
        ngan: { vi: "Bàn giao", en: "Handover" },
        noiDung: {
          vi: "Treo đèn, đặt cây, treo tranh, đưa tủ bánh vào quầy rồi bàn giao. TATA Corner mở cửa đón khách với kệ bánh đầy.",
          en: "Lights hung, plants and pictures in place, display cases set into the counter, then handover. TATA Corner opened with its shelves full.",
        },
        baCot: true,
        anh: [
          { f: "bangiao-1", chu: { vi: "Quầy bánh ngày mở cửa", en: "The bread counter on opening day" } },
          { f: "bangiao-4", chu: { vi: "Thang hàng đã hoàn thiện, cạnh cầu thang", en: "The finished lift beside the stairs" } },
          { f: "bangiao-3", chu: { vi: "Hành lang và cầu thang", en: "Corridor and stairs" } },
          { f: "bangiao-2", rong: true, chu: { vi: "Khu vực khách ngồi trong ngày khai trương", en: "The seating area on opening day" } },
        ],
      },
    ],

    doiChieu: {
      ten: { vi: "Từ bản vẽ đến thực tế", en: "From drawing to reality" },
      cap: [
        { ve: "3d-quay", that: "that-quay", chu: { vi: "Quầy bán: bảng thực đơn đen, bộ chữ phát sáng và quầy ốp nẹp dọc giữ đúng thiết kế.", en: "Counter: black menu boards, backlit lettering and panelled front, as designed." } },
        { ve: "3d-phongkhach", that: "that-phongkhach", chu: { vi: "Khu khách ngồi: giữ tủ vòm và cửa vòm, mảng tường vẽ hoa đổi thành tường gạch thật.", en: "Seating area: the arched cabinet and doorway stayed; the floral mural became a real brick wall." } },
        { ve: "3d-sofa", that: "that-sofa", chu: { vi: "Góc sofa: sofa đỏ bên mảng tường tối màu vẽ tay.", en: "Sofa corner: a red sofa against a dark hand-drawn wall." } },
        { ve: "3d-mattien", that: "that-mattien", chu: { vi: "Mặt tiền: khung xanh bạc hà giữ nguyên, giàn hoa tím đổi thành giàn cây xanh.", en: "Shopfront: the mint frame stayed; the purple blooms became green trailing plants." } },
      ],
    },
  },
};
