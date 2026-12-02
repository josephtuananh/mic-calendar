function generateCalendars(year) {
  const container = document.getElementById("all-calendars");

  const built = buildLiturgicalYearForEasterYear(year);
  const nextLiturgicalYear = buildLiturgicalYearForEasterYear(year + 1);
  const liturgicalCalendar = [...built.items, ...nextLiturgicalYear.items];

  function findByDay(day) {
    const result = liturgicalCalendar.find(
      (item) => item.y === day.y && item.m === day.m && item.d === day.d
    );

    if (result) {
      return {
        name: result.sundayName,
        prority: result.prority,
        label: result.label,
      };
    }
    return null;
  }

  let indexVir = 0;
  const calendars = document.createDocumentFragment();

  for (let month = 0; month < 12; month++) {
    const cal = document.createElement("div");
    cal.className = "calendar";

    const header = document.createElement("div");
    header.className = "calendar-header";
    // year
    const headerYear = document.createElement("div");
    headerYear.className = "calendar-header-year";
    headerYear.textContent = year;
    // logo
    const logoWrapper = document.createElement("div");
    logoWrapper.className = "calendar-logo-wrapper";
    const logo = document.createElement("img");
    logo.src =
      "https://upload.wikimedia.org/wikipedia/commons/b/b4/MIC_COA_2009.png";
    logo.alt = "Logo";
    logo.className = "calendar-logo";
    logoWrapper.appendChild(logo);
    // month
    const headerMonth = document.createElement("div");
    headerMonth.className = "calendar-header-month";
    const headerMonthL1 = document.createElement("div");
    const headerMonthL2 = document.createElement("div");
    headerMonthL1.textContent = `${convertMonthToEnglish(month + 1)}`;
    headerMonthL2.textContent = `${convertMonthToText(month + 1)}`;

    headerMonth.appendChild(headerMonthL1);
    headerMonth.appendChild(headerMonthL2);

    header.appendChild(document.createElement("div")); // spacer
    header.appendChild(headerYear);
    header.appendChild(logoWrapper);
    header.appendChild(headerMonth);

    cal.appendChild(header);

    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    days.forEach((d) => {
      const th = document.createElement("th");

      // Tiếng Việt
      const line1 = document.createElement("div");
      line1.textContent = daysVie[days.indexOf(d)];

      // English
      const line2 = document.createElement("div");

      line2.textContent = d;

      th.appendChild(line1);
      th.appendChild(line2);
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    let firstDay = new Date(year, month, 1).getDay() + 1;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let day = 1;
    let row = document.createElement("tr");

    // Ô trống trước ngày 1
    let emptyStart = firstDay - 1;
    let currentCol = 0;
    if (emptyStart > 0) {
      const td = document.createElement("td");
      td.className = "empty-cell start";
      td.colSpan = emptyStart;
      row.appendChild(td);
      currentCol += emptyStart;
    }

    while (day <= daysInMonth) {
      if (currentCol === 7) {
        tbody.appendChild(row);
        row = document.createElement("tr");
        currentCol = 0; // Reset cột
      }
      const lunar = convertSolar2Lunar(day, month + 1, year, 7);

      const cell = document.createElement("td");
      // Ngày dương (số to giữa)
      const solarDiv = document.createElement("div");
      solarDiv.classList.add("solar-day");
      solarDiv.textContent = day;

      // Ngày âm (số nhỏ góc trên phải)
      const lunarDiv = document.createElement("div");
      lunarDiv.classList.add("lunar-day");
      if (lunar[0] === 1) {
        if (lunar[3] === 1) {
          lunarDiv.textContent = lunar[0] + "/" + lunar[1] + " Nhuận"; // Tháng âm
        } else {
          lunarDiv.textContent = lunar[0] + "/" + lunar[1]; // Tháng âm
        }
      } else {
        lunarDiv.textContent = lunar[0]; // Ngày âm
      }

      // Tìm lễ phụng vụ trong ngày
      let sundayOrFeast = document.createElement("div");
      let feastNotOveride = document.createElement("div");
      let appendFeastLabel = true;
      let feastInfo = findByDay({ y: year, m: month + 1, d: day });

      if (feastInfo) {
        // Luôn hiển thị tên Chúa nhật nếu có
        if (
          feastInfo.name &&
          /^CN(?:\s|$)/.test(feastInfo.name.toString())
        ) {
          sundayOrFeast.classList.add("sundayOrFeast");
          if (feastInfo.name.toString().includes("Mùa Chay")) {
            sundayOrFeast.classList.add("ash");
          }
          sundayOrFeast.innerText = feastInfo.name;
        }

        // Gán class và label lễ theo priority
        switch (feastInfo.prority) {
          case prorityFeasts.solemnityOverride:
            sundayOrFeast.classList.add("solemnity");
            sundayOrFeast.innerText = feastInfo.label;
            break;

          case prorityFeasts.solemnity:
            cell.classList.add("solemnity");
            if (/^CN(?:\s|$)/.test(feastInfo.name.toString())) {
              feastNotOveride.classList.add("solemnity");
              feastNotOveride.innerText = feastInfo.label;
            } else {
              sundayOrFeast.classList.add("solemnity");
              sundayOrFeast.innerText = feastInfo.label;
              appendFeastLabel = false;
            }
            break;

          case prorityFeasts.feastOverride:
            if (
              feastInfo.name === feastInfo.label &&
              /^CN(?:\s|$)/.test(feastInfo.name.toString())
            ) {
              appendFeastLabel = false;
            } else if (/^CN(?:\s|$)/.test(feastInfo.name.toString())) {
              const feastName = feastInfo.name.toString();
              const feastLabel = feastInfo.label.toString();
              const feastSuffix = `\n${feastLabel}`;

              sundayOrFeast.innerText = feastName.endsWith(feastSuffix)
                ? feastName.slice(0, -feastSuffix.length)
                : feastName;
              feastNotOveride.classList.add("feast");
              feastNotOveride.innerText = feastLabel;
            } else if (
              !feastInfo.name.toString().includes("Mùa Chay") &&
              !feastInfo.name.toString().includes("Tro") &&
              !feastInfo.name.toString().includes("Tuần Thánh")
            ) {
              sundayOrFeast.classList.add("sundayOrFeast");
              sundayOrFeast.innerText = feastInfo.name;
            } else {
              feastNotOveride.classList.add("feast");
              feastNotOveride.innerText = feastInfo.label;
            }
            if (feastInfo.name.toString().includes("Tro")) {
              cell.classList.add("ashWednesday");
            }
            if (feastInfo.name.toString().includes("Tuần Thánh")) {
              cell.classList.add("ash");
            }
            break;

          case prorityFeasts.feast:
            feastNotOveride.classList.add("feast");
            feastNotOveride.innerText = feastInfo.label;
            cell.classList.add("feast-1");
            break;

          case prorityFeasts.memorial:
          case prorityFeasts.memorialOverride:
            feastNotOveride.classList.add("memorial");
            feastNotOveride.innerText = feastInfo.label;
            break;
          case prorityFeasts.sunday:
            sundayOrFeast.classList.add("sundayOrFeast");
            sundayOrFeast.innerText = feastInfo.name || "chưa có";

            break;
        }
        if (
          feastInfo.name.toString().includes("Lễ Phục Sinh") ||
          feastInfo.name.toString().includes("Thứ Bảy Tuần Thánh") ||
          feastInfo.name.toString().includes("Thứ Năm Tuần Thánh") ||
          feastInfo.name.toString().includes("Thứ Sáu Tuần Thánh") ||
          feastInfo.name.toString().includes("Chúa Giáng Sinh")
        ) {
          cell.classList.add("espicialSunday");
        }

        if (feastInfo.label.toString().includes("Tro")) {
          cell.classList.add("ash");
        }
        if (
          feastInfo.name.toString().includes("Vô Nhiễm Nguyên Tội") ||
          feastInfo.name.toString().includes("Stanislaô Papczynski")
        ) {
          cell.classList.add("verySolemnity");
        }

        // Chỉ append khi có label lễ
        if (feastInfo.label && appendFeastLabel) {
          sundayOrFeast.appendChild(feastNotOveride);
        }
      } else {
        sundayOrFeast.append(document.createElement('br'));
        sundayOrFeast.classList.add('sundayOrFeast');
      }
      // Đánh dấu ngày đầu năm âm lịch.
      if (lunar[1] === 1 && lunar[0] === 1) {
        sundayOrFeast.classList.add("sundayOrFeast");
        sundayOrFeast.textContent = `Tết Nguyên Đán`;
      }
      cell.appendChild(solarDiv);
      cell.appendChild(lunarDiv);

      // Đánh dấu ngày cuối tuần để tô màu đặc biệt
      if (currentCol === 0) cell.classList.add("sunday"); // Chủ nhật (cột đầu tiên)
      if (currentCol === 6) cell.classList.add("saturday"); // Thứ bảy (cột cuối cùng)

      cell.appendChild(sundayOrFeast);

      row.appendChild(cell);
      currentCol++;
      day++;
    }

    // Ô trống còn lại
    let emptyEnd = 7 - row.children.length;
    if (emptyEnd > 0) {
      const td = document.createElement("td");
      td.className = "empty-cell end";
      td.colSpan = emptyEnd;
      row.appendChild(td);
    }

    // Thêm nhân đức Đức Mẹ
    let addText = "";
    let startCell = tbody.querySelector(".empty-cell.start");
    let endCell = row.querySelector(".empty-cell.end");

    // xác định nội dung cố định cho tháng 11/12
    let fixedText = "";
    if (month === 10) fixedText = `<div class="virtuesRev">LẠY CHÚA, XIN CHO CÁC LINH HỒN ĐƯỢC NGHỈ YÊN MUÔN ĐỜI</div><div class="virtuesRes">VÀ CHO ÁNH SÁNG NGÀN THU CHIẾU SOI TRÊN CÁC LINH HỒN ẤY!</div>`; // tháng 11
    else if (month === 11) fixedText = `<div class="virtuesRev">LẠY ĐẤNG VÔ NHIỄM NGUYÊN TỘI</div><div class="virtuesRes virtuesRes-12">XIN MANG ƠN CỨU ĐỘ VÀ SỰ CHỞ CHE CHO CHÚNG CON</div>`; // tháng 12

    // **Số lượng nhân đức trong mảng virtues**
    const virtuesLen = Object.keys(virtues).length;

    if (emptyStart >= 3 || emptyEnd >= 3) {
      // **Trường hợp cả hai > 3: luôn thêm cho cả hai ô**
      if (emptyStart > 3 && emptyEnd > 3) {
        if (fixedText) {
          if (startCell) startCell.innerHTML = `<div>${fixedText}</div>`;
          if (endCell) endCell.innerHTML = `<div>${fixedText}</div>`;
          // **fixedText không làm thay đổi indexVir**
        } else {
          // **lấy hai nhân đức khác nhau (quay vòng nếu cần)**
          const v1 = virtues[indexVir % virtuesLen];
          const v2 = virtues[(indexVir + 1) % virtuesLen];
          if (startCell)
            startCell.innerHTML = `<div class="virtuesRev">${v1}</div><div class="virtuesRes">CẦU CHO CHÚNG CON</div>`;
          if (endCell)
            endCell.innerHTML = `<div class="virtuesRev">${v2}</div><div class="virtuesRes">CẦU CHO CHÚNG CON</div>`;
          // **tăng indexVir 2 bước và quay vòng**
          indexVir = (indexVir + 2) % virtuesLen;
        }
      } else {
        // **Chỉ một ô thỏa (thực hiện giống logic trước nhưng quay vòng khi cần)**
        if (emptyStart >= 3 && emptyStart > emptyEnd) {
          if (startCell) {
            addText = fixedText
              ? `<div class="virtuesRev">${fixedText}</div>`
              : `<div class="virtuesRev">${
                  virtues[indexVir % virtuesLen]
                }</div><div class="virtuesRes">CẦU CHO CHÚNG CON</div>`;
            startCell.innerHTML = addText;
            if (!fixedText) indexVir = (indexVir + 1) % virtuesLen;
          }
        }

        if (emptyEnd >= 3 && emptyEnd > emptyStart) {
          if (endCell) {
            addText = fixedText
              ? `${fixedText}`
              : `<div class="virtuesRev">${
                  virtues[indexVir % virtuesLen]
                }</div><div class="virtuesRes">CẦU CHO CHÚNG CON</div>`;
            endCell.innerHTML = addText;
            if (!fixedText) indexVir = (indexVir + 1) % virtuesLen;
          }
        }
      }
    }

    tbody.appendChild(row);

    table.appendChild(tbody);
    cal.appendChild(table);
    calendars.appendChild(cal);
  }

  container.replaceChildren(calendars);
}

const yearInput = document.getElementById("yearInput");
const yearForm = document.getElementById("yearForm");
const yearError = document.getElementById("yearError");

yearForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const year = Number(yearInput.value);

  if (!Number.isInteger(year) || year < 1583 || year > 4098) {
    yearError.textContent = "Vui lòng nhập năm từ 1583 đến 4098.";
    yearInput.focus();
    return;
  }

  yearError.textContent = "";
  generateCalendars(year);
});

const initialYear = Math.min(4098, Math.max(1583, new Date().getFullYear()));
yearInput.value = String(initialYear);
generateCalendars(initialYear);
