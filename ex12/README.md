# EX12 - IN LỊCH VẠN NIÊN

## 1. Giới thiệu

Bài tập xây dựng trang web **In lịch vạn niên** bằng HTML, CSS và JavaScript. Người dùng nhập ngày, tháng, năm để xem ngày tương ứng thuộc thứ mấy trong tuần.

## 2. Chức năng

- Tự động hiển thị ngày, tháng, năm hiện tại khi mở trang.
- Hiển thị **thứ trong tuần** bằng tiếng Việt.
- Cho phép nhập ngày, tháng, năm và nhấn **In lịch** để cập nhật kết quả mà không tải lại trang.
- Kiểm tra ngày hợp lệ, bao gồm các trường hợp như ngày 31/02 và năm nhuận.
- Hiển thị lời chào theo thời gian: buổi sáng, buổi chiều hoặc buổi tối.
- Giao diện có hình nền, màu sắc phân biệt các thành phần và hỗ trợ màn hình nhỏ.

## 3. Công nghệ sử dụng

- **HTML5:** Xây dựng bố cục và biểu mẫu nhập ngày.
- **CSS3:** Thiết kế khung lịch, màu sắc và giao diện responsive.
- **JavaScript:** Xử lý dữ liệu ngày tháng, kiểm tra hợp lệ và cập nhật giao diện.

## 4. Cấu trúc thư mục

```text
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── Nen.gif
    └── screenshot.png   # Ảnh chụp giao diện sau khi chạy
```

## 5. Hướng dẫn chạy

1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex12`.
3. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server trong VS Code).
4. Nhập **Ngày**, **Tháng**, **Năm** và nhấn **In lịch**.
5. Xem kết quả gồm năm, tháng, ngày và thứ trong tuần.

> **Lưu ý:** File `css/style.css` và `js/script.js` phải nằm đúng đường dẫn mà `index.html` tham chiếu. Không chèn thẻ HTML `<br>` vào file CSS hoặc JavaScript.

## 6. Hình ảnh minh họa sau khi chạy

![Giao diện chương trình In lịch vạn niên](images/demo.png)

**Cách thêm ảnh minh họa:** Chạy `index.html`, chụp màn hình giao diện, lưu ảnh thành `screenshot.png` trong thư mục `ex12/images/`, sau đó commit và push ảnh lên GitHub. Khi đó ảnh sẽ hiển thị ngay trong README.

## 7. Mô tả cách hoạt động

- Khi tải trang, chương trình lấy ngày hiện tại bằng `new Date()` và hiển thị lên tờ lịch.
- Khi nhấn **In lịch**, JavaScript đọc ba ô nhập và tạo đối tượng `Date`.
- Chương trình đối chiếu lại ngày, tháng, năm để phát hiện ngày không tồn tại.
- Nếu hợp lệ, giao diện được cập nhật và thứ được định dạng bằng `Intl.DateTimeFormat("vi-VN", { weekday: "long" })`.
- Nếu không hợp lệ, trang hiển thị thông báo: **Ngày không tồn tại, nhập lại!**

## 8.Thông tin sinh viên
- Họ và tên: Vũ thị Hương Giang
- Mã sinh viên: 2551261018.
- link github : https://github.com/gh3850949-beep/cse122-2551261018

## 9. Kết luận

Bài tập giúp thực hành kết hợp HTML, CSS và JavaScript, xử lý sự kiện biểu mẫu, thao tác DOM và kiểm tra dữ liệu ngày tháng.
