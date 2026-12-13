/* Nội dung tiếng Việt. Sửa chữ trong dấu "..." – giữ nguyên tên khóa bên trái. */
(window.I18N = window.I18N || {}).vi = {
  meta: { title: "Đồng Tháp, theo dòng Mê Kông xanh", tagline: "Tour sinh thái 2 ngày 1 đêm" },
  ui: {
    skip: "Đi tới nội dung", menu: "Danh mục", langLabel: "Ngôn ngữ", home: "Trang chủ", close: "Đóng", zoomIn: "Phóng to", zoomOut: "Thu nhỏ", soon: "đang cập nhật",
    videoSoon: "Clip giới thiệu sắp có", foodCredit: "tổng hợp", imgSoon: "Ảnh sắp có",
    listen: "▶ Nghe thuyết minh", transcript: "Bản chữ của phần thuyết minh"
  },
  nav: ["Khám phá Đồng Tháp", "Bản đồ tương tác", "Chi tiết tour", "Cam kết du lịch có trách nhiệm"],

  hero: {
    script: "Chào mừng đến",
    intro: "Đất sen hồng, rừng tràm và những làng hoa trăm tuổi bên dòng sông Tiền.",
    cta: "Xem tour"
  },

  blocks: [
    { h: "Đồng Tháp ở đâu", img: "images/where.jpg", alt: "Bản đồ vùng Đồng Tháp Mười, sông Tiền, sông Hậu và đường từ TP.HCM",
      p: "Đồng Tháp nằm ở Đồng bằng sông Cửu Long, trải dài hai bờ sông Tiền và vùng trũng Đồng Tháp Mười. Từ ngày 1/7/2025, tỉnh hợp nhất với Tiền Giang, trung tâm hành chính đặt tại Mỹ Tho. Từ TP.HCM chỉ mất khoảng 3–4 giờ xe để đến đây." },
    { h: "Thiên nhiên", img: "images/nature.jpg", alt: "Đàn cò bay trên đồng cỏ ngập nước vùng Đồng Tháp Mười",
      p: "Vườn quốc gia Tràm Chim là khu Ramsar thứ tư của Việt Nam (2012), nơi sinh sống của hơn 230 loài chim nước, trong đó có sếu đầu đỏ. Rừng tràm, đồng sen bạt ngàn và mùa nước nổi làm nên cảnh quan riêng của vùng Đồng Tháp Mười." },
    { h: "Con người và văn hóa", img: "images/people.jpg", alt: "Người dân hái sen và chở sen bằng xuồng giữa đầm",
      p: "Đời sống ở đây gắn với sông nước và nhịp lên xuống của mùa nước nổi. Làng hoa Sa Đéc đã có hơn 100 năm tuổi, làng chiếu Định Yên vẫn dệt tay, và những buổi đờn ca tài tử vẫn vang lên bên hiên nhà. Khu di tích Xẻo Quýt lưu giữ ký ức kháng chiến giữa rừng tràm." },
    { h: "Ẩm thực", type: "food", alt: "Món ăn Đồng Tháp",
      p: "Ẩm thực Đồng Tháp mang hương vị đồng nội: cơm gói lá sen, gỏi ngó sen, cá lóc nướng trui, hủ tiếu Sa Đéc, nem Lai Vung. Vào mùa nước nổi, đừng bỏ lỡ cá linh và bông điên điển.",
      dishes: ["Cơm gói lá sen", "Gỏi ngó sen", "Cá lóc nướng trui", "Hủ tiếu Sa Đéc", "Nem Lai Vung", "Cá linh, bông điên điển"] },
    { h: "Tình hình du lịch", img: "images/tourism.jpg", alt: "Du khách chèo xuồng giữa rừng tràm",
      p: "Việt Nam đón 21,6 triệu lượt khách quốc tế sau 11 tháng năm 2026. Đồng Tháp giàu tiềm năng sinh thái nhưng chưa được quảng bá nhiều: 58% người trả lời khảo sát của chúng tôi chưa từng đến Đồng Tháp." },
    { h: "Mùa nên đi", type: "seasons", img: "images/seasons-sen.jpg", alt: "Hoa sen hồng nở rộ",
      p: "Mỗi mùa Đồng Tháp có một gương mặt riêng:",
      seasons: [
        { t: "Tháng 6 – 11", d: "Mùa sen nở rộ" },
        { t: "Tháng 8 – 12", d: "Mùa nước nổi, cá linh, điên điển" },
        { t: "Mùa khô", d: "Thích hợp ngắm chim ở Tràm Chim" },
        { t: "Gần Tết", d: "Làng hoa Sa Đéc đẹp nhất" }
      ] }
  ],

  map: {
    script: "Cùng khám phá", title: "Bản đồ tương tác",
    intro: "Bấm vào từng ghim để xem ảnh, điểm nổi bật và hoạt động. Ghim viền xanh chanh có số là điểm trong tour; đường màu xanh chanh là tuyến đường bộ thật của tour, đi lần lượt từ TP.HCM qua từng điểm theo lịch trình. Ghim viền trắng là điểm nên ghé thêm. Bấm « Chỉ đường » để xem đường từ điểm trước đó tới điểm đang chọn.",
    onlyTour: "Chỉ hiện điểm trong tour", listTitle: "Danh sách điểm",
    legendTitle: "Ký hiệu", legendBtn: "Ký hiệu",
    cats: { nature: "Thiên nhiên", bird: "Ngắm chim", flower: "Hoa và sen", historic: "Di tích", heritage: "Di sản kiến trúc", craft: "Làng nghề", food: "Quán ăn", stay: "Lưu trú", market: "Chợ" },
    inTour: "Có trong tour", also: "Nên ghé thêm", onTour: "Có trong tour – {d}",
    directions: "Chỉ đường", seeCatalogue: "Xem chi tiết tour", activities: "Hoạt động", approx: "Vị trí tương đối, cần xác nhận",
    dirTitle: "Chỉ đường", from: "Từ", to: "Đến", pickup: "🚐 TP.HCM (điểm đón tour)", pickupShort: "TP.HCM",
    legHint: "Bấm vào một chặng để xem đường trên bản đồ.",
    loading: "Đang tìm đường…", routeError: "Chưa tìm được đường lúc này. Hãy thử lại hoặc mở Google Maps.",
    byCar: "Ước tính đi ô tô", openGoogle: "Mở trong Google Maps", clear: "Xóa đường",
    tourBtn: "🚐 Đường đi cả tour", tourTitle: "Đường đi cả tour", total: "Tổng cộng",
    units: { h: "giờ", min: "phút" },
    steps: {
      depart: "Xuất phát", arrive: "Đến nơi", cont: "Đi tiếp", onto: "vào {name}",
      roundabout: "Vào vòng xuyến, ra lối thứ {n}", keepLeft: "Đi về bên trái", keepRight: "Đi về bên phải",
      turn: { left: "Rẽ trái", right: "Rẽ phải", "slight left": "Chếch sang trái", "slight right": "Chếch sang phải",
        "sharp left": "Rẽ gắt sang trái", "sharp right": "Rẽ gắt sang phải", straight: "Đi thẳng", uturn: "Quay đầu" }
    }
  },

  cat: {
    credit: "nguồn: Sao Media",
    script: "Chi tiết tour", title: "Theo dòng Mê Kông xanh",
    subtitle: "Tour sinh thái 2 ngày 1 đêm: Tràm Chim, đồng sen Tháp Mười, Xẻo Quýt, làng hoa Sa Đéc",
    desc: "Hai ngày chậm rãi giữa vùng đất ngập nước Đồng Tháp Mười: đi xuồng qua rừng tràm, đặt lờ cùng người dân, ngắm hoàng hôn trên đồng sen và học trồng hoa ở Sa Đéc. Đoàn nhỏ tối đa 15 khách, ngủ homestay ở Sa Đéc, mỗi điểm dừng đều có một hoạt động làm cùng người địa phương.",
    factsTitle: "Thông tin nhanh",
    facts: [
      { k: "Thời gian", v: "2 ngày 1 đêm, khởi hành thứ Bảy" },
      { k: "Đón / trả", v: "TP.HCM" },
      { k: "Hành trình", v: "TP.HCM – Tràm Chim – Tháp Mười – Xẻo Quýt – Sa Đéc – TP.HCM" },
      { k: "Phương tiện", v: "Xe 16 chỗ, xuồng ba lá, đi bộ" },
      { k: "Lưu trú", v: "1 đêm homestay ở Sa Đéc (Woods House Homestay)" },
      { k: "Quy mô", v: "Tối đa 15 khách" }
    ],
    summaryTitle: "Lịch trình tóm tắt",
    summary: [
      { d: "Ngày 1", t: "Tràm Chim, đặt lờ cùng hộ dân vùng đệm, hoàng hôn ở đồng sen, đờn ca tài tử, ngủ homestay ở Sa Đéc." },
      { d: "Ngày 2", t: "Xuồng ba lá ở Xẻo Quýt, nấu ăn và chăm hoa cùng người dân Sa Đéc, về TP.HCM." }
    ],
    whyTitle: "Vì sao chọn tour này",
    why: ["Đoàn nhỏ, tối đa 15 khách", "Làm cùng người dân chứ không chỉ tham quan", "Không có khu du lịch nhân tạo", "Giá công khai từng khoản", "Hướng dẫn viên ba thứ tiếng: Việt, Pháp, Anh"],
    progTitle: "Lịch trình cụ thể",
    tabs: ["Ngày 1", "Ngày 2", "Phương án 3N2Đ"],
    day1Intro: "Đồng Tháp Mười: rừng tràm, chim và sen. Bữa ăn: sáng, trưa, tối.",
    day1: [
      { t: "05:00", a: "Khởi hành từ TP.HCM", d: "Xe 16 chỗ đón khách. Hướng dẫn viên phát bình nước cá nhân và túi vải đựng rác dùng cho cả chuyến." },
      { t: "07:00", a: "Ăn sáng dọc đường", d: "Quán hủ tiếu gia đình ở Tiền Giang (nay thuộc Đồng Tháp), không vào trạm dừng lớn." },
      { t: "09:30", a: "Vườn quốc gia Tràm Chim (Tam Nông)", d: "Khu Ramsar năm 2012, hơn 230 loài chim nước như sếu đầu đỏ, ngan cánh trắng, cốc đế. Đi xuồng ngắm chim qua rừng tràm và đồng cỏ ngập nước." },
      { t: "10:45", a: "Giăng lưới, đặt lờ ở kênh Mười Nhẹ", d: "Hoạt động chính thức của Khu du lịch Tràm Chim, làm dọc hai bờ kênh Mười Nhẹ thuộc phân khu A1. Người dân vùng đệm trực tiếp hướng dẫn giăng lưới, giăng câu, cắm câu, đặt lờ, dỡ chà và kể chuyện mùa nước nổi." },
      { t: "12:15", a: "Ăn trưa bằng chính mẻ cá vừa bắt", d: "Tại nhà hàng của Khu du lịch Tràm Chim. Cá khách tự tay bắt được nhà hàng chế biến miễn phí thành món ăn gia đình, ăn kèm món mùa nước nổi: cá linh, bông điên điển, canh chua, rau đồng." },
      { t: "13:30", a: "Đài quan sát và chuyện sếu đầu đỏ", d: "Nghỉ trưa dưới bóng tràm rồi lên đài quan sát. Cán bộ của vườn kể về sếu đầu đỏ và cây lúa ma." },
      { t: "15:30", a: "Di chuyển sang Tháp Mười", d: "Khoảng 1 giờ xe." },
      { t: "16:30", a: "Đồng Sen Tháp Mười và hoàng hôn", d: "Chèo xuồng giữa đồng, học hái gương sen và lấy tim sen cùng nông dân. Khoảng 17:15 dành 30 phút chụp ảnh hoàng hôn. Ngoài mùa sen: xem người dân chăm ruộng và làm trà tim sen." },
      { t: "18:00", a: "Di chuyển về Sa Đéc", d: "Khoảng 1 giờ 15 xe." },
      { t: "19:15", a: "Ăn tối và nhận phòng ở Woods House Homestay", d: "Homestay ở 186/1 đường Rạch Ngã Am, khóm Tân An, Sa Đéc, gần làng hoa Tân Quy Đông. Bữa tối có cơm gói lá sen và gỏi ngó sen." },
      { t: "20:30", a: "Đờn ca tài tử ở homestay", d: "Nhóm đờn ca tài tử địa phương biểu diễn, có giới thiệu bằng tiếng Pháp và tiếng Anh. Khách có thể học hát một câu vọng cổ." }
    ],
    day2Intro: "Xẻo Quýt và Sa Đéc: rừng tràm, ký ức và hoa. Bữa ăn: sáng, trưa.",
    day2: [
      { t: "05:30", a: "Dạo làng hoa lúc sáng sớm (tùy chọn)", d: "Đi bộ từ homestay ra làng hoa, xem nông dân tưới hoa và chụp ảnh lúc bình minh." },
      { t: "06:00", a: "Ăn sáng tại homestay", d: "Bánh, xôi hoặc cháo, cà phê phin. Lên xe lúc 06:30, khoảng 1 giờ đến Xẻo Quýt." },
      { t: "07:30", a: "Khu di tích Xẻo Quýt (Cao Lãnh)", d: "Căn cứ cách mạng hơn 63 ha giữa rừng tràm, Di tích lịch sử cấp quốc gia (1992). Ngồi xuồng ba lá do người địa phương chèo, len qua kênh rạch vào các hầm chữ A, chữ Z. Nắng sớm xuyên rừng tràm là lúc chụp ảnh đẹp nhất." },
      { t: "10:00", a: "Quay lại Sa Đéc", d: "Khoảng 1 giờ xe." },
      { t: "11:00", a: "Ăn trưa tại nhà dân ở làng hoa", d: "Ví dụ Ngôi nhà Hoa Ếch, nhà dân đầu tiên ở Sa Đéc mở cửa đón khách lưu trú. Khách cùng chủ nhà nấu hủ tiếu Sa Đéc." },
      { t: "13:00", a: "Một buổi làm nông dân trồng hoa", d: "Làng hoa Tân Quy Đông hơn 100 năm tuổi. Học chọn giống, ươm cây, tưới và bón theo cách truyền thống, xem cách trồng hoa trên giàn cao. Mỗi khách tự tay trồng một chậu hoa nhỏ mang về." },
      { t: "15:00", a: "Dạo làng hoa và chụp ảnh", d: "Đi bộ hoặc đạp xe qua các nhà vườn, lên đài ngắm cảnh. Mua hoa, trà sen, đặc sản trực tiếp từ các hộ đã đón đoàn." },
      { t: "16:00", a: "Khởi hành về TP.HCM", d: "Trên xe: gửi link khảo sát để khách đánh giá chuyến đi." },
      { t: "19:30", a: "Về đến TP.HCM", d: "Trả khách tại điểm đón." }
    ],
    option3Intro: "Giữ nguyên Ngày 1, ngủ đêm thứ hai ở Sa Đéc và thêm một ngày về làng nghề – nhịp đi chậm hơn cho gia đình có trẻ em và người lớn tuổi.",
    option3: [
      { d: "Ngày 1", t: "Như bản 2N1Đ: Tràm Chim, vùng đệm, đồng sen, đờn ca tài tử, ngủ homestay ở Sa Đéc." },
      { d: "Ngày 2", t: "Sáng Xẻo Quýt, chiều làng hoa Sa Đéc không vội, tối ngủ nhà dân trong làng hoa." },
      { d: "Ngày 3", t: "Sáng làng chiếu Định Yên hơn 200 năm tuổi: xem và thử dệt chiếu, thăm đình Định Yên. Trưa ăn cơm quê, chiều về TP.HCM." }
    ],
    option3Price: "Giá dự kiến: 3.390.000 đ/người lớn",
    priceTitle: "Giá tham khảo", priceValue: "2.290.000", priceUnit: "VND / người lớn",
    priceNote: "Đoàn 12–15 khách. Bảng giá công khai từng khoản, không thu thêm tại điểm. Đây là con số ước tính cho bài tiểu luận.",
    priceHead: ["Khoản", "Số tiền / khách"],
    priceRows: [
      ["Xe 16 chỗ đưa đón 2 ngày", "600.000 đ"],
      ["1 đêm homestay ở Sa Đéc (Woods House)", "350.000 đ"],
      ["5 bữa ăn", "600.000 đ"],
      ["Vé tham quan, xuồng ở Tràm Chim, đồng sen, Xẻo Quýt", "200.000 đ"],
      ["Thù lao hộ dân và nhóm đờn ca tài tử", "300.000 đ"],
      ["Hướng dẫn viên ba thứ tiếng, bảo hiểm, bình nước", "240.000 đ"],
      ["Tổng", "2.290.000 đ"]
    ],
    incTitle: "Giá đã bao gồm",
    inc: ["Xe 16 chỗ đưa đón", "1 đêm Woods House Homestay ở Sa Đéc", "5 bữa ăn theo lịch trình", "Vé và xuồng ở Tràm Chim, đồng sen, Xẻo Quýt", "Thù lao hộ dân (đặt lờ, hái sen, chăm hoa)", "Buổi đờn ca tài tử", "Hướng dẫn viên tiếng Việt, Pháp, Anh", "Bình nước và túi vải", "Bảo hiểm du lịch"],
    excTitle: "Giá không bao gồm",
    exc: ["Thuế VAT", "Đồ uống ngoài bữa ăn", "Mua sắm cá nhân", "Tiền boa"],
    forTitle: "Tour phù hợp với",
    for: ["Bạn trẻ, sinh viên, gia đình", "Khách thích thiên nhiên và đời sống địa phương", "Khách quốc tế nói tiếng Pháp, tiếng Anh"],
    tipsTitle: "Lưu ý khi tham gia",
    tips: ["Mang CCCD hoặc hộ chiếu", "Giày dép dễ lội nước, quần áo dài tay nhẹ", "Giờ đón 05:00 – vui lòng có mặt sớm 10 phút", "Luôn mặc áo phao khi đi xuồng", "Mang bình nước riêng, kem chống nắng, nón, thuốc chống muỗi", "Báo trước nếu ăn chay, dị ứng hoặc đi lại khó khăn", "Ống nhòm nếu thích ngắm chim; tiền mặt để mua đặc sản của hộ dân", "Lịch trình có thể đổi theo thời tiết và mùa nước"],
    cancelTitle: "Hủy và đổi tour",
    cancel: ["Hủy trước 7 ngày: miễn phí", "Hủy từ 3 đến 7 ngày: mất 50% giá tour", "Hủy trong vòng 3 ngày: mất 100%", "Đổi ngày khởi hành miễn phí 1 lần nếu báo trước 7 ngày"],
    contactTitle: "Liên hệ đặt tour", contactText: "Để lại lời nhắn, chúng tôi trả lời trong 24 giờ.",
    phone: "SĐT", email: "Email", bookBtn: "Đặt tour"
  },

  resp: {
    script: "Những", title: "Cam kết",
    intro: "Tour làm gì cho môi trường và cho người dân nơi đoàn đi qua.",
    cards: [
      { h: "Bảo vệ môi trường", p: "Không phát chai nhựa; xuồng chèo tay ở Xẻo Quýt và đồng sen; giữ yên lặng khi ngắm chim; không bẻ cây, hái hoa ngoài phần chủ vườn cho phép." },
      { h: "Phát triển bền vững", p: "Đoàn tối đa 15 khách để không gây áp lực lên khu bảo tồn; tôn trọng lịch của vườn quốc gia và mùa sinh sản của chim." },
      { h: "Tiêu dùng có trách nhiệm", p: "Ăn, ngủ, đi xuồng qua hộ dân và trả tiền trực tiếp; mua đặc sản của chính hộ đón đoàn; giá công khai từng khoản. Ở Tràm Chim, buổi giăng lưới, đặt lờ do người dân vùng đệm hướng dẫn, tạo thêm sinh kế cho họ; người dân 4 xã vùng đệm được tập huấn để làm \"người kể chuyện\" cho du khách." },
      { h: "Đa dạng văn hóa", p: "Thuyết minh ba thứ tiếng; đờn ca tài tử; học trồng hoa và nấu ăn cùng người dân; tôn trọng di tích Xẻo Quýt." },
      { h: "Tiếp cận cho mọi người", p: "Hỏi trước nhu cầu ăn chay, dị ứng, đi lại khó khăn; có phương án đi bộ trên bờ thay xuồng; trang web ba thứ tiếng, có phụ đề và thuyết minh bằng giọng nói." }
    ],
    rulesTitle: "Quy tắc của du khách sinh thái",
    rules: [
      { i: "💧", t: "Mang bình nước riêng" },
      { i: "🚯", t: "Không xả rác xuống kênh rạch" },
      { i: "🤫", t: "Giữ yên lặng trong rừng và khi ngắm chim" },
      { i: "🌸", t: "Không hái hoa, bẻ cây khi chưa được phép" },
      { i: "📷", t: "Hỏi trước khi chụp ảnh người dân" },
      { i: "🛍️", t: "Mua đặc sản trực tiếp từ hộ dân" }
    ],
    surveyTitle: "Kết quả khảo sát",
    stats: [
      { n: 90, t: "thấy bảo vệ môi trường khi đi du lịch là quan trọng" },
      { n: 90, t: "sẵn lòng trả thêm cho một tour thân thiện môi trường" },
      { n: 72, t: "sẵn sàng mang bình nước cá nhân" },
      { n: 78, t: "từng gặp tình trạng chặt chém, vì vậy tour công khai giá" }
    ],
    surveyNote: "Khảo sát trực tuyến, 50 người trả lời, từ 8 đến 11/12/2026.",
    surveyBtn: "Xem kết quả khảo sát"
  },

  footer: {
    author: "Tác giả", course: "Môn học", school: "Trường", year: "Năm học", contact: "Liên hệ",
    survey: "Khảo sát", surveyBtn: "Kết quả khảo sát",
    academic: "Sản phẩm phục vụ mục đích học thuật.",
    mapCredit: "Bản đồ © cộng đồng OpenStreetMap"
  }
};
