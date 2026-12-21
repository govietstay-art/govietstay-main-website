# Việt Nam 2027 — vòng hoàn thiện cuối

Nhánh `feat/vi-2027-market-upgrade`, PR #229. Bản này xử lý góp ý của anh Thắng ngày 21/12/2026
và hai bản rà soát của ChatGPT trên PR #229. Chưa phát hành. Chỉ chạy trên staging, chờ anh duyệt.

Phạm vi không đổi: 31 URL tiếng Việt trên www (hub + 30 trang con). Hai URL miền Nam
(`saigon.govietstay.com/vi`, `longthanh.govietstay.com/vi`) chỉ đọc, không đụng tới.

---

## 1. Hình ảnh — kiểm kê và sửa

### Việc đã tìm ra

Toàn bộ thư mục `/community/*.webp` mà bản trước dùng làm ảnh đầu trang **đều là dải ảnh rất nhỏ**:
720×154, 720×185, 720×192 px. Trên điện thoại 390px với màn hình DPR 2 cần ít nhất 780px ngang,
nên những ảnh này bị kéo giãn. Đây chính là nguyên nhân của hai lỗi anh chỉ ra:

- "tượng Phật Sơn Trà bị chìm, mờ, crop" — ảnh gốc chỉ 720×185, là một dải cắt ngang.
- "ảnh hoàng hôn mờ, crop quá tay" ở khối gia đình — `/community/nuichua.webp`, 720×185.

Đối chiếu với `app/secret/data.tsx` thì **mọi ảnh `/community/*` đều chụp ở Đà Nẵng**:
Hoà Bắc, bán đảo Sơn Trà, Bàn Cờ, đèo Hải Vân, Nam Ô, Hoà Phú. Không ảnh nào ở Hội An, Huế,
Phú Quốc hay Cù Lao Chàm. Vì vậy `/community/muinghe.webp` (Mũi Nghê, Sơn Trà) dùng cho thẻ
và trang Cù Lao Chàm là **sai địa danh**, đúng như anh nói.

### Việc đã làm

- **Gỡ toàn bộ `/community/*` khỏi 31 trang tiếng Việt.** Không còn ảnh nào dưới 1000px.
- Dựng lại `lib/vietnamVisuals.ts`: mỗi URL một ảnh riêng, đã xem tận mắt từng tấm trước khi gán,
  không suy địa danh từ tên file.
- Cù Lao Chàm nay dùng `/og/cham-island.jpg` — ảnh thật chụp ở ghềnh đá Cù Lao Chàm, có khách đang lặn.
- Hội An nay dùng `/og/coconut-forest.jpg` (cổng rừng dừa Bảy Mẫu) và `/og/hoi-an.jpg` (phố cổ bên sông Hoài),
  không còn dùng ảnh món ăn làm ảnh đại diện.
- Khối tour riêng gia đình dùng `/social/beach-family.webp` — ảnh gia đình khách châu Á thật,
  do GoVietStay chụp và đã đăng công khai trên trang /social.
- Thêm hai bài kiểm tra tự động: mọi ảnh đầu trang phải ≥1000px cạnh dài, mọi ảnh trong kho phụ ≥950px;
  và alt không được gán quốc tịch cho người trong ảnh.

### Bảng kiểm kê 31 URL

| # | URL | Ảnh đầu trang | Địa danh thật | Kích thước gốc | Khu vực |
|---|---|---|---|---|---|
| 1 | /vi | `/tour/omakase.jpg` | Chùa Linh Ứng, bán đảo Sơn Trà — Đà Nẵng | 2000×1074 | mien-trung |
| 2 | /vi/tour-ba-na-hills | `/og/ba-na-hills.jpg` | Cầu Vàng, Bà Nà Hills — Đà Nẵng | 1200×630 | mien-trung |
| 3 | /vi/gia-ve-ba-na-hills | `/tour/bana.jpg` | Cầu Vàng, Bà Nà Hills — Đà Nẵng | 739×1600 | mien-trung |
| 4 | /vi/tour-cu-lao-cham | `/og/cham-island.jpg` | Cù Lao Chàm — Quảng Nam | 1200×630 | mien-trung |
| 5 | /vi/tour-hoi-an-rung-dua | `/og/coconut-forest.jpg` | Rừng dừa Bảy Mẫu, Cẩm Thanh — Hội An | 1200×630 | mien-trung |
| 6 | /vi/tour-hue-tu-da-nang | `/og/hue.jpg` | Ngọ Môn, Đại Nội — Huế | 1200×630 | mien-trung |
| 7 | /vi/don-san-bay-da-nang | `/og/da-nang-dragon-bridge.jpg` | Cầu Rồng, sông Hàn — Đà Nẵng | 1200×630 | mien-trung |
| 8 | /vi/thue-xe-da-nang-hoi-an | `/og/da-nang.jpg` | Bờ biển Đà Nẵng, hướng đi Hội An | 1200×630 | mien-trung |
| 9 | /vi/tour-3-dao-phu-quoc | `/tour/phuquoc/johns/trip3-may-rut-trong.jpg` | Nhóm đảo phía nam — Phú Quốc | 3000×2240 | phu-quoc |
| 10 | /vi/tour-4-dao-phu-quoc-cap-treo | `/tour/phuquoc/tour-05-3.jpg` | Cáp treo Hòn Thơm — Phú Quốc | 1920×1080 | phu-quoc |
| 11 | /vi/don-san-bay-phu-quoc | `/taiwan/phu-quoc-aerial-1200.webp` | Bờ biển Phú Quốc | 1200×900 | phu-quoc |
| 12 | /vi/thue-xe-phu-quoc | `/tour/phuquoc/tour-07-2.jpg` | Sunset Town, nam đảo — Phú Quốc | 1920×1080 | phu-quoc |
| 13 | /vi/combo-da-nang-3-tour | `/tour/hoi-an-coconut-forest/gallery/lantern-boat-guests.webp` | Thuyền đèn lồng buổi tối — Hội An | 1200×1600 | mien-trung |
| 14 | /vi/combo-da-nang-3n2d | `/local-food/dragon-bridge-food.jpg` | Ăn tối bên sông Hàn — Đà Nẵng | 1402×1122 | mien-trung |
| 15 | /vi/combo-da-nang-4n3d | `/og/hai-van.jpg` | Đèo Hải Vân — giữa Đà Nẵng và Huế | 1200×630 | mien-trung |
| 16 | /vi/combo-da-nang-gia-dinh | `/social/van-ride-2.webp` | Xe riêng đưa đón cả nhà — ảnh GoVietStay | 1400×1050 | mien-trung |
| 17 | /vi/combo-phu-quoc-3n2d | `/tour/phuquoc/tour-01-3.jpg` | Một bãi biển ở Phú Quốc | 1920×1080 | phu-quoc |
| 18 | /vi/combo-phu-quoc-4n3d | `/taiwan/phu-quoc-beach.webp` | Một vịnh nhỏ ở Phú Quốc | 1200×675 | phu-quoc |
| 19 | /vi/combo-phu-quoc-gia-dinh | `/tour/phuquoc/tour-06-3.jpg` | Công viên nước — Phú Quốc | 1920×1080 | phu-quoc |
| 20 | /vi/tour-rieng-da-nang-gia-dinh | `/tour/hoi-an-coconut-forest/gallery/basket-boat-guests.webp` | Thuyền thúng rừng dừa Bảy Mẫu — Hội An | 1200×1600 | mien-trung |
| 21 | /vi/tour-rieng-hoi-an | `/og/hoi-an.jpg` | Phố cổ bên sông Hoài — Hội An | 1200×630 | mien-trung |
| 22 | /vi/tour-rieng-hue | `/og/heritage-train.jpg` | Cung đường sắt ven biển Đà Nẵng – Huế | 1200×630 | mien-trung |
| 23 | /vi/tour-rieng-phu-quoc-gia-dinh | `/tour/phuquoc/partner-2026/pq-08.jpg` | Thuyền buồm — Phú Quốc | 1440×1440 | phu-quoc |
| 24 | /vi/du-lich-da-nang-tu-tuc | `/tour/hoaphuthanh.jpg` | Hoà Phú Thành, phía tây — Đà Nẵng | 1078×1440 | mien-trung |
| 25 | /vi/lich-trinh-da-nang-4-ngay-3-dem | `/og/hoi-an-lanterns.jpg` | Thuyền đèn lồng sông Hoài — Hội An | 1200×630 | mien-trung |
| 26 | /vi/chi-phi-du-lich-da-nang | `/local-food/banh-xeo.jpg` | Bánh xèo miền Trung | 1402×1122 | mien-trung |
| 27 | /vi/da-nang-gia-dinh-co-tre-em | `/og/marble-mountains.jpg` | Hang động Ngũ Hành Sơn — Đà Nẵng | 1200×630 | mien-trung |
| 28 | /vi/du-lich-phu-quoc-tu-tuc | `/tour/phuquoc/tour-10-1.jpg` | Kênh đào nam đảo — Phú Quốc | 1920×1080 | phu-quoc |
| 29 | /vi/lich-trinh-phu-quoc-4-ngay-3-dem | `/tour/phuquoc/partner-2026/pq-01.jpg` | Vùng rạn ngoài khơi — Phú Quốc | 1728×1152 | phu-quoc |
| 30 | /vi/chi-phi-du-lich-phu-quoc | `/local-food/seafood.jpg` | Hải sản miền biển | 1402×1122 | phu-quoc |
| 31 | /vi/phu-quoc-mua-nao-dep | `/taiwan/phu-quoc-palm-sunset.webp` | Hoàng hôn — Phú Quốc | 1200×675 | phu-quoc |

Kho ảnh phụ (dùng cho dải ảnh nhỏ trong trang, không trùng ảnh đầu của trang nào):

- Miền Trung: `/local-food/hero-food.jpg`, `/tour/hoi-an-coconut-forest/gallery/hoi-an-ancient-house.webp`,
  `/social/cultural-visit.webp`, `/social/group-old-town.webp`
- Phú Quốc: `/tour/phuquoc/tour-01-1.jpg`, `/tour/phuquoc/tour-10-3.jpg`,
  `/tour/phuquoc/partner-2026/pq-10.webp`, `/tour/phuquoc/johns/luxury-speedboat.jpg`

Nguồn và quyền dùng: tất cả đều là ảnh đã nằm sẵn trong `public/` của repo này, GoVietStay đang
dùng trên các trang đang chạy. Bên em không thêm ảnh từ ngoài vào. Hồ sơ đồng ý của khách trong
các ảnh `/social/*` và `/tour/*/gallery/*` vẫn thuộc phía anh giữ, như các thị trường khác.

---

## 2. Giao diện

### Ảnh đầu trang dựng lại từ gốc

Bản cũ đặt ảnh làm nền tuyệt đối trong khối cao cố định (`min-height`) và phủ một lớp tối .92,
chữ đặt `position:absolute; bottom:0`. Tiêu đề dài là bị cắt mất phần trên. Em không vá bằng
cách thu nhỏ chữ hay chỉnh `min-height`, mà **dựng lại cấu trúc**:

- Một component dùng chung cho cả 31 trang: `app/vi/_shared/VietnamHero.tsx`.
- Ảnh nằm trong dòng chảy bình thường, tỉ lệ 4:3 trên điện thoại, 5:4 trên máy tính, có chú thích địa danh.
- Chữ đặt trên nền sáng, không đè lên ảnh, không lớp phủ tối.
- Một nút chính ("Lên lịch cho gia đình" / "Xem giá và gửi yêu cầu") và một nút phụ ("Nhắn Zalo").
  Bản cũ có 5 nút chồng lên ảnh.
- Giá và thông tin nhanh chuyển xuống **thẻ vé riêng** ngay dưới ảnh, không còn nằm đè lên hero.

### Thanh liên hệ dưới cùng

Gọn lại còn ba việc — Gọi, Nhắn Zalo, Lên lịch (hoặc Gửi yêu cầu trên trang con). Bỏ emoji,
cao 52px, chữ không xuống dòng, có `env(safe-area-inset-bottom)`, và tăng `padding-bottom` của
trang lên 96–100px để thanh không che nội dung hay form cuối trang.

### Lỗi bố cục đã sửa

- **Hai nút liên hệ bị bóp còn 29px và cụt chữ** trên cả 30 trang con: khối thay cho ảnh chụp
  màn hình đánh giá vẫn dùng lớp băng cuộn ngang `.reviewShots`. Đã tách thành lớp `.reviewLinks` riêng.
- Nút chính trên hero bị chữ tối trên nền xanh đậm: `.page a{color:inherit}` của trang mạnh hơn
  `.btnPrimary`. Đã ghi lại màu với độ ưu tiên cao hơn. Điểm trợ năng trở lại 100.
- Dải lối tắt và dải ảnh không còn chồng lên hero (bản cũ dùng `margin-top` âm cho khớp hero cũ).
- Bỏ số trang trí 01/02/03 ở khối "GoVietStay khác ở đâu". Ba bước trong khối "Đặt thế nào" giữ số
  vì đó là thứ tự thật.

### Thứ tự khối trên hub

Định vị → chọn nhanh → GoVietStay khác ở đâu → vé và tour → combo → **lên lịch riêng** →
tour riêng → đánh giá → Phú Quốc → cách đặt → danh mục → khối tin cậy → hỏi nhanh → liên hệ.
Khối hỏi nhanh trước đây nằm ngay sau hero, nay đẩy xuống gần cuối theo đúng thứ tự anh nêu.

---

## 3. Công cụ thiết kế chuyến đi — làm lại phần lõi

ChatGPT nêu đúng: bản trước chỉ nhận điểm đến, nhịp đi, số ngày và có trẻ/người già, rồi trả về
4–6 đường dẫn. Sở thích, lưu ý, ngày đi và ngân sách thu rồi bỏ đó. Chọn 1–2 ngày vẫn ra khung 4 ngày.

Nay `buildPlannerPlan()` trong `lib/markets/vietnam/hub.ts` dựng **khung lịch theo giờ, đúng số ngày**:

- 12 khung ngày có thật (6 cho miền Trung, 6 cho Phú Quốc), mỗi khung có các mốc trong ngày,
  mức đi bộ, mức nặng, và sở thích mà ngày đó phục vụ.
- Chọn 1 ngày ra 1 ngày, 2 ngày ra 2 ngày, 7 ngày ra 7 ngày. Ngày đầu là ngày đến, ngày cuối là ngày về.
- **Say sóng thì bỏ hẳn ngày đi cano**, không chỉ ghi chú. Đã kiểm tra bằng máy trên cả hai điểm đến.
- Có ông bà thì ưu tiên ngày đi bộ ít. Có bé thì mọi ngày đều chừa buổi trưa. Đi thong thả thì
  mỗi ngày một điểm chính. Mỗi điều chỉnh đều **nói thẳng ra cho khách đọc**.
- Sở thích khác nhau ra lịch khác nhau — có bài kiểm tra đối chiếu "thích biển" với "thích di sản".
- **Không bao giờ nêu con số tiền trong khung lịch.** Nếu khách nhập ngân sách thì nhắc lại đúng
  câu khách viết và nói rõ là công cụ chưa tính được tổng tiền, bên mình đối chiếu rồi báo bằng văn bản.

Hai lỗi còn lại ChatGPT nêu cũng đã sửa:

- **Ô email thật.** Trước đây có mục "nhận trả lời qua email" mà không có chỗ điền email. Nay có ô
  email, bắt buộc khi khách chọn kênh email, và email được gửi sang hệ thống tư vấn (`email` đã có sẵn
  trong cổng `gvs-public-inquiry`, không thêm trường mới).
- **Nút Zalo "kèm mã" nay có mã thật.** Tin nhắn mở sẵn ghi đúng mã yêu cầu vừa nhận, kèm một ô
  chữ để khách chép tay nếu Zalo không tự điền.

Phần gửi về Admin cũng kèm nguyên khung lịch và những gì công cụ đã điều chỉnh, để điều hành đọc được
ngay. Không thêm cơ sở dữ liệu, kho lưu trữ hay API nào.

---

## 3b. Chữ nghĩa — những chỗ em giữ nguyên và lý do

Bản rà soát có gợi ý đổi H1 hub thành "Tour riêng cho gia đình và nhóm nhỏ" và đổi câu phụ.
**Em không đổi H1 và câu phụ.** Lý do: chỉ thị của anh ghi rõ "bảo toàn toàn bộ giá trị SEO hiện hữu",
mà H1 là yếu tố mạnh nhất trên trang. H1 hiện tại đang được index và đang có thứ hạng.

Thay vào đó em đưa đúng định vị anh muốn vào chỗ khác, ngay trên H1 và không mất gì:

- Dòng trên H1: **"TOUR RIÊNG CHO GIA ĐÌNH VÀ NHÓM NHỎ"** (mới).
- Nút chính: **"Lên lịch cho gia đình"** (theo đúng gợi ý trong bản rà soát).
- Nút phụ: **"Nhắn Zalo"**.

Nếu anh muốn đổi hẳn H1 thì em làm được, nhưng đó là một quyết định đánh đổi SEO nên em để anh quyết.

Những chỗ chữ đã sửa, đều là chữ nhỏ không nằm trong phần được index:

| Trước | Sau | Vì sao |
|---|---|---|
| "Gom tour cho đỡ mất công →" | "Combo nhiều điểm, thuận tiện lên lịch →" | Câu cũ nghe như đang ngại khách |
| Thanh dưới: "📞 Gọi · 💬 Zalo · ⭐ Review · 🔥 Combo" | "Gọi · Nhắn Zalo · Lên lịch" | Bỏ emoji, bỏ chữ "Review", còn ba việc |
| Số trang trí 01 / 02 / 03 ở khối "GoVietStay khác ở đâu" | bỏ | Không mang nghĩa thứ tự |

Ba bước ở khối "Đặt thế nào" vẫn giữ số 01/02/03 vì đó là thứ tự có thật.

Liên kết tới hồ sơ Google của GoVietStay vẫn còn trên mọi trang, nằm trong khối tin cậy,
nên bỏ nút "Review" ở thanh dưới không làm mất đường dẫn nào.

---

## 3c. Số khách — sửa dứt điểm trước khi phát hành

### Lỗi

Công cụ lịch trình thu ba con số rời nhau: người lớn, trẻ em, ông bà. Khi gửi sang hệ thống tư vấn
thì chỉ gửi `adults` là ô "người lớn", **bỏ sót toàn bộ ông bà**. Nhà 2 người lớn, 2 ông bà, 1 bé
vào Admin thành 3 khách thay vì 5. Điều hành báo giá và xếp xe theo con số thiếu đó.

### Giới hạn thật của hệ thống

Em đọc thẳng hàm đang chạy trên Supabase, `gvs_submit_public_inquiry`:

```
v_adults < 0 or v_children < 0 or v_adults + v_children not between 1 and 40
  -> raise exception 'invalid inquiry'
```

Nên **tổng số khách của một yêu cầu phải nằm trong 1 đến 40**, và bảng lưu chỉ có hai cột
`adults` và `children`, không có cột nào cho ông bà.

Đối chiếu với trang trước khi sửa:

| Nơi | Trần đang đặt | Tổng tối đa có thể điền | Hậu quả |
|---|---|---|---|
| Công cụ lịch trình | người lớn 30, trẻ 20, ông bà 20 | 70 | Cổng từ chối, khách chỉ thấy báo lỗi chung |
| Form 30 trang con | người lớn 40, trẻ 39 | 79 | Cổng từ chối, khách chỉ thấy báo lỗi chung |

### Đã sửa

- Thêm một chỗ duy nhất quyết định cách đếm: `VI_MAX_GUESTS = 40` và `viGuestCounts()`
  trong `lib/markets/vietnam/hub.ts`, có ghi chú dẫn thẳng tới điều kiện của hàm trên.
- **Ông bà nay tính vào `adults`.** Số ông bà vẫn ghi rõ trong phần mô tả gửi điều hành, kèm một
  dòng nói thẳng "3 người lớn gửi sang hệ thống đã gồm 1 ông bà, vì bảng yêu cầu chỉ có hai cột".
- Thêm dòng **"Tổng số khách: N người"** vào yêu cầu gửi về Admin, ở cả công cụ lịch trình và
  form 30 trang con.
- Cả hai form chặn ngay trên trang khi tổng vượt 40, kèm câu mời nhắn Zalo hoặc gọi cho đoàn đông.
  Trần của từng ô nay tính theo số còn lại nên không bao giờ điền được quá 40.
- Khách nhìn thấy tổng số khách ngay dưới các ô nhập.

### Booking

`/vi` **không gọi** `/api/phu-quoc-booking-request`. Đường dẫn đó chỉ phục vụ `/de`, `/ja` và
danh mục Phú Quốc. API ấy kẹp mỗi loại khách trong 0–40 nhưng không chặn tổng. Em **không sửa**
vì sửa là đụng sang thị trường khác, trái với chỉ thị. Ghi lại ở đây để anh biết.

### Kiểm thử

Chạy trên trình duyệt thật, mọi yêu cầu bị chặn trong trình duyệt nên không tạo yêu cầu thật nào.

- Công cụ lịch trình, nhà 2 người lớn + 1 ông bà + 1 bé: gửi đi `adults: 3, children: 1`,
  tổng 4 khách, kèm dòng tổng và dòng giải thích. Trước khi sửa là `adults: 2`.
- Điền 40 người lớn rồi thêm 10 trẻ và 10 ông bà: kết quả còn đúng 40 + 0 + 0.
- Form trang con, điền 40 người lớn rồi thêm 20 trẻ: còn đúng 40 + 0.
- Gửi một yêu cầu hợp lệ từ `/vi/tour-ba-na-hills`: `VI-BANA-BUFFET`, 2 người lớn, 1 trẻ,
  `Tổng số khách: 3 người`.

---

## 4. Kết quả kiểm thử

Chạy trên bản dựng production tại `http://127.0.0.1:3218`.

| Hạng mục | Kết quả |
|---|---|
| SEO freeze, 31 URL, đối chiếu bản đang chạy | **0 lỗi**; thêm 128 tiêu đề, 1347 khối chữ, 133 liên kết |
| Thị trường khác (10 URL mẫu) | **0 lỗi**, không thêm bớt gì |
| Ảnh trùng và ảnh na ná (dHash ≤6), 31 trang | **0** |
| Bố cục 360/390/1440, 31 trang | **0/93** trang-bề-ngang có vấn đề |
| Chữ bị cắt / H1 bị đẩy lên mép, 320/360/390/430 | **0/124** |
| Thanh liên hệ che nội dung, 31 trang × 3 bề ngang | **0** |
| Liên kết nội bộ | 45 liên kết, **0 hỏng**, **0** dẫn sang thị trường khác |
| 30 trang con tới được từ /vi | **30/30** |
| Bài kiểm tra tự động | **27/27 đạt** |
| Công cụ lịch trình, kiểm thử tương tác thật | **đạt toàn bộ** |

Lighthouse điện thoại:

| Trang | Hiệu năng | Trợ năng | SEO | LCP | CLS |
|---|---|---|---|---|---|
| /vi | 66 | **100** | 100 | 2,8 s | 0 |
| /vi/tour-cu-lao-cham | 68 | **100** | 100 | 2,3 s | 0 |

So với bản đang chạy: hiệu năng /vi từ 45–58 lên 66, LCP từ 3,9–6,9 s xuống 2,3–2,8 s,
dung lượng trang từ 2 629 KiB xuống khoảng 1 046 KiB.

### Kiểm thử công cụ lịch trình

Chạy bằng trình duyệt thật, **chặn mọi yêu cầu ở trong trình duyệt** nên không có dữ liệu nào
rời máy và không tạo yêu cầu thật nào trong Admin. Kịch bản: Phú Quốc, 2 ngày, 2 người lớn,
1 bé 5 tuổi, 1 ông bà, thích biển, có người say sóng, ông bà hạn chế đi bộ, ngân sách 20 triệu.

Kết quả: ra đúng 2 ngày, không còn ngày đi cano, nói rõ đã bỏ ngày cano vì say sóng, giữ buổi trưa
cho bé, nhắc lại ngân sách mà không tự tính tổng tiền. Bỏ trống email khi chọn kênh email thì bị chặn.
Điền xong thì gửi đi với `product_code: VI-PLANNER-PHU-QUOC`, kèm email, số khách và nguyên khung lịch.

### Chưa kiểm được ở vòng này

- **Admin đọc lại yêu cầu:** em mới xác nhận payload gửi đi đúng dạng, chưa tạo yêu cầu thật trong
  Admin để xem điều hành đọc được. Việc đó cần một môi trường staging có quyền, anh duyệt thì em làm.
- **iPhone Safari thật:** em chạy trên Chrome có giả lập 320/360/390/430px và DPR 2, chưa chạy trên
  máy iPhone thật.
- Giá tiếng Việt: giữ nguyên 100%, có bài kiểm tra khoá cứng. Không đồng bộ với EN, RU hay thị trường nào.

---

## 5. Bằng chứng

`docs/market-hub/evidence/vi-2027/` — 93 ảnh chụp: 31 trang × ba bề ngang 320, 390 và 1440.

Bản xem thử: `https://govietstay-main-website-git-feat-v-20b07f-david-tran-s-projects.vercel.app`
(có `X-Robots-Tag: noindex`, đang bật bảo vệ của Vercel nên cần mở từ nút xem thử trên PR #229
hoặc đăng nhập Vercel). Bản đang chạy không bị ảnh hưởng gì cho tới khi anh duyệt.
