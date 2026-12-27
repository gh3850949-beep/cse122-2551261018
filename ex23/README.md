# Bài tập HTML và CSS - Bài 23: Thư viện ảnh với hiệu ứng Hover

## Mô tả

Trang thư viện ảnh danh thắng Việt Nam. Khi rê chuột lên một ảnh, ảnh phóng to nhẹ và hiện lớp phủ có tên cùng mô tả địa danh.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **CSS Grid**: Lưới ba cột cho thư viện ảnh, tự đổi thành hai cột và một cột trên màn hình nhỏ.
- **CSS `transform: scale()` và `transition`**: Ảnh phóng to 1.08 lần khi rê chuột.
- **`object-fit: cover` và `aspect-ratio`**: Ảnh giữ đúng tỉ lệ 3:2, không bị méo.
- **Lớp phủ `position: absolute`**: Khung `.lop-phu` phủ lên ảnh và đổi `opacity` khi rê chuột.
- **`@media (prefers-reduced-motion: reduce)`**: Tắt hiệu ứng chuyển động cho người dùng cần.
- **`@media print`**: Hiện đủ chú thích và bỏ hiệu ứng khi in trang.

## Cấu trúc thư mục

```
ex23/
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── page_illustration.png
├── index.html
└── README.md
```

## Cách chạy

Không cần cài thêm thư viện. Mở `index.html` bằng trình duyệt, hoặc dùng extension **Live Server** trong Visual Studio Code để trang tự tải lại khi sửa.

## Ghi chú

- Hiệu ứng chỉ chạy khi rê chuột, nên trên điện thoại lớp phủ không hiện. Cần đọc chú thích thì in trang hoặc xem trên máy tính.
- 6 ảnh danh thắng trong `images/` lấy từ bài tập 14 của cùng repository.
- `page_illustration.png` là ảnh chụp màn hình của chính trang này.
