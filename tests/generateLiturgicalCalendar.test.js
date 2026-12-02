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
