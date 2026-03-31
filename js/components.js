/* ═══════════════════════════════════════════
   ANSOS COMPONENTS — Reusable UI Building Blocks
   ═══════════════════════════════════════════ */

const ANSOS = (function () {

  /* ──────────────────────────────────────────
     AUTH STATE
  ────────────────────────────────────────── */
  let _isLoggedIn = false;

  function isLoggedIn() { return _isLoggedIn; }

  function login(username, password) {
    if (
      username === ANSOS_DATA.user.username &&
      password === ANSOS_DATA.user.password
    ) {
      _isLoggedIn = true;
      return true;
    }
    return false;
  }

  function logout() {
    _isLoggedIn = false;
    showPage('signin');
    renderHeaderFooter();
  }

  /* ──────────────────────────────────────────
     HEADER COMPONENT
  ────────────────────────────────────────── */
  function renderHeader() {
    const u = ANSOS_DATA.user;
    const userHtml = _isLoggedIn
      ? `<div class="user-area">
           <div class="welcome-name">Welcome, ${u.name} ${u.role} ${u.code}</div>
           <div class="user-links">
             <a href="#" id="link-myprofile">My Profile</a>
             <a href="#" id="link-signout">Sign Out</a>
           </div>
         </div>`
      : '';

    return `
      <div class="ansos-header">
        <div class="logo-area">
          <div class="logo-text">
            <img src="assets/ansos.png"/>
          </div>
          <div class="logo-divider"></div>
          <div class="scheduler-title">Web Scheduler</div>
        </div>
        ${userHtml}
      </div>
    `;
  }

  /* ──────────────────────────────────────────
     NAV BAR COMPONENT
  ────────────────────────────────────────── */
  function renderNav(activePage) {
    if (!_isLoggedIn) return '';

    const today = new Date();
    const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const dateStr = `${dayNames[today.getDay()]}, ${today.getDate()} ${monthNames[today.getMonth()]}, ${today.getFullYear()}`;

    let menuHtml = '';
    ANSOS_DATA.menu.forEach(item => {
      const isActive = activePage === item.page ? 'active' : '';
      let submenuHtml = '';
      if (item.submenu && item.submenu.length) {
        submenuHtml = `<ul class="submenu">
          ${item.submenu.map(sub =>
            `<li><a href="#" data-page="${sub.page}">${sub.label}</a></li>`
          ).join('')}
        </ul>`;
      }
      menuHtml += `
        <li class="${isActive}">
          <a href="#" data-page="${item.page}">${item.label}</a>
          ${submenuHtml}
        </li>`;
    });

    return `
      <nav class="ansos-nav">
        <ul class="nav-menu">${menuHtml}</ul>
        <div class="nav-date">${dateStr}</div>
      </nav>
    `;
  }

  /* ──────────────────────────────────────────
     FOOTER COMPONENT
  ────────────────────────────────────────── */
  function renderFooter() {
    return `
      <footer class="ansos-footer">
        <span>&copy; 2026 HealthStream and/or one of its subsidiaries. All Rights Reserved.</span>
        <a href="#">Legal Notice</a>
      </footer>
    `;
  }

  /* ──────────────────────────────────────────
     CALENDAR ENGINE
  ────────────────────────────────────────── */
  const MONTH_NAMES = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];
  const DAY_NAMES = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

  function buildCalendar(year, month, options = {}) {
    /*
      options:
        showPrintable  : bool  — show "Printable View" link
        showStars      : bool  — show clickable star icons for available shifts
        showIcons      : bool  — show clock/orange icons for requests
        titleOverride  : str   — replaces "Printable View" area with custom HTML
        leftHintHtml   : str   — above the month nav, left side hint text
    */
    const key = `${year}-${month}`;
    const shifts = ANSOS_DATA.shifts[key] || [];

    // Build shift lookup by day
    const shiftByDay = {};
    shifts.forEach(s => {
      if (!shiftByDay[s.day]) shiftByDay[s.day] = [];
      shiftByDay[s.day].push(s);
    });

    // Star days for available shifts
    const starDays = (options.showStars && ANSOS_DATA.availableStarDays[key]) || [];
    // Icon days for requests
    const iconDays = (options.showIcons && ANSOS_DATA.requestIconDays[key]) || [];

    // Calendar math
    const firstDay = new Date(year, month - 1, 1).getDay();
    const daysInMonth = new Date(year, month, 0).getDate();
    const today = new Date();
    const isCurrentMonth = today.getFullYear() === year && today.getMonth() + 1 === month;
    const todayDate = isCurrentMonth ? today.getDate() : -1;

    // Month label
    const monthLabel = `${MONTH_NAMES[month - 1]} ${year}`;

    // Printable / title area
    let topRight = '';
    if (options.showPrintable) {
      topRight = `<a href="#" class="printable-link">Printable View</a>`;
    }
    if (options.titleOverride) {
      topRight = options.titleOverride;
    }

    // Hint above nav
    const hintHtml = options.leftHintHtml
      ? `<div class="avail-hint mb-1">${options.leftHintHtml}</div>` : '';

    // Build weeks
    let cells = [];
    // Leading empty cells
    for (let i = 0; i < firstDay; i++) cells.push({ empty: true });
    for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d });
    // Trailing empty
    while (cells.length % 7 !== 0) cells.push({ empty: true });

    let rows = '';
    for (let r = 0; r < cells.length; r += 7) {
      let rowCells = '';
      for (let c = 0; c < 7; c++) {
        const cell = cells[r + c];
        if (cell.empty) {
          rowCells += `<td class="other-month"><span class="day-num" style="background:#eee;"></span></td>`;
        } else {
          const d = cell.day;
          const isToday = d === todayDate;
          const dayShifts = shiftByDay[d] || [];
          const hasStar  = starDays.includes(d);
          const hasIcons = iconDays.includes(d);

          // Day number row with optional icons
          let dayNumExtras = '';
          if (hasStar)  dayNumExtras += `<span class="day-icons"><i class="fa fa-star icon-star" title="Request shift"></i></span>`;
          if (hasIcons) dayNumExtras += `<span class="day-icons"><i class="fa fa-clock icon-clock" title="Work request"></i> <i class="fa fa-circle icon-orange" title="Time off request"></i></span>`;

          // Shift entries
          let shiftHtml = '';
          dayShifts.forEach((s, idx) => {
            const helpIcon = s.help ? ` <i class="fa fa-question-circle" style="color:#1565c0;font-size:10px;"></i>` : '';
            shiftHtml += `<a href="#" class="shift-entry ${s.type}" data-shift-idx="${idx}" data-shift-day="${d}" data-shift-key="${key}">${s.label}${helpIcon}</a>`;
          });

          rowCells += `
            <td class="${isToday ? 'today' : ''}">
              <span class="day-num">${dayNumExtras}${d}</span>
              ${shiftHtml}
            </td>`;
        }
      }
      rows += `<tr>${rowCells}</tr>`;
    }

    return `
      <div class="cal-controls">
        ${topRight}
        ${hintHtml}
        <div class="month-nav">
          <button class="nav-btn" id="cal-prev" title="Previous Month">
            <img src="assets/Backward24.png"/>
          </button>
          <div class="month-box">
            <div class="month-label">
                ${monthLabel}
            </div>
            <i class="cal-icon" id="calendarIcon"><img src="assets/calendar.png"/></i>
            <input type="hidden" id="monthPicker">
          </div>
          <button class="nav-btn" id="cal-next" title="Next Month">
            <img src="assets/Forward24.png"/>
          </button>
        </div>
        <a href="#" class="goto-link" id="cal-goto-current">Go to Current Month</a>
      </div>
      <div class="cal-wrap">
        <table class="cal-table">
          <thead>
            <tr>
              ${DAY_NAMES.map((d,i) => `<th class="${(i===0||i===6)?'weekend':'weekday'}">${d}</th>`).join('')}
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  /* ──────────────────────────────────────────
     WORKSHIFT DETAIL MODAL
  ────────────────────────────────────────── */
  function showWorkshiftModal(detail) {
    $('#modal-workshift-name').text(detail.workshift);
    $('#modal-ws-workshift').text(detail.workshift);
    $('#modal-ws-date').text(detail.date);
    $('#modal-ws-start').text(detail.start);
    $('#modal-ws-end').text(detail.end);
    $('#modal-ws-duration').text(detail.duration);
    $('#modal-ws-area').text(detail.area);
    $('#modal-ws-type').text(detail.workshiftType);
    $('#modal-ws-status').text(detail.status);
    const modal = new bootstrap.Modal(document.getElementById('workshiftModal'));
    modal.show();
  }

  /* ──────────────────────────────────────────
     PAGE ROUTER
  ────────────────────────────────────────── */
  let _currentPage = 'signin';
  let _calYear  = 2026;
  let _calMonth = 3;

  function showPage(page, activateNav) {
    _currentPage = page;
    if (page === 'signin') {
      renderHeaderFooter();
      renderSignin();
      return;
    }
    if (!_isLoggedIn) { showPage('signin'); return; }
    renderHeaderFooter(page);

    switch (page) {
      case 'calendar':         renderCalendarPage(); break;
      case 'available-shifts': renderAvailShiftsPage(); break;
      case 'requests':         renderRequestsPage(); break;
      case 'swap':             renderPlaceholderPage('Swap', 'exchange-alt'); break;
      case 'schedule':         renderSchedulePage(); break;
      case 'help':             renderPlaceholderPage('Help & Support', 'question-circle'); break;
      case 'notifications':    renderPlaceholderPage('Recent Notifications', 'bell'); break;
      default:                 renderCalendarPage();
    }
    bindNavEvents();
    bindCalendarEvents(page);
  }

  /* ──────────────────────────────────────────
     RENDER HEADER + FOOTER (wrapper)
  ────────────────────────────────────────── */
  function renderHeaderFooter(activePage) {
    $('#ansos-header-wrap').html(renderHeader() + renderNav(activePage || _currentPage));
    $('#ansos-footer-wrap').html(renderFooter());
    // bind sign out
    $('#link-signout').on('click', function(e){ e.preventDefault(); logout(); });
    $('#link-myprofile').on('click', function(e){ e.preventDefault(); alert('My Profile — coming soon'); });
  }

  /* ──────────────────────────────────────────
     SIGN IN PAGE
  ────────────────────────────────────────── */
  function renderSignin() {
    $('#ansos-main').html(`
      <div class="signin-page">
        <div class="signin-card">
          <h2>Welcome</h2>
          <div class="mb-3">
            <label class="form-label">Username</label>
            <input type="text" class="form-control" id="signin-username" value="aallen" autocomplete="username"/>
          </div>
          <div class="mb-3">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" id="signin-password" value="password123" autocomplete="current-password"/>
          </div>
          <div id="signin-error" class="text-danger mb-2" style="display:none;font-size:12px;">
            Invalid username or password.
          </div>
          <div class="d-flex justify-content-between align-items-center">
            <button class="btn-signin" id="btn-signin">Sign In</button>
            <a href="#" class="signin-help">Help</a>
          </div>
        </div>
      </div>
    `);

    $('#btn-signin').on('click', function() {
      const u = $('#signin-username').val().trim();
      const p = $('#signin-password').val();
      if (login(u, p)) {
        showPage('calendar');
      } else {
        $('#signin-error').show();
      }
    });
    $('#signin-password').on('keydown', function(e) {
      if (e.key === 'Enter') $('#btn-signin').click();
    });
  }

  /* ──────────────────────────────────────────
     CALENDAR PAGE
  ────────────────────────────────────────── */
  function renderCalendarPage() {
    const html = buildCalendar(_calYear, _calMonth, { showPrintable: true });
    $('#ansos-main').html(`<div class="page-content">${html}</div>`);
    bindShiftClicks();
  }

  /* ──────────────────────────────────────────
     AVAILABLE SHIFTS PAGE
  ────────────────────────────────────────── */
  function renderAvailShiftsPage() {
    const titleHtml = `
      <div style="position:absolute;right:24px;top:8px;text-align:right;">
        <div class="avail-title">Available Shifts</div>
        <div style="font-size:12px;color:#333;">For Area:
          <select class="avail-area-select">
            <option>AA Nsg Acut:6/W</option>
            <option>BB Nsg Acut:7/E</option>
            <option>CC ICU</option>
          </select>
        </div>
      </div>`;
    const hintHtml = `Click <i class="fa fa-star" style="color:var(--color-star);"></i> to request an available shift`;
    const html = buildCalendar(_calYear, _calMonth, {
      showStars: true,
      leftHintHtml: hintHtml,
      titleOverride: titleHtml
    });
    $('#ansos-main').html(`<div class="page-content">${html}</div>`);
    bindShiftClicks();
    $('.icon-star').on('click', function(e) {
      e.preventDefault();
      alert('Shift request submitted!');
    });
  }

  /* ──────────────────────────────────────────
     REQUESTS PAGE
  ────────────────────────────────────────── */
  function renderRequestsPage() {
    const titleHtml = `
      <div style="position:absolute;right:24px;top:8px;text-align:right;">
        <div class="requests-title">Work and Time Off Requests</div>
        <div style="font-size:11px;color:#555;margin-top:3px;">
          <span class="legend-dot" style="background:var(--color-clock);"></span> to request to work &nbsp;
          <span class="legend-dot" style="background:var(--color-orange-circle);"></span> to request time off
        </div>
      </div>`;
    const html = buildCalendar(_calYear, _calMonth, {
      showIcons: true,
      titleOverride: titleHtml
    });
    $('#ansos-main').html(`<div class="page-content">${html}</div>`);
    bindShiftClicks();
    $('.icon-clock').on('click', function(e){ e.preventDefault(); alert('Work request submitted!'); });
    $('.icon-orange').on('click', function(e){ e.preventDefault(); alert('Time off request submitted!'); });
  }

  /* ──────────────────────────────────────────
     SCHEDULE PAGE — My Schedule Grid
  ────────────────────────────────────────── */
  function renderSchedulePage() {
    const sg = ANSOS_DATA.scheduleGrid;
    const dh = sg.dateHeaders;   // 28 col headers
    const COLS = dh.length;      // 28
    const DOW  = ['S','M','T','W','T','F','S'];

    /* ── cell html helper ── */
    function cellHtml(cellData) {
      if (!cellData) return '';
      let inner = `<span class="${cellData.cls}">${cellData.letter}</span>`;
      if (cellData.tri)  inner += `<span class="tri-red"></span>`;
      if (cellData.dot)  inner += `<span class="dot-orange"></span>`;
      if (cellData.blue) inner += `<span class="dot-blue">?</span>`;
      return inner;
    }

    /* ── period options ── */
    const periodOpts = sg.periods.map((p, i) =>
      `<option ${i === sg.activePeriod ? 'selected' : ''}>${p.label}</option>`
    ).join('');

    /* ── DOW header row — NO label/name/sk cols in top grid ── */
    let dowRowTop = '';
    dh.forEach(h => {
      dowRowTop += `<th class="${h.weekend ? 'weekend-col' : ''}">${DOW[h.dow]}</th>`;
    });

    /* ── Date number header row — NO label/name/sk cols in top grid ── */
    let dateRowTop = '';
    dh.forEach(h => {
      dateRowTop += `<th class="${h.today ? 'today-col' : ''}">${h.date}</th>`;
    });

    /* ── My schedule row 1 ── */
    let myRow1 = '';
    for (let c = 0; c < COLS; c++) {
      myRow1 += `<td>${cellHtml(sg.mySchedule[c])}</td>`;
    }

    /* ── My schedule row 2 (sub-row) ── */
    let myRow2 = '';
    for (let c = 0; c < COLS; c++) {
      myRow2 += `<td>${cellHtml(sg.myScheduleRow2[c])}</td>`;
    }

    /* ── Extra empty rows to fill space like screenshot ── */
    let emptyRow = '';
    for (let c = 0; c < COLS; c++) emptyRow += `<td></td>`;

    /* ── DOW header for home-area table (with DCPOS/Name/Sk cols) ── */
    let dowRowStaff = `<th class="col-label" style="text-align:left;padding-left:4px;font-size:11px;">+ DCPOS</th>
                       <th class="col-name">Name</th>
                       <th class="col-sk">Sk</th>`;
    dh.forEach(h => {
      dowRowStaff += `<th class="${h.weekend ? 'weekend-col' : ''}">${DOW[h.dow]}</th>`;
    });

    /* ── Date number header for home-area table ── */
    let dateRowStaff = `<th class="col-label"></th><th class="col-name"></th><th class="col-sk"></th>`;
    dh.forEach(h => {
      dateRowStaff += `<th class="${h.today ? 'today-col' : ''}">${h.date}</th>`;
    });

    /* ── Staff rows ── */
    let staffRows = '';
    sg.staff.forEach(emp => {
      let tds = `<td class="col-label">${emp.dcpos}</td>
                 <td class="col-name">${emp.name}</td>
                 <td class="col-sk">${emp.sk}</td>`;
      for (let c = 0; c < COLS; c++) {
        tds += `<td>${cellHtml(emp.cells[c])}</td>`;
      }
      staffRows += `<tr class="row-staff">${tds}</tr>`;
    });

    /* ── Key legend items ── */
    const keyItems = sg.keyItems.map(k =>
      `<div class="key-item"><span class="${k.cls}" style="font-weight:700;font-size:13px;">${k.letter}</span>&nbsp;=&nbsp;${k.desc}</div>`
    ).join('');

    const totalColsStaff = COLS + 3;

    const html = `
      <div class="schedule-page">

        <!-- ── Title row: left=title+subtitle, right=Period+Area ── -->
        <div class="sched-top-row">
          <div class="sched-title-block">
            <div class="schedule-title">My Schedule</div>
            <div class="schedule-subtitle">Closed for Self-Scheduling</div>
          </div>
          <div class="sched-controls-block">
            <label class="sched-ctrl-label">Period:</label>
            <select id="sched-period" class="sched-select">${periodOpts}</select>
            <label class="sched-ctrl-label" style="margin-left:14px;">Area to Schedule:</label>
            <select id="sched-area" class="sched-select">
              <option>AA Nsg Acut:6/W</option>
              <option>BB Nsg Acut:7/E</option>
            </select>
          </div>
        </div>

        <!-- ── Both grids wrapped in one vertical+horizontal scroll container ── -->
        <div class="sched-outer-wrap">
          <div class="sched-inner-scroll">

            <!-- My Schedule grid (NO dcpos/name/sk columns) -->
            <div class="sched-scroll" style="border-bottom:none;">
              <table class="sched-table sched-table-top">
                <thead>
                  <tr class="row-dow">${dowRowTop}</tr>
                  <tr class="row-dates">${dateRowTop}</tr>
                </thead>
                <tbody>
                  <tr class="row-my">${myRow1}</tr>
                  <tr class="row-my2">${myRow2}</tr>
                  <tr class="row-my2">${emptyRow}</tr>
                  <tr class="row-my2">${emptyRow}</tr>
                  <tr class="row-my2">${emptyRow}</tr>
                  <tr class="row-my2">${emptyRow}</tr>
                  <tr class="row-my2">${emptyRow}</tr>
                  <tr class="row-my2">${emptyRow}</tr>
                  <tr class="row-my2">${emptyRow}</tr>
                  <tr class="row-my2">${emptyRow}</tr>
                  <tr class="row-my2">${emptyRow}</tr>
                </tbody>
              </table>
            </div>

            <!-- Home Area section (with dcpos/name/sk columns) -->
            <div class="sched-scroll" style="border-top:none;">
              <table class="sched-table" id="home-area-table">
                <tbody>
                  <tr class="row-section">
                    <td colspan="${totalColsStaff}">
                      <span class="expand-btn" id="btn-collapse-staff">&#8722;</span>
                      My Home Area: &nbsp;${sg.homeArea} &nbsp; Skills ${sg.skills}
                    </td>
                  </tr>
                  <tr class="row-dow row-staff-header" id="staff-col-header">
                    ${dowRowStaff}
                  </tr>
                  <tr class="row-dates row-staff-dates" id="staff-date-header">
                    ${dateRowStaff}
                  </tr>
                  ${staffRows}
                  <tr class="row-key" id="row-key-header">
                    <td colspan="${totalColsStaff}">
                      <span class="expand-btn" id="btn-expand-key">&#43;</span> Key
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Key panel -->
            <div class="key-panel" id="key-panel">${keyItems}</div>

          </div><!-- end sched-inner-scroll -->
        </div><!-- end sched-outer-wrap -->

      </div>
    `;

    $('#ansos-main').html(html);

    /* ── Collapse/expand staff rows ── */
    let staffVisible = true;
    $('#btn-collapse-staff').on('click', function() {
      staffVisible = !staffVisible;
      $('.row-staff, #staff-col-header').toggle(staffVisible);
      $(this).html(staffVisible ? '&#8722;' : '&#43;');
    });

    /* ── Expand key panel ── */
    let keyOpen = false;
    $('#btn-expand-key').on('click', function() {
      keyOpen = !keyOpen;
      $('#key-panel').toggleClass('open', keyOpen);
      $(this).html(keyOpen ? '&#8722;' : '&#43;');
    });
  }


  function renderPlaceholderPage(title, icon) {
    $('#ansos-main').html(`
      <div class="d-flex align-items-center justify-content-center" style="min-height:300px;flex-direction:column;color:#aaa;gap:12px;">
        <i class="fa fa-${icon}" style="font-size:48px;color:#c5cdd8;"></i>
        <h4 style="color:#8ca0be;font-weight:400;">${title}</h4>
        <p style="font-size:13px;">This section is under construction.</p>
      </div>
    `);
  }

  /* ──────────────────────────────────────────
     BIND NAV CLICK EVENTS
  ────────────────────────────────────────── */
  function bindNavEvents() {
    $('.ansos-nav [data-page]').on('click', function(e) {
      e.preventDefault();
      const page = $(this).data('page');
      showPage(page);
    });
  }

  /* ──────────────────────────────────────────
     BIND CALENDAR PREV/NEXT
  ────────────────────────────────────────── */
function bindCalendarEvents(page) {

  // ◀ PREVIOUS MONTH
  $(document).off('click', '#cal-prev').on('click', '#cal-prev', function(e) {
    e.preventDefault();
    _calMonth--;
    if (_calMonth < 1) { _calMonth = 12; _calYear--; }
    showPage(page || _currentPage);
  });

  // ▶ NEXT MONTH
  $(document).off('click', '#cal-next').on('click', '#cal-next', function(e) {
    e.preventDefault();
    _calMonth++;
    if (_calMonth > 12) { _calMonth = 1; _calYear++; }
    showPage(page || _currentPage);
  });

  // 🔄 GO TO CURRENT
  $(document).off('click', '#cal-goto-current').on('click', '#cal-goto-current', function(e) {
    e.preventDefault();
    const now = new Date();
    _calYear  = now.getFullYear();
    _calMonth = now.getMonth() + 1;
    showPage(page || _currentPage);
  });

  // 📅 CLICK CALENDAR ICON → OPEN PICKER
  $(document).off('click', '#calendarIcon').on('click', '#calendarIcon', function () {

    $('#monthPicker').datepicker({
      format: "mm/yyyy",
      viewMode: "months",
      minViewMode: "months",
      autoclose: true
    }).datepicker('show');

  });

  // 📅 WHEN USER SELECTS MONTH
  $(document).off('changeDate', '#monthPicker').on('changeDate', '#monthPicker', function (e) {

    const selectedDate = e.date;

    _calYear = selectedDate.getFullYear();
    _calMonth = selectedDate.getMonth() + 1;

    showPage(page || _currentPage); // re-render calendar
  });

}

  /* ──────────────────────────────────────────
     BIND SHIFT CLICK → MODAL
  ────────────────────────────────────────── */
  function bindShiftClicks() {
    $('.shift-entry').on('click', function(e) {
      e.preventDefault();
      const key = $(this).data('shift-key');
      const day = parseInt($(this).data('shift-day'));
      const idx = parseInt($(this).data('shift-idx'));
      const shifts = (ANSOS_DATA.shifts[key] || []).filter(s => s.day === day);
      if (shifts[idx]) showWorkshiftModal(shifts[idx].detail);
    });
  }

  /* ── Public API ── */
  return { showPage, renderHeaderFooter };

})();