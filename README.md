# MIC Congregation Calendar

> **Language / Ngôn ngữ:** [English](#english) | [Tiếng Việt](#tiếng-việt)

## English

A browser-based annual calendar for the MIC (Marian Fathers of the Immaculate Conception) congregation. It combines Gregorian and Vietnamese lunar dates with Catholic liturgical observances and displays the twelve months in a print-friendly layout.

### Project structure

```text
.
├── index.html
├── css/
│   ├── font.css
│   └── index.css
├── font/
│   └── font-title/
├── html/
│   ├── catholic-calendar.html
│   └── liturgicalCalendar.html
├── image/
├── js/
│   ├── const.js
│   ├── functions.js
│   ├── generateCalendar.js
│   ├── generateLiturgicalCalendar.js
│   ├── lunar.js
│   └── renderLiturgicalCalendar.js
├── base64fonts/
└── tests/
    └── generateLiturgicalCalendar.test.js
```

### Main functions

- **`index.html`** is the main calendar page. It accepts a year and displays the twelve monthly calendars.
- **`js/generateCalendar.js`** renders each month, calendar dates, liturgical labels, and special calendar styling.
- **`js/generateLiturgicalCalendar.js`** calculates Easter and generates the liturgical year, including movable seasons and celebrations.
- **`js/lunar.js`** converts Gregorian dates to Vietnamese lunar dates.
- **`js/const.js`** contains shared weekday, liturgical-priority, and Marian-virtue data.
- **`js/functions.js`** contains shared date and month-name helpers.
- **`html/liturgicalCalendar.html`** and **`js/renderLiturgicalCalendar.js`** provide a separate liturgical-calendar lookup page.
- **`html/catholic-calendar.html`** is a standalone prototype, separate from the main calendar.
- **`css/`**, **`font/`**, **`base64fonts/`**, and **`image/`** contain presentation styles and visual assets.

### General rules

- The main calendar is built from plain HTML, CSS, and JavaScript; `index.html` is its entry point.
- Supported calendar years are **1583–4098**.
- Lunar dates use Vietnam's **GMT+7** timezone. Lunar New Year's Day is labeled **Tết Nguyên Đán**, and leap lunar months are marked **Nhuận**.
- Liturgical dates are generated from the Easter year. Movable seasons and celebrations follow the calculated Easter date.
- Liturgical priority is applied when celebrations coincide:

  | Priority | Value | General meaning |
  |---|---:|---|
  | `solemnityOverride` | 4 | Solemnity replaces the Sunday observance |
  | `solemnity` | 3 | Solemnity |
  | `feastOverride` | 2 | Feast with precedence over a Sunday where configured |
  | `sunday` | 0 | Sunday observance |
  | `feast` | -1 | Feast; does not replace a Sunday |
  | `memorialOverride` | -2 | Memorial with precedence over an ordinary memorial |
  | `memorial` | -3 | Memorial |

- Sunday observance and feast labels can be shown together when the assigned priority permits it. Ordinary feasts do not displace Sundays.
- Lent Sundays retain their purple styling.

#### Liturgical color key

| Observance | Color |
|---|---|
| Sundays and solemnities | <span style="display:inline-block;width:16px;height:16px;background-color:#BE1E2D;border:1px solid #666;vertical-align:middle;">&nbsp;</span> `#BE1E2D` |
| Feasts, including `feastOverride` labels | <span style="display:inline-block;width:16px;height:16px;background-color:#0054A6;border:1px solid #666;vertical-align:middle;">&nbsp;</span> `#0054A6` |
| Memorials | <span style="display:inline-block;width:16px;height:16px;background-color:#000000;border:1px solid #666;vertical-align:middle;">&nbsp;</span> `#000000` |
| Lent Sundays | <span style="display:inline-block;width:16px;height:16px;background-color:#7F3F98;border:1px solid #666;vertical-align:middle;">&nbsp;</span> `#7F3F98` |

### Liturgical exceptions

- If the Immaculate Conception (December 8) falls on an Advent Sunday, it is observed on the preceding Saturday.
- Saint Joseph and the Annunciation are transferred to the following Monday when impeded by a protected Sunday. If either falls from Palm Sunday through the Easter octave, it is observed on the Monday after the octave.
- The Annunciation is fixed on March 25; its observance may be transferred when impeded.
- The Dedication of the Lateran Basilica is assigned `feastOverride`, so it can be displayed with an Ordinary Time Sunday. The Conversion of Saint Paul is a regular `feast` and does not replace the Sunday observance.
- Transfers and precedence should be applied only by the explicit rules above and the assigned liturgical priority.

## Tiếng Việt

Ứng dụng lịch năm chạy trên trình duyệt dành cho Dòng Linh Mục Đức Mẹ Vô Nhiễm (MIC — Marian Fathers of the Immaculate Conception). Lịch kết hợp ngày Dương lịch, ngày Âm lịch Việt Nam và các cử hành Phụng vụ Công giáo, trình bày đủ 12 tháng theo bố cục thuận tiện để in.

### Cấu trúc dự án

```text
.
├── index.html
├── css/
│   ├── font.css
│   └── index.css
├── font/
│   └── font-title/
├── html/
│   ├── catholic-calendar.html
│   └── liturgicalCalendar.html
├── image/
├── js/
│   ├── const.js
│   ├── functions.js
│   ├── generateCalendar.js
│   ├── generateLiturgicalCalendar.js
│   ├── lunar.js
│   └── renderLiturgicalCalendar.js
├── base64fonts/
└── tests/
    └── generateLiturgicalCalendar.test.js
```

### Chức năng chính

- **`index.html`** là trang lịch chính; nhận năm cần xem và hiển thị lịch 12 tháng.
- **`js/generateCalendar.js`** dựng từng tháng, ngày lịch, nhãn Phụng vụ và kiểu hiển thị đặc biệt.
- **`js/generateLiturgicalCalendar.js`** tính ngày Phục Sinh và tạo lịch Phụng vụ, gồm các mùa và lễ di động.
- **`js/lunar.js`** chuyển đổi ngày Dương lịch sang ngày Âm lịch Việt Nam.
- **`js/const.js`** lưu dữ liệu thứ, cấp ưu tiên Phụng vụ và nhân đức Đức Mẹ dùng chung.
- **`js/functions.js`** cung cấp các hàm hỗ trợ ngày tháng và tên tháng.
- **`html/liturgicalCalendar.html`** cùng **`js/renderLiturgicalCalendar.js`** tạo trang tra cứu lịch Phụng vụ riêng.
- **`html/catholic-calendar.html`** là bản thử nghiệm độc lập, không phải trang chính.
- **`css/`**, **`font/`**, **`base64fonts/`** và **`image/`** chứa kiểu hiển thị và tài nguyên hình ảnh, phông chữ.

### Quy tắc chung

- Lịch chính được xây dựng bằng HTML, CSS và JavaScript thuần; trang bắt đầu là `index.html`.
- Năm lịch được hỗ trợ từ **1583 đến 4098**.
- Ngày Âm lịch dùng múi giờ Việt Nam **GMT+7**. Mùng 1 tháng Giêng Âm lịch mang nhãn **Tết Nguyên Đán**; tháng nhuận được ghi **Nhuận**.
- Lịch Phụng vụ được tạo theo năm Phục Sinh; các mùa và lễ di động được tính theo ngày Phục Sinh.
- Khi các cử hành trùng nhau, áp dụng cấp ưu tiên Phụng vụ:

  | Cấp ưu tiên | Giá trị | Ý nghĩa chung |
  |---|---:|---|
  | `solemnityOverride` | 4 | Lễ trọng thay thế cử hành Chúa nhật |
  | `solemnity` | 3 | Lễ trọng |
  | `feastOverride` | 2 | Lễ kính có ưu tiên hơn Chúa nhật trong trường hợp được quy định |
  | `sunday` | 0 | Cử hành Chúa nhật |
  | `feast` | -1 | Lễ kính; không thay thế Chúa nhật |
  | `memorialOverride` | -2 | Lễ nhớ có ưu tiên hơn lễ nhớ thường |
  | `memorial` | -3 | Lễ nhớ |

- Tên Chúa nhật và nhãn lễ có thể cùng hiển thị khi cấp ưu tiên cho phép. Lễ kính thông thường không thay thế Chúa nhật.
- Các Chúa nhật Mùa Chay giữ màu tím.

#### Chú giải màu Phụng vụ

| Cử hành | Màu |
|---|---|
| Chúa nhật và lễ trọng | <span style="display:inline-block;width:16px;height:16px;background-color:#BE1E2D;border:1px solid #666;vertical-align:middle;">&nbsp;</span> `#BE1E2D` |
| Lễ kính, gồm cả nhãn `feastOverride` | <span style="display:inline-block;width:16px;height:16px;background-color:#0054A6;border:1px solid #666;vertical-align:middle;">&nbsp;</span> `#0054A6` |
| Lễ nhớ | <span style="display:inline-block;width:16px;height:16px;background-color:#000000;border:1px solid #666;vertical-align:middle;">&nbsp;</span> `#000000` |
| Chúa nhật Mùa Chay | <span style="display:inline-block;width:16px;height:16px;background-color:#7F3F98;border:1px solid #666;vertical-align:middle;">&nbsp;</span> `#7F3F98` |

### Các ngoại lệ Phụng vụ

- Nếu lễ Đức Mẹ Vô Nhiễm Nguyên Tội (ngày 8/12) trùng Chúa nhật Mùa Vọng, lễ được cử hành vào thứ Bảy trước đó.
- Lễ Thánh Giuse và lễ Truyền Tin được chuyển sang thứ Hai kế tiếp nếu bị cản trở bởi Chúa nhật được bảo vệ. Nếu một trong hai lễ rơi từ Chúa nhật Lễ Lá đến hết Bát Nhật Phục Sinh, lễ được cử hành vào thứ Hai sau Bát Nhật.
- Lễ Truyền Tin được ấn định vào ngày 25/3; ngày cử hành có thể được chuyển khi bị cản trở.
- Lễ Cung hiến Thánh đường Latêranô được xếp cấp `feastOverride`, nên có thể hiển thị cùng Chúa nhật Mùa Thường Niên. Lễ Thánh Phaolô trở lại là `feast` thông thường, không thay thế cử hành Chúa nhật.
- Chỉ áp dụng việc chuyển lễ và ưu tiên theo các quy tắc nêu trên cùng cấp Phụng vụ đã gán cho từng lễ.
