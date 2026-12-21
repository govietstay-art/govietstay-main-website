/**
 * Lịch trình gợi ý và nội dung bổ sung cho 31 URL tiếng Việt.
 *
 * Nguồn: phụ lục "Bản thảo lịch trình và ma trận nội dung" của ChatGPT Work (ops-hub #36, 20/12/2026),
 * dựng từ tuyến của các trang tiếng Anh hiện có.
 *
 * Ràng buộc bắt buộc theo đặc tả bàn giao:
 *  - Chỉ tham khảo TUYẾN từ bản tiếng Anh. KHÔNG sao chép giá, loại xe, ngôn ngữ hướng dẫn viên,
 *    mức cọc hay quyền lợi từ bản tiếng Anh sang tiếng Việt.
 *  - Khung giờ dưới đây là GỢI Ý để khách tự sắp xếp hoặc để xin báo giá riêng, không phải cam kết.
 *  - Không gắn nhãn "đã bao gồm" cho bất kỳ hạng mục nào khi điều hành chưa xác nhận gói tiếng Việt.
 *    Vì vậy mọi hạng mục nằm ở một trong hai nhóm: "cần xác nhận theo ngày đi" hoặc "tính riêng".
 *  - Không hứa giờ đón. Không ấn định giá mùa 2027.
 */

export type ItineraryStop = {
  /** Khung giờ gợi ý, ví dụ "09:30 – 11:30". Để trống nếu chỉ nêu buổi. */
  time: string;
  title: string;
  detail: string;
};

export type ItineraryDay = {
  /** "Một ngày" cho tour trong ngày, hoặc "Ngày 1", "Ngày 2"… cho combo nhiều ngày. */
  label: string;
  summary: string;
  stops: ItineraryStop[];
};

export type VietnamItinerary = {
  title: string;
  /** Một câu nói rõ đây là gợi ý, không phải lịch cố định. */
  note: string;
  days: ItineraryDay[];
  /** Hạng mục điều hành cần xác nhận theo ngày đi trước khi chốt. */
  toConfirm: string[];
  /** Hạng mục luôn tính riêng, không nằm trong mức giá hiển thị. */
  separate: string[];
  /** Lưu ý cho gia đình có trẻ nhỏ. */
  kids: string;
  /** Lưu ý cho ông bà, người đi lại khó. */
  elders: string;
};

const CONFIRM_COMMON = [
  "Giờ đón và điểm đón thực tế",
  "Tình trạng chỗ và giá đúng ngày đi",
  "Vé trẻ em theo tuổi hoặc chiều cao từng bé",
];

/** Lịch trình theo nhóm trang. Nhiều trang dùng chung một lịch khi cùng tuyến. */
const ITINERARIES: Record<string, VietnamItinerary> = {
  bana: {
    title: "Một ngày ở Bà Nà Hills — khung giờ gợi ý",
    note:
      "Đây là khung giờ để nhà mình hình dung một ngày ở Bà Nà. Giờ thực tế còn tuỳ điểm đón, lượng khách và thời tiết trên núi.",
    days: [
      {
        label: "Một ngày",
        summary: "Lên sớm cho vắng, nghỉ trưa trên núi, chiều về thong thả.",
        stops: [
          { time: "07:30 – 08:00", title: "Xuất phát từ Đà Nẵng", detail: "Đi sớm thì đỡ xếp hàng cáp treo và trời còn mát." },
          { time: "khoảng 09:00", title: "Lên cáp treo", detail: "Mang theo áo khoác mỏng, trên núi lạnh hơn dưới phố khá nhiều." },
          { time: "09:30 – 11:30", title: "Cầu Vàng, vườn hoa, chùa Linh Ứng", detail: "Ưu tiên Cầu Vàng trước, còn sức thì ghé vườn hoa và chùa." },
          { time: "11:30 – 12:45", title: "Ăn trưa", detail: "Nhà mình chọn ăn buffet trên núi hay tự tìm quán đều được — hai loại vé khác nhau." },
          { time: "13:00 – 15:30", title: "Làng Pháp hoặc Fantasy Park", detail: "Người lớn thường thích dạo Làng Pháp, các bé thích khu trò chơi." },
          { time: "15:30 – 17:00", title: "Xuống núi và về lại Đà Nẵng", detail: "Đừng xếp lịch khác sát giờ này, đường về có thể đông." },
        ],
      },
    ],
    toConfirm: [...CONFIRM_COMMON, "Loại vé: có buffet trưa hay không", "Chính sách chiều cao của bé ở ngày đi"],
    separate: ["Xe đưa đón", "Hướng dẫn viên", "Trò chơi tính phí riêng trong công viên"],
    kids: "Cáp treo và quãng đi bộ trên núi khá dài. Có bé nhỏ thì nên bỏ bớt một điểm và giữ giờ nghỉ trưa.",
    elders: "Nhiều bậc thang và dốc. Ông bà đi được thì nên chọn tuyến ngắn quanh Cầu Vàng rồi nghỉ ở khu ăn uống.",
  },

  cham: {
    title: "Một ngày ra Cù Lao Chàm — khung giờ gợi ý",
    note:
      "Chuyến ra đảo phụ thuộc vào biển. Bên mình kiểm tra tình hình gần ngày đi rồi mới xác nhận lịch, chưa có giờ tàu tiếng Việt cố định.",
    days: [
      {
        label: "Một ngày",
        summary: "Sáng ra đảo, trưa ăn trên đảo, chiều về đất liền.",
        stops: [
          { time: "buổi sáng", title: "Ra cảng Cửa Đại và làm thủ tục", detail: "Đi từ khách sạn ra cảng, làm thủ tục rồi lên ca nô." },
          { time: "trước bữa trưa", title: "Lặn ngắm san hô nếu biển thuận", detail: "Ai không xuống nước thì nên hỏi trước chỗ ngồi chờ có bóng mát hay không." },
          { time: "giữa trưa", title: "Ăn trưa trên đảo", detail: "Hỏi rõ suất ăn gồm gì và có đổi món cho bé được không." },
          { time: "buổi chiều", title: "Tắm biển, nghỉ rồi về", detail: "Về đất liền buổi chiều. Đừng xếp sát giờ bay trong ngày." },
        ],
      },
    ],
    toConfirm: [...CONFIRM_COMMON, "Giờ tàu và bến đón của ngày đi", "Phương án đổi ngày nếu tàu ngừng chạy"],
    separate: ["Dụng cụ lặn ngoài phần tiêu chuẩn", "Đồ uống và chi tiêu riêng trên đảo"],
    kids: "Ca nô ra đảo có thể xóc. Bé say sóng thì nói trước để bên mình xếp chỗ ngồi và chuẩn bị.",
    elders: "Lên xuống ca nô cần người đỡ. Nếu ông bà ngại sóng, bên mình gợi ý phương án ở đất liền.",
  },

  hoian: {
    title: "Chiều tối ở Hội An và rừng dừa — khung giờ gợi ý",
    note: "Đi buổi chiều mát rồi ở lại ngắm phố lên đèn. Giờ dưới đây là gợi ý, nhà mình đổi được.",
    days: [
      {
        label: "Một buổi chiều tối",
        summary: "Rừng dừa trước, phố cổ sau, tối về khách sạn.",
        stops: [
          { time: "14:00 – 14:30", title: "Rời Đà Nẵng", detail: "Đi lúc này thì tới rừng dừa vừa lúc nắng dịu." },
          { time: "15:15 – 16:30", title: "Rừng dừa Bảy Mẫu", detail: "Đi thuyền thúng nếu cả nhà thích. Không thích thì ngồi quán ven sông cũng dễ chịu." },
          { time: "16:30 – 17:15", title: "Vào phố cổ Hội An", detail: "Dạo phố lúc trời còn sáng, chụp ảnh rồi tìm chỗ ăn tối." },
          { time: "17:30", title: "Ăn tối", detail: "Chọn quán gần điểm hẹn xe để lát nữa đỡ phải đi bộ xa." },
          { time: "18:30 – 19:30", title: "Thuyền sông Hoài và chợ đêm", detail: "Thuyền trên sông Hoài khoảng 18:30, rồi dạo chợ đêm tầm 19:00." },
          { time: "khoảng 20:30", title: "Về tới khách sạn", detail: "Rời Hội An khoảng 19:30, dự kiến 20:30 về tới nơi." },
        ],
      },
    ],
    toConfirm: [...CONFIRM_COMMON, "Vé vào phố cổ", "Thuyền thúng và thuyền sông Hoài có nằm trong gói không"],
    separate: ["Bữa tối", "Hoa đăng", "Mua sắm trong phố cổ"],
    kids: "Phố cổ đông vào buổi tối. Bé nhỏ nên có xe đẩy hoặc người bế, và hẹn trước điểm gặp nếu lạc nhau.",
    elders: "Nhà có ông bà có thể bỏ phần đi thuyền, chọn quán gần chỗ đậu xe và dành thêm thời gian ngồi ngắm phố.",
  },

  hue: {
    title: "Một ngày ra Huế từ Đà Nẵng — khung giờ gợi ý",
    note:
      "Đi Huế trong ngày mất khá nhiều thời gian ngồi xe. Chọn vài điểm thật sự muốn xem sẽ dễ chịu hơn là cố đi hết.",
    days: [
      {
        label: "Một ngày",
        summary: "Sáng Đại Nội, trưa nghỉ, chiều một điểm rồi về.",
        stops: [
          { time: "buổi sáng", title: "Đi Huế", detail: "Chọn một phần Đại Nội để xem kỹ, thay vì đi lướt cả khu." },
          { time: "giữa trưa", title: "Ăn trưa ở trung tâm Huế", detail: "Nghỉ ngơi một lúc trước khi đi tiếp." },
          { time: "buổi chiều", title: "Chùa Thiên Mụ hoặc một lăng vua", detail: "Chọn một trong hai. Đi cả hai thường là quá sức cho một ngày." },
          { time: "chiều muộn", title: "Về lại Đà Nẵng", detail: "Muốn dừng ngắm đèo Hải Vân thì cần tính thêm thời gian và bớt một điểm." },
        ],
      },
    ],
    toConfirm: [...CONFIRM_COMMON, "Vé vào các điểm di tích", "Tuyến đi qua đèo hay qua hầm"],
    separate: ["Phí tham quan từng điểm", "Hướng dẫn viên tại điểm", "Bữa ăn"],
    kids: "Ngồi xe lâu, các bé dễ chán. Nên mang đồ chơi, đồ ăn vặt và chấp nhận bỏ bớt một điểm.",
    elders: "Khuôn viên Đại Nội và các lăng đi bộ nhiều. Nói trước để bên mình chọn lối đi ngắn và chỉ chỗ ngồi nghỉ.",
  },

  pq3: {
    title: "Một ngày 3 đảo Phú Quốc — khung giờ gợi ý",
    note:
      "Khung giờ tham khảo theo tuyến hiện có, khoảng 8:30 đến 17:00. Đảo ghé có thể đổi theo tình hình biển trong ngày.",
    days: [
      {
        label: "Một ngày",
        summary: "Ra cảng An Thới, ghé các đảo phía nam, trưa ăn trên tàu.",
        stops: [
          { time: "khoảng 08:30", title: "Ra cảng An Thới", detail: "Từ khu resort ra cảng, thời gian đi tuỳ nhà mình ở bắc hay nam đảo." },
          { time: "buổi sáng", title: "Hòn Xưởng hoặc Hòn Bườm", detail: "Dừng tắm biển và nghỉ trên đảo." },
          { time: "trước trưa", title: "Hòn Gầm Ghì", detail: "Khu ngắm san hô. Nước trong hay đục tuỳ ngày." },
          { time: "giữa trưa", title: "Ăn trưa trên tàu", detail: "Hỏi trước suất ăn gồm gì nếu nhà mình ăn chay hoặc bé kén ăn." },
          { time: "buổi chiều", title: "Nghỉ ở Mây Rút Trong rồi về", detail: "Về bờ khoảng cuối chiều." },
        ],
      },
    ],
    toConfirm: [...CONFIRM_COMMON, "Gói đi bằng tàu hay ca nô", "Đảo ghé thực tế trong ngày đi"],
    separate: ["Đồ uống trên tàu", "Dịch vụ lặn bình dưỡng khí nếu có"],
    kids: "Cả ngày trên nước, nắng gắt. Mang áo chống nắng, mũ và áo phao vừa cỡ bé nếu nhà mình có sẵn.",
    elders: "Lên xuống tàu nhiều lần. Ông bà ngại sóng có thể xin phương án trên đất liền và giữ buổi trưa ở resort.",
  },

  pq4: {
    title: "Một ngày 4 đảo và cáp treo Hòn Thơm — khung giờ gợi ý",
    note:
      "Khung giờ tham khảo khoảng 8:30 đến 17:30, dài hơn tuyến 3 đảo vì có thêm Hòn Thơm. Đảo ghé có thể đổi theo biển.",
    days: [
      {
        label: "Một ngày",
        summary: "Sáng đi ca nô qua các đảo, chiều lên Hòn Thơm rồi đi cáp treo.",
        stops: [
          { time: "khoảng 08:30", title: "Ra cảng An Thới", detail: "Đi ca nô từ An Thới." },
          { time: "buổi sáng", title: "Hòn Xưởng hoặc Hòn Bườm, rồi Hòn Gầm Ghì", detail: "Tắm biển và ngắm san hô." },
          { time: "giữa trưa", title: "Ăn trưa và nghỉ ở Mây Rút Trong", detail: "Nghỉ một lúc trước chặng chiều." },
          { time: "buổi chiều", title: "Hòn Thơm", detail: "Chơi ở công viên nước nếu gói có vé, rồi đi cáp treo." },
          { time: "chiều muộn", title: "Về lại khu nghỉ", detail: "Ngày này dài hơn, về muộn hơn tuyến 3 đảo." },
        ],
      },
    ],
    toConfirm: [
      ...CONFIRM_COMMON,
      "Chiều cáp treo đi hay về",
      "Vé công viên nước có nằm trong gói không",
      "Suất ăn, khu đón và phụ thu",
    ],
    separate: ["Đồ uống", "Trò chơi tính phí riêng ở công viên nước"],
    kids: "Ngày này dài. Với bé nhỏ, tuyến ngắn hơn thường dễ chịu hơn — nhà mình cân nhắc trước khi chốt.",
    elders: "Nhiều lần lên xuống ca nô cộng thêm cáp treo. Nếu thấy nhiều quá, bên mình tách thành hai ngày nhẹ hơn.",
  },

  comboDN: {
    title: "Đà Nẵng 4 ngày 3 đêm — khung gợi ý",
    note:
      "Đây là cách chia ngày để nhà mình dễ hình dung. Nếu chỉ đi 3 ngày 2 đêm thì chọn một điểm chính thay vì ghép tất cả.",
    days: [
      {
        label: "Ngày 1",
        summary: "Nhận phòng và làm quen thành phố.",
        stops: [
          { time: "", title: "Nhận phòng, nghỉ ngơi", detail: "Bay tới rồi nhận phòng. Chiều ra biển Mỹ Khê đi dạo." },
          { time: "buổi tối", title: "Ăn tối gần khách sạn", detail: "Ngày đầu nên nhẹ nhàng, để dành sức cho hôm sau." },
        ],
      },
      {
        label: "Ngày 2",
        summary: "Một ngày trọn ở Bà Nà Hills.",
        stops: [{ time: "", title: "Bà Nà Hills", detail: "Xem khung giờ chi tiết ở trang vé Bà Nà." }],
      },
      {
        label: "Ngày 3",
        summary: "Sáng nghỉ, chiều tối sang Hội An.",
        stops: [
          { time: "buổi sáng", title: "Nghỉ ở khách sạn hoặc ra biển", detail: "Giữ buổi sáng nhẹ, nhất là khi có bé nhỏ hoặc ông bà." },
          { time: "chiều tối", title: "Hội An", detail: "Rừng dừa rồi phố cổ, về khách sạn buổi tối." },
        ],
      },
      {
        label: "Ngày 4",
        summary: "Ăn sáng, mua quà rồi ra sân bay.",
        stops: [{ time: "", title: "Ngày về", detail: "Chừa thời gian cho đường ra sân bay, nhất là giờ cao điểm." }],
      },
    ],
    toConfirm: [
      "Ba ngày dịch vụ có đủ chỗ cho ngày đi của nhà mình không",
      "Thứ tự ngày có thể đổi theo tình hình biển",
      ...CONFIRM_COMMON,
    ],
    separate: ["Vé máy bay", "Khách sạn nếu nhà mình tự đặt", "Bữa ăn ngoài chương trình"],
    kids: "Một điểm chính mỗi ngày là đủ. Giữ buổi trưa để các bé nghỉ.",
    elders: "Xen một buổi nghỉ giữa hai ngày đi nhiều sẽ dễ chịu hơn hẳn.",
  },

  comboPQ: {
    title: "Phú Quốc 3–4 ngày — khung gợi ý",
    note: "Cách chia ngày để nhà mình dễ hình dung. Ở bắc hay nam đảo sẽ đổi khá nhiều thời gian đi lại.",
    days: [
      {
        label: "Ngày 1",
        summary: "Nghỉ ở resort, chiều đi loanh quanh gần chỗ ở.",
        stops: [{ time: "", title: "Nhận phòng và nghỉ", detail: "Ngày đầu để cả nhà quen chỗ, chiều dạo gần khách sạn." }],
      },
      {
        label: "Ngày 2",
        summary: "Một ngày trên biển.",
        stops: [{ time: "", title: "Chọn tuyến 3 đảo hoặc 4 đảo + cáp treo", detail: "Hai tuyến khác nhau về độ dài ngày, xem chi tiết ở trang tour." }],
      },
      {
        label: "Ngày 3",
        summary: "Thêm một ngày phía bắc đảo, hoặc nghỉ tại chỗ.",
        stops: [{ time: "", title: "Bắc đảo hoặc nghỉ dưỡng", detail: "Nếu ở 4 ngày thì đây là ngày linh hoạt nhất." }],
      },
      {
        label: "Ngày cuối",
        summary: "Ăn sáng rồi ra sân bay.",
        stops: [{ time: "", title: "Ngày về", detail: "Báo trước giờ bay để bên mình tính giờ xe." }],
      },
    ],
    toConfirm: ["Khu resort ở bắc hay nam đảo", "Dịch vụ nhà mình đã tự đặt", ...CONFIRM_COMMON],
    separate: ["Vé máy bay", "Resort nếu nhà mình tự đặt", "Bữa ăn ngoài chương trình"],
    kids: "Một ngày biển rồi một ngày nghỉ là nhịp dễ chịu nhất với các bé.",
    elders: "Giữ buổi trưa ở resort. Nếu ông bà ngại sóng, bên mình gợi ý chương trình trên đất liền.",
  },

  transferDN: {
    title: "Đặt xe ở Đà Nẵng — những gì cần thống nhất trước",
    note: "Xe báo giá theo chuyến và theo loại xe, nên bên mình cần đúng mấy thông tin dưới đây mới tính được.",
    days: [
      {
        label: "Trình tự",
        summary: "Từ chuyến bay tới lúc trả khách.",
        stops: [
          { time: "01", title: "Chuyến bay hoặc giờ hẹn", detail: "Số hiệu chuyến và giờ hạ cánh, hoặc giờ nhà mình muốn khởi hành." },
          { time: "02", title: "Số người và số vali", detail: "Quyết định loại xe. Nhiều vali thì cần xe rộng hơn." },
          { time: "03", title: "Một chiều hay khứ hồi", detail: "Khứ hồi tính khác một chiều." },
          { time: "04", title: "Có dừng dọc đường không", detail: "Dừng lâu thì tính thêm giờ chờ." },
          { time: "05", title: "Điểm trả khách", detail: "Tên khách sạn hoặc địa chỉ cụ thể." },
        ],
      },
    ],
    toConfirm: ["Loại xe phù hợp số người và hành lý", "Giờ chờ nếu chuyến bay trễ", "Ghế cho bé nếu nhà mình cần"],
    separate: ["Phí cầu đường ngoài tuyến thoả thuận", "Giờ chờ phát sinh"],
    kids: "Cần ghế cho bé thì báo trước, vì không phải xe nào cũng có sẵn.",
    elders: "Nói trước nếu ông bà cần xe gầm thấp hoặc cần đỗ sát cửa.",
  },

  transferPQ: {
    title: "Đặt xe ở Phú Quốc — những gì cần thống nhất trước",
    note: "Đảo rộng, ở bắc hay nam quyết định quãng đường và giá xe. Bên mình cần tên resort để tính đúng.",
    days: [
      {
        label: "Trình tự",
        summary: "Từ sân bay về nơi ở, hoặc đi trong ngày.",
        stops: [
          { time: "01", title: "Tên resort và khu vực", detail: "Bắc đảo, nam đảo hay khu Dương Đông — quãng đường chênh nhau khá nhiều." },
          { time: "02", title: "Chuyến bay và giờ hạ cánh", detail: "Để bên mình canh giờ đón." },
          { time: "03", title: "Số người và số vali", detail: "Quyết định loại xe." },
          { time: "04", title: "Đi một chiều hay thuê theo ngày", detail: "Thuê theo ngày hợp khi nhà mình muốn dừng nhiều điểm." },
        ],
      },
    ],
    toConfirm: ["Khu vực resort", "Loại xe theo số người và hành lý", "Ghế cho bé nếu nhà mình cần"],
    separate: ["Giờ chờ phát sinh", "Điểm dừng thêm ngoài thoả thuận"],
    kids: "Đường từ sân bay về bắc đảo khá dài. Có bé nhỏ thì nên chuẩn bị nước và đồ ăn nhẹ.",
    elders: "Nói trước nếu cần dừng nghỉ giữa đường.",
  },
};

/** Trang nào dùng lịch trình nào. Trang không có tên ở đây thì không hiển thị khối lịch trình. */
const BY_SLUG: Record<string, keyof typeof ITINERARIES> = {
  "tour-ba-na-hills": "bana",
  "gia-ve-ba-na-hills": "bana",
  "tour-cu-lao-cham": "cham",
  "tour-hoi-an-rung-dua": "hoian",
  "tour-rieng-hoi-an": "hoian",
  "tour-hue-tu-da-nang": "hue",
  "tour-rieng-hue": "hue",
  "tour-3-dao-phu-quoc": "pq3",
  "tour-4-dao-phu-quoc-cap-treo": "pq4",
  "don-san-bay-da-nang": "transferDN",
  "thue-xe-da-nang-hoi-an": "transferDN",
  "don-san-bay-phu-quoc": "transferPQ",
  "thue-xe-phu-quoc": "transferPQ",
  "combo-da-nang-3n2d": "comboDN",
  "combo-da-nang-4n3d": "comboDN",
  "combo-da-nang-gia-dinh": "comboDN",
  "combo-da-nang-3-tour": "comboDN",
  "tour-rieng-da-nang-gia-dinh": "comboDN",
  "lich-trinh-da-nang-4-ngay-3-dem": "comboDN",
  "da-nang-gia-dinh-co-tre-em": "comboDN",
  "du-lich-da-nang-tu-tuc": "comboDN",
  "combo-phu-quoc-3n2d": "comboPQ",
  "combo-phu-quoc-4n3d": "comboPQ",
  "combo-phu-quoc-gia-dinh": "comboPQ",
  "tour-rieng-phu-quoc-gia-dinh": "comboPQ",
  "lich-trinh-phu-quoc-4-ngay-3-dem": "comboPQ",
  "du-lich-phu-quoc-tu-tuc": "comboPQ",
};

export function getVietnamItinerary(slug: string): VietnamItinerary | null {
  const key = BY_SLUG[slug];
  return key ? ITINERARIES[key] : null;
}

export const vietnamItinerarySlugs = Object.keys(BY_SLUG);
