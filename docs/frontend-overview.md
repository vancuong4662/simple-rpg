# Frontend Framework Overview

Tài liệu tổng quan về các framework và thư viện frontend được sử dụng trong dự án Simple Fantasy RPG.

## 🎯 Kiến trúc Frontend

Dự án sử dụng kiến trúc frontend modular với các component tái sử dụng, dựa trên W3.CSS framework và JavaScript vanilla.

## 📚 Các Framework và Components

### 1. **Modal System** (`modal.js` + `modal.css`)

Hệ thống modal tùy chỉnh được xây dựng trên W3.CSS với backdrop blur effect.

**Các tính năng:**
- Modal với backdrop mờ và blur effect
- Tự động tạo modal zone khi load
- Hỗ trợ hiển thị/ẩn header và nút đóng
- Modal loading với spinner
- Đóng modal bằng click outside

**API chính:**
```javascript
// Mở modal cơ bản
openModal(title, content, showCloseButton)

// Mở modal loading
openModalWait(content)

// Đóng modal
closeModal()

// Điều khiển khả năng đóng modal
setModalClose(boolean)

// Thiết lập độ rộng tối thiểu
setModalMinWidth(value)
```

**Sử dụng:**
```javascript
openModal("Thông báo", "<p>Nội dung thông báo</p>", true);
openModalWait("Đang xử lý...");
```

### 2. **Toast Notification System** (`toastbar.js` + `toastbar.css`)

Hệ thống thông báo toast hiện đại với 4 loại thông báo và animation mượt mà.

**Các loại toast:**
- `success` - Thành công (màu xanh lá)
- `error` - Lỗi (màu đỏ) 
- `warning` - Cảnh báo (màu cam)
- `info` - Thông tin (màu xanh dương)

**API:**
```javascript
showToast(title, message, type, lifeSpan)
```

**Sử dụng:**
```javascript
showToast("Thành công", "Dữ liệu đã được lưu", "success", 3000);
showToast("Lỗi", "Không thể kết nối server", "error", 5000);
```

**Tính năng:**
- Animation slide-in/slide-out mượt mà
- Responsive design cho mobile
- Dark theme support
- Tự động đóng sau thời gian định sẵn
- Nút đóng thủ công

### 3. **W3.CSS Extensions** (`w3-ext.css`)

Bộ mở rộng cho W3.CSS framework với các utility classes bổ sung thuần túy.

**Utility Classes mới:**
```css
/* Padding/Margin utilities */
.w3-padding-left, .w3-padding-right-8, .w3-padding-top-8
.w3-margin-verti, .w3-margin-hori, .w3-margin-right-8

/* Size utilities */  
.w3-sq-32, .w3-sq-48, .w3-wid-full, .w3-hei-48

/* Layout utilities */
.w3-ovfl-hide, .w3-pointer, .w3-bold
```

**Navigation Components:**
- `.w3-navbar` - Navbar với height cố định 72px
- `.w3-navbar-item` - Item trong navbar với padding chuẩn

**Additional Classes:**
```css
/* Utility classes */
.w3-pointer         /* cursor: pointer */
.w3-bold            /* font-weight: bold */
.w3-light-pink      /* Background màu hồng nhạt */
.w3-ovfl-hide       /* overflow: hidden */
.w3-fw, .w3-wid-full /* width: 100% */
.w-fh               /* height: 100% */
.w3-w-90            /* width: 90% */

/* Square sizes */
.w3-sq-32, .w3-sq-48  /* Square 32px, 48px */
.w3-dot              /* Dot tròn 25px */
```

### 4. **CSS Variables System** (`variables.css`)

Hệ thống biến CSS toàn cục cho theme và styling nhất quán.

**Theme Variables:**
```css
/* Light Theme */
--color-primary: #C0C78C     /* Màu chính */
--color-secondary: #A6B37D   /* Màu phụ */
--color-light: #FEFAE0       /* Màu nền sáng */
--color-accent: #B99470      /* Màu nhấn */

/* Text Colors */
--color-text: #333           /* Màu text chính */
--color-heading: #2c3e50     /* Màu heading */
--color-muted: #7f8c8d       /* Màu text mờ */
```

**Action Button Colors:**
```css
--btn-view-bg: #4CAF50       /* Nút xem */
--btn-edit-bg: #FF9800       /* Nút sửa */
--btn-manage-bg: #2196F3     /* Nút quản lý */
--btn-delete-bg: #f44336     /* Nút xóa */
```

**Dark Theme Support:**
- Tự động chuyển đổi khi body có class `.dark-theme`
- Tất cả colors được override cho dark mode

### 5. **Bundle System** (`bundle.css` + `bundle.js`)

Hệ thống bundle để load các resources chung cho nhiều trang.

**Bundle CSS** - Import tự động:
```css
@import url('https://www.w3schools.com/w3css/4/w3.css');
@import url('w3-ext.css');
@import url('modal.css');
/* ... và các file CSS khác */
```

**Bundle JS** - Load script tuần tự:
```javascript
const scripts = [
    '/static/js/support.js',
    '/static/js/modal.js', 
    '/static/js/ui.js'
];
```

### 6. **Main Shared Resources** (`main.css` + `main.js`)

Các file CSS và JS dùng chung cho nhiều trang, chứa styles và logic được sử dụng thường xuyên.

**Main CSS** (`main.css`):
- Styles chung cho layout, typography
- Component styles được dùng ở nhiều trang
- Common UI patterns và animations
- Game-specific styling (character cards, stats, etc.)

**Main JS** (`main.js`):
- Game logic chung (character management, inventory, etc.)
- Common UI interactions
- Shared game mechanics
- Utility functions specific cho game

### 7. **Page-Specific Resources**

Mỗi trang sẽ có CSS và JS riêng để xử lý logic và styling cụ thể.

**Cấu trúc:**
```
css/
├── bundle.css          # Core framework imports
├── main.css           # Shared game styles  
├── index.css          # Homepage specific
├── character.css      # Character page specific
├── battle.css         # Battle system specific
└── inventory.css      # Inventory page specific

js/
├── bundle.js          # Core framework loader
├── main.js           # Shared game logic
├── index.js          # Homepage specific  
├── character.js      # Character management
├── battle.js         # Battle mechanics
└── inventory.js      # Inventory system
```

**Page Loading Pattern:**
```html
<!-- Trong mỗi trang HTML -->
<link rel="stylesheet" href="css/bundle.css">
<link rel="stylesheet" href="css/main.css">
<link rel="stylesheet" href="css/index.css"> <!-- Page-specific -->

<script src="js/bundle.js"></script>
<script src="js/main.js"></script>  
<script src="js/index.js"></script> <!-- Page-specific -->
```

### 8. **Component Loader System** (`component-loader.js`)

Hệ thống tải và render các HTML components động vào các vị trí được chỉ định.

**Tính năng chính:**
- Load components từ server một cách bất đồng bộ
- Cache để tránh duplicate requests
- Hỗ trợ nhiều render modes (replace, append, prepend)
- Auto-load layout components (navbar, footer)
- Animation effects khi render
- Promise-based với error handling

**API chính:**
```javascript
// Load single component
await componentLoader.loadComponent('navbar', '#navbar-container');

// Load multiple components
await componentLoader.loadComponents([
    { name: 'navbar', target: '#navbar-container' },
    { name: 'footer', target: '#footer-container' }
]);

// Load layout components (shortcut)
await componentLoader.loadLayout({
    navbar: { target: '#navbar-container', enabled: true },
    footer: { target: '#footer-container', enabled: true }
});

// Reload component
await componentLoader.reloadComponent('navbar', '#navbar-container');

// Check if loaded
componentLoader.isLoaded('navbar');
```

**Render Options:**
```javascript
// Với tùy chọn nâng cao
await componentLoader.loadComponent('card', '#content', {
    mode: 'append',        // 'replace', 'append', 'prepend'
    animate: true,         // Fade-in animation
    className: 'game-card' // Wrapper class
});
```

**Auto-load Setup:**
```html
<!-- HTML Template với auto-load -->
<body data-auto-load-layout="true" data-game-mode="rpg">
    <div id="navbar-container"></div>
    <div id="sidebar-container"></div>
    <main id="content"></main>
    <div id="game-hud"></div>
    <div id="footer-container"></div>
</body>
```

**Enhanced Features (component-loader-enhanced.js):**
- ✅ **Data Injection**: Template processing với {{variable}} syntax
- ✅ **Game Components**: Shortcut methods cho character-card, inventory-slot, etc.
- ✅ **Local Fallback**: Tự động fallback từ server sang local files
- ✅ **Loading Indicators**: Tích hợp modal và toast notifications
- ✅ **Data Management**: Update và cache component data
- ✅ **Enhanced Animation**: Sử dụng W3.CSS animation classes
- ✅ **Custom Events**: Dispatch events khi component loaded

**Game-Specific API:**
```javascript
// Load game components với data
await componentLoader.loadGameComponent('character-card', '#player-info', {
    name: 'Hero',
    level: 5,
    hp: 100
});

// Load layout với game HUD
await componentLoader.loadGameLayout({
    navbar: { enabled: true, target: '#navbar-container' },
    gameHUD: { enabled: true, target: '#game-hud' },
    sidebar: { enabled: true, target: '#sidebar-container' }
});

// Update component data và re-render
await componentLoader.updateComponentData('character-card', {
    hp: 80,
    level: 6
}, '#player-info');
```

**Template Processing:**
```html
<!-- Component template với data injection -->
<div class="character-card">
    <h3>{{name}}</h3>
    <div>Level: {{level}}</div>
    <div>HP: {{hp}}/{{maxHP}}</div>
    
    <!-- Array processing -->
    {{#items}}
    <div class="item">{{name}} x{{quantity}}</div>
    {{/items}}
</div>
```

### 9. **Support Library** (`support.js`)

Thư viện helper functions để hỗ trợ các tác vụ thường dùng.

**Time & Date Functions:**
```javascript
getCurrentTimeDate()           // Lấy thời gian hiện tại
getCurrentTimeDateString()     // Format ISO string
convertToTimestamp(timeString) // Chuyển string thành timestamp
formatTime(time)               // Format thời gian hiển thị
getRandomTimeInLastMonths(months) // Random time trong X tháng
```

**Array & Object Utilities:**
```javascript
shuffleArray(array)                    // Xáo trộn mảng
sortLastestByTimestamp(list)           // Sắp xếp theo timestamp
clearAndAssignObject(object, newData)  // Clear và gán object mới
getKeyFromSingleObject(object)         // Lấy key từ object đơn
getValueByKey(object, key)             // Lấy value an toàn
```

**DOM & Storage:**
```javascript
setInnerHTMLByClasseName(className, content) // Set innerHTML theo class
setLocalStorage(key, value)                  // Promise-based localStorage
loadAsyncImageFromUrl(url)                   // Load image async
getDataFromJSON(jsonUrl)                     // Fetch JSON data
```

**String Processing:**
```javascript
convertVietnameseNoSpecial(str) // Bỏ dấu tiếng Việt
getRelativePath(fullPath, basePath) // Convert path
```

## 🔄 Workflow Integration

### 1. **Page Setup Pattern:**
```html
<!-- Complete HTML Template -->
<link rel="stylesheet" href="css/bundle.css">   <!-- Core framework -->
<link rel="stylesheet" href="css/main.css">     <!-- Shared game styles -->
<link rel="stylesheet" href="css/page.css">     <!-- Page-specific styles -->

<script src="js/bundle.js"></script>            <!-- Core framework -->
<script src="js/main.js"></script>              <!-- Shared game logic -->
<script src="js/page.js"></script>              <!-- Page-specific logic -->
```

### 2. **Component Usage Pattern:**
```javascript
// Hiển thị loading
openModalWait("Đang tải dữ liệu...");

// Xử lý dữ liệu
try {
    const data = await getDataFromJSON('/api/data.json');
    closeModal();
    showToast("Thành công", "Dữ liệu đã tải xong", "success");
} catch (error) {
    closeModal();
    showToast("Lỗi", "Không thể tải dữ liệu", "error");
}
```

### 3. **Theming Pattern:**
```javascript
// Chuyển đổi dark theme
document.body.classList.toggle('dark-theme');
```

## 📱 Responsive Design

Tất cả components đều hỗ trợ responsive:
- Toast notifications tự động điều chỉnh cho mobile
- Modal system responsive với mobile viewport
- W3.CSS extensions bao gồm mobile-first utilities

## 🎨 Customization

### Tùy chỉnh màu sắc và theme:
Sửa đổi trong `variables.css` để thay đổi theme toàn bộ dự án. File này chứa tất cả CSS variables cho colors, theme và styling.

### Tùy chỉnh components:
Mỗi component có file CSS riêng để dễ dàng customize mà không ảnh hưởng component khác.

### Thêm utility classes:
Bổ sung vào `w3-ext.css` để mở rộng W3.CSS với các class tiện ích phù hợp dự án. File này chỉ chứa các utility classes thuần túy.

### Phát triển tính năng mới:
- **Shared features**: Thêm vào `main.css` và `main.js` cho logic/styling dùng chung
- **Page-specific features**: Tạo file riêng như `newpage.css` và `newpage.js`
- **Reusable components**: Thêm vào thư mục components riêng nếu cần

---

*Framework này được thiết kế để đơn giản, dễ hiểu và dễ mở rộng cho mục đích giáo dục.*