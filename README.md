# AI SMAS Tự Động (dùng Gemini web)

Công cụ hỗ trợ giáo viên viết **nhận xét trên VTSMAS** bằng **Gemini** (tài khoản Gemini của chính mình, **không cần API key**).
Bấm một nút: công cụ đọc mức đạt, nhờ Gemini viết nhận xét, rồi tự ghi vào từng em.

## Tính năng
- Nhận xét cho: Môn học, **Tin học (lớp 3,4,5)**, **Công nghệ (lớp 3,4,5)**, Phẩm chất, Năng lực chung, Năng lực đặc thù (lớp 1,2 và lớp 3,4,5).
- Chọn **giữa kỳ** hoặc **cuối kỳ**, có ô ghi chú thêm.
- Môn Tin học và Công nghệ: chọn lớp và tick các **bài học** (sách *Kết nối tri thức với cuộc sống*) để nhận xét bám sát nội dung đã dạy.
- Tự dán và gửi câu lệnh sang Gemini, tự đọc kết quả, tự ghi vào SMAS.
- Ghi xong: tự **xóa cuộc trò chuyện** trên Gemini, tự **đóng cửa sổ Gemini**, tự **thu gọn bảng** (có thể tắt từng việc).
- Chỉ gửi mức T/H/Đ/C kèm số thứ tự (HS1, HS2...), **không gửi tên học sinh**.

## Cài đặt (làm một lần)
1. Cài tiện ích **Tampermonkey** từ Chrome Web Store (hoặc Edge Add-ons).
2. Vào `chrome://extensions`, bấm **Chi tiết** ở Tampermonkey, bật **Allow User Scripts** (Cho phép tập lệnh người dùng). Nếu không thấy mục này thì bật **Chế độ nhà phát triển** ở góc trên bên phải.
3. Mở **Chrome** rồi bấm vào liên kết dưới đây, Tampermonkey sẽ hiện nút **Cài đặt** (Install):

   **[Cài đặt AI SMAS Tự Động](https://raw.githubusercontent.com/kim8592/smas-gemini-web/main/smas-gemini-web.user.js)**

   Nếu mở liên kết chỉ thấy mã chữ mà không hiện nút Cài đặt: kiểm tra lại bước 2, rồi dùng cách dự phòng: nhấn **Ctrl+A**, **Ctrl+C** trên trang đó, vào Tampermonkey → **Tạo script mới**, xóa nội dung mẫu, dán vào và lưu (Ctrl+S).
4. Mở VTSMAS, nhấn **F5**. Thấy **logo KT** ở góc phải màn hình là cài thành công.
5. Đăng nhập sẵn tài khoản **Gemini** (gemini.google.com) trên cùng trình duyệt.

## Cách dùng
1. Vào trang nhập đánh giá của lớp trên VTSMAS (trang đang hiện cột T/H/Đ/C).
2. Bấm logo KT, chọn mục cần nhận xét (Môn học, Phẩm chất...).
3. Với Tin học hoặc Công nghệ: chọn lớp, tick các bài đã học.
4. Chọn **Giữa kỳ** hoặc **Cuối kỳ**, nhập ghi chú nếu cần.
5. Bấm **🚀 BẮT ĐẦU GHI**. Cửa sổ Gemini nhỏ sẽ hiện ra, chờ đến khi SMAS báo hoàn thành.
6. **Đọc lại nhận xét** trước khi bấm lưu trên SMAS.

Nếu Gemini không tự gửi được, nội dung đã được sao chép sẵn: qua Gemini nhấn **Ctrl+V** rồi **Enter**. Mở mục **⚙️ Tùy chọn / ghi thủ công** nếu cần dán kết quả bằng tay.

## Cập nhật
Công cụ tự kiểm tra bản mới. Muốn cập nhật ngay: Tampermonkey → **Bảng điều khiển** → tick chọn script → **Kiểm tra cập nhật**.

## Gỡ lỗi thường gặp
| Hiện tượng | Cách xử lý |
|---|---|
| Không thấy logo KT | Kiểm tra bước 2 (Allow User Scripts), công tắc của script trong Tampermonkey đã bật chưa, rồi F5 |
| Gemini không tự gửi | Nội dung đã sao chép sẵn, qua Gemini Ctrl+V rồi Enter |
| Báo "chưa xóa được cuộc trò chuyện" | Gemini có thể đã đổi giao diện, tự xóa bằng tay hoặc báo tác giả |
| Ô đỏ "AI SMAS lỗi" | Chụp màn hình gửi tác giả |
| Tên bài học chưa đúng | Báo tác giả hoặc sửa trong phần `CURRICULUM` ở đầu file script |

## Lưu ý
- Công cụ là sản phẩm hỗ trợ, **không phải của VNPT hay Google**. Giáo viên chịu trách nhiệm nội dung nhận xét cuối cùng.
- Khi VTSMAS hoặc Gemini đổi giao diện, công cụ có thể cần cập nhật.

Tác giả: Trần Trọng Kim
