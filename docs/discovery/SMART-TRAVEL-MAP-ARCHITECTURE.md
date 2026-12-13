# GoVietStay Signature Smart Travel Map: kiến trúc (Phase E1-A)

Ngày: 2026-12-12 · Trạng thái: **đề xuất, chờ David duyệt + ChatGPT nghiệm thu logic dữ liệu** · Hợp đồng dữ liệu: `lib/discovery/types.ts`

## 0. Tóm tắt 1 phút

- **Một sản phẩm lõi, một nguồn dữ liệu, nhiều kênh.** Dữ liệu điểm đến/điểm nhỏ sống trong Git (`data/discovery/`), được kiểm tra tự động khi build, xuất ra một feed tĩnh `/data/discovery/v1/*.json`. Website, Telegram bot, Mini App, AI Planner và Central Intelligence đọc cùng feed đó. Không bảng Supabase mới, không dashboard rời.
- **Hai tầng tách hẳn:** `PlacePoint` = thông tin đã xác minh (có nguồn, ngày kiểm). `CommunitySignals` = tín hiệu cộng đồng (Threads/Instagram/Facebook…), file riêng, giao diện riêng, có hạn dùng 90 ngày, không bao giờ vào JSON-LD hay câu trả lời "sự thật" của bot.
- **Bản đồ 0 đồng:** tầng toàn quốc là atlas SVG riêng của GoVietStay (đã có `@svg-maps/vietnam`, có Hoàng Sa, Trường Sa). Tầng chi tiết từng điểm đến dùng MapLibre GL JS (BSD-3) + vector tiles OpenFreeMap (miễn phí, không key) với style màu GoVietStay, tải lười, tự rơi về chế độ danh sách nếu tile lỗi.
- **Tọa độ không bao giờ đoán.** Chỉ từ OurAirports, Wikidata (CC0), trang chính thức, đo tại chỗ, hoặc OSM (có ghi công). Không có tọa độ thì mở bằng tên trong Yandex/Google/OSM như PR #189.
- **PR #189 được giữ:** 16 điểm và hàm `mapLinks` chuyển sang model mới bằng adapter; trang `/ru/map` giữ URL, chỉ nâng cấp giao diện.

## 1. Hệ thống điểm đến (destination system)

Điểm đến là một registry có kiểu (`Destination`), không phải danh sách hard-code trong component. Thêm điểm đến mới = thêm 1 bản ghi + chạy validator, không sửa code UI.

| id | Loại | Vùng | Thuộc | Coverage (đề xuất, David chốt) | Hub hiện có |
|---|---|---|---|---|---|
| hanoi | city | north | | growing | (kiểm tra) |
| ha-long | resort-area | north | | growing | |
| phong-nha | resort-area | central | | planned | |
| hue | city | central | | active | /ru/hue |
| chan-may | port-area | central | hue | core (cruise) | /ru/kruiznye-ekskursii-chan-may-tien-sa |
| da-nang | city | central | | core | /ru/danang |
| ba-na-hills | attraction-complex | central | da-nang | core | /ru/tours/ba-na-hills |
| hoi-an | city | central | | core | /ru/hoi-an |
| nha-trang | city | south | | active (đã có trong #189) | |
| mui-ne | resort-area | south | | active | muine.govietstay.com |
| ho-tram | resort-area | south | | active | hotram.govietstay.com |
| phu-my | port-area | south | | core (cruise) | phumy.govietstay.com (Phú Mỹ / Phước An) |
| long-thanh | airport-area | south | | active | longthanh.govietstay.com |
| saigon | city | south | | active | saigon.govietstay.com |
| phu-quoc | island | south | | core | /ru/phu-quoc |

Ghi chú thiết kế:
- **Phú Mỹ / Phước An** vừa khớp: `kind: "port-area"`, các cảng là `PlacePoint` loại `cruise-port`. Tương tự Chân Mây (+ Tiên Sa thuộc Đà Nẵng). Mỗi destination cruise có `cruise.portPointIds` để làm "Cruise day" (8 tiếng trên bờ).
- **`parent`** cho phép Bà Nà hiện như một điểm đến riêng nhưng duyệt trong Đà Nẵng.
- **`admin.current` + `admin.legacy`**: sau sáp nhập tỉnh 2025 nhiều tên tỉnh đã đổi (ví dụ Hội An nay thuộc TP Đà Nẵng, Mũi Né thuộc Lâm Đồng, Hồ Tràm và Phú Mỹ thuộc TP.HCM, Phú Quốc là đặc khu thuộc An Giang). Khách vẫn tìm bằng tên cũ, nên giữ cả hai và search cả hai. **Từng tên phải được kiểm lại với nguồn chính phủ trước khi đăng** (`checkedAt`).
- **Đa thị trường:** mọi chữ là `L10n` (en, ru, zh-Hant, it, ko, de, vi). Một locale chỉ hiện khi đã `reviewed`. Không dịch máy lúc chạy.

## 2. Data model điểm (PlacePoint)

Đầy đủ trong `lib/discovery/types.ts` (đã kiểm `tsc --strict`). Ánh xạ từ danh sách trường của David:

| Yêu cầu | Trường | Ghi chú |
|---|---|---|
| id, slug | `id` = `<destination>.<slug>`, `slug` | id bất biến, không tái sử dụng |
| destination, province_or_city | `destination`, `area`; tỉnh nằm ở `Destination.admin` | không lặp tỉnh trên từng điểm |
| category, subcategory | `category` (12 loại), `subcategory` | |
| latitude, longitude | `geo {lat, lon, precision, source, ref, verifiedAt}` hoặc `null` | xem mục 4 |
| title_ru / title_en | `title: L10n` | 7 ngôn ngữ |
| summary, why_visit | `summary`, `whyVisit`, + `practical` (lưu ý thực tế) | |
| best_for | `bestFor: Audience[]` + `needs: Need[]` | |
| rainy_day_option | `rainyDay: yes/partly/no/unknown` | "unknown" thì không lọc vào |
| family_friendly | `familyFriendly: yes/with-care/no/unknown` | |
| nearby_transport | `nearbyTransport: {pointId, note}[]` | trỏ tới điểm sân bay/cảng/ga, không lặp text |
| support_level | `supportLevel: operated/arranged/advice/info-only` | quyết định câu CTA |
| related_articles | `relatedArticles` = id trong `lib/russia/knowledge.ts` | |
| related_products | `relatedProducts` = `ProductV1.id` (Phase C) | **giá không bao giờ lưu ở đây** |
| map_links | tính ra từ `geo` hoặc `mapQuery`, + `officialUrl` | dùng lại `mapLinks()` của #189 |
| verification_status, verified_at, source_links | `verification {status, verifiedAt, reviewDays, sources[], verifiedBy}` | `stale` khi quá hạn, CI cảnh báo |
| social_signals, trending_tags, common_questions, photo_hotspot, community_notes | **`CommunitySignals`, file riêng** | xem mục 3 |
| emergency_relevance | `emergencyRelevance: none/useful/critical` | |
| priority_order | `priorityOrder`, `featured` | |

Thêm (cần cho lâu dài): `aliases` (tìm kiếm tiếng Nga/phiên âm), `timeNeeded`, `locales` (công tắc đăng theo ngôn ngữ), `updatedAt`.

14 tầng thông tin David liệt kê được tách thành **2 trục độc lập** để bộ lọc không chồng chéo: `category` (cái gì: bãi biển, cảng, ATM, y tế…) và `needs`/`bestFor` (để làm gì, cho ai: ngày mưa, gia đình, nghỉ dưỡng, khám phá, tự túc, chụp ảnh, ngày cruise, cần giúp ngay).

**Không lưu trong model:** giá, NET, nhà cung cấp, số điện thoại cá nhân, tên khách, username mạng xã hội. Repo main-website là public.

## 3. Verified vs community: quy tắc tách

1. Hai kiểu dữ liệu, hai thư mục: `data/discovery/points/*.json` và `data/discovery/signals/*.json`. Validator từ chối nếu file points có trường community hoặc ngược lại.
2. Giao diện: khối community có viền chấm, nhãn "Khách du lịch đang nói" / "Сообщество" + "chưa phải thông tin đã kiểm chứng", không có dấu ✓.
3. JSON-LD, sitemap, câu trả lời của bot: **chỉ** dùng tầng verified.
4. `commonQuestions` chỉ được trả lời bằng cách trỏ tới một fact/bài viết đã xác minh. Chưa có thì CTA "Hỏi chúng tôi trên Telegram".
5. Tín hiệu tự ẩn sau `expiresAt` (mặc định 90 ngày) nếu không được làm mới.
6. Muốn biến một tín hiệu thành sự thật: kiểm chứng với nguồn chính thức, ghi vào `verification.sources`, rồi mới sửa `PlacePoint`.

## 4. Quy tắc tọa độ

Thứ tự nguồn được phép (ghi vào `geo.source` + `geo.ref`):
1. **OurAirports** (public domain): sân bay. `ref` = mã ICAO.
2. **Wikidata P625** (CC0, không ràng buộc share-alike): điểm tham quan nổi tiếng. `ref` = Q-id. Người duyệt mở bản đồ kiểm điểm nằm đúng chỗ.
3. **Trang chính thức** của nhà điều hành / cơ quan nhà nước có công bố tọa độ.
4. **Đo tại chỗ** bởi nhân viên GoVietStay (điểm đón, cổng vào thực tế). `precision: "entrance"`.
5. **OSM** (ODbL): chỉ khi 1-4 không có; ghi "© OpenStreetMap contributors", giữ dưới ngưỡng trích xuất "không đáng kể" của OSMF (cần ChatGPT kiểm lại ngưỡng trước khi dùng nhiều).

**Cấm:** copy tọa độ từ Google Maps/Yandex (điều khoản cấm trích xuất), suy từ địa chỉ, nội suy, "ước lượng giữa hai điểm". Không có nguồn ⇒ `geo: null`, điểm vẫn hiện trong danh sách và mở bằng tên. Điểm `precision: "area"` hiện bằng vùng mờ, không ghim như cửa vào.

## 5. Kiến trúc tái sử dụng đa kênh

```
data/discovery/{destinations,points,signals}/*.json   (Git, review qua PR)
        │  scripts/build-discovery.ts  (validator + generator, chạy trong build)
        ▼
lib/discovery/registry.generated.ts      → website (import trực tiếp, SSR)
public/data/discovery/v1/feed.json       → Telegram bot, Mini App (fetch, cache)
public/data/discovery/v1/<destination>.json   (chia nhỏ cho mobile)
        │
        ├─ AI Planner (PR #187): import lib, chọn điểm theo needs/destination, không tự tạo điểm
        └─ Central Intelligence: export "public facts" sang hàng chờ review của Learning Engine
           (research_records), KHÔNG ghi thẳng; shared-knowledge.js sau này sinh từ feed
```

Vì sao Git chứ không Supabase cho tầng verified: đây là **nội dung biên tập công khai**, không phải dữ liệu kinh doanh (giá, booking, lead). Cùng cách Phase C (`data/products`) và Phase D (`knowledge.ts`): review bằng PR, có lịch sử, miễn phí, không cần migration. Quy tắc "Supabase là nguồn duy nhất cho business data" vẫn giữ: giá lấy qua `relatedProducts` → registry Phase C → Supabase.

Tín hiệu cộng đồng **thô** (có thể chứa username, đường link, ảnh) **không bao giờ vào Git**. Chúng vào bảng đã có `gvs_knowledge_private.research_records` với `source_set = "community_signal"`, `review_status = "pending"`, qua đúng hàng chờ review của Learning Engine. Chỉ bản tổng hợp đã duyệt, không PII, mới export sang `data/discovery/signals/`. Cần David duyệt quyết định này (D1).

Feed có `version: 1`. Thay đổi phá vỡ = `v2` song song, giữ `v1` ít nhất 60 ngày để bot/Mini App kịp chuyển.

## 6. Chọn công nghệ bản đồ (không phí, không API trả tiền)

| Tầng | Lựa chọn | Chi phí / giấy phép | Rủi ro |
|---|---|---|---|
| Atlas toàn quốc | SVG từ `@svg-maps/vietnam` (đã có trong repo, CC BY 4.0), style GoVietStay, vị trí điểm đến chiếu từ `centre` | 0đ, ghi công đã có sẵn | không |
| Bản đồ chi tiết | **MapLibre GL JS** (BSD-3) + **OpenFreeMap** vector tiles, style JSON riêng (ngà, xanh rêu, vàng đồng) | 0đ, không key, không đăng ký. ToS: "as-is", không SLA, có thể ngừng bất cứ lúc nào | tile chết ⇒ tự chuyển sang list + deep link, không mất chức năng |
| Dự phòng tile | Raster `tile.openstreetmap.org` chỉ khi lưu lượng thấp | 0đ, nhưng chính sách OSMF cảnh báo dịch vụ thương mại có thể bị chặn, không SLA | không dùng làm chính |
| Về sau (khi David duyệt chi phí) | Tự host PMTiles khu vực Việt Nam (Protomaps) | cần nơi lưu file lớn (có thể phát sinh phí) | để sau |
| Deep links | Yandex Maps (RU mặc định), Google Maps, OSM (Apple Maps cho iOS) | URL công khai, không API | |

Không dùng: Google Maps JS API, Mapbox, Yandex JS API (đều cần key, có quota/phí hoặc điều khoản thương mại).

**Chủ quyền:** tầng toàn quốc luôn là atlas SVG có Hoàng Sa, Trường Sa (như `LocalPointLandingPage`). Bản đồ tile chỉ mở ở mức điểm đến với `maxBounds` + `minZoom` theo `Destination.bounds`, không bao giờ zoom ra cả nước, nên tránh nhãn biển đảo sai trên dữ liệu OSM.

**Hiệu năng mobile:** MapLibre (khoảng vài trăm KB nén, đo thật ở B4) chỉ tải khi người dùng bấm "Bản đồ" hoặc ở desktop sau khi trang đã hiện. Danh sách SSR là nội dung chính cho SEO và cho máy yếu. Ngân sách: LCP mobile không tệ hơn `/ru/map` hiện tại, CLS < 0.05.

## 7. Concept UX: "smart travel companion"

Phong cách Signature Luxury / Authentic Local Hospitality, dùng lại token `ru2027.module.css` (ngà `#fbf8f2`, xanh `#0f3d30`, vàng đồng `#c9a36a`, serif cho tiêu đề), chuyển thành token chung `components/discovery/tokens.css` để mọi thị trường dùng.

**Màn hình chính `/ru/map`:**
1. **Hero atlas**: dải Việt Nam vẽ tay tối giản, các "huy hiệu" điểm đến màu vàng đồng, tuyến cruise nét đứt. Chạm vào huy hiệu ⇒ vào điểm đến.
2. **"Bạn cần gì lúc này?"** (discovery by need): Mới đến / Trời mưa / Đi cùng trẻ nhỏ / Ngày cruise 8 tiếng / Muốn ảnh đẹp / Nghỉ ngơi / Khám phá / Tự đi / **Cần giúp ngay**. Mỗi nút là một preset bộ lọc, không phải trang riêng.
3. **Thanh lọc + tìm kiếm** dính đầu trang: điểm đến, loại điểm, nhu cầu, gia đình, ngày mưa, mức hỗ trợ. Tìm kiếm chạy trên máy khách, dùng `norm()` của Knowledge Center (tiếng Nga + phiên âm + tên tỉnh cũ). Trạng thái lọc nằm trên URL (`?d=da-nang&need=rainy-day`) để chia sẻ được.
4. **Chuyển Map | List**: mobile mặc định List, Map là bottom sheet; desktop chia đôi list bên trái, map bên phải, hover đồng bộ.
5. **Thẻ điểm** (gọn → mở rộng): eyebrow "Đà Nẵng · Bãi biển"; tên; tóm tắt; "Vì sao đáng đi"; chip "Phù hợp với"; "Lưu ý thực tế"; di chuyển gần nhất; nút Yandex/Google/OSM; liên kết bài viết/tour (tour hiện giá qua registry Phase C, kèm "xác nhận giá trước khi thanh toán"); huy hiệu hỗ trợ ("GoVietStay tổ chức tại đây" / "Có thể sắp xếp" / "Tư vấn"); chân thẻ "Nguồn · kiểm tra ngày…"; khối cộng đồng tách riêng (nếu có).
6. **CTA "Cần hỗ trợ địa phương?"** nổi ở mọi chế độ: Telegram trước (deep link `ruTg("map", <pointId>)` để biết khách hỏi từ điểm nào), WhatsApp sau. Câu chữ theo `supportLevel`.
7. **Chế độ khẩn cấp**: "Cần giúp ngay" đưa lên đầu số khẩn cấp quốc gia (đã xác minh FCDO), bệnh viện/phòng khám đã xác minh của điểm đến đang xem, và Telegram hỗ trợ. Không màu đỏ chói, bình tĩnh, chữ to.
8. **Trang điểm đến** `/ru/map/<destination>` (URL mới, cần David duyệt, D4): SSR danh sách + JSON-LD `ItemList`/`TouristAttraction` (chỉ trường verified, `geo` chỉ khi có), dẫn vào hub hiện có, không thay hub.
9. **"Lưu vào kế hoạch"**: chỉ localStorage, không tài khoản, không dữ liệu cá nhân; về sau chuyển sang Planner (PR #187).

Khả năng tiếp cận: List là bản tương đương đầy đủ của Map; điều khiển bằng bàn phím; `aria-live` cho số kết quả; tương phản AA.

## 8. Chính sách social signals

**Được phép** (theo thứ tự ưu tiên):
1. **Kênh của chính GoVietStay**: insights, bình luận, câu hỏi trong inbox/bot của mình. Tổng hợp, bỏ PII. Nguồn tốt nhất và không cần xin quyền.
2. **Threads API keyword search** (chính thức, miễn phí): cần quyền `threads_keyword_search` qua App Review của Meta; giới hạn 2.200 truy vấn / 24h; trả về post công khai. Dùng để đếm mức độ nhắc tới địa điểm. Cần David duyệt tạo app (D3).
3. **Instagram hashtag search** (chính thức): cần tài khoản Business/Creator + App Review; tối đa 30 hashtag khác nhau / 7 ngày. Dùng đo xu hướng ảnh check-in. Không đăng lại ảnh của người khác.
4. **Facebook**: chỉ Page của GoVietStay qua API. Nội dung nhóm công khai chỉ được **người** xem và ghi lại dạng tổng hợp/diễn giải (`manual-public-view`), không copy bài, không lưu tên.

**Cấm:** scraper (kể cả dịch vụ kiểu Apify), bot đăng nhập tự động, lưu username/khuôn mặt/ảnh của người khác, trích nguyên văn dài, tự đăng tín hiệu lên web không qua review, coi tín hiệu là sự thật.

**Quy trình:** thu (thủ công hoặc API chính thức) → `research_records` (private, pending) → tổng hợp hàng tuần → ChatGPT/David duyệt → export bản tổng hợp không PII vào `data/discovery/signals/` → web hiển thị có nhãn, tự hết hạn sau 90 ngày.

## 9. Chia module cho Sonnet 5.5 (E1-B, C, D)

Mỗi module = 1 branch `claude/e1-<module>` từ `main`, 1 PR, độc lập, preview Vercel trước khi merge. Không đụng `/pay`, booking, `lib/products` (chỉ đọc), Supabase schema.

| Module | Nội dung | Phụ thuộc | Test | Rollback |
|---|---|---|---|---|
| **B1 Data core** | `lib/discovery/` (types đã có), `data/discovery/destinations.json` (15 điểm đến), validator + generator `scripts/build-discovery.ts`, adapter 16 điểm PR #189 → `PlacePoint`. Không đổi UI. | #189 merge trước hoặc copy dữ liệu | unit: id duy nhất, geo phải có source/ref/date, không trường community trong points, link nội bộ tồn tại, product id tồn tại trong registry, ngày `stale` | revert PR (không ảnh hưởng UI) |
| **B2 Content batches** | Điểm theo cụm: B2a Đà Nẵng/Hội An/Bà Nà/Huế/Chân Mây; B2b Phú Quốc; B2c Nam (Sài Gòn, Long Thành, Phú Mỹ, Hồ Tràm, Mũi Né); B2d Bắc (Hà Nội, Hạ Long, Phong Nha). ATM/y tế/hỗ trợ chỉ khi xác minh. | B1 | validator; ChatGPT duyệt nguồn từng batch | revert từng batch |
| **B3 Components** | `components/discovery/`: Atlas (SVG), NeedPicker, FilterBar, Search, PointCard, PointSheet, ListView, HelpCTA, tokens.css. Đa ngôn ngữ qua props. | B1 | Playwright 390/1440 screenshot, a11y bàn phím | không gắn vào trang nào cho tới B5 |
| **B4 Interactive map** | MapLibre + OpenFreeMap, style GoVietStay, lazy load, `maxBounds`, fallback list khi tile lỗi, cờ `NEXT_PUBLIC_DISCOVERY_MAP=on` | B3 | test chặn mạng tile ⇒ list vẫn chạy; đo bundle và LCP | tắt cờ ⇒ chỉ list |
| **B5 Pages** | Nâng `/ru/map` (giữ URL), `/ru/map/[destination]` (nếu D4 duyệt), JSON-LD, sitemap, hreflang; sau đó `/map` (en), `/tw/map` | B3, B4 | e2e, kiểm JSON-LD chỉ verified, so ảnh trước/sau | revert PR; `/ru/map` quay về bản #189 |
| **C1 Signals schema + export** | `data/discovery/signals/`, validator PII (chặn `@username`, URL hồ sơ, số điện thoại), hết hạn 90 ngày, render khối community | B1, B3 | unit PII + expiry | xóa file signals ⇒ khối tự ẩn |
| **C2 Intake** | Mẫu nhập tay vào `research_records` (source_set `community_signal`) qua đường đã có của Learning Engine; Threads/IG API **chỉ sau** khi David duyệt app (D3) | D1, D3 duyệt; ops-hub #8 | test không ghi prod từ AI session | tắt nhập |
| **C3 Shared feed** | `public/data/discovery/v1/*.json`, contract test, adapter cho Planner (#187); PR riêng ở repo telegram-miniapp để bot/Mini App đọc feed | B1 | snapshot test schema v1 | feed tĩnh, revert |
| **D1 Regression** | CI guard: PR E1 không được sửa `app/pay/**`, booking, `lib/products/**`; Lighthouse mobile; kiểm link ngoài | tất cả | | |
| **D2 Preview + nghiệm thu** | Ảnh 390/1440 mỗi thị trường, bảng chấm ≥95/100 theo Master Standard 2027, bằng chứng | B5 | | |
| **D3 Go-live** | Merge khi David bấm, kiểm production, cập nhật sitemap, theo dõi `telegram_click` source `map` | D2 | kiểm prod sau deploy | Vercel instant rollback / revert |

Thứ tự đề xuất: B1 → (B2a ∥ B3) → B4 → B5 (ru) → C1 → C3 → B2b-d → C2 khi có duyệt → D.

## 10. Quyết định cần David chốt

- **D1.** Tầng verified sống trong Git (như Phase C/D); tín hiệu cộng đồng thô sống trong `research_records` (Supabase hiện có), chỉ bản tổng hợp không PII vào Git. *Đề xuất: đồng ý.*
- **D2.** MapLibre + OpenFreeMap (0đ, không SLA, có dự phòng list). *Đề xuất: đồng ý.*
- **D3.** Tạo Meta app và xin App Review cho Threads keyword search / Instagram hashtag search (miễn phí nhưng cần tài khoản Business và thời gian duyệt). *Đề xuất: làm sau khi B5 lên; trước đó dùng kênh của mình + quan sát thủ công.*
- **D4.** Thêm URL mới `/ru/map/<destination>` (15 trang). *Đề xuất: đồng ý, chỉ trang có ≥5 điểm verified mới index.*
- **D5.** Coverage từng điểm đến ở bảng mục 1 (core/active/growing/planned).

## 11. Nguồn đã kiểm (2026-12-12)

- OpenFreeMap Terms of Service: https://openfreemap.org/tos/ (miễn phí, as-is, không SLA, có thể ngừng)
- OSMF Tile Usage Policy: https://operations.osmfoundation.org/policies/tiles/
- Threads keyword search: https://developers.facebook.com/documentation/threads/keyword-search (`threads_keyword_search`, 2.200 truy vấn/24h)
- Instagram hashtag search: https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/hashtag-search (Business/Creator, App Review, 30 hashtag/7 ngày)
- Trong repo: PR #189 (`lib/russia/map-points.ts`), PR #192 (`lib/products/types.ts`), `lib/russia/knowledge.ts`, `components/LocalPointLandingPage.tsx`, `/mnt/project-files/ops-hub/ops-hub-registry-and-smart-tour-summary.md`.
- Chưa kiểm, phải kiểm ở module tương ứng: tên đơn vị hành chính sau sáp nhập 2025 (B1), ngưỡng trích xuất OSM (B2), kích thước bundle MapLibre (B4), quyền Facebook Page Public Content (C2).
