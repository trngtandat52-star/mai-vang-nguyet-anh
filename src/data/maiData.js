// Dữ liệu sản phẩm và thông tin Nhà Vườn Mai Vàng Nguyệt Ánh (Chợ Lách, Bến Tre)

export const GARDEN_INFO = {
  name: "MAI VÀNG NGUYỆT ÁNH",
  brandName: "Nhà Vườn Mai Vàng Nguyệt Ánh",
  slogan: "Tinh hoa mai vàng – Gửi trọn sắc xuân",
  description: "Vườn Mai Nguyệt Ánh chuyên cung cấp mai giống và các loại mai ghép như Giảo Thủ Đức, Cúc Thọ Hương, Siêu Bông Sài Gòn. Tư vấn chọn giống, kích thước cây và hướng dẫn kỹ thuật trồng mai.",
  establishedYear: 1996,
  experienceYears: "Hơn 28 năm",
  artisan: "Nghệ nhân Nguyệt Ánh",
  hotline: "0848 566 180",
  hotlineRaw: "0848566180",
  zaloUrl: "https://zalo.me/0848566180",
  facebookUrl: "https://facebook.com",
  email: "maivangnguyetanh.bentre@gmail.com",
  address: "Vườn Mai Nguyệt Ánh",
  gardenArea: "Hơn 18.000 m²",
  operatingHours: "06:30 - 18:30 (Mở cửa tất cả các ngày trong tuần)",
  stats: [
    { value: "Mai giống", label: "Cây giống để lựa chọn" },
    { value: "3+", label: "Dòng mai ghép phổ biến" },
    { value: "Tư vấn", label: "Chọn giống phù hợp" },
    { value: "Chợ Lách", label: "Bến Tre" },
  ],
};

export const CATEGORIES = [
  { id: "all", name: "Tất cả dòng mai", icon: "Sparkles" },
  { id: "mai-giao", name: "Các loại Mai Giảo", icon: "Flower2" },
  { id: "giong-moi", name: "Mai Giống Mới & Đột Biến", icon: "Sparkles" },
];

export const PRODUCTS = [
  // --- CÁC LOẠI MAI GIẢO ---
  {
    id: "mv-giao-01",
    code: "MV-GIAO01",
    name: "Mai Ghép Giảo Thủ Đức Chuẩn Nụ (Bonsai Mini Để Bàn)",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 1250000,
    priceFormatted: "1.250.000 đ",
    originalPrice: "1.500.000 đ",
    height: "42cm (Gốc nhỏ gọn)",
    trunkGirth: "Hoành 12cm, gốc quái đế nở",
    age: "5 năm tuổi (Mắt ghép 3 năm thuần)",
    style: "Bonsai Mini Dáng Lắc (Cỡ Nhỏ Để Bàn)",
    flowerType: "Giảo Thủ Đức F1 10 - 12 cánh to dày, vàng óng",
    bloomRate: "Hơn 120 nụ tròn đều, nở kín cây từ 29 Tết",
    potType: "Chậu gốm men lam cổ dáng tròn",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: true,
    image: "/images/mai_ghep_nho.jpg",
    gallery: [
      "/images/mai_ghep_nho.jpg",
      "/images/mai_giao_thuduc.jpg",
      "/images/mai_mini_table.jpg",
    ],
    shortDesc: "Dòng mai Giảo Thủ Đức thuần chủng nức tiếng, 10-12 cánh to dày khít mí, nở vàng óng rực rỡ suốt tuần Tết.",
    description: "Giống mai Giảo Thủ Đức F1 được ghép trên gốc mai nhỏ có bộ đế quái đẹp mắt. Kích thước 42cm vừa vặn đặt trên bàn tiếp khách hoặc bàn làm việc văn phòng. Cây cam kết đơm nụ dày đặc, hoa vàng óng ả suốt tuần Tết mà không bị rụng nụ non.",
    fengShui: "Kích hoạt cung tài lộc, mang lại thịnh vượng và may mắn hanh thông cho gia chủ.",
    careNotes: "Tưới ẩm nhẹ mỗi buổi sáng bằng ly nước 200ml, đặt nơi có ánh nắng tán xạ.",
  },
  {
    id: "mv-giao-02",
    code: "MV-GIAO02",
    name: "Mai Ghép Giảo Siêu Bông Sài Gòn (Hoa Đại 7 - 9cm)",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 1650000,
    priceFormatted: "1.650.000 đ",
    originalPrice: "1.950.000 đ",
    height: "40cm",
    trunkGirth: "Hoành 13cm, thân lắc nhẹ nghệ thuật",
    age: "5 năm tuổi (Ghép Siêu Bông F1)",
    style: "Bonsai Nhỏ Dáng Trực Lắc",
    flowerType: "Giảo Siêu Bông 14 - 18 cánh phẳng kín mí, nhụy vàng rực",
    bloomRate: "Bông to ngoại cỡ 7-9cm, nụ chùm căng mẩy",
    potType: "Chậu gốm tráng men xanh ngọc bích",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: true,
    image: "/images/mai_giao_thuduc.jpg",
    gallery: [
      "/images/mai_giao_thuduc.jpg",
      "/images/mai_ghep_nho.jpg",
      "/images/mai_mini_table.jpg",
    ],
    shortDesc: "Dòng mai giảo có đường kính bông khổng lồ lên tới 8cm, cánh xòe phẳng như đồng tiền xu vàng đại cát.",
    description: "Tác phẩm mai ghép giống Giảo Siêu Bông Sài Gòn cực kỳ hút khách. Ưu điểm vượt trội là bông hoa to đột biến với đường kính lên đến 7-9cm, màu vàng sáng rực. Cây nhỏ xinh chưng bàn làm việc hay quầy lễ tân cực kỳ nổi bật và sang trọng.",
    fengShui: "Khai hoa phú quý, mở lối thành công, chiêu tài đón lộc xuân sang.",
    careNotes: "Tưới nước đều đặn ngày 1 lần vào sáng sớm, cho cây tắm nắng nhẹ 2-3 tiếng mỗi ngày.",
  },
  {
    id: "mv-giao-03",
    code: "MV-GIAO03",
    name: "Mai Ghép Giảo Phú Tân Mini (Chùm Hoa Kháng Bấc)",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 2450000,
    priceFormatted: "2.450.000 đ",
    originalPrice: "2.800.000 đ",
    height: "50cm",
    trunkGirth: "Hoành 16cm, bệ rễ nổi gồ ghề",
    age: "7 năm tuổi",
    style: "Dáng Trực Lắc Mini",
    flowerType: "Giảo Phú Tân 12 - 14 cánh, chùm 6-8 bông nở lâu tàn",
    bloomRate: "Hoa nở chùm sum suê, chịu thời tiết gió bấc tốt",
    potType: "Chậu chữ nhật gốm Biên Hòa men nâu",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_cuc_thohuong.jpg",
    gallery: [
      "/images/mai_cuc_thohuong.jpg",
      "/images/mai_giao_thuduc.jpg",
    ],
    shortDesc: "Giống mai ghép Phú Tân kháng chịu thời tiết cực tốt, hoa nở thành chùm lớn 6-8 bông lâu tàn.",
    description: "Dòng mai giảo Phú Tân nổi tiếng với độ dẻo dai và khả năng chống chịu gió bấc. Cây ghép cỡ nhỏ 50cm nhưng bộ cành rất cứng cáp, cho những chùm hoa rực rỡ từ 28 Tết kéo dài đến mùng 10 mà cánh hoa vẫn giữ nguyên sắc vàng.",
    fengShui: "Vững vàng vượt khó khăn, tài lộc bền chặt lâu dài.",
    careNotes: "Tưới đẫm gốc buổi sáng, tránh để nắng gắt trưa chiếu thẳng vào chậu nhỏ.",
  },
  {
    id: "mv-giao-04",
    code: "MV-GIAO04",
    name: "Mai Ghép Giảo Đa Phúc Nhỏ Gốc Quái Bến Tre",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 950000,
    priceFormatted: "950.000 đ",
    originalPrice: "1.200.000 đ",
    height: "35cm",
    trunkGirth: "Hoành 11cm, gốc củ nở quái",
    age: "4 năm tuổi",
    style: "Bonsai Mini Dáng Quái Để Bàn",
    flowerType: "Giảo Đa Phúc 12 cánh nhụy sum suê thơm lừng",
    bloomRate: "Nụ kim mọc đều, nở rộ từ 29 Tết",
    potType: "Chậu gốm đất nung truyền thống Lái Thiêu",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_mini_table.jpg",
    gallery: [
      "/images/mai_mini_table.jpg",
      "/images/mai_ghep_nho.jpg",
    ],
    shortDesc: "Mẫu mai ghép nhỏ giá bình dân dưới 1 triệu đồng, gốc quái độc lạ, hoa nở thơm và rực rỡ.",
    description: "Cây mai ghép nhỏ giá cực kỳ vừa túi tiền cho sinh viên, nhân viên văn phòng hay gia đình nhỏ. Dù giá bình dân nhưng cây được nuôi dưỡng tại đất Chợ Lách nên gốc rất khỏe, cành nhánh dẻo dai và hoa giảo 12 cánh nở đẹp không thua kém cây lớn.",
    fengShui: "Đa phúc đa thọ, gia đình vui vẻ ấm êm, khởi đầu năm mới may mắn thuận lợi.",
    careNotes: "Cây nhỏ gọn dễ mang đi lại, tưới ẩm 1 ly nước mỗi sáng là đủ tươi tốt.",
  },
  {
    id: "mv-giao-05",
    code: "MV-GIAO05",
    name: "Mai Ghép Giảo Tân Châu Nhỏ Dáng Nấm Tán Tròn Đều",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 2100000,
    priceFormatted: "2.100.000 đ",
    originalPrice: "2.500.000 đ",
    height: "46cm",
    trunkGirth: "Hoành 15cm, gốc xòe đẹp",
    age: "6 năm tuổi",
    style: "Dáng Nấm Mini (Tán Tròn Đều)",
    flowerType: "Giảo Tân Châu 12 cánh màu vàng cam hoàng kim",
    bloomRate: "Nụ hoa đóng khít các kẽ lá",
    potType: "Chậu gốm men rạn Bát Tràng",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: true,
    image: "/images/mai_ghep_nho.jpg",
    gallery: [
      "/images/mai_ghep_nho.jpg",
      "/images/mai_giao_thuduc.jpg",
    ],
    shortDesc: "Tán tròn sum suê đều tứ diện, hoa nở vàng đậm như mâm xôi gấc, biểu tượng của sự no ấm.",
    description: "Cây mai ghép Tân Châu nhỏ gọn với bộ tán tròn được cắt giật nhiều lần tạo chi dăm dày đặc. Khi bung hoa, cây tạo thành một quả cầu vàng rực rỡ, thích hợp chưng bàn ăn, bàn tiếp khách trong căn hộ chung cư hay nhà phố nhỏ.",
    fengShui: "Viên mãn, tròn đầy, gia đình sum vầy no ấm suốt cả năm.",
    careNotes: "Tưới 200ml nước mỗi sáng, xoay đều các mặt đón nắng.",
  },
  {
    id: "mv-giao-06",
    code: "MV-GIAO06",
    name: "Mai Ghép Giảo Siêu Nụ Bến Tre Dáng Trực Mini 55cm",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 3200000,
    priceFormatted: "3.200.000 đ",
    originalPrice: "3.800.000 đ",
    height: "55cm",
    trunkGirth: "Hoành 17cm, rễ tơ khỏe",
    age: "8 năm tuổi",
    style: "Dáng Trực Tán Đa Tầng Cỡ Nhỏ",
    flowerType: "Giảo Thủ Đức siêu nụ chùm 12 cánh to tròn",
    bloomRate: "Nụ chùm chi chít, hoa vàng rực rỡ",
    potType: "Chậu sứ lục giác tráng men hoàng gia",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_ghep_nho.jpg",
    gallery: [
      "/images/mai_ghep_nho.jpg",
      "/images/mai_giao_thuduc.jpg",
    ],
    shortDesc: "Cây mai ghép dáng trực ngay thẳng nhỏ gọn, tỷ lệ nở hoa rộ cực cao, cánh hoa khít mí không rụng non.",
    description: "Cây mai ghép giống Giảo Thủ Đức chuẩn giống F1 đời đầu Chợ Lách. Thân trực đứng kiên định, tán cành phân bổ 4 phương hài hòa. Nụ hoa dày đặc hứa hẹn một mùa xuân vàng rực rỡ và đong đầy tiếng cười sum họp.",
    fengShui: "Chính trực, quang minh chính đại, công việc hanh thông suôn sẻ.",
    careNotes: "Tưới 300ml nước mỗi sáng, thích hợp đặt phòng khách hoặc trước hiên nhà.",
  },
  {
    id: "mv-giao-07",
    code: "MV-GIAO07",
    name: "Mai Ghép Giảo Bến Tre Dáng Lắc Để Bàn (Bình Dân)",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 680000,
    priceFormatted: "680.000 đ",
    originalPrice: "850.000 đ",
    height: "30cm",
    trunkGirth: "Hoành 10cm, củ rễ nở đẹp",
    age: "3 năm tuổi",
    style: "Mini Để Bàn Dáng Lắc",
    flowerType: "Giảo Bến Tre 10 - 12 cánh nở thơm",
    bloomRate: "Hơn 60 nụ hoa chuẩn bị đón xuân",
    potType: "Chậu sành Lái Thiêu truyền thống",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_mini_table.jpg",
    gallery: [
      "/images/mai_mini_table.jpg",
      "/images/mai_ghep_nho.jpg",
    ],
    shortDesc: "Cây mai ghép nhỏ giá bình dân chỉ 680k, dành cho học sinh, sinh viên, người độc thân đón xuân.",
    description: "Cây mai nhỏ nhắn xinh xắn với mức giá cực kỳ dễ tiếp cận. Cây đã được ghép mắt giảo khỏe mạnh, nở hoa thơm ngát và sai nụ. Thích hợp đặt trên bàn học, góc phòng trọ hay bàn ăn nhỏ để mang không khí Tết về ngập tràn tổ ấm.",
    fengShui: "Đón xuân ấm áp, tiết kiệm chi phí mà vẫn tràn ngập sắc vàng may mắn.",
    careNotes: "Tưới nước ẩm mỗi sáng với nửa cốc nước nhỏ.",
  },
  {
    id: "mv-giao-08",
    code: "MV-GIAO08",
    name: "Mai Ghép Giảo Nhung Cánh Dày Mịn Như Nhung",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 1800000,
    priceFormatted: "1.800.000 đ",
    originalPrice: "2.200.000 đ",
    height: "44cm",
    trunkGirth: "Hoành 13cm",
    age: "5 năm tuổi",
    style: "Bonsai Mini Dáng Trực Lắc",
    flowerType: "Giảo Nhung 12 - 14 cánh dày dặn mịn màng, sắc vàng đậm",
    bloomRate: "Cánh hoa dày không quéo nắng, nở bền 8 - 10 ngày",
    potType: "Chậu gốm men cổ đất nung",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_giao_thuduc.jpg",
    gallery: [
      "/images/mai_giao_thuduc.jpg",
      "/images/mai_ghep_nho.jpg",
    ],
    shortDesc: "Cánh hoa dày dặn mịn như nhung, màu vàng kim sậm quý phái, chịu nắng gắt cực tốt không cháy mép.",
    description: "Giống mai Giảo Nhung đặc hữu với chất cánh hoa dày dặn khác biệt, sờ vào cảm giác mềm mại như lớp vải nhung hoàng gia. Sắc hoa vàng đậm đà và có hương thơm nhẹ thanh thoát.",
    fengShui: "Phú quý cao sang, biểu thị cho sự bền bỉ trường tồn và thành công vững chãi.",
    careNotes: "Tưới nước mỗi ngày 1 lần, đặt ở ban công hoặc phòng khách thoáng mát.",
  },

  // --- MAI GIỐNG MỚI & ĐỘT BIẾN ---
  {
    id: "mv-moi-01",
    code: "MV-MOI01",
    name: "Mai Ghép Cúc Thọ Hương Nhỏ 24 - 36 Cánh Vàng Cam",
    category: "giong-moi",
    categories: ["giong-moi"],
    categoryName: "Mai Giống Mới & Đột Biến",
    price: 1850000,
    priceFormatted: "1.850.000 đ",
    originalPrice: "2.200.000 đ",
    height: "48cm",
    trunkGirth: "Hoành 14cm, đế xòe rễ nôm",
    age: "6 năm tuổi (Ghép Cúc Thọ Hương F1)",
    style: "Dáng Trực Đa Tầng Cỡ Nhỏ",
    flowerType: "Cúc Thọ Hương 24 - 36 cánh xoăn xếp lớp, thơm ngọt",
    bloomRate: "Nụ chùm đùm đề, không rụng hoa non",
    potType: "Chậu gốm men trắng vẽ hoa văn chữ Lộc",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: true,
    image: "/images/mai_cuc_thohuong.jpg",
    gallery: [
      "/images/mai_cuc_thohuong.jpg",
      "/images/mai_ghep_nho.jpg",
      "/images/mai_giao_thuduc.jpg",
    ],
    shortDesc: "Giống mai Cúc Thọ Hương nổi tiếng Chợ Lách với hoa nhiều tầng cánh dày đặc như hoa cúc, sắc vàng cam rực rỡ và hương thơm ngào ngạt.",
    description: "Cúc Thọ Hương là một trong những giống mai mới được săn đón bậc nhất hiện nay. Điểm đặc biệt của dòng cây này là hoa nở thành từng chùm lớn từ 5 - 8 bông, cánh hoa xoăn xếp tầng lớp như hoa cúc đại đóa, hương thơm đậm đà quyến rũ. Cây ghép cỡ nhỏ chỉ cao 48cm, rất dễ di chuyển và chưng ở mọi góc nhỏ.",
    fengShui: "Biểu trưng cho sự trường thọ, phúc đức dồi dào và tài lộc đong đầy cả năm.",
    careNotes: "Chăm sóc cực kỳ đơn giản, giống cúc thọ hương kháng bệnh tốt và rất sai nụ.",
  },
  {
    id: "mv-moi-02",
    code: "MV-MOI02",
    name: "Mai Đột Biến Lá Cẩm Thạch Chồi Hồng Hoa Vàng 12 Cánh",
    category: "giong-moi",
    categories: ["giong-moi"],
    categoryName: "Mai Giống Mới & Đột Biến",
    price: 3500000,
    priceFormatted: "3.500.000 đ",
    originalPrice: "4.200.000 đ",
    height: "45cm",
    trunkGirth: "Hoành 15cm, gốc xòe nở củ",
    age: "6 năm tuổi (Giống đột biến thuần chủng)",
    style: "Bonsai Mini Đột Biến Để Bàn",
    flowerType: "Lá đột biến cẩm thạch trắng xanh, chồi non đỏ hồng, hoa 12 cánh vàng rực",
    bloomRate: "Đẹp cả lá, lộc non và hoa vàng quanh năm",
    potType: "Chậu gốm men nâu đắp nổi họa tiết cổ",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: true,
    image: "/images/mai_cam_thach.jpg",
    gallery: [
      "/images/mai_cam_thach.jpg",
      "/images/mai_ghep_nho.jpg",
      "/images/mai_cuc_thohuong.jpg",
    ],
    shortDesc: "Giống mai đột biến cực quý hiếm: Lá vân cẩm thạch trắng xanh tinh xảo, đọt non đỏ hồng anh đào và hoa vàng 12 cánh rực rỡ.",
    description: "Tác phẩm đột biến lá cẩm thạch là niềm tự hào của nhà vườn Nguyệt Ánh. Cây có bộ lá đột biến hai màu trắng xanh cẩm thạch vô cùng bắt mắt. Khi ra tược mới, đọt non mang sắc hồng đỏ tươi tắn, kết hợp cùng hoa vàng kim 12 cánh tạo nên vẻ đẹp tam tài hiếm thấy.",
    fengShui: "Tam tài quy tụ, đón sinh khí mới, sự nghiệp thăng hoa và tài lộc dồi dào.",
    careNotes: "Đặt nơi có ánh nắng ban mai nhẹ để giữ vân cẩm thạch rõ nét, tưới nước ẩm mỗi sáng.",
  },
  {
    id: "mv-moi-03",
    code: "MV-MOI03",
    name: "Bạch Mai Đọt Hồng Bến Tre (Hoa Trắng Nhụy Vàng Độc Lạ)",
    category: "giong-moi",
    categories: ["giong-moi"],
    categoryName: "Mai Giống Mới & Đột Biến",
    price: 1450000,
    priceFormatted: "1.450.000 đ",
    originalPrice: "1.800.000 đ",
    height: "36cm",
    trunkGirth: "Hoành 12cm, gốc nở tròn",
    age: "5 năm tuổi",
    style: "Bonsai Nhỏ Để Bàn Dáng Trực",
    flowerType: "Bạch Mai 5 - 9 cánh trắng tinh khôi nhụy vàng, đọt non màu hồng phấn",
    bloomRate: "Vừa có hoa thơm vừa có đọt hồng tuyệt đẹp",
    potType: "Chậu men ngọc dáng vuông bo góc",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_mini_table.jpg",
    gallery: [
      "/images/mai_mini_table.jpg",
      "/images/mai_ghep_nho.jpg",
    ],
    shortDesc: "Giống mai độc lạ quý hiếm: Hoa trắng nhụy vàng thanh khiết kết hợp những chồi đọt non màu hồng phấn.",
    description: "Dành cho những người yêu thích sự phá cách và tinh tế. Bạch Mai Đọt Hồng có hoa màu trắng tinh khôi, hương thơm ngọt thanh tao. Khi cây ra chồi non, toàn bộ đọt lá có màu hồng phấn rực rỡ như hoa anh đào, mang lại nét thi vị đặc biệt cho ngày Tết.",
    fengShui: "Thanh lọc tâm hồn, mang lại sự bình an, thanh cao và may mắn.",
    careNotes: "Giống cây ưa mát, thích hợp để trong phòng khách có ánh sáng cửa sổ.",
  },
  {
    id: "mv-moi-04",
    code: "MV-MOI04",
    name: "Mai Cúc Hoàng Hậu 150 Cánh Đóa Hoa Khổng Lồ",
    category: "giong-moi",
    categories: ["giong-moi"],
    categoryName: "Mai Giống Mới & Đột Biến",
    price: 2800000,
    priceFormatted: "2.800.000 đ",
    originalPrice: "3.300.000 đ",
    height: "50cm",
    trunkGirth: "Hoành 16cm, gốc nở xòe",
    age: "7 năm tuổi",
    style: "Dáng Trực Tán Đa Tầng",
    flowerType: "Cúc Hoàng Hậu 120 - 150 cánh xòe xoắn như mẫu đơn vàng",
    bloomRate: "Bông hoa nở to tròn như chén trà, lớp cánh cuộn xoáy",
    potType: "Chậu sứ men rạn hoàng cung",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: true,
    image: "/images/mai_cuc_thohuong.jpg",
    gallery: [
      "/images/mai_cuc_thohuong.jpg",
      "/images/mai_giao_thuduc.jpg",
    ],
    shortDesc: "Giống mai cúc mới với hơn 100 cánh hoa xếp lớp cuộn tròn như hoa mẫu đơn hoàng tộc, cực kỳ rực rỡ.",
    description: "Mai Cúc Hoàng Hậu là dòng hoa kiểng đột phá với số lượng cánh hoa lên đến 150 cánh. Khi bung nở, hoa không thấy nhụy mà là hàng chục tầng cánh vàng tươi xếp chồng lên nhau uốn lượn tuyệt mỹ. Đây là tác phẩm chưng Tết tạo ấn tượng choáng ngợp cho mọi khách đến thăm nhà.",
    fengShui: "Vương giả chi hoa, tôn nghiêm quý phái, mang lại tột đỉnh phú quý cho gia đình.",
    careNotes: "Tưới nước ẩm ngày 1 lần, bổ sung phân vi lượng định kỳ.",
  },
  {
    id: "mv-moi-05",
    code: "MV-MOI05",
    name: "Mai Giống Mới Nhị Ngọc Toàn Mini Đột Biến Hai Màu",
    category: "giong-moi",
    categories: ["giong-moi"],
    categoryName: "Mai Giống Mới & Đột Biến",
    price: 2250000,
    priceFormatted: "2.250.000 đ",
    originalPrice: "2.700.000 đ",
    height: "38cm",
    trunkGirth: "Hoành 13cm",
    age: "5 năm tuổi",
    style: "Bonsai Mini Để Bàn",
    flowerType: "Nhị Ngọc Toàn hoa đùm 12 - 16 cánh, nhụy 2 màu độc đáo",
    bloomRate: "Bông đùm sai trĩu cành, hoa thơm ngọt dịu",
    potType: "Chậu gốm tráng men xanh ngọc",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_ghep_nho.jpg",
    gallery: [
      "/images/mai_ghep_nho.jpg",
      "/images/mai_cuc_thohuong.jpg",
    ],
    shortDesc: "Giống lai mới độc quyền Chợ Lách với nhụy hoa biến thiên 2 màu, nở thành từng đùm hoa trĩu cành.",
    description: "Cây mai giống mới Nhị Ngọc Toàn đang là tâm điểm chú ý của giới yêu mai miền Tây. Hoa nở thành từng đùm sai trĩu trịt, điểm xuyết nhụy hoa biến màu độc đáo. Cây nhỏ gọn để bàn trà vừa sang vừa lạ mắt.",
    fengShui: "Âm dương hòa hợp, sinh sôi nảy nở, tài lộc dồi dào.",
    careNotes: "Tưới ẩm nhẹ mỗi sáng, tránh xịt nước thẳng vào bông hoa đang nở.",
  },
  {
    id: "mv-moi-06",
    code: "MV-MOI06",
    name: "Mai Cúc Bi Siêu Nụ Nhỏ Để Bàn (Bông Tròn Xinh)",
    category: "giong-moi",
    categories: ["giong-moi"],
    categoryName: "Mai Giống Mới & Đột Biến",
    price: 1150000,
    priceFormatted: "1.150.000 đ",
    originalPrice: "1.450.000 đ",
    height: "35cm",
    trunkGirth: "Hoành 11cm",
    age: "4 năm tuổi",
    style: "Mini Để Bàn Dáng Tròn",
    flowerType: "Cúc Bi cánh tròn xếp xoáy, hoa nở thành chùm bi ve vàng óng",
    bloomRate: "Hơn 90 nụ tròn xinh, nở bền bỉ 10 ngày",
    potType: "Chậu sành men rạn dáng lu mini",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_mini_table.jpg",
    gallery: [
      "/images/mai_mini_table.jpg",
      "/images/mai_cuc_thohuong.jpg",
    ],
    shortDesc: "Bông hoa tròn vo xinh xắn như viên bi vàng rực rỡ, cây nhỏ gọn chỉ 35cm cực kỳ đáng yêu.",
    description: "Dòng mai Cúc Bi có nét đặc trưng là các cánh hoa cuộn tròn lại tạo thành từng quả cầu hoa vàng nhỏ xinh xắn. Cây cực kỳ sai nụ, hoa nở đồng loạt tạo nên một chậu hoa ngập tràn sức sống tươi trẻ đón xuân.",
    fengShui: "Hoàn hảo, viên mãn, tràn ngập tiếng cười và niềm vui sum họp.",
    careNotes: "Tưới ẩm nửa ly nước mỗi sáng, thích hợp đặt trên kệ sách, bàn làm việc.",
  },

  // --- CÁC DÒNG BONSAI, MINI & NGHỆ THUẬT KHÁC ---
  {
    id: "mv-cl-05",
    code: "MV-CL05",
    name: "Mai Mini Để Bàn Giảo Bến Tre Siêu Nụ",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 2800000,
    priceFormatted: "2.800.000 đ",
    originalPrice: "3.200.000 đ",
    height: "45cm",
    trunkGirth: "Hoành 14cm, dáng bonsai thu nhỏ sắc sảo",
    age: "8 năm tuổi",
    style: "Bonsai Mini Dáng Trực Lắc",
    flowerType: "Mai Giảo Bến Tre 10 cánh vàng chanh",
    bloomRate: "Hơn 150 nụ hoa tròn mập mạp",
    potType: "Chậu gốm ngọc men rạn phong cách Nhật Bản",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_mini_table.jpg",
    gallery: [
      "/images/mai_mini_table.jpg",
      "/images/mai_giao_thuduc.jpg",
    ],
    shortDesc: "Kích thước nhỏ gọn, sắc sảo tinh tế, lý tưởng chưng bàn trà, bàn làm việc, kệ phòng khách đón xuân.",
    description: "Mẫu mai mini để bàn được uốn tỉa công phu, thu nhỏ cả một cây đại thụ vào chiếc chậu sứ trang nhã. Tuy nhỏ nhắn nhưng thân gốc già dặn, nhiều u sần, cành nhánh đan xen khéo léo. Cây được xử lý nụ tỉ mỉ, cam kết hoa nở vàng rực từ đêm giao thừa kéo dài qua rằm tháng Giêng.",
    fengShui: "Chiêu tài hút lộc cho bàn làm việc, kích hoạt năng lượng tích cực và may mắn trong kinh doanh.",
    careNotes: "Tưới nước ẩm mỗi sáng với cốc nước nhỏ 150ml, đặt cạnh cửa sổ có ánh sáng nhẹ.",
  },
  {
    id: "mv-cl-06",
    code: "MV-CL06",
    name: "Mai Mini Để Bàn Phong Cách Trà Đạo Bunjin",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 1850000,
    priceFormatted: "1.850.000 đ",
    originalPrice: "2.200.000 đ",
    height: "38cm",
    trunkGirth: "Hoành 12cm",
    age: "6 năm tuổi",
    style: "Bonsai Mini Dáng Văn Nhân (Bunjin)",
    flowerType: "Mai Giảo 8 - 10 cánh nở thơm",
    bloomRate: "80 - 100 nụ hoa căng tròn",
    potType: "Chậu sành mộc nung củi truyền thống",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_mini_table.jpg",
    gallery: [
      "/images/mai_mini_table.jpg",
      "/images/mai_giao_thuduc.jpg",
    ],
    shortDesc: "Vẻ đẹp thanh tao, tĩnh tại cho góc thưởng trà, văn phòng, phòng đọc sách những ngày đầu xuân.",
    description: "Cây mai mang phong cách Văn Nhân với thân gầy guộc thanh thoát, tán cành tinh giản nhưng giàu ý vị triết lý phương Đông. Bông hoa nở to nổi bật trên nền cành thưa thoáng, mang lại sự an yên và thư thái tinh thần tuyệt đối.",
    fengShui: "Thanh lọc tâm trí, mang lại sự bình an, tĩnh tại và sự sáng suốt cho người làm việc trí óc.",
    careNotes: "Rất dễ chăm sóc, tưới ẩm 2 ngày 1 lần, thích hợp môi trường trong nhà.",
  },
  {
    id: "mv-cl-09",
    code: "MV-CL09",
    name: "Mai Vàng Bonsai Mini Dáng Bay Nghệ Thuật",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 4500000,
    priceFormatted: "4.500.000 đ",
    originalPrice: "5.200.000 đ",
    height: "45cm (Sải tàn bay 60cm)",
    trunkGirth: "Hoành 18cm, thân u sần già dặn",
    age: "10 năm tuổi",
    style: "Bonsai Mini Dáng Bay (Thác Đổ Phiêu Bồng)",
    flowerType: "Giảo Thủ Đức 10 - 12 cánh",
    bloomRate: "Nụ rải đều theo đường bay thanh thoát",
    potType: "Chậu đôn gốm cao dáng chữ nhật men rạn",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: true,
    image: "/images/mai_bonsai_bay.jpg",
    gallery: [
      "/images/mai_bonsai_bay.jpg",
      "/images/mai_ghep_nho.jpg",
    ],
    shortDesc: "Dáng bay lượn mềm mại như dải lụa hoàng kim thu nhỏ, tác phẩm bonsai mini đạt chuẩn triển lãm.",
    description: "Cây bonsai mini dáng bay được nghệ nhân trau chuốt tỉ mỉ từ phôi mai nhỏ. Thân chính vươn ngang qua mép chậu tạo cảm giác phiêu bồng, thanh thoát nhưng vẫn giữ được trọng tâm cân bằng tuyệt đối. Tán hoa xếp tầng như những đám mây vàng trôi bồng bềnh.",
    fengShui: "Thế bay vươn xa biểu thị cho sự hanh thông, công danh sự nghiệp cất cánh.",
    careNotes: "Thích hợp đặt tại bàn trà, kệ phòng khách hoặc bàn làm việc view rộng.",
  },
  {
    id: "mv-cl-11",
    code: "MV-CL11",
    name: "Mai Vàng Dáng Long Mini Để Bàn 52cm",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 3800000,
    priceFormatted: "3.800.000 đ",
    originalPrice: "4.500.000 đ",
    height: "52cm",
    trunkGirth: "Hoành 17cm, đế cuộn rồng nổi",
    age: "9 năm tuổi",
    style: "Dáng Long Mini Thăng Hoa",
    flowerType: "Giảo Bến Tre 12 cánh viền xoăn",
    bloomRate: "Nụ mập tròn, nụ hoa đóng đều từng khúc rồng",
    potType: "Chậu tròn hoa văn Rồng đắp nổi men đồng",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_bonsai_long.jpg",
    gallery: [
      "/images/mai_bonsai_long.jpg",
      "/images/mai_ghep_nho.jpg",
    ],
    shortDesc: "Thế rồng thăng hoa truyền thống Chợ Lách được thu nhỏ hoàn hảo để bàn, mang hào khí thịnh vượng.",
    description: "Cây mai dáng long mini là kỳ công uốn nắn nhiều năm của nghệ nhân. Thân cây uốn lượn hình sin uyển chuyển mô phỏng thân rồng đạp mây, các tầng cành phân bố cân đối. Cây kích thước 52cm cực kỳ gọn gàng cho phòng khách chung cư hay bàn làm việc.",
    fengShui: "Chiêu tài tiến bảo, khơi thông vận khí, thúc đẩy sự thăng tiến.",
    careNotes: "Xoay mặt chậu hàng tuần để hoa nở đều khắp các mặt rồng.",
  },
  {
    id: "mv-cl-12",
    code: "MV-CL12",
    name: "Mai Ghép Giảo Hương 12 Cánh Thơm Ngát Bến Tre",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 2200000,
    priceFormatted: "2.200.000 đ",
    originalPrice: "2.600.000 đ",
    height: "60cm",
    trunkGirth: "Hoành 16cm, thân thẳng tắp",
    age: "8 năm tuổi",
    style: "Dáng Trực Tự Nhiên Cỡ Nhỏ",
    flowerType: "Mai Vàng 5 cánh truyền thống thơm ngào ngạt",
    bloomRate: "Hương thơm tự nhiên bay xa khắp phòng",
    potType: "Chậu sành Lái Thiêu men vàng",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: false,
    image: "/images/mai_nguyen_thuy.jpg",
    gallery: [
      "/images/mai_nguyen_thuy.jpg",
      "/images/mai_giao_thuduc.jpg",
    ],
    shortDesc: "Cây mai nguyên thủy tự nhiên không ghép mắt, hoa 5 cánh vàng óng tượng trưng Ngũ Phúc Lâm Môn.",
    description: "Dành cho những người sành chơi mai yêu thích hương thơm nồng nàn nguyên bản của mai vàng miền Tây. Cây nhỏ thuần chậu khỏe mạnh, hoa 5 cánh đều đặn với mùi hương thơm ngát tỏa khắp căn phòng ngày đầu năm mới.",
    fengShui: "Trọn vẹn Ngũ Phúc: Phúc - Lộc - Thọ - Khang - Ninh cho cả gia đình.",
    careNotes: "Cây nguyên thủy sức sống rất dẻo dai, tưới nước 1 lần/ngày.",
  },
  {
    id: "mv-cl-14",
    code: "MV-CL14",
    name: "Mai Bonsai Nghệ Thuật Mini Ôm Đá Quý",
    category: "mai-giao",
    categories: ["mai-giao"],
    categoryName: "Các loại Mai Giảo",
    price: 5800000,
    priceFormatted: "5.800.000 đ",
    originalPrice: "6.800.000 đ",
    height: "40cm",
    trunkGirth: "Hoành 19cm, rễ bện chặt khối đá tự nhiên",
    age: "11 năm tuổi",
    style: "Bonsai Mini Ôm Đá (Thạch Bàn Sinh Mộc)",
    flowerType: "Giảo Thủ Đức 12 cánh to dày",
    bloomRate: "Nụ mẩy tròn, lộc non nhú biếc mơn mởn",
    potType: "Khay đá mài phong cách thiền Nhật Bản",
    status: "in_stock",
    statusText: "Còn hàng",
    featured: true,
    image: "/images/mai_the_nghe_thuat.jpg",
    gallery: [
      "/images/mai_the_nghe_thuat.jpg",
      "/images/mai_bonsai_bay.jpg",
    ],
    shortDesc: "Rễ mai cuồn cuộn ôm chặt khối đá quý phong thủy, biểu trưng cho ý chí quật cường và sự trường tồn.",
    description: "Tác phẩm độc bản nghệ thuật bonsai mini được nghệ nhân chăm chút trong hơn một thập kỷ. Rễ cây bám chặt vào từng kẽ đá tạo thế vững chãi. Hoa nở vàng kim rực rỡ nổi bật trên nền đá xám phong sương, là vật phẩm phong thủy đẳng cấp cho bàn làm việc lãnh đạo.",
    fengShui: "Gốc rễ vững như bàn thạch, vượt qua mọi sóng gió thương trường, tài lộc bền vững.",
    careNotes: "Tưới nước ẩm rễ mỗi ngày, xịt sương nhẹ lên phiến đá.",
  },
];

export const GARDEN_HISTORY = {
  title: "Vườn Mai Nguyệt Ánh",
  paragraphs: [
    "Tọa lạc tại Chợ Lách, Bến Tre – vùng đất nổi tiếng với nghề trồng hoa kiểng và cây giống – Vườn Mai Nguyệt Ánh tập trung ươm trồng mai giống và cung cấp các dòng mai ghép phù hợp với nhu cầu của người yêu mai.",
    "Tại vườn, khách hàng có thể tìm hiểu nhiều dòng mai ghép như Giảo Thủ Đức, Cúc Thọ Hương và Siêu Bông Sài Gòn. Nhà vườn tư vấn thông tin từng giống, kích thước cây và cách lựa chọn phù hợp với điều kiện trồng của mỗi gia đình.",
    "Chúng tôi chú trọng tuyển chọn cây giống khỏe, mắt ghép rõ nguồn và chăm sóc cây trong quá trình phát triển. Khách hàng được hướng dẫn những kiến thức cơ bản về trồng, tưới nước và chăm mai để cây thích nghi tốt sau khi mang về."
  ],
  processSteps: [
    {
      step: "01",
      title: "Chọn cây giống khỏe",
      desc: "Ưu tiên cây có thân, rễ và tán phát triển cân đối, phù hợp với nhu cầu trồng và chăm sóc của khách hàng.",
      icon: "SearchCheck"
    },
    {
      step: "02",
      title: "Chuẩn bị gốc ghép",
      desc: "Chăm sóc gốc ghép khỏe mạnh để làm nền cho các dòng mai ghép phát triển.",
      icon: "Sparkles"
    },
    {
      step: "03",
      title: "Ghép các giống mai",
      desc: "Cung cấp các dòng mai ghép như Giảo Thủ Đức, Cúc Thọ Hương và Siêu Bông Sài Gòn.",
      icon: "Scissors"
    },
    {
      step: "04",
      title: "Chăm sóc cây sau ghép",
      desc: "Theo dõi sự phát triển của mắt ghép và hướng dẫn chăm sóc cây theo từng giai đoạn.",
      icon: "SunMedium"
    },
    {
      step: "05",
      title: "Tư vấn chọn và trồng",
      desc: "Hỗ trợ khách hàng chọn loại mai giống hoặc mai ghép phù hợp, kèm hướng dẫn trồng và chăm sóc cơ bản.",
      icon: "Truck"
    }
  ],
  commitments: [
    "Chuyên cung cấp mai giống và các loại mai ghép.",
    "Tư vấn rõ đặc điểm và thông tin từng dòng mai ghép.",
    "Hỗ trợ chọn cây phù hợp với nhu cầu và không gian trồng.",
    "Hướng dẫn kỹ thuật trồng, tưới nước và chăm sóc mai cơ bản.",
    "Tư vấn cách đóng gói, vận chuyển phù hợp với từng loại cây."
  ]
};

export const SERVICES = [
  {
    id: "tu-van-phong-thuy",
    title: "Tư Vấn Chọn Mai Phong Thủy",
    shortDesc: "Tư vấn cây mai hợp bản mệnh, tuổi gia chủ, kích thước sảnh đón và hướng đặt đón tài lộc xuân mới.",
    features: ["Đo đạc vị trí thực tế", "Gợi ý dáng thế hợp mệnh Kim, Mộc, Thủy, Hỏa, Thổ", "Chọn kích cỡ tỷ lệ vàng với phòng khách"],
    badge: "Miễn Phí 100%",
    icon: "Compass"
  },
  {
    id: "cho-thue-mai-tet",
    title: "Cho Thuê Mai Chưng Tết Cao Cấp",
    shortDesc: "Dịch vụ trọn gói dành riêng cho công ty, ngân hàng, khách sạn, trung tâm thương mại và biệt thự gia đình.",
    features: ["Vận chuyển lắp đặt tận nơi từ 20 tháng Chạp", "Bảo dưỡng chăm sóc định kỳ trong suốt Tết", "Thu hồi cây sau mùng 8 Tết sạch sẽ chuyên nghiệp"],
    badge: "Rất Được Ưa Chuộng",
    icon: "Building2"
  },
  {
    id: "cham-soc-sau-tet",
    title: "Ký Gửi & Dưỡng Mai Sau Tết",
    shortDesc: "Nhận ký gửi dưỡng lại các gốc mai quý của khách sau Tết để phục hồi sinh lực, năm sau hoa nở rực rỡ hơn.",
    features: ["Xử lý xả tàn tỉa cành đúng kỹ thuật", "Thay đất sạch vi sinh giàu dinh dưỡng", "Ngừa sâu đục thân, nấm hồng và rệp sáp hữu cơ"],
    badge: "Bảo Đảm Sống Khỏe",
    icon: "HeartHandshake"
  },
  {
    id: "uon-tia-tao-dang",
    title: "Uốn Tỉa & Tạo Dáng Mai Nghệ Thuật",
    shortDesc: "Nghệ nhân Chợ Lách đến tận vườn hoặc tư gia uốn nắn, chuyển dáng, xử lý đế mai theo yêu cầu gia chủ.",
    features: ["Tạo dáng Bonsai, Dáng Bay, Dáng Long", "Kỹ thuật đục gọt tạo u sẹo lũa tự nhiên", "Cắt giật tàn nuôi chi dăm dày đặc"],
    badge: "Nghệ Nhân Lão Thành",
    icon: "Scissors"
  },
  {
    id: "van-chuyen-toan-quoc",
    title: "Vận Chuyển Chuyên Dụng Toàn Quốc",
    shortDesc: "Đội xe cẩu tải thùng bọc kín chống gió, giao tận cổng nhà khách hàng từ Cà Mau đến Hà Nội.",
    features: ["Cố định bầu chậu bằng đai neo an toàn", "Bọc màng khí bảo vệ từng nụ hoa và cành nhánh", "Bảo hiểm rủi ro vận chuyển 100%"],
    badge: "An Toàn Tuyệt Đối",
    icon: "Truck"
  }
];

export const CARE_GUIDES = [
  {
    id: "lat-la-mai-tet",
    title: "Bí Quyết Lặt Lá Mai Đúng Ngày Để Hoa Nở Chuẩn Mùng 1 Tết",
    category: "Kỹ thuật mùa vụ",
    date: "15 Tháng Chạp",
    readTime: "5 phút đọc",
    excerpt: "Nắm vững quy tắc quan sát nụ hoa (nụ tròn hay nụ kim) và thời tiết nắng lạnh để quyết định ngày lặt lá chính xác nhất.",
    content: `
### 1. Quan sát trạng thái nụ hoa trước khi lặt lá
- **Nụ mai mẩy tròn, vỏ trấu hơi hé vàng:** Đây là nụ hoa đã 'già' và rất nhanh nở. Với nụ này, nên lặt lá muộn hơn, khoảng ngày 16 - 17 tháng Chạp.
- **Nụ mai còn nhỏ, dạng nụ kim, màu xanh bóng:** Nụ này cần nhiều thời gian để phát triển. Nên lặt lá sớm hơn từ ngày 13 - 14 tháng Chạp.
- **Nụ bình thường, vỏ trấu căng mọng:** Ngày lặt lá lý tưởng là ngày rằm 15 tháng Chạp.

### 2. Yếu tố thời tiết từng vùng miền
- **Khu vực miền Nam (Nắng ấm 28 - 34°C):** Cây chuyển hóa rất nhanh, lặt lá đúng ngày 15 tháng Chạp thì hoa sẽ hé vỏ lụa ngày 28 và nở rộ đúng mùng 1.
- **Khu vực miền Trung & miền Bắc (Có gió lạnh dưới 20°C):** Cần lặt lá sớm hơn từ ngày 05 - 10 tháng Chạp, đồng thời tưới nước ấm vào buổi trưa và che chắn gió bấc lạnh.

### 3. Kỹ thuật lặt lá không tổn thương cành
- Dùng tay nắm cuống lá giật ngược về phía sau theo chiều cành, hoặc cầm từng lá lắc nhẹ sang bên. Tuyệt đối không giật mạnh xuôi chiều vì sẽ làm tuột luôn lớp vỏ mang theo mầm hoa.
- Ngưng tưới nước 1 - 2 ngày trước khi lặt lá để lá mau rụng, sau khi lặt xong tưới đẫm nước trở lại.
    `,
    image: "/images/garden_craftsman.jpg"
  },
  {
    id: "xu-ly-mai-no-som-muon",
    title: "Cách Xử Lý Cấp Tốc Khi Mai Nở Sớm Hoặc Bị Lì Nụ",
    category: "Mẹo nhà vườn",
    date: "20 Tháng Chạp",
    readTime: "4 phút đọc",
    excerpt: "Những biện pháp dân gian kết hợp kỹ thuật của nghệ nhân Chợ Lách để 'hãm' mai nở sớm hoặc 'kích' mai nở nhanh chỉ trong 48 giờ.",
    content: `
### Trường hợp 1: Mai có nguy cơ nở sớm trước Tết
- **Hiện tượng:** Mới 23 Tết mà vỏ lụa đã bung rộng, thấy rõ cánh hoa vàng.
- **Cách hãm:**
  1. Đưa cây vào bóng râm mát hoặc phủ lưới lan màu đen giảm 50% nắng.
  2. Bỏ đá viên lạnh lên mặt chậu vào buổi trưa để hạ nhiệt độ vùng rễ.
  3. Tưới nước vào chiều tối mát mẻ thay vì tưới lúc sáng sớm.
  4. Phun sương nước lạnh lên toàn bộ tán nụ 3 lần mỗi ngày.

### Trường hợp 2: Mai bị lì nụ, chậm nở (Nguy cơ sau Tết mới nở)
- **Hiện tượng:** Đến 26 - 27 Tết mà nụ vẫn ôm chặt vỏ trấu màu xanh, chưa tách lớp lụa.
- **Cách kích:**
  1. Mang cây ra nơi có ánh nắng trực tiếp nhiều nhất trong ngày.
  2. Dùng nước ấm khoảng 35 - 40°C tưới đều vào gốc vào khoảng 9h - 10h sáng.
  3. Phun phân bón lá giàu Kali và Bo nồng độ nhẹ lên tán nụ lúc sáng sớm.
  4. Buổi tối có thể thắp một bóng đèn sợi đốt 60W gần cây để sưởi ấm nhiệt độ.
    `,
    image: "/images/mai_giao_thuduc.jpg"
  },
  {
    id: "cham-soc-mai-sau-tet",
    title: "Quy Trình Hồi Sức Toàn Diện Cho Cây Mai Vàng Sau Tết",
    category: "Chăm sóc trọn đời",
    date: "Mùng 6 Tết",
    readTime: "6 phút đọc",
    excerpt: "Đừng để cây mai kiệt sức sau những ngày chưng Tết. Các bước tỉa hoa tàn, thay chất trồng và phục hồi bộ rễ khỏe mạnh.",
    content: `
### 1. Thu hồi và cho cây 'thở'
- Sau khi hết Tết (khoảng mùng 6 - mùng 8), cần mang cây mai ra ngoài trời có bóng râm nhẹ, không để nắng gắt rọi ngay lập tức vì cây đang quen không khí râm mát trong nhà.
- Cắt bỏ ngay lập tức toàn bộ hoa tàn, hoa đang nở và những quả non vừa đậu. Hoa và quả non hút cạn kiệt nguồn nhựa sống tích lũy của cây.

### 2. Cắt tỉa cành nhánh
- Cắt tỉa bớt 1/3 chiều dài cành để kích thích cây đâm chồi nhánh mới khỏe mạnh hơn.
- Cắt bỏ những cành tăm, cành sâu bệnh, cành mọc ngược vào thân chính.

### 3. Rửa thân cây và thay chất trồng
- Dùng vòi nước áp lực vừa phải xịt sạch rêu mốc bám trên vỏ thân và kẽ cành.
- Với cây thuần chậu nhiều năm, tiến hành cào bớt 20 - 30% lớp đất mặt cũ, thay bằng hỗn hợp: 50% mụn xơ dừa đã xả chát + 30% trấu hun + 20% phân trùn quế hữu cơ.
- Tưới thuốc kích rễ (như N3M hoặc Root 2) định kỳ 7 ngày/lần trong tháng Giêng để tái tạo hệ rễ tơ mới.
    `,
    image: "/images/mai_ancient.jpg"
  }
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Vườn Mai Vàng Nguyệt Ánh Nở Rực Rỡ Ngày Giáp Tết",
    category: "Vườn mai Nguyệt Ánh",
    image: "/images/hero_garden.jpg",
    desc: "Toàn cảnh vườn mai hơn 1.500 gốc nở hoa vàng rực rỡ bên dòng kênh phù sa Chợ Lách, Bến Tre."
  },
  {
    id: 2,
    title: "Mai Vàng Cổ Thụ Bệ Rễ 24h U Uy",
    category: "Mai cổ thụ",
    image: "/images/mai_ancient.jpg",
    desc: "Cổ thụ 55 năm tuổi nở rộ trong chậu gốm cổ, từng chùm hoa vàng rực rỡ đón nắng xuân."
  },
  {
    id: 3,
    title: "Nghệ Nhân Nguyệt Ánh Tỉ Mỉ Uốn Tỉa Dáng Kiểng",
    category: "Nghệ nhân",
    image: "/images/garden_craftsman.jpg",
    desc: "Nụ cười đôn hậu của nghệ nhân lão thành với hơn 30 năm gắn bó trọn đời cùng cây mai miền Tây."
  },
  {
    id: 4,
    title: "Mai Bonsai Dáng Bay Tuyệt Tác Triển Lãm",
    category: "Mai bonsai",
    image: "/images/mai_bonsai_bay.jpg",
    desc: "Đường thân lượn mềm mại như dòng suối hoa vàng, tác phẩm bonsai đỉnh cao được trau chuốt kỳ công."
  },
  {
    id: 5,
    title: "Mai Vàng Dáng Long Uy Nghi Trong Khuôn Viên Nhà Cổ",
    category: "Mai dáng long",
    image: "/images/mai_bonsai_long.jpg",
    desc: "Thế rồng thăng hoa truyền thống Chợ Lách chưng trong chậu rồng đồng cổ kính sân gạch tàu."
  },
  {
    id: 6,
    title: "Cận Cảnh Cánh Hoa Giảo Thủ Đức Đọng Sương Mai",
    category: "Hoa mai",
    image: "/images/mai_giao_thuduc.jpg",
    desc: "Cánh hoa kép 12 cánh dày mịn, nhụy hoa vàng rực đọng giọt sương mai tinh khôi buổi sáng."
  },
  {
    id: 7,
    title: "Mai Mini Để Bàn Sang Trọng Cạnh Bàn Trà",
    category: "Mai mini",
    image: "/images/mai_mini_table.jpg",
    desc: "Vẻ đẹp an yên, tao nhã của chậu mai mini đơm nụ biếc bên tách trà sen ngày xuân."
  },
  {
    id: 8,
    title: "Cây Mai Vàng Đại Chưng Sảnh Biệt Thự Ngày Tết",
    category: "Không gian Tết",
    image: "/images/mai_tet_livingroom.jpg",
    desc: "Không gian phòng khách lộng lẫy và ấm áp sắc xuân với cây mai ghép siêu bông treo bao lì xì đỏ may mắn."
  },
  {
    id: 9,
    title: "Mai Nguyên Thủy Tự Nhiên Thơm Ngát Sân Vườn",
    category: "Mai nguyên thủy",
    image: "/images/mai_nguyen_thuy.jpg",
    desc: "Dáng trực thẳng tắp, hoa 5 cánh tự nhiên mang trọn vẹn nét mộc mạc và phong vị Tết cổ truyền."
  },
  {
    id: 10,
    title: "Bonsai Thế Phu Thê Giao Duyên Độc Bản",
    category: "Mai thế nghệ thuật",
    image: "/images/mai_the_nghe_thuat.jpg",
    desc: "Tác phẩm song thụ hòa quyện biểu trưng cho hạnh phúc lứa đôi và gia đạo thuận hòa muôn thuở."
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Anh Nguyễn Thanh Hùng",
    title: "Trưởng Phòng Kinh Doanh, Quận 1, TP.HCM",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    treeBought: "Mai Ghép Cúc Thọ Hương MV-CL02",
    comment: "Năm ngoái tôi đặt một chậu mai ghép Cúc Thọ Hương của nhà vườn Nguyệt Ánh để bàn làm việc. Đến mùng 1 Tết hoa nở vàng cam rực rỡ thành từng chùm lớn như hoa cúc, ai ghé văn phòng cũng trầm trồ khen ngợi. Đóng thùng xốp gửi lên TP.HCM rất cẩn thận, không gãy một nụ nào. Rất uy tín!",
    date: "Tết Giáp Thìn",
    isDemo: true
  },
  {
    id: 2,
    name: "Chị Trần Mai Lan",
    title: "Chủ Căn Hộ Thảo Điền, TP. Thủ Đức",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    treeBought: "Mai Bonsai Mini Dáng Bay MV-CL09",
    comment: "Mình cực kỳ ưng ý cây bonsai mini dáng bay để bàn trà phòng khách. Dáng cây thanh thoát, mùi thơm của hoa giảo thoang thoảng rất dễ chịu, giá chỉ hơn 4 triệu mà nhìn đẳng cấp như cây triển lãm. Nhà vườn Nguyệt Ánh còn nhiệt tình hướng dẫn cách tưới nước mỗi ngày.",
    date: "Tết Quý Mão",
    isDemo: true
  },
  {
    id: 3,
    name: "Bác Lê Quang Vinh",
    title: "Cán Bộ Hưu Trí, Ninh Kiều, Cần Thơ",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    treeBought: "Mai Nguyên Thủy 5 Cánh Nhỏ MV-CL12",
    comment: "Tôi chơi mai ngót nghét 40 năm nay, thích chưng chậu nhỏ 5 cánh nguyên thủy miền Tây trên bàn trà. Cây của vườn Chợ Lách gốc già, da cóc, hoa thơm ngát. Giá hơn 2 triệu rất vừa túi tiền cho người già hưu trí. Dịch vụ giao hàng tận Cần Thơ chu đáo.",
    date: "Tết Giáp Thìn",
    isDemo: true
  },
  {
    id: 4,
    name: "Anh Hoàng Quốc Đạt",
    title: "Kỹ Sư Công Nghệ, KĐT Sala, TP.HCM",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    treeBought: "Mai Mini Để Bàn Giảo Bến Tre MV-CL05",
    comment: "Nhà chung cư không có nhiều diện tích nên mình chọn chậu mai mini để bàn. Cây nhỏ nhưng già dặn, hoa nở chùm cực kỳ nhiều nụ. Đặt trên bàn làm việc ai xem qua video call cũng khen. Cảm ơn nhà vườn đã đóng thùng gỗ xốp gửi an toàn!",
    date: "Tết Giáp Thìn",
    isDemo: true
  }
];

export const FAQS = [
  {
    question: "Vườn Mai Nguyệt Ánh hiện bán những loại nào?",
    answer: "Nhà vườn tập trung cung cấp mai giống và các loại mai ghép. Quý khách có thể liên hệ để hỏi về các dòng đang có, kích thước cây và giá bán."
  },
  {
    question: "Nhà vườn có những dòng mai ghép nào?",
    answer: "Một số dòng mai ghép được giới thiệu gồm Giảo Thủ Đức, Cúc Thọ Hương và Siêu Bông Sài Gòn. Tình trạng cây và giống có thể thay đổi theo từng đợt; vui lòng liên hệ để được cập nhật."
  },
  {
    question: "Tôi cần tư vấn chọn mai giống hoặc mai ghép thì liên hệ thế nào?",
    answer: "Quý khách có thể gọi hoặc nhắn Zalo cho nhà vườn, cho biết loại mai quan tâm và nhu cầu trồng để được tư vấn thêm."
  },
  {
    question: "Nhà vườn có hướng dẫn cách trồng và chăm sóc không?",
    answer: "Có. Nhà vườn hướng dẫn những bước chăm sóc cơ bản như chọn vị trí trồng, tưới nước và theo dõi cây sau khi mang về."
  }
];
