# brianontech.com: quy tắc giao diện chung

- Mọi trang (cả trang mới sau này) phải dùng chung một giao diện: cùng header, menu, footer, font Inter và màu trong `style.css`. Không thêm font, màu nhấn hay header riêng cho từng trang.
- Header, menu và footer được sinh bởi `_tools/sync_layout.py`. Sau khi thêm hoặc sửa trang, chạy `python3 _tools/sync_layout.py` từ gốc repo rồi mới commit.
- Muốn đổi menu hay chữ ở footer: sửa NAV / CTA / TXT trong script đó, chạy lại, không sửa tay từng trang.
- Trang mới: chép từ khuôn `/project/mau-bai-viet.html`, `/3d/mau-bai-viet.html`, `/cv/mau-bai-viet.html` (bản Anh: `post-template.html`), đặt link chủ đề trong bài để script tự gạch chân đúng mục.
- Sửa `style.css` thì tăng `CSS_VERSION` trong script và chạy lại để trình duyệt tải bản mới.
- Trang công cụ có CSS riêng (như `lo-trinh/app.css`) chỉ được tạo kiểu cho phần nội dung của công cụ, không được ghi đè biến màu `:root` hay font của cả web.
