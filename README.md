# CSE122 — Phát triển ứng dụng Web cơ bản

Kho lưu trữ đầy đủ 30 bài tập thực hành môn **CSE122 (Phát triển ứng dụng Web cơ bản)** sử dụng **HTML5**, **CSS3**, **JavaScript** và **Bootstrap 6**.

## Giới thiệu bài tập

Repository tổng hợp toàn bộ 30 bài tập thực hành được tổ chức theo từng thư mục `exNN/`:

| Thư mục | Tên bài tập | Trọng tâm kỹ thuật |
| --- | --- | --- |
| `ex01` | Trang thơ “Bốn mùa” | HTML cơ bản, định dạng văn bản, `hr` |
| `ex02` | Quảng cáo tour du lịch “Hành trình Trung Hoa” | Bố cục bài viết và hình ảnh |
| `ex03` | Trang giới thiệu Di sản Vịnh Hạ Long | Typography, đoạn mở đầu (sapo) và hình ảnh |
| `ex04` | Trang giới thiệu thành phố Đà Nẵng | Banner, tiêu đề dải màu, drop cap `::first-letter` |
| `ex05` | Trang giới thiệu Công ty Hoa tươi Nhân Ái | CSS Grid 2 cột (`220px 1fr`), danh sách `square` và `circle` |
| `ex06` | Bảng danh sách “Các món ngon Hà Nội” | Bảng ngữ nghĩa, `border-collapse`, tô màu dòng chẵn `:nth-child(even)` |
| `ex07` | Trang khuyến mãi dầu gội Double Rich | Header kép, CSS Grid (`1fr 1px 1fr`) có vạch chia dọc, ảnh nổi `float: right` |
| `ex08` | Cổng thông tin “Ai? Cái gì? Ở đâu?” | Sidebar menu (`210px 1fr`), anchor link nội bộ, `scroll-behavior: smooth` |
| `ex09` | Trang Hồ sơ cá nhân trực tuyến (CV Online) | Card 2 cột (`280px 1fr`), Avatar tròn bằng Flexbox + `border-radius: 50%`, chip kỹ năng |
| `ex10` | Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) | Biểu mẫu HTML5, lưới 2 cột, `label`/`input`, `select`, `textarea`, submit/reset |
| `ex11` | Thư viện ảnh danh thắng Việt Nam (`figure` / `figcaption`) | Dark theme, lưới 3 cột, `figure` & `figcaption`, `object-fit: cover` |
| `ex12` | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | `Date`, `Intl.DateTimeFormat('vi-VN')`, xử lý sự kiện submit & lời chào |
| `ex13` | Đồng hồ số điện tử thời gian thực (`setInterval`) | Tách chữ số LED bằng ảnh GIF, `setInterval(capNhat, 1000)` |
| `ex14` | Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | Kết xuất thẻ từ mảng dữ liệu JavaScript, CSS Grid 3 cột |
| `ex15` | Ứng dụng Máy tính bỏ túi đơn giản (Calculator) | Grid 4 cột, nút `0` chiếm 2 cột, parser biểu thức an toàn |
| `ex16` | Ứng dụng Quản lý danh sách việc cần làm (To-do List) | DOM động, thêm/xóa/đánh dấu hoàn thành và bộ đếm tự động |
| `ex17` | Kiểm tra dữ liệu biểu mẫu bằng JavaScript | Client-side validation realtime (tên, email regex, mật khẩu khớp) |
| `ex18` | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | Grid `2fr 1fr`, drop cap đoạn 1, `columns: 2` cho danh sách |
| `ex19` | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | Grid `300px 1fr`, `text-shadow`, khung viền nét đứt `dashed` |
| `ex20` | Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter | 13 hiệu ứng `filter`, `transform`, SVG `<filter id="song">`, chữ ánh kim |
| `ex21` | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | `grid-template-areas` 4 vùng responsive |
| `ex22` | Chuyển đổi giao diện Sáng / Tối | CSS Custom Properties `:root` / `body.toi`, toggle switch mượt |
| `ex23` | Thư viện ảnh nghệ thuật hiệu ứng Hover Zoom | `overflow: hidden`, `transform: scale(1.12)`, lớp phủ gradient |
| `ex24` | Bảng giá dịch vụ 3 gói chuyên nghiệp | CSS Grid 3 cột, Flexbox đồng đáy, nhấn mạnh gói Pro (`translateY`) |
| `ex25` | Trang du lịch với Navbar & Grid (Bootstrap 6) | Navbar `lg:navbar-expand` + Drawer, Hero, `row g-7` + `md:col-4` |
| `ex26` | Form đăng ký CLB Lập trình Web (Bootstrap 6) | `data-bs-validate`, `form-field`, `.radio`/`.check`, alert JS |
| `ex27` | Trang sản phẩm du lịch (Card, Dialog & Accordion) | Bootstrap 6 `<dialog>`, `<details class="accordion-item">`, Card |
| `ex28` | Trình chiếu ảnh Carousel & Tabs (Bootstrap 6) | Carousel overlay + caption tiện ích, Nav Pills / Tab Content |
| `ex29` | Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6) | `table-responsive`, `thead data-bs-theme="dark"`, Badges, Pagination |
| `ex30` | Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6) | Sidebar 230px, 4 KPI Stat Cards, Progress bars, List Group |

## Cấu trúc thư mục

```text
cse122-2551261033/
├── .gitignore
├── README.md
├── ex01/ – ex10/   # HTML5 & CSS3 cơ bản (ex02–ex08 có images/)
├── ex11/           # index.html, css/style.css, images/ (6 ảnh danh thắng)
├── ex12/           # index.html, css/style.css, js/script.js, images/Nen.gif
├── ex13/           # index.html, css/style.css, js/script.js, images/ (00–09.gif, haicham.gif)
├── ex14/           # index.html, css/style.css, js/script.js, images/ (6 ảnh danh thắng)
├── ex15/ – ex17/   # index.html, css/style.css, js/script.js
├── ex18/           # index.html, css/style.css, images/Diendien.jpg
├── ex19/           # index.html, css/style.css, images/muine.jpg
├── ex20/           # index.html, css/style.css, images/hoahong.gif
├── ex21/           # index.html, css/style.css, images/ (LogoTT, Nen_banner, Qcao01–02)
├── ex22/           # index.html, css/style.css, js/script.js
├── ex23/           # index.html, css/style.css, images/ (6 ảnh danh thắng)
├── ex24/           # index.html, css/style.css
├── ex25/           # index.html, css/style.css, images/ (1, 3, 4)
├── ex26/           # index.html, css/style.css, js/script.js
├── ex27/           # index.html, css/style.css, images/ (2, 5, 6)
├── ex28/           # index.html, css/style.css, images/ (1, 2, 3)
├── ex29/           # index.html, css/style.css
└── ex30/           # index.html, css/style.css
```

## Tác giả / Liên hệ

- **Họ và tên:** Đào Trọng Huy
- **Mã sinh viên:** `2551261033`
- **GitHub:** [@Tronhuyg](https://github.com/Tronhuyg)
