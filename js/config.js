/**
 * CẤU HÌNH THIỆP CƯỚI ONLINE NHÀ GÁI (LỄ VU QUY) - KHÁNH HUYỀN & ĐỨC PHƯƠNG
 * Bạn chỉ cần chỉnh sửa thông tin tại file này nếu muốn thay đổi giờ giấc,
 * câu chuyện tình yêu, dress code, nhạc nền, link Google Maps hoặc mừng cưới.
 */
window.WEDDING_CONFIG = {
  couple: {
    monogram: "H & P",
    brideSaintName: "Anna",
    brideFamilyName: "HOÀNG THỊ",
    brideFirstName: "Khánh Huyền",
    brideRole: "Thứ Nữ",
    groomSaintName: "Phêrô",
    groomFamilyName: "TRẦN",
    groomFirstName: "Đức Phương",
    groomRole: "Trưởng Nam",
  },

  quote: {
    text: "“Tình yêu thì nhẫn nại, tình yêu thì hiền hậu... Tình yêu tin tưởng tất cả, hy vọng tất cả, chịu đựng tất cả. Tình yêu không bao giờ mất được.”",
    source: "Thư thứ nhất gửi tín hữu Cô-rin-tô · 13:4–8",
  },

  families: {
    bride: {
      title: "Nhà Gái",
      father: "Ông PHÊRÔ: HOÀNG VĂN KIỆM",
      mother: "Bà TÊRÊSA: PHÙNG THỊ TÂM",
      address: "Đức Quang - Hà Tĩnh",
    },
    groom: {
      title: "Nhà Trai",
      father: "Ông: TRẦN VĂN LƯỢNG",
      mother: "Bà: VĂN THỊ KIM THU",
      address: "Hải Lăng - Quảng Trị",
    },
  },

  // Hành trình yêu thương
  story: [
    {
      step: "01",
      date: "Khởi Đầu",
      title: "Ngày Mình Gặp Nhau",
      desc: "Giữa muôn vạn người lướt qua nhau, một ánh nhìn và những cuộc trò chuyện giản dị đã nhẹ nhàng đưa hai trái tim đến gần bên nhau.",
    },
    {
      step: "02",
      date: "Đồng Hành",
      title: "Lời Hứa Trăm Năm",
      desc: "Qua bao mùa nắng mưa và những chặng đường cùng sẻ chia, chúng mình nhận ra bình yên lớn nhất chính là được gọi nhau là gia đình.",
    },
    {
      step: "03",
      date: "23 · 07 · 2026",
      title: "Thánh Lễ Hôn Phối",
      desc: "Trước sự chứng giám của Thiên Chúa và hai bên gia đình tại Thánh Đường Giáo Họ Hạ Tứ, chúng mình chính thức trao nhau lời thề nguyền trọn đời.",
    },
    {
      step: "04",
      date: "15 · 01 · 2027",
      title: "Lễ Vu Quy & Chung Vui",
      desc: "Hân hoan đón chào gia đình, bạn bè và những người thân yêu đến chung vui bữa tiệc hạnh phúc tại Hôn Trường, phía trước Thánh Đường Giáo Họ Hạ Tứ, Đức Quang, Hà Tĩnh.",
    },
  ],

  // Album ảnh cưới (bạn có thể thêm, bớt hoặc đổi chú thích tại đây)
  album: [
    {
      src: "assets/images/wedding/wedding-01.jpg",
      caption: "Hạnh phúc trọn vẹn trong ánh mắt nhau",
    },
    {
      src: "assets/images/wedding/wedding-02.jpg",
      caption: "Dưới tấm voan trắng · Khoảnh khắc chỉ có hai ta",
    },
    {
      src: "assets/images/wedding/wedding-03.jpg",
      caption: "Rạng rỡ giữa cơn mưa cánh hoa chúc phúc",
    },
    {
      src: "assets/images/wedding/wedding-04.jpg",
      caption: "Hân hoan đón chào chương mới của cuộc đời",
    },
    {
      src: "assets/images/wedding/wedding-05.jpg",
      caption: "Móc ngoéo hẹn ước · Trăm năm chung lối",
    },
    {
      src: "assets/images/wedding/wedding-06.jpg",
      caption: "Nắm tay nhau đi qua mọi mùa nắng mưa",
    },
    {
      src: "assets/images/wedding/wedding-07.jpg",
      caption: "Điệu nhảy ngọt ngào của ngày chung đôi",
    },
    {
      src: "assets/images/wedding/wedding-08.jpg",
      caption: "Khánh Huyền & Đức Phương · 15.01.2027",
    },
  ],

  // Gợi ý bảng màu trang phục hài hòa với không gian tiệc cưới
  dressCode: {
    note: "Để những khung hình kỷ niệm thêm hài hòa và rạng rỡ, chúng mình gợi ý các gam màu thanh lịch dưới đây (không bắt buộc):",
    colors: [
      { name: "Kem Ngà", hex: "#F5EFE4", border: "#DDD1BC" },
      { name: "Be Ấm", hex: "#D6C0A0", border: "#C4AC89" },
      { name: "Vàng Mật Ong", hex: "#E4B84D", border: "#CFA138" },
      { name: "Xanh Olive", hex: "#8B9874", border: "#768360" },
      { name: "Đỏ Đô", hex: "#9E2B32", border: "#822026" },
    ],
  },

  schedule: {
    // Ngày cưới chính Nhà Gái (định dạng ISO dùng cho bộ đếm ngược)
    weddingDateISO: "2027-01-15T10:30:00+07:00",
    lunarDate: "Nhằm ngày 08 tháng 12 năm Bính Ngọ",

    // Giờ cử hành Lễ Đính Hôn & Lễ Vu Quy tại tư gia Nhà Gái
    ceremonyTime: "09 giờ 00 phút",
    ceremonyLocation: "Tư gia nhà gái · Đức Quang, Hà Tĩnh",

    // Giờ đón khách & khai tiệc tại Hôn Trường (chỉnh lại giờ thực tế tại đây)
    partyHour: "10",
    partyMinute: "30",

    // Mốc Lễ Tân Hôn Nhà Trai
    groomCeremonyDateISO: "2027-01-17",
    groomCeremonyTime: "11:30",
    groomCeremonyLocation: "Roza Palace - Nhà Khách Thành Cổ, Quảng Trị",

    churchCeremony: {
      dateISO: "2026-07-23",
      location: "Thánh Đường Giáo Họ Hạ Tứ",
      title: "THÁNH LỄ HÔN PHỐI ĐÃ ĐƯỢC CỬ HÀNH",
    },
  },

  venue: {
    name: "HÔN TRƯỜNG",
    subName: "PHÍA TRƯỚC THÁNH ĐƯỜNG GIÁO HỌ HẠ TỨ",
    addressLine1: "(Thôn Đức Xá – Xã Đức Quang – Tỉnh Hà Tĩnh)",
    addressLine2: "",
    shortLocation: "Đức Quang · Hà Tĩnh",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=18.532778868727004,105.6182922117492",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5029.108595853646!2d105.6182922117492!3d18.532778868727004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3139c97dd6b3b4eb%3A0x6339db9941a06d21!2zTmjDoCB0aOG7nSBnacOhbyBo4buNIEjhuqEgVOG7qSAtIEvhursgVMO5bmc!5e1!3m2!1svi!2s!4v1798356104864!5m2!1svi!2s",
  },

  music: {
    // Danh sách nhạc nền
    volume: 0.65,
    tracks: [
      {
        src: "assets/audio/wedding-theme.mp3",
        title: "A Thousand Years · Piano & Cello",
      },
    ],
  },

  // Tùy chọn gửi dữ liệu RSVP & Lời chúc về Google Sheets (điền Apps Script URL nếu có)
  rsvpEndpoint: "",

  // Hộp mừng cưới (đặt enabled: false nếu muốn ẩn)
  giftBox: {
    enabled: true,
    note: "Sự hiện diện của quý khách là món quà quý giá nhất với vợ chồng chúng tôi. Nếu ở xa không thể về chung vui, bạn có thể gửi lời chúc hoặc món quà nhỏ tại đây.",
    brideBank: {
      label: "Mừng Cưới Cô Dâu",
      bankName: "Vietcombank",
      accountHolder: "HOANG THI KHANH HUYEN",
      accountNumber: "0041000356027",
      qrImage: "assets/images/qr-bride.jpg",
    },
    groomBank: {
      label: "Mừng Cưới Chú Rể",
      bankName: "Vietcombank",
      accountHolder: "TRAN DUC PHUONG",
      accountNumber: "0041000339850",
      qrImage: "assets/images/qr-groom.jpg",
    },
  },

  initialWishes: [],
};
