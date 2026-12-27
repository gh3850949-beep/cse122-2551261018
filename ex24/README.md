# Bài tập HTML và CSS - Bài 24: Bảng giá khoá học có hiệu ứng

## Mô tả

Trang bảng giá ba gói khoá học: Starter, Pro và Team. Gói Pro là gói phổ biến, được làm nổi bật bằng viền xanh, bóng đổ và nhãn màu. Khi rê chuột lên một thẻ, thẻ nâng lên nhẹ, còn nút bên trong đổi màu.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **CSS Grid**: Lưới ba cột cho ba gói, tự đổi thành hai cột rồi một cột trên màn hình nhỏ.
- **`transform: translateY()` và `transition`**: Thẻ nâng lên khi rê chuột, gói phổ biến nâng cao hơn và phóng to 1.02 lần.
- **`box-shadow` và `border`**: Gói phổ biến có bóng đổ đậm hơn để tách khỏi hai gói còn lại.
- **`linear-gradient`**: Nhãn và nút của gói phổ biến dùng chuyển màu xanh sang tím.
- **Biến CSS `:root`**: Màu, bóng đổ, bo góc và thời gian chuyển động khai báo một chỗ, dùng lại ở mọi nơi.
- **`::before` với dấu tích**: Mỗi dòng quyền lợi có dấu ✓ vẽ bằng CSS, không cần ảnh.
- **`@media (prefers-reduced-motion: reduce)`**: Tắt hiệu ứng chuyển động cho người dùng cần.
- **`@media print`**: Bỏ bóng đổ và ẩn nút khi in trang.
- **`.sr-only`**: Thêm nhãn ẩn cho trình đọc màn hình ở gói phổ biến.

## Cấu trúc thư mục

```
ex24/
├── css/
│   └── style.css
├── images/
│   └── page_illustration.png
├── index.html
└── README.md
```

## Cách chạy

Không cần cài thêm thư viện. Mở `index.html` bằng trình duyệt, hoặc dùng extension **Live Server** trong Visual Studio Code để trang tự tải lại khi sửa.

## Tác giả

- **Mã sinh viên:** `2551261018`
- **GitHub:** `https://github.com/gh3850949-beep/cse122-2551261018`

## Ghi chú

- Hiệu ứng chỉ chạy khi rê chuột, nên trên điện thoại thẻ không nâng lên. Nội dung vẫn đọc đủ.
- Ba nút trong trang là liên kết mẫu `href="#"`, chưa nối tới trang đăng ký thật.
- `page_illustration.png` là ảnh chụp màn hình của chính trang này ở khổ 1100px.
