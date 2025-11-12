# Simple Fantasy RPG

Một dự án web game RPG đơn giản được thiết kế như một mẫu học tập mã nguồn mở cho học viên lập trình web cơ bản.

## 🎯 Mục tiêu dự án

Dự án này được tạo ra với mục đích:
- Cung cấp một mẫu game web đơn giản và dễ hiểu
- Giúp học viên lập trình web cơ bản học hỏi qua code thực tế
- Ưu tiên giải pháp đơn giản và code tường minh
- Không sử dụng framework phức tạp, dễ tiếp cận

## 🛠️ Công nghệ sử dụng

### Frontend
- **HTML5** - Cấu trúc trang web
- **CSS3** - Styling với W3.CSS framework
- **JavaScript ES6+** - Logic game và tương tác
- **W3.CSS** - Framework CSS đơn giản và nhanh chóng
- **Font Awesome 6** - Icons và biểu tượng

### Storage
- **LocalStorage** - Lưu trữ dữ liệu game (character, progress, settings)

### Development Server
- **Live Server** - Server phát triển đơn giản (khuyên dùng extension VS Code)

## 📁 Cấu trúc dự án

```
simple-fantasy/
├── css/
│   ├── bundle.css          # CSS chính của dự án
│   ├── modal.css           # Styles cho modal components
│   ├── toastbar.css        # Styles cho toast notifications
│   ├── variables.css       # CSS variables và constants
│   └── w3-ext.css          # Extensions cho W3.CSS
├── js/
│   ├── bundle.js           # JavaScript chính
│   ├── component-loader.js # Loader cho components
│   ├── modal.js            # Modal functionality
│   └── toastbar.js         # Toast notifications
├── index.html              # Trang chủ game
└── README.md               # Tài liệu dự án
```

## 🚀 Cài đặt và chạy dự án

### Yêu cầu hệ thống
- Trình duyệt web hiện đại (Chrome, Firefox, Safari, Edge)
- VS Code (khuyên dùng)
- Live Server extension cho VS Code

### Các bước chạy dự án

1. **Clone hoặc tải dự án về:**
   ```bash
   git clone [repository-url]
   cd simple-fantasy
   ```

2. **Mở dự án trong VS Code:**
   ```bash
   code .
   ```

3. **Cài đặt Live Server (nếu chưa có):**
   - Mở VS Code
   - Vào Extensions (Ctrl+Shift+X)
   - Tìm kiếm "Live Server"
   - Cài đặt extension của Ritwick Dey

4. **Chạy dự án:**
   - Mở file `index.html` trong VS Code
   - Click chuột phải và chọn "Open with Live Server"
   - Hoặc sử dụng shortcut Alt+L Alt+O

5. **Truy cập game:**
   - Mở trình duyệt và vào `http://localhost:5500`
   - Game sẽ tự động chạy

## 🎮 Tính năng game (Dự kiến)

- [ ] Hệ thống nhân vật (Character System)
- [ ] Inventory và Items
- [ ] Combat System đơn giản
- [ ] Quest và Story
- [ ] Leveling System
- [ ] Save/Load game với LocalStorage
- [ ] Responsive design cho mobile

## 📚 Tài liệu học tập

### Kiến thức cần có trước khi đọc code:
- HTML5 cơ bản
- CSS3 và Flexbox/Grid
- JavaScript ES6+ (let/const, arrow functions, classes)
- DOM manipulation
- LocalStorage API
- Async/Await (nếu có)

### Frameworks và Libraries đã sử dụng:
- **W3.CSS**: Framework CSS nhẹ và đơn giản
- **Font Awesome 6**: Thư viện icons
- **Custom Components**: Modal, Toast notifications, Component loader

## 🔧 Cấu trúc Components tùy chỉnh

### Modal System (`modal.js`)
Hệ thống modal đơn giản để hiển thị popup, dialog

### Toast Notifications (`toastbar.js`)  
Hệ thống thông báo nhanh cho user feedback

### Component Loader (`component-loader.js`)
Hệ thống load các component động

## 🎯 Học từ dự án này

### Cho người mới:
- Cách tổ chức code JavaScript
- Sử dụng CSS framework hiệu quả
- LocalStorage để lưu trữ dữ liệu
- Tạo components tái sử dụng

### Cho người có kinh nghiệm:
- Patterns đơn giản cho game development
- Vanilla JavaScript best practices
- Performance optimization cơ bản

## 🤝 Đóng góp

Dự án này hướng đến mục đích giáo dục, mọi đóng góp để cải thiện code và tài liệu đều được hoan nghênh:

1. Fork dự án
2. Tạo branch cho feature mới
3. Commit changes
4. Push lên branch
5. Tạo Pull Request

### Nguyên tắc đóng góp:
- Giữ code đơn giản và dễ hiểu
- Comment code rõ ràng bằng tiếng Việt
- Tuân thủ coding style hiện tại
- Tập trung vào tính giáo dục

## 📄 License

Dự án này sử dụng MIT License - xem file [LICENSE](LICENSE) để biết chi tiết.

## 📞 Liên hệ

- **Giảng viên**: [Tên của bạn]
- **Email**: [Email của bạn]
- **GitHub**: [GitHub profile của bạn]

## 📝 Ghi chú phát triển

### Version 1.0 (Hiện tại)
- [x] Thiết lập cấu trúc dự án cơ bản
- [x] Tích hợp W3.CSS và Font Awesome
- [x] Hệ thống components cơ bản (Modal, Toast)
- [ ] Game logic cơ bản

### Version 1.1 (Kế hoạch)
- [ ] Character creation system
- [ ] Basic combat mechanics
- [ ] Inventory system

---

*Dự án này được tạo ra với mục đích giáo dục. Code được viết để dễ hiểu và học hỏi, không nhất thiết tối ưu cho production.*