# GVS-VI-2027 — báo cáo bàn giao (chỉ preview, chưa phát hành)

Nhánh `feat/vi-2027-market-upgrade` · nền `origin/main` @ 891d33b · ops-hub #36.
Thực hiện theo [đặc tả bàn giao của ChatGPT Work](https://github.com/govietstay-art/govietstay-ops-hub/issues/36#issuecomment-7888370900)
và [chỉ thị hợp nhất của ChatGPT Leader](https://github.com/govietstay-art/govietstay-ops-hub/issues/36#issuecomment-7888415975).

**Chưa có gì lên production. Chờ chủ website duyệt bản preview.**

---

## 1. Phạm vi

33 URL canonical: **31 URL chính trên www** (hub `/vi` + 30 trang con) và **2 URL tiếng Việt hệ miền Nam**
(`saigon.govietstay.com/vi`, `longthanh.govietstay.com/vi`). Hai URL miền Nam **chỉ đối chiếu, không sửa** —
theo chỉ thị, thay đổi miền Nam nằm ngoài phạm vi và chưa có quyền phát hành vệ tinh.

Không thêm, không đổi tên, không xoá URL nào. Không tạo `/vi/da-nang`, `/vi/hoi-an`, `/vi/hue`, `/vi/phu-quoc`
hay bất kỳ trang pillar mới nào.

## 2. Khoá giá — giữ nguyên từng đồng

| Khoá | Mức giữ nguyên | Phạm vi |
|---|---:|---|
| `bana` | **1.200.000đ** | Cáp treo + buffet trưa / người lớn (`verified: true`). Giá công bố 1.300.000đ giữ nguyên |
| `cham` | **529.000đ** | Cù Lao Chàm |
| `hoian` | **729.000đ** | Hội An + rừng dừa |
| `hue` | **679.000đ** | Huế từ Đà Nẵng |
| `pq3` | **779.000đ** | 3 đảo Phú Quốc |
| `pq4` | **1.499.000đ** | 4 đảo + cáp treo |
| `comboDN3` | **2.410.000đ** | Combo Đà Nẵng 3 tour |

`policyVersion` giữ nguyên `VI-2026.10.09`. Đặt cọc **20%** cho tour/combo/tour riêng, **xe tiêu chuẩn không cọc** —
không trang nào bị đổi thành 30%. Có test tự động khoá cả bảy mức giá, mức cọc, và chặn mọi nguồn giá từ
thị trường khác (`phuQuocPublishedRates`, `italyMarketConfig`, `tour-landing-data`) cũng như mọi ký hiệu USD/EUR.

## 3. Lỗi P0 đã xử lý

### 3.1 Chọn sai gói vé Bà Nà (ID 01 và 25)

Trước: `priceKey=bana` bật `ticketOnly`, cả ba lựa chọn đều dựa trên vé buffet, mặc định 2 người hiện
2.400.000đ, và mọi lần gửi đều trả mã `VI-BANA-BUFFET` — kể cả khi trang quảng bá vé **từ 960.000đ** (không buffet).

Sau:

- Ba lựa chọn tách bạch: **vé cáp treo + buffet trưa**, **vé cáp treo không buffet**, **chưa chắc, nhờ tư vấn**.
- Xe riêng và hướng dẫn viên chuyển thành **dịch vụ hỏi thêm** (checkbox), không còn là biến thể của vé.
- Trong `vietnamBusinessConfig` chỉ có mức xác thực cho vé **kèm buffet**. Vì vậy hai lựa chọn còn lại
  **không tạm tính một con số nào**, hiển thị “Báo giá theo ngày đi”, **không tạo mã sản phẩm mới** và
  **không gửi mã vé buffet** — dùng mã theo trang theo đúng quy ước sẵn có (`VI-TOUR-BA-NA-HILLS`,
  `VI-GIA-VE-BA-NA-HILLS`), kèm dòng ghi rõ trong `details` rằng cần điều hành báo giá.
- Vé kèm buffet giữ nguyên mã `VI-BANA-BUFFET` và cách tạm tính cũ.

### 3.2 Điều kiện ghi sai theo loại dịch vụ

13 trang (4 trang xe + 9 bài kinh nghiệm) đang hiện “Transfer tiêu chuẩn: không cần cọc”, kể cả trên bài
kinh nghiệm không bán dịch vụ nào.

Theo chỉ thị, **câu cũ đang đóng băng nên giữ nguyên**, và bổ sung một khối mới nói đúng điều kiện theo
loại dịch vụ: bài kinh nghiệm ghi rõ “trang này không bán một gói cụ thể” và dẫn sang trang có điều kiện thật;
trang xe giữ “không cần đặt cọc”; tour/combo/tour riêng ghi đúng mức 20%.
Đề nghị sửa câu cũ nằm ở mục 9 — **chờ chủ website duyệt riêng, chưa đổi**.

### 3.3 Không có `tel:` và không có `/social` trên 31 trang

Đã thêm nút **Gọi 0937 762 607** (`tel:`) ở hero, thanh bên, thanh dưới trên điện thoại, khối liên hệ và
trong form; thêm đường dẫn **kênh chính thức** `/social` và **GoVietStay Stories** `/community`.
Zalo giữ nguyên `https://zalo.me/84937762607`. Form hỏi thêm **kênh khách muốn nhận trả lời**
(Zalo / gọi điện / email) và ghi vào `details` để Admin thấy.
Thông báo lỗi chuyển sang tiếng Việt, **giữ nguyên dữ liệu khách vừa nhập**, có chặn gửi trùng.

### 3.4 Liên kết chéo sai điểm đến

Giữ nguyên toàn bộ liên kết cũ theo yêu cầu đóng băng, và **thêm** khối “Cùng ở Phú Quốc” / “Cùng ở Đà Nẵng –
Hội An – Huế” đặt cạnh lịch trình, ghi rõ tên điểm đến, kèm đường về `/vi`. Test tự động chặn mọi liên kết
mới trỏ nhầm vùng.

### 3.5 Form bắt buộc ngày chính xác

Thêm ô “Nhà mình chưa chốt ngày, nhờ bên mình gợi ý”: khi tích, ô ngày được tắt, **không gán ngày giả**,
và hiện gợi ý nhắn Zalo. Ràng buộc với form gửi chính thức vẫn giữ.

## 4. Công cụ thiết kế chuyến đi cho gia đình

Ba bước, chạy phía client, đặt ngay dưới dải lối tắt trên `/vi`:

1. Điểm đến (Đà Nẵng – Hội An – Huế / Phú Quốc), số ngày, ngày đi hoặc “chưa chốt”.
2. Người lớn, trẻ em (kèm tuổi/chiều cao), ông bà, nhịp đi (“Đi thong thả” / “Đi được nhiều nơi hơn”),
   sở thích, điều cần lưu ý, khách sạn đã đặt, ngân sách tuỳ chọn.
3. Lịch gợi ý lấy **từ các trang thật đang có**, khách bỏ bớt hoặc thêm lại từng mục, rồi gửi yêu cầu.

- Gửi qua **đúng `sendPublicInquiry` → cổng `gvs-public-inquiry` → Admin** đang dùng chung với KO/TW/FI/PL.
  **Không thêm database, API, repository hay hàng đợi lead nào.**
- **Không tự tính tổng tiền, không tự tạo giá.** Trên giao diện ghi rõ điều này; phần chưa có mức xác thực
  được nêu là chờ báo giá.
- Giữ `source_page`, attribution và ô đồng ý liên hệ; `details` được cắt an toàn trong giới hạn 2.000 ký tự
  (đo thực tế 571 ký tự ở kịch bản kiểm thử).

## 5. Ảnh

| | Trước | Sau |
|---|---|---|
| Lỗi lặp ảnh (`image-dups`) | **114 lỗi, 31/31 trang dính** | **0** |
| `next/image` | không dùng ở đâu cả | toàn bộ, WebP/AVIF theo kích thước màn hình |
| Dung lượng `/vi` | 2.629 KiB | ~1.035 KiB |

Đã gỡ khỏi trang tiếng Việt:

- `/happy-travelers/02462467f09771c928865.jpg` — poster quảng cáo **tiếng Nga**;
- `Russian Banahill.jpg` (băng rôn **tiếng Kazakh**), `Russian Phu Quoc.jpg`, `Isreal Danang.jpg` — khách thị trường khác, mặt nhận diện được, chưa có hồ sơ đồng ý;
- `/tour/ba-na-hills/reviews/{dariga,ryan,russian-family}-google.png` — **ảnh chụp màn hình đánh giá của người khác**. Thay bằng lời dẫn và nút mở hồ sơ Google Maps chính chủ.

Mỗi URL một ảnh đầu riêng (31 ảnh khác nhau), kho ảnh phụ không chứa ảnh đầu nào, mỗi trang lấy 4 ảnh khác
nhau cho dải ảnh / khối tour riêng / thẻ cạnh bài. Chưa có ảnh gia đình Việt được phép sử dụng nên theo chỉ thị
CEO dùng **ảnh phong cảnh và ẩm thực đúng điểm đến**, alt tiếng Việt mô tả đúng nơi chốn, không gán quốc tịch.

## 6. Nội dung mới

- **Lịch trình gợi ý theo ngày / khung giờ** cho Bà Nà, Cù Lao Chàm, Hội An + rừng dừa, Huế, 3 đảo,
  4 đảo + cáp treo, combo Đà Nẵng, combo Phú Quốc, xe Đà Nẵng, xe Phú Quốc — dựng theo tuyến của bản tiếng Anh,
  **không sao chép giá, loại xe, ngôn ngữ hướng dẫn viên, cọc hay quyền lợi**.
- Mỗi lịch trình kèm **“bên mình xác nhận theo ngày đi”** và **“tính riêng”** thay cho nhãn “đã bao gồm”,
  vì điều hành chưa xác nhận từng gói tiếng Việt. Test chặn chuỗi “đã bao gồm” và mọi con số tiền trong lịch trình.
- **Lưu ý riêng cho bé nhỏ và cho ông bà** trên mọi trang có lịch trình.
- **Khối kiểm chứng**: cách đọc đánh giá gốc, gọi trực tiếp, đối chiếu kênh chính thức, và câu “giá nào là giá cuối”.
  Chỉ nêu người phụ trách và những gì GoVietStay đã công bố; **không nêu pháp nhân, mã số thuế, giấy phép**
  và không gọi tài khoản cá nhân là tài khoản doanh nghiệp.
- **8 câu trả lời ngắn** trên hub cho GEO/AEO, render phía máy chủ, mỗi câu dẫn sang trang nói kỹ.

## 7. Kết quả kiểm thử

| Hạng mục | Kết quả |
|---|---|
| `tsc --noEmit` | sạch |
| `next build` | thành công |
| `tests/market-hub/*.test.ts` | **39/39 đạt** (16 bài mới cho thị trường Việt) |
| SEO freeze, 31 URL vs production | **0 lỗi** · thêm +128 heading, +1.159 khối văn bản, +133 liên kết |
| SEO freeze, 10 URL thị trường khác (`/`, `/de`, `/it`, `/kz`, `/ru`, `/ja`, `/ko`, `/tw`, `/travel`, `/social`) | **0 lỗi, 0 thay đổi** |
| `image-dups` trên 31 URL | **0** (trước: 114) |
| 360 / 390 / 1440 px, 93 lần render | 200, đúng 1 H1, không tràn ngang, không lỗi JS, không ảnh hỏng |
| `contact-overlap` | 0 |
| Liên kết nội bộ mới (40) | tất cả 200, không link sai thị trường, cả 30 trang con tới được từ `/vi` |
| Form và công cụ (kiểm thử chặn mạng) | tất cả đạt, **không request nào rời khỏi trình duyệt** |

### Lighthouse mobile

| URL | Trước (production) | Sau (bản preview) |
|---|---|---|
| `/vi` | perf **45–58**, a11y 100, SEO 100, LCP **3,9–6,9 s**, 2.629 KiB | perf **62–68**, a11y **100**, SEO 100, LCP **2,5–3,1 s**, **1.034 KiB** |
| `/vi/tour-ba-na-hills` | perf 67, a11y 100, SEO 100, LCP 2,6 s, 2.547 KiB | perf **77**, a11y **100**, SEO 100, LCP 3,5 s, 1.157 KiB |
| `/vi/tour-rieng-phu-quoc-gia-dinh` | — | perf 66, a11y **100**, SEO 100, LCP 2,8 s, 1.089 KiB |

CLS giữ 0 ở mọi trang. Best practices 77 trước và sau, nguyên nhân là cookie bên thứ ba dùng chung toàn site.
TBT còn cao là do GTM/GA/Yandex chạy trên mọi trang của website, không phải phần thêm của bản này —
đã ghi nhận là việc chung cho cả site.

**Chưa kiểm chứng:** ghi dữ liệu thật vào Admin, ứng dụng Zalo trên máy thật, hành vi gọi điện của hệ điều hành,
thanh toán thật, và thử trên iOS/Android thật. Cần làm trong môi trường thử trước khi phát hành.

## 8. Đối chiếu 2 URL tiếng Việt hệ miền Nam (chỉ đọc)

| URL | Status | lang | CTA hiện có | Giá VND công khai |
|---|---|---|---|---|
| `https://saigon.govietstay.com/vi` | 200 | `vi` | WhatsApp + Telegram, **không có Zalo, không có `tel:`** | không có |
| `https://longthanh.govietstay.com/vi` | 200 | `vi` | WhatsApp + Telegram, **không có Zalo, không có `tel:`** | không có |

Cả hai canonical tự trỏ, `index,follow`, giữ credit CC cho ảnh. **Không sửa gì ở đây.** Khuyến nghị cho đợt sau:
bổ sung Zalo và `tel:` cho khách Việt, giữ nguyên fallback hiện tại. Trường của hai planner miền Nam
(`pace`, `budget`, `concerns`, `deadline`, `mode`) đã được dùng lại làm cơ sở cho công cụ trên www.

## 9. Cần chủ website quyết

1. **Sửa câu đang đóng băng** “Transfer tiêu chuẩn: không cần cọc” trên 9 bài kinh nghiệm — hiện vẫn giữ nguyên,
   chỉ thêm khối nói đúng bên cạnh. Đề nghị đổi thành: *“Điều kiện đặt và đặt cọc theo đúng gói dịch vụ bạn chọn.”*
2. **Ảnh gia đình Việt có hồ sơ đồng ý** — chưa có file nào, nên đang dùng ảnh phong cảnh theo chỉ thị.
3. **Sáu mức giá đang `verified: false`** (cham, hoian, hue, pq3, pq4, comboDN3): xác nhận giữ nguyên là đủ,
   không cần đổi giá.
4. **Vé Bà Nà không buffet**: nếu có mức giá chính thức từ nhà cung cấp, gửi để gắn vào; hiện đang để hỏi giá.
5. **Hai URL miền Nam**: có bổ sung Zalo và hotline cho khách Việt không, và ai được phát hành vệ tinh.
6. **Pháp nhân, mã số thuế, giấy phép, địa chỉ**: chưa đăng vì chưa đối chiếu hồ sơ. Cần bản scan để đăng.

## 10. Quay lui

Toàn bộ nằm trong một nhánh và một PR. `git revert -m 1 <merge>` hoặc redeploy bản trước.
Chỉ các đường dẫn sau thay đổi: `app/vi/**`, `lib/vietnam{Visuals,Itineraries}.ts`, `lib/markets/vietnam/**`,
`tests/market-hub/vietnam.test.ts`, `docs/market-hub/**`.
**Không đụng** `lib/vietnamBusinessConfig.ts`, `lib/vietnamSeoPages.ts`, `lib/publicInquiryClient.ts`,
`app/sitemap.ts`, API, database, Admin, thanh toán hay bất kỳ thị trường nào khác.

---

## Phụ lục: đối chiếu từng URL

| URL | Mã | Status | Title | Desc | Canonical | hreflang | robots | JSON-LD | H1–H4 | Text | Link | +H | +Text | +Link |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/vi` | 00 | 200 | = | = | = | = | = | = | = | = | = | +11 | +24 | +3 |
| `/vi/chi-phi-du-lich-da-nang` | 01 | 200 | = | = | = | = | = | = | = | = | = | +3 | +20 | +4 |
| `/vi/chi-phi-du-lich-phu-quoc` | 02 | 200 | = | = | = | = | = | = | = | = | = | +3 | +20 | +5 |
| `/vi/combo-da-nang-3-tour` | 03 | 200 | = | = | = | = | = | = | = | = | = | +4 | +42 | +4 |
| `/vi/combo-da-nang-3n2d` | 04 | 200 | = | = | = | = | = | = | = | = | = | +4 | +42 | +4 |
| `/vi/combo-da-nang-4n3d` | 05 | 200 | = | = | = | = | = | = | = | = | = | +4 | +42 | +4 |
| `/vi/combo-da-nang-gia-dinh` | 06 | 200 | = | = | = | = | = | = | = | = | = | +4 | +42 | +4 |
| `/vi/combo-phu-quoc-3n2d` | 07 | 200 | = | = | = | = | = | = | = | = | = | +4 | +38 | +5 |
| `/vi/combo-phu-quoc-4n3d` | 08 | 200 | = | = | = | = | = | = | = | = | = | +4 | +38 | +4 |
| `/vi/combo-phu-quoc-gia-dinh` | 09 | 200 | = | = | = | = | = | = | = | = | = | +4 | +38 | +5 |
| `/vi/da-nang-gia-dinh-co-tre-em` | 10 | 200 | = | = | = | = | = | = | = | = | = | +4 | +43 | +4 |
| `/vi/don-san-bay-da-nang` | 11 | 200 | = | = | = | = | = | = | = | = | = | +4 | +37 | +4 |
| `/vi/don-san-bay-phu-quoc` | 12 | 200 | = | = | = | = | = | = | = | = | = | +4 | +35 | +5 |
| `/vi/du-lich-da-nang-tu-tuc` | 13 | 200 | = | = | = | = | = | = | = | = | = | +4 | +43 | +4 |
| `/vi/du-lich-phu-quoc-tu-tuc` | 14 | 200 | = | = | = | = | = | = | = | = | = | +4 | +39 | +5 |
| `/vi/gia-ve-ba-na-hills` | 15 | 200 | = | = | = | = | = | = | = | = | = | +4 | +43 | +4 |
| `/vi/lich-trinh-da-nang-4-ngay-3-dem` | 16 | 200 | = | = | = | = | = | = | = | = | = | +4 | +43 | +4 |
| `/vi/lich-trinh-phu-quoc-4-ngay-3-dem` | 17 | 200 | = | = | = | = | = | = | = | = | = | +4 | +39 | +5 |
| `/vi/phu-quoc-mua-nao-dep` | 18 | 200 | = | = | = | = | = | = | = | = | = | +3 | +20 | +5 |
| `/vi/thue-xe-da-nang-hoi-an` | 19 | 200 | = | = | = | = | = | = | = | = | = | +4 | +37 | +4 |
| `/vi/thue-xe-phu-quoc` | 20 | 200 | = | = | = | = | = | = | = | = | = | +4 | +35 | +5 |
| `/vi/tour-3-dao-phu-quoc` | 21 | 200 | = | = | = | = | = | = | = | = | = | +4 | +39 | +5 |
| `/vi/tour-4-dao-phu-quoc-cap-treo` | 22 | 200 | = | = | = | = | = | = | = | = | = | +4 | +40 | +5 |
| `/vi/tour-ba-na-hills` | 23 | 200 | = | = | = | = | = | = | = | = | = | +4 | +43 | +4 |
| `/vi/tour-cu-lao-cham` | 24 | 200 | = | = | = | = | = | = | = | = | = | +4 | +37 | +4 |
| `/vi/tour-hoi-an-rung-dua` | 25 | 200 | = | = | = | = | = | = | = | = | = | +4 | +42 | +4 |
| `/vi/tour-hue-tu-da-nang` | 26 | 200 | = | = | = | = | = | = | = | = | = | +4 | +38 | +3 |
| `/vi/tour-rieng-da-nang-gia-dinh` | 27 | 200 | = | = | = | = | = | = | = | = | = | +4 | +42 | +4 |
| `/vi/tour-rieng-hoi-an` | 28 | 200 | = | = | = | = | = | = | = | = | = | +4 | +42 | +4 |
| `/vi/tour-rieng-hue` | 29 | 200 | = | = | = | = | = | = | = | = | = | +4 | +38 | +5 |
| `/vi/tour-rieng-phu-quoc-gia-dinh` | 30 | 200 | = | = | = | = | = | = | = | = | = | +4 | +38 | +4 |
