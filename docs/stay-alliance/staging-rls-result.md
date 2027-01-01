# Stay Alliance P0 – kiểm phân quyền trên kho thử (staging)

Ngày: 01/01/2027 khoảng 20:40 (giờ VN). Kho: govietstay-wa-staging (chzwudzcocljcadlayus). Không đụng kho thật.

Cách kiểm: `supabase/stay-staging/002_rls_test.sql`, 2 đối tác giả (A, B) + 1 admin giả + khách chưa đăng nhập (anon). Dữ liệu giả, dọn sạch sau khi chạy.

## Kết quả: 31/31 đúng như mong đợi

| Việc thử | Kết quả |
|---|---|
| B thấy hồ sơ của mình | 1 (chỉ của B) |
| B thấy hồ sơ A theo id | 0 |
| B lưu nháp / gửi / đổi lịch của A | bị chặn |
| B tự thêm mình vào tổ chức | bị chặn |
| B sửa thẳng bảng (đổi trạng thái sang đã duyệt) | bị chặn |
| B tự duyệt | bị chặn |
| A, B tải ảnh vào thư mục của mình | được |
| B thấy ảnh của A | 0 |
| B tải ảnh vào thư mục thật của A | bị chặn |
| B xóa ảnh của A | bị chặn |
| Khách chưa đăng nhập đọc hồ sơ / tạo hồ sơ | bị chặn |
| Khách chưa đăng nhập thấy ảnh | 0 |
| A sửa khi hồ sơ đang chờ duyệt | bị chặn ("Hồ sơ đang khóa") |
| A tự trả lại hồ sơ | bị chặn |
| Admin thấy cả 2 hồ sơ | 2 |
| Admin trả lại mục liên hệ; A đổi tên | bị chặn ("Mục name đang khóa") |
| A sửa số điện thoại (mục bị trả lại) | được |
| Lưu bằng bản cũ (revision cũ) | bị chặn |
| Admin duyệt | phiên bản 1 |
| A cập nhật lịch trống sau khi duyệt | được, vẫn "đã duyệt" phiên bản 1 |
| Lịch mở bán chồng ngày | bị chặn |
| B thấy lịch / lịch sử của A | 0 / 0 |

Sau khi chạy: stay_orgs 0, stay_submissions 0, stay_admins 0, ảnh 0. auth.users vẫn 3, 11 bảng cũ giữ nguyên.

## Trình kiểm bảo mật Supabase (security advisor)

- Mới do Stay: 13 hàm stay_* là SECURITY DEFINER gọi được khi đã đăng nhập. Đây là thiết kế: mọi thao tác ghi đi qua hàm, hàm tự kiểm quyền bằng auth.uid(); bảng không cho ghi thẳng. Khách chưa đăng nhập không gọi được (không có cảnh báo cho anon).
- Có sẵn từ trước, không phải Stay, không sửa: 11 bảng bật RLS không có policy, pg_net ở schema public, 4 hàm admin_supplier_* / is_govietstay_admin, tắt kiểm mật khẩu lộ.

## Lưu ý cho bước đăng nhập bằng link email

Email mặc định của Supabase chỉ gửi tới địa chỉ là thành viên nhóm Supabase của tổ chức, giới hạn vài thư mỗi giờ. Đối tác thật cần máy gửi thư riêng (custom SMTP) trước khi mở cho bên ngoài. Bản thử dùng hộp thư mô phỏng.
