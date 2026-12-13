/* =========================================================
   THÔNG TIN CHUNG – sửa ở đây, không cần đụng code khác.
   Ô nào để "" sẽ tự ẩn hoặc hiện chữ "đang cập nhật".
   ========================================================= */
window.CONFIG = {
  author: "Ao Hoàng Xuân Tuyết",               // Tác giả, ví dụ "Nguyễn Văn A"
  course: "E-tourisme",       // Môn học
  className: "",              // Lớp
  school: "",                 // Trường
  year: "HK1 2026–2027",
  email: "",                  // Email liên hệ (tùy chọn)
  phone: "",                  // SĐT đặt tour
  // Điểm đón tour ở TP.HCM – dùng làm điểm xuất phát mặc định khi chỉ đường
  pickup: { lat: 10.7769, lng: 106.7009 },

  surveyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfO2nSiYZtM7VN5EDnuBpRLkKvQ0xRSfOPXM5E3jFu58QSnQw/viewanalytics",

  // Clip giới thiệu: link YouTube (https://www.youtube.com/watch?v=...) hoặc file MP4 trong thư mục video/
  videoUrl: "",
  videoSubtitles: { fr: "", en: "", vi: "" }, // file .vtt nếu dùng MP4, ví dụ "video/sub-fr.vtt"

  // Audio thuyết minh cho từng ngày (tùy chọn), ví dụ "audio/day1-fr.mp3"
  audio: {
    day1: { fr: "", en: "", vi: "" },
    day2: { fr: "", en: "", vi: "" }
  }
};
