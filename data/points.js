/* =========================================================
   DANH SÁCH ĐIỂM TRÊN BẢN ĐỒ
   Thêm / bớt điểm: chép một khối { ... } rồi sửa, không cần sửa code.
   - cat: nature | bird | flower | historic | heritage | craft | food | stay | market (có thể nhiều loại, loại đầu là biểu tượng)
   - order: số thứ tự trong tour (bỏ trống = điểm tham khảo)
   - day: "1" | "2" | "1n" (đêm 1)
   - lat, lng: tọa độ (chuột phải trên Google Maps → bấm dòng số đầu tiên để chép)
   - approx: true nếu tọa độ chỉ là ước lượng
   - images: ảnh trong thư mục images/points/ (dưới 300 KB)
   ========================================================= */
window.POINTS = [
  {
    id: "tram-chim", order: 1, day: "1", cat: ["nature", "bird"], lat: 10.7050, lng: 105.5350, approx: true,
    images: ["images/points/tram-chim-1.jpg", "images/points/tram-chim-2.jpg", "images/points/tram-chim-3.jpg", "images/points/tram-chim-4.jpg", "images/points/tram-chim-5.jpg", "images/points/tram-chim-6.jpg", "images/points/tram-chim-7.jpg", "images/points/tram-chim-8.jpg"], credit: "Kiến Vi Vu & EXO Trails",
    name: { fr: "Parc national de Tràm Chim", en: "Tràm Chim National Park", vi: "Vườn quốc gia Tràm Chim" },
    desc: {
      fr: "Quatrième site Ramsar du Vietnam (2012), plus de 230 espèces d'oiseaux d'eau dont la grue antigone, au milieu des melaleucas et des prairies inondées.",
      en: "Vietnam's fourth Ramsar site (2012), with 230+ waterbird species including the sarus crane, among melaleuca forest and flooded grassland.",
      vi: "Khu Ramsar thứ tư của Việt Nam (2012), hơn 230 loài chim nước, có sếu đầu đỏ, giữa rừng tràm và đồng cỏ ngập nước."
    },
    acts: {
      fr: ["Balade en barque", "Tour d'observation", "Histoire des grues et du « riz fantôme »"],
      en: ["Boat ride", "Observation tower", "Stories of cranes and wild “ghost rice”"],
      vi: ["Đi xuồng", "Lên đài quan sát", "Nghe chuyện sếu đầu đỏ và lúa ma"]
    }
  },
  {
    id: "vung-dem", order: 2, day: "1", cat: ["food"], lat: 10.6880, lng: 105.5620, approx: true,
    images: ["images/points/vung-dem-1.jpg", "images/points/vung-dem-2.jpg", "images/points/vung-dem-3.jpg", "images/points/vung-dem-4.jpg", "images/points/vung-dem-5.jpg"], credit: "Hồng Thái/TTXVN & Tuổi Trẻ video",
    name: { fr: "Canal Mười Nhẹ et restaurant de la zone touristique de Tràm Chim", en: "Mười Nhẹ canal and Tràm Chim tourist area restaurant", vi: "Kênh Mười Nhẹ và nhà hàng Khu du lịch Tràm Chim" },
    desc: {
      fr: "Pêche traditionnelle le long du canal Mười Nhẹ (sous-zone A1 de la zone touristique de Tràm Chim), encadrée par des habitants de la zone tampon formés comme « conteurs ». Le restaurant de la zone touristique cuisine ensuite gratuitement le poisson pêché pour le déjeuner.",
      en: "Traditional fishing along the Mười Nhẹ canal (sub-zone A1 of the Tràm Chim tourist area), led by buffer-zone villagers trained as local “storytellers”. The tourist area restaurant then cooks your catch for lunch free of charge.",
      vi: "Đánh bắt cá truyền thống dọc hai bờ kênh Mười Nhẹ (phân khu A1, Khu du lịch Tràm Chim), do người dân vùng đệm trực tiếp hướng dẫn, họ được tập huấn để làm \"người kể chuyện\". Cá bắt được, nhà hàng của khu du lịch chế biến miễn phí thành bữa trưa."
    },
    acts: {
      fr: ["Tendre filets et lignes", "Poser les nasses, relever les abris à poissons", "Histoires de la saison des crues", "Déjeuner de sa propre pêche"],
      en: ["Cast nets and fishing lines", "Set fish traps, lift brush shelters", "Flood-season stories", "Lunch from your own catch"],
      vi: ["Giăng lưới, giăng câu, cắm câu", "Đặt lờ, dỡ chà", "Nghe kể chuyện mùa nước nổi", "Ăn trưa bằng cá tự bắt"]
    }
  },
  {
    id: "dong-sen", order: 3, day: "1", cat: ["flower"], lat: 10.5508, lng: 105.8322, approx: true,
    images: ["images/points/dong-sen-1.jpg", "images/points/dong-sen-2.jpg", "images/points/dong-sen-3.jpg", "images/points/dong-sen-4.jpg", "images/points/dong-sen-5.jpg"], credit: "Sao Media",
    name: { fr: "Champs de lotus de Tháp Mười", en: "Tháp Mười lotus fields", vi: "Đồng Sen Tháp Mười" },
    desc: {
      fr: "Le plus grand champ de lotus de la province, magnifique de juin à novembre, surtout au coucher du soleil.",
      en: "The province's largest lotus field, at its best from June to November, especially at sunset.",
      vi: "Nơi có nhiều sen nhất Đồng Tháp, đẹp nhất từ tháng 6 đến tháng 11, nhất là lúc hoàng hôn."
    },
    acts: {
      fr: ["Barque à rames", "Cueillette des graines de lotus", "Photos au coucher du soleil"],
      en: ["Rowing boat", "Picking lotus pods", "Sunset photos"],
      vi: ["Chèo xuồng", "Hái sen", "Chụp ảnh hoàng hôn"]
    }
  },
  {
    id: "woods-house", order: 4, day: "1n", cat: ["stay"], lat: 10.2980, lng: 105.7465, approx: true,
    images: ["images/points/woods-house-1.jpg", "images/points/woods-house-2.jpg", "images/points/woods-house-3.jpg", "images/points/woods-house-4.jpg", "images/points/woods-house-5.jpg", "images/points/woods-house-6.jpg"], credit: "Google Maps (Woods House Homestay)",
    name: { fr: "Woods House Homestay (Sa Đéc)", en: "Woods House Homestay (Sa Đéc)", vi: "Woods House Homestay (Sa Đéc)" },
    desc: {
      fr: "186/1 rue Rạch Ngã Am, quartier Tân An, Sa Đéc, près du village des fleurs de Tân Quy Đông. Nuit chez l'habitant après les lotus de Tháp Mười.",
      en: "186/1 Rạch Ngã Am street, Tân An ward, Sa Đéc, near the Tân Quy Đông flower village. Overnight homestay after the Tháp Mười lotus fields.",
      vi: "186/1 đường Rạch Ngã Am, khóm Tân An, Sa Đéc, gần làng hoa Tân Quy Đông. Nghỉ đêm sau buổi chiều ở đồng sen Tháp Mười."
    },
    acts: {
      fr: ["Dîner riz en feuille de lotus", "Soirée đờn ca tài tử", "Balade matinale au village des fleurs"],
      en: ["Rice-in-lotus-leaf dinner", "Đờn ca tài tử evening", "Early-morning walk in the flower village"],
      vi: ["Ăn tối cơm gói lá sen", "Nghe đờn ca tài tử", "Dạo làng hoa lúc sáng sớm"]
    }
  },
  {
    id: "xeo-quyt", order: 5, day: "2", cat: ["historic", "nature"], lat: 10.4006, lng: 105.7705, approx: true,
    images: ["images/points/xeo-quyt-1.jpg", "images/points/xeo-quyt-2.jpg", "images/points/xeo-quyt-3.jpg", "images/points/xeo-quyt-4.jpg", "images/points/xeo-quyt-5.jpg", "images/points/xeo-quyt-6.jpg", "images/points/xeo-quyt-7.jpg", "images/points/xeo-quyt-8.jpg"], credit: "Thu Duc Travel",
    name: { fr: "Site historique de Xẻo Quýt", en: "Xẻo Quýt historic site", vi: "Khu di tích Xẻo Quýt" },
    desc: {
      fr: "Ancienne base de la résistance cachée dans 63 ha de melaleucas, site historique national depuis 1992.",
      en: "Former resistance base hidden in 63 ha of melaleuca forest, national historic site since 1992.",
      vi: "Căn cứ cách mạng giữa hơn 63 ha rừng tràm, Di tích lịch sử cấp quốc gia từ năm 1992."
    },
    acts: {
      fr: ["Barque à travers la forêt", "Abris en A et en Z"],
      en: ["Rowing boat through the forest", "A- and Z-shaped bunkers"],
      vi: ["Xuồng ba lá qua rừng tràm", "Xem hầm chữ A, chữ Z"]
    }
  },
  {
    id: "hoa-ech", order: 6, day: "2", cat: ["food", "stay"], lat: 10.3090, lng: 105.7630, approx: true,
    images: ["images/points/hoa-ech-1.jpg", "images/points/hoa-ech-2.jpg", "images/points/hoa-ech-3.jpg", "images/points/hoa-ech-4.jpg"], credit: "Flower & Frog Restaurant",
    name: { fr: "Maison d'hôtes Hoa Ếch (Sa Đéc)", en: "Hoa Ếch homestay (Sa Đéc)", vi: "Ngôi nhà Hoa Ếch (Sa Đéc)" },
    desc: {
      fr: "Première maison d'hôtes de Sa Đéc (2016), au cœur du village des fleurs.",
      en: "Sa Đéc's first homestay (2016), in the heart of the flower village.",
      vi: "Nhà dân đầu tiên ở Sa Đéc mở cửa đón khách lưu trú (2016), ngay trong làng hoa."
    },
    acts: {
      fr: ["Cuisiner le hủ tiếu de Sa Đéc avec l'hôte"],
      en: ["Cook Sa Đéc hủ tiếu with the host"],
      vi: ["Nấu hủ tiếu Sa Đéc cùng chủ nhà"]
    }
  },
  {
    id: "lang-hoa", order: 7, day: "2", cat: ["flower"], lat: 10.3120, lng: 105.7700, approx: true,
    images: ["images/points/lang-hoa-1.jpg", "images/points/lang-hoa-2.jpg", "images/points/lang-hoa-3.jpg", "images/points/lang-hoa-4.jpg", "images/points/lang-hoa-5.jpg"], credit: "Thu Duc Travel",
    name: { fr: "Village des fleurs de Sa Đéc (Tân Quy Đông)", en: "Sa Đéc flower village (Tân Quy Đông)", vi: "Làng hoa Sa Đéc (Tân Quy Đông)" },
    desc: {
      fr: "Plus de 100 ans de tradition horticole, avec ses cultures sur treillis surélevés.",
      en: "Over 100 years of flower growing, famous for its raised trellis beds.",
      vi: "Làng hoa hơn 100 năm tuổi, nổi tiếng với cách trồng hoa trên giàn cao."
    },
    acts: {
      fr: ["Jardiner avec les horticulteurs", "Rempoter une plante", "Belvédère"],
      en: ["Garden with the growers", "Pot your own plant", "Viewing tower"],
      vi: ["Chăm hoa cùng nông dân", "Trồng một chậu hoa", "Lên đài ngắm cảnh"]
    }
  },

  /* ---------- Điểm tham khảo (không trong tour) ---------- */
  {
    id: "huynh-thuy-le", cat: ["heritage"], lat: 10.2926, lng: 105.7616,
    images: ["images/points/huynh-thuy-le-1.jpg", "images/points/huynh-thuy-le-2.jpg", "images/points/huynh-thuy-le-3.jpg", "images/points/huynh-thuy-le-4.jpg", "images/points/huynh-thuy-le-5.jpg"], credit: "Thu Duc Travel",
    name: { fr: "Maison de Huỳnh Thủy Lê", en: "Huỳnh Thủy Lê ancient house", vi: "Nhà cổ Huỳnh Thủy Lê" },
    desc: {
      fr: "Demeure sino-française de 1895, liée au roman L'Amant de Marguerite Duras.",
      en: "Sino-French mansion from 1895, linked to Marguerite Duras's novel The Lover.",
      vi: "Ngôi nhà kiến trúc Hoa – Pháp xây năm 1895, gắn với tiểu thuyết L'Amant của Marguerite Duras."
    },
    acts: { fr: ["Visite de la maison"], en: ["House visit"], vi: ["Tham quan nhà cổ"] }
  },
  {
    id: "kien-an-cung", cat: ["heritage"], lat: 10.2915, lng: 105.7597,
    images: ["images/points/kien-an-cung-1.jpg", "images/points/kien-an-cung-2.jpg", "images/points/kien-an-cung-3.jpg", "images/points/kien-an-cung-4.jpg"], credit: "Thu Duc Travel",
    name: { fr: "Pagode Kiến An Cung", en: "Kiến An Cung pagoda", vi: "Chùa Kiến An Cung" },
    desc: {
      fr: "Pagode de la communauté chinoise du Fujian (1924), aux sculptures et porcelaines raffinées.",
      en: "Fujianese Chinese pagoda (1924) with fine carvings and porcelain decoration.",
      vi: "Ngôi chùa của người Hoa Phúc Kiến (1924), nổi bật với chạm khắc và trang trí sành sứ."
    },
    acts: { fr: ["Architecture et sculptures"], en: ["Architecture and carvings"], vi: ["Ngắm kiến trúc, chạm khắc"] }
  },
  {
    id: "nguyen-sinh-sac", cat: ["historic"], lat: 10.4697, lng: 105.6407,
    images: ["images/points/nguyen-sinh-sac-1.jpg", "images/points/nguyen-sinh-sac-2.jpg", "images/points/nguyen-sinh-sac-3.jpg", "images/points/nguyen-sinh-sac-4.jpg"], credit: "huongsen",
    name: { fr: "Mausolée de Nguyễn Sinh Sắc (Cao Lãnh)", en: "Nguyễn Sinh Sắc memorial (Cao Lãnh)", vi: "Khu di tích Lăng cụ Phó bảng Nguyễn Sinh Sắc" },
    desc: {
      fr: "Site dédié au père du président Hồ Chí Minh, entouré d'un parc arboré.",
      en: "Memorial to President Hồ Chí Minh's father, set in a shady park.",
      vi: "Khu tưởng niệm thân sinh Chủ tịch Hồ Chí Minh, trong khuôn viên nhiều cây xanh."
    },
    acts: { fr: ["Visite du mausolée et de la maison"], en: ["Visit the tomb and house"], vi: ["Viếng lăng, thăm nhà sàn"] }
  },
  {
    id: "gao-giong", cat: ["nature", "bird"], lat: 10.6000, lng: 105.6460, approx: true,
    images: ["images/points/gao-giong-1.jpg", "images/points/gao-giong-2.jpg", "images/points/gao-giong-3.jpg", "images/points/gao-giong-4.jpg", "images/points/gao-giong-5.jpg", "images/points/gao-giong-6.jpg"], credit: "VN Guide & Thu Duc Travel",
    name: { fr: "Écoparc de Gáo Giồng", en: "Gáo Giồng eco-park", vi: "Khu du lịch sinh thái Gáo Giồng" },
    desc: {
      fr: "Forêt de melaleucas et colonie d'oiseaux, idéale en barque à la fin de la journée.",
      en: "Melaleuca forest and bird colony, best explored by boat late in the day.",
      vi: "Rừng tràm và sân chim, đẹp nhất khi đi xuồng vào cuối ngày."
    },
    acts: { fr: ["Barque", "Observation des oiseaux"], en: ["Boat ride", "Birdwatching"], vi: ["Đi xuồng", "Ngắm chim"] }
  },
  {
    id: "go-thap", cat: ["historic"], lat: 10.6300, lng: 105.8900, approx: true,
    images: ["images/points/go-thap-1.jpg", "images/points/go-thap-2.jpg", "images/points/go-thap-3.jpg", "images/points/go-thap-4.jpg"], credit: "Thu Duc Travel",
    name: { fr: "Site archéologique de Gò Tháp", en: "Gò Tháp archaeological site", vi: "Khu di tích Gò Tháp" },
    desc: {
      fr: "Vestiges de la culture Óc Eo et lieu de mémoire du héros Thiên Hộ Dương.",
      en: "Remains of the ancient Óc Eo culture and memorial to the hero Thiên Hộ Dương.",
      vi: "Dấu tích văn hóa Óc Eo và nơi tưởng niệm Thiên Hộ Dương, Đốc binh Kiều."
    },
    acts: { fr: ["Musée et vestiges"], en: ["Museum and ruins"], vi: ["Xem hiện vật, đền thờ"] }
  },
  {
    id: "dinh-yen", cat: ["craft"], lat: 10.3360, lng: 105.5920, approx: true,
    images: ["images/points/dinh-yen-1.jpg", "images/points/dinh-yen-2.jpg", "images/points/dinh-yen-3.jpg", "images/points/dinh-yen-4.jpg"], credit: "Thu Duc Travel",
    name: { fr: "Village de nattes de Định Yên", en: "Định Yên mat-weaving village", vi: "Làng chiếu Định Yên" },
    desc: {
      fr: "Plus de 200 ans de tissage de nattes colorées ; inclus dans l'option 3 jours / 2 nuits.",
      en: "Over 200 years of colourful mat weaving; included in the 3-day / 2-night option.",
      vi: "Làng dệt chiếu hơn 200 năm tuổi; có trong phương án 3 ngày 2 đêm."
    },
    acts: { fr: ["Voir et essayer le tissage"], en: ["Watch and try weaving"], vi: ["Xem và thử dệt chiếu"] }
  },
  {
    id: "lai-vung", cat: ["nature"], lat: 10.2680, lng: 105.6600, approx: true,
    images: ["images/points/lai-vung-1.jpg", "images/points/lai-vung-2.jpg", "images/points/lai-vung-3.jpg", "images/points/lai-vung-4.jpg"], credit: "Thu Duc Travel",
    name: { fr: "Vergers de mandarines roses de Lai Vung", en: "Lai Vung pink tangerine orchards", vi: "Vườn quýt hồng Lai Vung" },
    desc: {
      fr: "Vergers de mandarines roses, spectaculaires à l'approche du Têt.",
      en: "Pink tangerine orchards, spectacular in the weeks before Tết.",
      vi: "Vườn quýt hồng trĩu quả, đẹp nhất những tuần trước Tết."
    },
    acts: { fr: ["Cueillette de fruits"], en: ["Fruit picking"], vi: ["Hái quýt tại vườn"] }
  }
];
