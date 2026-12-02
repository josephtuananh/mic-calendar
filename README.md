# MIC Congregation Calendar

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
| `memorialOverride` | Memorial that replaces an existing observance |
| `memorial` | Memorial |
| `sunday` | Sunday or ordinary liturgical observance |

Because priorities determine both text and CSS classes, verify the generated month view after changing feast logic.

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
