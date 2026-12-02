# MIC Congregation Calendar

> **Ngôn ngữ / Language:** [English](#mic-congregation-calendar) | [Tiếng Việt](#hướng-dẫn-sử-dụng-tiếng-việt)

A browser-based annual calendar for the MIC (Marian Fathers of the Immaculate Conception) congregation. The application generates twelve monthly pages in landscape A4 format and combines:

- Gregorian dates
- Vietnamese lunar dates
- Vietnamese and English weekday and month names
- Catholic liturgical feasts and seasons
- Special liturgical-day colors
- Marian virtues in unused calendar cells
- Lunar New Year information

The project is written with plain HTML, CSS, and JavaScript, so it does not require Node.js or a build system.

## Features

- Generates a complete twelve-month calendar in one browser window
- Supports leap years
- Calculates the lunar date for every Gregorian date
- Calculates Easter using the Gregorian Meeus-Jones-Butcher algorithm
- Builds the liturgical calendar from the Easter year
- Includes:
  - Advent
  - Christmas
  - Lent
  - Holy Week
  - Easter
  - Ordinary Time
  - Movable solemnities, feasts, and memorials
- Displays solemnities, feasts, memorials, Sundays, and special observances with distinct colors
- Displays each month in an A4 landscape-style layout
- Lets the user choose the calendar year

## Preview

Open `index.html` in a browser, choose a year, and select **Tạo lịch**. The current year is shown by default.

The main application is located at [index.html](./index.html).

## Requirements

- A modern desktop browser, such as Chrome, Edge, or Firefox
- Internet access for the MIC logo loaded from Wikimedia Commons

No npm packages or server-side dependencies are required.

## Getting Started

### Option 1: Open Directly

1. Download or clone the repository.
2. Open `index.html` in a browser.
3. Enter a year and select **Tạo lịch**.

Opening the file directly may restrict some browser features or external resources. A local server is recommended.

### Option 2: Use VS Code Live Server

The repository includes a Live Server configuration in `.vscode/settings.json` on port `5501`.

1. Open the repository in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. Visit `http://localhost:5501/` if the browser does not open automatically.

### Option 3: Use a Simple Local HTTP Server

From the repository directory, start one of the following servers.

With Python:

```bash
python -m http.server 5501
```

With Node.js and `npx`:

```bash
npx serve . -l 5501
```

Then open `http://localhost:5501/`.

## Choose the Calendar Year

Enter a Gregorian year from **1583 through 4098** and select **Tạo lịch**. The upper limit is 4098 because the calendar also uses the following year's liturgical data, and the Easter calculation supports years through 4099.

The current year is selected automatically when the page opens.

## Project Structure

```text
.
├── index.html                         # Main application page
├── README.md
├── css/
│   ├── font.css                       # Custom font declarations
│   └── index.css                      # Calendar and year-form styles
├── font/
│   └── font-title/                    # TTF files for titles and numbers
├── html/
│   ├── catholic-calendar.html         # Standalone Catholic calendar prototype
│   └── liturgicalCalendar.html        # Liturgical calculator interface
├── image/
│   ├── logo.png
│   └── Artboard 7.png
└── js/
    ├── const.js                       # Weekday, priority, and virtue data
    ├── functions.js                   # Month-name conversion helpers
    ├── generateCalendar.js            # Main twelve-month calendar renderer
    ├── generateLiturgicalCalendar.js  # Easter and liturgical-calendar calculations
    ├── lunar.js                       # Vietnamese lunar calendar calculations
    └── renderLiturgicalCalendar.js    # Rendering for the liturgical calculator
```

## How the Calendar Is Generated

1. `index.html` loads the styles and calendar calculation scripts.
2. The year form calls `generateCalendars(year)` when submitted.
3. [js/generateLiturgicalCalendar.js](./js/generateLiturgicalCalendar.js) calculates Easter and movable feasts.
4. [js/generateCalendar.js](./js/generateCalendar.js) creates twelve `.calendar` elements.
5. [js/lunar.js](./js/lunar.js) converts each Gregorian date to the Vietnamese lunar date.
6. Liturgical data is matched to each day.
7. [css/index.css](./css/index.css) applies the calendar, weekend, feast, and solemnity styles.

## Lunar Calendar

The lunar conversion is implemented in [js/lunar.js](./js/lunar.js). It uses a GMT+7 timezone and converts each Gregorian date with:

```javascript
convertSolar2Lunar(day, month, year, 7);
```

The resulting array contains:

```text
[lunarDay, lunarMonth, lunarYear, leapMonthFlag]
```

- When the lunar day is `1`, the date is displayed as `day/month`.
- Leap lunar months are marked with `Nhuận`.
- Lunar New Year's Day is labeled `Tết Nguyên Đán`.

## Liturgical Calendar

The liturgical engine is implemented in [js/generateLiturgicalCalendar.js](./js/generateLiturgicalCalendar.js).

Its main entry function is:

```javascript
buildLiturgicalYearForEasterYear(year);
```

To extend or modify feast data, start with the item construction in `buildLiturgicalYearForEasterYear()`.

Liturgical priority values are declared in [js/const.js](./js/const.js):

| Priority | Meaning |
|---|---|
| `solemnityOverride` | Solemnity that replaces a Sunday observance |
| `solemnity` | Solemnity |
| `feastOverride` | Feast that replaces a Sunday observance |
| `feast` | Feast |
| `memorialOverride` | Memorial with precedence over an ordinary memorial |
| `memorial` | Memorial |
| `sunday` | Sunday or ordinary liturgical observance |

Because priorities determine both text and CSS classes, verify the generated month view after changing feast logic.

For the fixed solemnities currently handled by the generator, the Immaculate Conception is observed on the preceding Saturday when December 8 falls on an Advent Sunday. Saint Joseph and the Annunciation move to the following Monday when impeded by a protected Sunday; if either falls from Palm Sunday through the Easter octave, it is observed on the Monday after the octave. The Annunciation is fixed on March 25.

## Customization

### Fonts

The primary custom fonts are loaded from [css/font.css](./css/font.css):

- `TitleFont`
- `fontNumber`

The font files are stored in `font/font-title/`.

To replace a font, update both the `@font-face` declaration and the matching CSS selector.

### Colors and Cell Styles

Most calendar colors are defined in [css/index.css](./css/index.css). Common selectors include:

- `.sunday`
- `.saturday`
- `.sundayOrFeast`
- `.solemnity`
- `.feast`
- `.memorial`
- `.espicialSunday`
- `.verySolemnity`
- `.ash`

For example, to change the Sunday/feast text color:

```css
.sundayOrFeast,
.solemnity {
  color: #be1e2d;
}
```

### Calendar Proportions

Each monthly calendar uses an A4 landscape aspect ratio in [css/index.css](./css/index.css).

```css
.calendar {
  width: 100%;
  max-width: 300mm;
  max-height: 210mm;
  aspect-ratio: 297 / 210;
}
```

### Logo

The current renderer creates a Wikimedia image URL dynamically in [js/generateCalendar.js](./js/generateCalendar.js):

```javascript
logo.src =
  "https://upload.wikimedia.org/wikipedia/commons/b/b4/MIC_COA_2009.png";
```

To use the local project logo, replace that URL with:

```javascript
logo.src = "./image/logo.png";
```

The image is loaded from Wikimedia Commons, so it requires an internet connection.

## Development Notes

- Use a local HTTP server rather than repeatedly opening `file://`.
- Keep JavaScript load order intact. Liturgical and lunar functions must be loaded before `generateCalendars()`.
- Use browser developer tools (`F12`) to inspect JavaScript errors.
- Test both leap and non-leap years after changing calendar logic.
- The logo is loaded externally and may not appear without internet access.

## Troubleshooting

### The Calendar Does Not Appear

- Confirm that `index.html` can access the repository files.
- Open the browser console and check for JavaScript errors.
- Make sure `js/lunar.js`, `js/const.js`, `js/functions.js`, and `js/generateLiturgicalCalendar.js` load successfully.
- Serve the repository through HTTP instead of opening it directly.

### The Wrong Year Is Displayed

Enter a year from 1583 through 4098 and select **Tạo lịch**.

### Lunar Dates Are Missing or Incorrect

- Confirm that the timezone argument is `7` in `convertSolar2Lunar()`.
- Verify the Gregorian day, month, and year passed to the lunar function.
- Do not change lunar conversion output without checking lunar month and leap-month behavior.

### Font Does Not Display Correctly

- Confirm that files in `font/font-title/` exist.
- Confirm paths in [css/font.css](./css/font.css).
- Reload with browser cache disabled.
- Check for a missing font weight when using `fontNumber`.

---

# Hướng dẫn sử dụng (Tiếng Việt)

Ứng dụng tạo lịch năm trên trình duyệt dành cho **Dòng Đức Mẹ Vô Nhiễm (MIC - Marian Fathers of the Immaculate Conception)**. Ứng dụng tự động tạo 12 trang lịch theo từng tháng với định dạng khổ **A4 ngang** và kết hợp đầy đủ các thông tin:

- Ngày Dương lịch
- Ngày Âm lịch Việt Nam (múi giờ GMT+7)
- Tên thứ và tên tháng song ngữ **Tiếng Việt - Tiếng Anh**
- Các mùa và ngày lễ Phụng vụ Công giáo
- Màu sắc phân biệt theo bậc lễ và ngày đặc biệt
- Nhân đức Đức Mẹ và lời nguyện hiển thị tại các ô trống đầu/cuối tháng
- Đánh dấu ngày **Tết Nguyên Đán**

Dự án được xây dựng hoàn toàn bằng **HTML, CSS và JavaScript thuần**, không cần cài đặt Node.js hay công cụ build phức tạp.

## Tính năng nổi bật

- Tạo trọn bộ lịch 12 tháng trong cùng một cửa sổ trình duyệt.
- Tự động xử lý năm nhuận Dương lịch và tháng nhuận Âm lịch.
- Chuyển đổi ngày Dương lịch sang Âm lịch Việt Nam cho từng ngày.
- Tính ngày Lễ Phục Sinh theo thuật toán Meeus-Jones-Butcher (hệ lịch Gregorian).
- Tự động dựng lịch Phụng vụ theo năm Phục Sinh, bao gồm:
  - Mùa Vọng
  - Mùa Giáng Sinh
  - Mùa Chay
  - Tuần Thánh
  - Mùa Phục Sinh
  - Mùa Thường Niên
  - Các Lễ Trọng, Lễ Kính, Lễ Nhớ buộc/di chuyển
- Tô màu và định kiểu riêng cho Chúa nhật, Thứ Bảy, Lễ Trọng, Lễ Kính, Lễ Nhớ và các ngày đại lễ đặc biệt.
- Bố cục từng tháng theo tỷ lệ A4 ngang (`297 / 210`), hỗ trợ in trực tiếp thành 12 trang riêng biệt.
- Cho phép người dùng nhập năm tùy ý để tạo lịch.

## Yêu cầu sử dụng

- Trình duyệt máy tính hiện đại (Google Chrome, Microsoft Edge, Mozilla Firefox...).
- Kết nối Internet để tải logo MIC từ Wikimedia Commons (hoặc có thể đổi sang ảnh cục bộ trong mã nguồn).
- Không cần cài đặt npm packages hay máy chủ backend.

## Hướng dẫn khởi chạy

### Cách 1: Mở trực tiếp bằng trình duyệt

1. Tải về hoặc clone thư mục dự án.
2. Mở tệp [index.html](./index.html) bằng trình duyệt web.
3. Nhập năm muốn xem và nhấn nút **Tạo lịch**.

> **Lưu ý:** Mở trực tiếp qua giao thức `file://` có thể bị trình duyệt hạn chế một số tài nguyên. Nên chạy thông qua một máy chủ cục bộ (Cách 2 hoặc Cách 3) để hiển thị ổn định nhất.

### Cách 2: Chạy bằng VS Code Live Server

Dự án đã cấu hình sẵn cổng `5501` trong [.vscode/settings.json](./.vscode/settings.json).

1. Mở thư mục dự án bằng **Visual Studio Code**.
2. Cài đặt extension **Live Server**.
3. Nhấp chuột phải vào [index.html](./index.html) và chọn **Open with Live Server**.
4. Nếu trình duyệt không tự mở, truy cập địa chỉ `http://localhost:5501/`.

### Cách 3: Chạy bằng HTTP Server đơn giản

Mở terminal tại thư mục gốc của dự án và chạy một trong hai lệnh sau:

- Dùng **Python**:

```bash
python -m http.server 5501
```

- Hoặc dùng **Node.js (`npx`)**:

```bash
npx serve . -l 5501
```

Sau đó mở trình duyệt và truy cập `http://localhost:5501/`.

## Hướng dẫn sử dụng trên giao diện

### 1. Chọn năm tạo lịch

- Khi mở trang, hệ thống tự động điền và hiển thị lịch của **năm hiện tại**.
- Để xem năm khác, nhập số năm Dương lịch hợp lệ từ **1583 đến 4098** vào ô **Chọn năm**, sau đó nhấn **Tạo lịch**.
- Giới hạn trên là **4098** vì lịch năm đang xem cần đọc thêm dữ liệu Phụng vụ của năm kế tiếp (`year + 1`), trong khi thuật toán tính Lễ Phục Sinh hỗ trợ tới năm **4099**.

### 2. In lịch hoặc xuất ra tệp PDF

1. Tạo lịch cho năm mong muốn.
2. Nhấn tổ hợp phím `Ctrl + P` (trên Windows/Linux) hoặc `Cmd + P` (trên macOS).
3. Trong hộp thoại in của trình duyệt:
   - **Khổ giấy (Paper size):** Chọn **A4**.
   - **Hướng giấy (Layout):** Chọn **Ngang (Landscape)**.
   - Bật tùy chọn **Đồ họa nền / Background graphics** nếu muốn giữ nguyên màu nền của các ô lễ đặc biệt.
4. Nhấn **In** hoặc chọn **Lưu dưới dạng PDF (Save as PDF)**.

> Khi in, CSS `@media print` trong [css/index.css](./css/index.css) sẽ tự động ẩn khung nhập năm và ngắt trang sau mỗi tháng để mỗi tháng nằm gọn trên một trang.

### 3. Trang phụ trợ tính lịch Phụng vụ

Ngoài trang chính [index.html](./index.html), dự án còn có giao diện tra cứu/tính toán chi tiết ngày Lễ Phục Sinh và lịch Phụng vụ tại [html/liturgicalCalendar.html](./html/liturgicalCalendar.html).

## Cấu trúc thư mục dự án

```text
.
├── index.html                         # Trang ứng dụng tạo lịch 12 tháng chính
├── README.md                          # Tài liệu dự án (Tiếng Anh & Tiếng Việt)
├── css/
│   ├── font.css                       # Khai báo font chữ tùy chỉnh
│   └── index.css                      # Định dạng bố cục lịch, màu sắc và chế độ in
├── font/
│   └── font-title/                    # Bộ tệp font TTF cho tiêu đề và chữ số ngày
├── html/
│   ├── catholic-calendar.html         # Bản thử nghiệm lịch Công giáo độc lập
│   └── liturgicalCalendar.html        # Giao diện tính toán và tra cứu lịch Phụng vụ
├── image/
│   ├── logo.png                       # Logo dự án cục bộ
│   └── Artboard 7.png
└── js/
    ├── const.js                       # Dữ liệu thứ, bậc ưu tiên lễ và nhân đức Đức Mẹ
    ├── functions.js                   # Hàm hỗ trợ chuyển đổi tên tháng
    ├── generateCalendar.js            # Bộ tạo giao diện lịch 12 tháng chính
    ├── generateLiturgicalCalendar.js  # Thuật toán tính Lễ Phục Sinh & lịch Phụng vụ
    ├── lunar.js                       # Thuật toán quy đổi Dương lịch - Âm lịch Việt Nam
    └── renderLiturgicalCalendar.js    # Bộ hiển thị cho trang tra cứu lịch Phụng vụ
```

## Quy ước hiển thị trên lịch

### Âm lịch (`js/lunar.js`)

- Sử dụng hàm `convertSolar2Lunar(day, month, year, 7)` theo múi giờ Việt Nam (GMT+7).
- Ngày mùng 1 Âm lịch hiển thị dạng `1/tháng` (ví dụ `1/5`).
- Tháng nhuận Âm lịch được ghi chú thêm chữ `Nhuận` (ví dụ `1/4 Nhuận`).
- Ngày mùng 1 tháng Giêng Âm lịch được hiển thị nhãn **`Tết Nguyên Đán`**.

### Bậc lễ Phụng vụ (`js/const.js` & `js/generateLiturgicalCalendar.js`)

| Mã ưu tiên | Ý nghĩa |
|---|---|
| `solemnityOverride` | Lễ Trọng thay thế lễ Chúa nhật thông thường |
| `solemnity` | Lễ Trọng |
| `feastOverride` | Lễ Kính thay thế/kết hợp với cử hành Chúa nhật |
| `feast` | Lễ Kính |
| `memorialOverride` | Lễ Nhớ được ưu tiên hơn lễ nhớ thường |
| `memorial` | Lễ Nhớ |
| `sunday` | Chúa nhật hoặc cử hành Phụng vụ thông thường |

Với các lễ trọng cố định hiện được xử lý trong bộ tạo lịch, lễ Đức Mẹ Vô Nhiễm ngày 8/12 trùng Chúa Nhật Mùa Vọng được cử hành vào thứ Bảy trước đó. Lễ Thánh Giuse và lễ Truyền Tin được chuyển sang thứ Hai kế tiếp nếu bị cản trở bởi Chúa Nhật ưu tiên; nếu rơi từ Chúa Nhật Lễ Lá đến hết Bát Nhật Phục Sinh, lễ được cử hành vào thứ Hai sau Bát Nhật. Lễ Truyền Tin được ấn định vào ngày 25/3.

### Ô trống đầu/cuối tháng (Nhân đức Đức Mẹ)

- Nếu đầu hoặc cuối tháng có từ **3 ô trống trở lên**, hệ thống tự động điền lời nguyện/nhân đức Đức Mẹ lấy từ danh sách `virtues` trong [js/const.js](./js/const.js).
- Riêng **tháng 11** và **tháng 12** sử dụng nội dung cầu nguyện cố định tương ứng với tháng cầu cho các linh hồn và Lễ Đức Mẹ Vô Nhiễm Nguyên Tội.

## Tuỳ chỉnh nhanh

### Đổi logo sang ảnh cục bộ (chạy offline hoàn toàn)

Trong [js/generateCalendar.js](./js/generateCalendar.js), mặc định logo được tải từ Wikimedia Commons:

```javascript
logo.src =
  "https://upload.wikimedia.org/wikipedia/commons/b/b4/MIC_COA_2009.png";
```

Để sử dụng tệp logo có sẵn trong dự án (không cần Internet), thay bằng:

```javascript
logo.src = "./image/logo.png";
```

### Đổi màu sắc và tỷ lệ khung lịch

Mở [css/index.css](./css/index.css) để chỉnh sửa các lớp màu chính:

- `.sunday`: Ngày Chúa nhật (màu đỏ `#BE1E2D`)
- `.saturday`: Ngày Thứ Bảy (màu xanh `#2D8FCE`)
- `.sundayOrFeast`, `.solemnity`: Tên Chúa nhật và Lễ Trọng
- `.feast`: Lễ Kính
- `.memorial`: Lễ Nhớ
- `.ash`: Thứ Tư Lễ Tro / Tuần Thánh (màu tím `#7F3F98`)
- `.espicialSunday`: Đại lễ đặc biệt (Phục Sinh, Tam Nhật Vượt Qua, Giáng Sinh — nền vàng `#FCB216`)
- `.verySolemnity`: Lễ đặc biệt của Dòng (Vô Nhiễm Nguyên Tội, Thánh Stanislaô Papczynski)

### Đổi font chữ

Khai báo font nằm trong [css/font.css](./css/font.css) với hai font chính là `TitleFont` và `fontNumber`, trỏ tới các tệp font trong `font/font-title/`.

### Chỉnh sửa danh sách lễ hoặc nhân đức

- Thêm/sửa ngày lễ Phụng vụ trong hàm `buildLiturgicalYearForEasterYear(year)` tại [js/generateLiturgicalCalendar.js](./js/generateLiturgicalCalendar.js).
- Thêm/sửa danh sách nhân đức Đức Mẹ trong biến `virtues` tại [js/const.js](./js/const.js).

## Khắc phục sự cố thường gặp

- **Không hiển thị lịch:** Mở DevTools trình duyệt (`F12`) kiểm tra tab Console xem có lỗi tải script không; đảm bảo chạy bằng HTTP server (`Live Server`, Python hoặc `npx serve`) thay vì mở trực tiếp `file://`.
- **Báo lỗi năm không hợp lệ:** Kiểm tra năm nhập vào phải là số nguyên trong khoảng `1583` đến `4098`.
- **Không thấy logo:** Kiểm tra kết nối Internet hoặc chuyển `logo.src` sang `./image/logo.png` như hướng dẫn ở mục Tuỳ chỉnh.
- **Lỗi font chữ:** Kiểm tra các tệp font trong `font/font-title/` và đường dẫn trong [css/font.css](./css/font.css), sau đó tải lại trang không dùng cache (`Ctrl + Shift + R`).
