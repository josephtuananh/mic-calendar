const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const context = vm.createContext({});
const projectRoot = path.resolve(__dirname, "..");

for (const file of ["const.js", "generateLiturgicalCalendar.js"]) {
  const source = fs.readFileSync(
    path.join(projectRoot, "js", file),
    "utf8"
  );
  vm.runInContext(source, context);
}

function buildYear(year) {
  return vm.runInContext(
    `buildLiturgicalYearForEasterYear(${year})`,
    context
  );
}

function findDay(calendar, year, month, day) {
  return calendar.items.find(
    (item) =>
      item.y === year && item.m === month && item.d === day
  );
}

class MockElement {
  constructor(tagName) {
    this.tagName = tagName;
    this.children = [];
    this.classes = new Set();
    this.classList = {
      add: (...names) => names.forEach((name) => this.classes.add(name)),
    };
  }

  set className(value) {
    this.classes = new Set(value.split(/\s+/).filter(Boolean));
  }

  appendChild(child) {
    if (child.tagName === "#fragment") this.children.push(...child.children);
    else this.children.push(child);
    return child;
  }

  append(...children) {
    children.forEach((child) => this.appendChild(child));
  }

  replaceChildren(...children) {
    this.children = [];
    this.append(...children);
  }

  addEventListener() {}

  querySelector(selector) {
    const classes = selector.split(".").filter(Boolean);
    if (classes.every((name) => this.classes.has(name))) return this;

    for (const child of this.children) {
      const match = child.querySelector && child.querySelector(selector);
      if (match) return match;
    }

    return null;
  }

  set textContent(value) {
    this.text = String(value);
    this.children = [];
  }

  get textContent() {
    return (
      (this.text || "") +
      this.children.map((child) => child.textContent || "").join("")
    );
  }

  set innerText(value) {
    this.textContent = value;
  }

  get innerText() {
    return this.textContent;
  }
}

function renderCalendarDay(year, month, day) {
  const elements = {
    "all-calendars": new MockElement("main"),
    yearForm: new MockElement("form"),
    yearInput: new MockElement("input"),
    yearError: new MockElement("p"),
  };
  const document = {
    getElementById: (id) => elements[id],
    createElement: (tagName) => new MockElement(tagName),
    createDocumentFragment: () => new MockElement("#fragment"),
  };
  const renderContext = vm.createContext({ document });
  const scripts = [
    "const.js",
    "functions.js",
    "lunar.js",
    "generateLiturgicalCalendar.js",
    "generateCalendar.js",
  ];

  for (const file of scripts) {
    const source = fs.readFileSync(
      path.join(projectRoot, "js", file),
      "utf8"
    );
    vm.runInContext(source, renderContext);
  }

  vm.runInContext(`generateCalendars(${year})`, renderContext);
  const calendar = elements["all-calendars"].children[month - 1];
  const table = calendar.children.find((child) => child.tagName === "table");
  const tbody = table.children.find((child) => child.tagName === "tbody");
  const cells = tbody.children.flatMap((row) => row.children);
  const cell = cells.find((candidate) =>
    candidate.children.some(
      (child) =>
        child.classes.has("solar-day") &&
        child.textContent === String(day)
    )
  );
  const feastText = cell.children.find(
    (child) =>
      child.classes.has("sundayOrFeast") ||
      child.children.some((label) => label.classes.has("feast"))
  );

  return {
    text: feastText.textContent,
    classes: Array.from(feastText.classes),
    childClasses: feastText.children.map((child) =>
      Array.from(child.classes)
    ),
  };
}

test("moves Immaculate Conception to Saturday before Advent Sunday", () => {
  const calendar = buildYear(2025);
  const transferred = findDay(calendar, 2024, 12, 7);
  const adventSunday = findDay(calendar, 2024, 12, 8);

  assert.equal(transferred.prority, 3);
  assert.match(transferred.sundayName, /Đức Mẹ Vô Nhiễm/);
  assert.doesNotMatch(transferred.sundayName, /Thánh Ambrosiô/);
  assert.equal(adventSunday.prority, 0);
  assert.match(adventSunday.sundayName, /CN II Mùa Vọng/);
  assert.doesNotMatch(adventSunday.sundayName, /Vô Nhiễm/);
});

test("transfers Annunciation in Holy Week until after the Easter octave", () => {
  const calendar = buildYear(2027);
  const holyThursday = findDay(calendar, 2027, 3, 25);
  const transferred = findDay(calendar, 2027, 4, 5);

  assert.equal(holyThursday.prority, 2);
  assert.match(holyThursday.sundayName, /Thứ Năm Tuần Thánh/);
  assert.doesNotMatch(holyThursday.sundayName, /Truyền Tin/);
  assert.equal(transferred.prority, 3);
  assert.equal(transferred.label, "Truyền Tin");
});

test("transfers Saint Joseph when March 19 falls on a Lenten Sunday", () => {
  const calendar = buildYear(2028);
  const lentSunday = findDay(calendar, 2028, 3, 19);
  const transferred = findDay(calendar, 2028, 3, 20);

  assert.equal(lentSunday.prority, 2);
  assert.match(lentSunday.sundayName, /CN III Mùa Chay/);
  assert.doesNotMatch(lentSunday.sundayName, /Thánh Giuse/);
  assert.equal(transferred.prority, 3);
  assert.match(transferred.sundayName, /Thánh Giuse/);
});

test("keeps Annunciation on March 25 when it is not impeded", () => {
  const calendar = buildYear(2026);
  const annunciation = findDay(calendar, 2026, 3, 25);

  assert.equal(annunciation.prority, 3);
  assert.equal(annunciation.label, "Truyền Tin");
});

test("keeps the Sunday name separate from its solemnity label", () => {
  const calendar = buildYear(2023);
  const maryMotherOfGod = findDay(calendar, 2023, 1, 1);

  assert.equal(maryMotherOfGod.sundayName, "CN II Mùa Giáng Sinh");
  assert.equal(maryMotherOfGod.label, "Đức Maria Mẹ Thiên Chúa");
});

test("loads feast priorities before the liturgical engine on the detail page", () => {
  const html = fs.readFileSync(
    path.join(projectRoot, "html", "liturgicalCalendar.html"),
    "utf8"
  );
  const scripts = Array.from(
    html.matchAll(/<script src="([^"]+)"><\/script>/g),
    (match) => match[1]
  );
  const prioritiesIndex = scripts.indexOf("../js/const.js");
  const calendarIndex = scripts.indexOf(
    "../js/generateLiturgicalCalendar.js"
  );
  const rendererIndex = scripts.indexOf("../js/renderLiturgicalCalendar.js");

  assert.ok(prioritiesIndex >= 0);
  assert.ok(prioritiesIndex < calendarIndex);
  assert.ok(calendarIndex < rendererIndex);
});

test("keeps the Ordinary Time Sunday name and adds the Lateran feast", () => {
  const calendar = buildYear(2025);
  const sunday = findDay(calendar, 2025, 11, 9);

  assert.equal(sunday.prority, 2);
  assert.match(
    sunday.sundayName,
    /^CN .+ Mùa TN\nCung hiến thánh đường Latêranô$/
  );
  assert.equal(sunday.label, "Cung hiến thánh đường Latêranô");
});

test("does not let a feast replace an Advent Sunday", () => {
  const calendar = buildYear(2026);
  const adventSunday = findDay(calendar, 2025, 11, 30);

  assert.equal(adventSunday.prority, 0);
  assert.match(adventSunday.sundayName, /^CN I Mùa Vọng$/);
  assert.equal(adventSunday.label, "");
});

test("does not celebrate Saint Paul's feast over an Ordinary Time Sunday", () => {
  const calendar = buildYear(2026);
  const sunday = findDay(calendar, 2026, 1, 25);

  assert.equal(sunday.prority, 0);
  assert.equal(sunday.sundayName, "CN III Mùa TN");
  assert.equal(sunday.label, "");
});

test("renders Sunday and Lateran feast separately, without duplicating weekday feast", () => {
  const sundayText = renderCalendarDay(2025, 11, 9);
  const weekdayText = renderCalendarDay(2026, 11, 9);
  const saintPaulSundayText = renderCalendarDay(2026, 1, 25);

  assert.match(sundayText.text, /CN XXXII Mùa TN/);
  assert.equal(
    (sundayText.text.match(/Cung hiến thánh đường Latêranô/g) || []).length,
    1
  );
  assert.ok(sundayText.classes.includes("sundayOrFeast"));
  assert.ok(
    sundayText.childClasses.some((classes) => classes.includes("feast"))
  );
  assert.equal(
    (weekdayText.text.match(/Cung hiến thánh đường Latêranô/g) || []).length,
    1
  );
  assert.match(saintPaulSundayText.text, /CN III Mùa TN/);
  assert.doesNotMatch(saintPaulSundayText.text, /Thánh Phaolô Tông Đồ trở lại/);
});

test("keeps Lenten Sunday text and feast label purple", () => {
  const lentSundayTexts = [1, 8, 15, 22].map((day) =>
    renderCalendarDay(2026, 3, day)
  );
  const sundayNames = [
    "CN II Mùa Chay",
    "CN III Mùa Chay",
    "CN IV Mùa Chay",
    "CN V Mùa Chay",
  ];

  lentSundayTexts.forEach((lentSunday, index) => {
    const sundayName = sundayNames[index];
    assert.equal(
      (lentSunday.text.match(new RegExp(sundayName, "g")) || []).length,
      1
    );
    assert.ok(lentSunday.classes.includes("ash"));
    assert.equal(
      lentSunday.childClasses.some((classes) => classes.includes("feast")),
      false
    );
  });
});
