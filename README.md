# CSE122 — Phát triển ứng dụng Web cơ bản

Kho lưu trữ bài tập thực hành môn **CSE122 (Phát triển ứng dụng Web cơ bản)** sử dụng **HTML5** và **CSS3**.

## Giới thiệu bài tập

Repository gồm các bài thực hành theo từng thư mục `exNN/`. Các bài mới hoàn thành từ `ex05` đến `ex09` bám sát đề bài, thiết kế mục tiêu và tiêu chí đánh giá:

| Thư mục | Tên bài tập | Trọng tâm kỹ thuật |
| --- | --- | --- |
| `ex01` | Trang thơ “Bốn mùa” | HTML cơ bản, định dạng văn bản, `hr` |
| `ex02` | Quảng cáo tour du lịch “Hành trình Trung Hoa” | Bố cục bài viết và hình ảnh |
| `ex03` | Trang giới thiệu Di sản Vịnh Hạ Long | Typography, đoạn mở đầu (sapo) và hình ảnh |
| `ex04` | Trang giới thiệu thành phố Đà Nẵng | Banner, tiêu đề dải màu, drop cap `::first-letter` |
| `ex05` | Trang giới thiệu Công ty Hoa tươi Nhân Ái | CSS Grid 2 cột (`220px 1fr`), `list-style-type: square` & `circle` |
| `ex06` | Bảng danh sách “Các món ngon Hà Nội” | Bảng ngữ nghĩa (`table`, `thead`, `tbody`), `border-collapse`, zebra stripe `:nth-child(even)` |
| `ex07` | Trang khuyến mãi dầu gội Double Rich | Header kép, CSS Grid (`1fr 1px 1fr`) có vạch chia dọc `::before`, `float: right` cho ảnh sản phẩm |
| `ex08` | Cổng thông tin “Ai? Cái gì? Ở đâu?” | Sidebar menu (`210px 1fr`), anchor link nội bộ, `scroll-behavior: smooth` |
| `ex09` | Trang Hồ sơ cá nhân trực tuyến (CV Online) | Card 2 cột (`280px 1fr`), Avatar tròn bằng Flexbox + `border-radius: 50%`, chip kỹ năng `border-radius: 999px` |

## Cấu trúc thư mục

```text
cse122-2551261033/
├── .gitignore
├── README.md
├── docs/
│   └── screenshots/
│       ├── ex05.png
│       ├── ex06.png
│       ├── ex07.png
│       ├── ex08.png
│       └── ex09.png
├── ex01/
├── ex02/
├── ex03/
├── ex04/
├── ex05/
│   ├── index.html
│   ├── css/style.css
│   └── images/Rose.gif
├── ex06/
│   ├── index.html
│   ├── css/style.css
│   └── images/Bat.gif
├── ex07/
│   ├── index.html
│   ├── css/style.css
│   └── images/DoubleRich.jpg
├── ex08/
│   ├── index.html
│   ├── css/style.css
│   └── images/
│       ├── Am_thuc.jpg
│       ├── Nhac_dan_ca.jpg
│       ├── Suc_khoe_03.jpg
│       ├── comtrua.jpg
│       ├── nhac_thieu_nhi.jpg
│       ├── nosmoke.jpg
│       └── traucau.jpg
└── ex09/
    ├── index.html
    └── css/style.css
```

## Công nghệ sử dụng

- **HTML5:** Cấu trúc tài liệu chuẩn với thẻ ngữ nghĩa (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`).
- **CSS3:** CSS Variables (`:root`), `box-sizing: border-box`, CSS Grid, Flexbox, `transition`, `transform`, Responsive `@media` queries (hỗ trợ tốt màn hình `< 600px`).

## Hướng dẫn cài đặt (Installation)

Dự án là trang web tĩnh HTML/CSS thuần, **không cần cài đặt Node.js hay thư viện ngoài**.

```bash
git clone https://github.com/Tronhuyg/cse122-2551261033.git
cd cse122-2551261033
```

## Cách mở và sử dụng (Usage)

1. Mở trực tiếp tệp `index.html` trong từng thư mục bài tập (ví dụ: `ex05/index.html`, `ex06/index.html`, …, `ex09/index.html`) bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox).
2. Hoặc dùng tiện ích **Live Server** trong VS Code để xem trước và tự động tải lại khi chỉnh sửa mã nguồn.

## Ảnh chụp giao diện thực tế (Screenshot)

### Bài 05 — Công ty Hoa tươi Nhân Ái
![Giao diện Bài 05 - Công ty Hoa tươi Nhân Ái](docs/screenshots/ex05.png)

### Bài 06 — Các món ngon Hà Nội
![Giao diện Bài 06 - Các món ngon Hà Nội](docs/screenshots/ex06.png)

### Bài 07 — Chương trình khuyến mãi dầu gội Double Rich
![Giao diện Bài 07 - Khuyến mãi Double Rich](docs/screenshots/ex07.png)

### Bài 08 — Cổng thông tin “Ai? Cái gì? Ở đâu?”
![Giao diện Bài 08 - Ai? Cái gì? Ở đâu?](docs/screenshots/ex08.png)

### Bài 09 — Hồ sơ cá nhân trực tuyến (CV Online)
![Giao diện Bài 09 - CV Online](docs/screenshots/ex09.png)

## Tác giả / Liên hệ (Author/Contact)

- **GitHub:** [@Tronhuyg](https://github.com/Tronhuyg)
- **Mã sinh viên (từ tên repository):** `2551261033`
- **Họ và tên:** *(Cần bổ sung trước khi nộp nếu giảng viên yêu cầu)*
- **Email liên hệ:** *(Cần bổ sung trước khi nộp nếu giảng viên yêu cầu)*
