const ANSOS_DATA = {

  /* ── Authenticated user ── */
  user: {
    name: "Clark,Ann Marie",
    role: "RN",
    code: "AA105",
    username: "aallen",
    password: "password123"   /* demo only */
  },

  /* ── Top navigation menu with optional submenus ── */
  menu: [
    {
      id: "calendar",
      label: "Calendar",
      page: "calendar",
      submenu: []
    },
    {
      id: "available-shifts",
      label: "Available Shifts",
      page: "available-shifts",
      submenu: [
        { label: "By Month",              page: "available-shifts" },
        { label: "Recent Notifications",  page: "notifications"   }
      ]
    },
    {
      id: "requests",
      label: "Requests",
      page: "requests",
      submenu: [
        { label: "Work Requests",     page: "requests" },
        { label: "Time Off Requests", page: "requests" },
        { label: "Request History",   page: "requests" }
      ]
    },
    {
      id: "swap",
      label: "Swap",
      page: "swap",
      submenu: [
        { label: "Post a Swap",    page: "swap" },
        { label: "View Swaps",     page: "swap" }
      ]
    },
    {
      id: "schedule",
      label: "Schedule",
      page: "schedule",
      submenu: []
    },
    {
      id: "help",
      label: "Help",
      page: "help",
      submenu: [
        { label: "User Guide",       page: "help" },
        { label: "FAQs",             page: "help" },
        { label: "Contact Support",  page: "help" }
      ]
    }
  ],

  /* ── Workshift definitions per month (YYYY-M) ── */
  shifts: {

    "2026-3": [
      {
        day: 2,
        label: "D:0700-1530 Day 8hr",
        type: "day",
        detail: {
          workshift: "D:0700-1530 Day 8hr",
          date: "Monday, 2 March, 2026",
          start: "0700",
          end: "1530",
          duration: "8:00 hours",
          area: "AA Nsg Acut:6/W",
          workshiftType: "Work",
          status: "Approved"
        }
      },
      {
        day: 4,
        label: "D:0700-1530 Day 8hr",
        type: "day",
        detail: {
          workshift: "D:0700-1530 Day 8hr",
          date: "Wednesday, 4 March, 2026",
          start: "0700", end: "1530", duration: "8:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 10,
        label: "D:0700-1530 Day 8hr",
        type: "day",
        detail: {
          workshift: "D:0700-1530 Day 8hr",
          date: "Tuesday, 10 March, 2026",
          start: "0700", end: "1530", duration: "8:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 13,
        label: "N:2300-0730 Night",
        type: "night",
        detail: {
          workshift: "N:2300-0730 Night",
          date: "Friday, 13 March, 2026",
          start: "2300", end: "0730", duration: "8:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 16,
        label: "D:0700-1530 Day 8hr",
        type: "day",
        detail: {
          workshift: "D:0700-1530 Day 8hr",
          date: "Monday, 16 March, 2026",
          start: "0700", end: "1530", duration: "8:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 18,
        label: "E:1500-2330 Evening",
        type: "evening",
        detail: {
          workshift: "E:1500-2330 Evening",
          date: "Wednesday, 18 March, 2026",
          start: "1500", end: "2330", duration: "8:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 20,
        label: "E:1500-2330 Evening",
        type: "evening",
        detail: {
          workshift: "E:1500-2330 Evening",
          date: "Friday, 20 March, 2026",
          start: "1500", end: "2330", duration: "8:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 23,
        label: "D:0700-1530 Day 8hr",
        type: "day",
        detail: {
          workshift: "D:0700-1530 Day 8hr",
          date: "Monday, 23 March, 2026",
          start: "0700", end: "1530", duration: "8:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 25,
        label: "Q:1100-2330 11A-11P",
        type: "overlap",
        detail: {
          workshift: "Q:1100-2330 11A-11P",
          date: "Wednesday, 25 March, 2026",
          start: "1100", end: "2330", duration: "12:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 25,
        label: "E:1500-2330 Evening",
        type: "evening",
        detail: {
          workshift: "E:1500-2330 Evening",
          date: "Wednesday, 25 March, 2026",
          start: "1500", end: "2330", duration: "8:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 27,
        label: "N:2300-0730 Night",
        type: "night",
        detail: {
          workshift: "N:2300-0730 Night",
          date: "Friday, 27 March, 2026",
          start: "2300", end: "0730", duration: "8:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 27,
        label: "G:0700-1101 7A-11A",
        type: "green",
        help: true,
        detail: {
          workshift: "G:0700-1101 7A-11A",
          date: "Friday, 27 March, 2026",
          start: "0700", end: "1101", duration: "4:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Pending"
        }
      }
    ],

    "2026-4": [
      {
        day: 1,
        label: "G:0700-1100 7A-11A",
        type: "green",
        detail: {
          workshift: "G:0700-1100 7A-11A",
          date: "Wednesday, 1 April, 2026",
          start: "0700", end: "1100", duration: "4:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 6,
        label: "A:0700-1930 Day 12hr",
        type: "day",
        detail: {
          workshift: "A:0700-1930 Day 12hr",
          date: "Monday, 6 April, 2026",
          start: "0700", end: "1930", duration: "12:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 8,
        label: "E:1500-2330 Evening",
        type: "evening",
        detail: {
          workshift: "E:1500-2330 Evening",
          date: "Wednesday, 8 April, 2026",
          start: "1500", end: "2330", duration: "8:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      {
        day: 10,
        label: "D:0700-1530 Day 8hr",
        type: "day",
        detail: {
          workshift: "D:0700-1530 Day 8hr",
          date: "Friday, 10 April, 2026",
          start: "0700", end: "1530", duration: "8:00 hours",
          area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved"
        }
      },
      { day: 13, label: "D:0700-1530 Day 8hr", type: "day", detail: { workshift: "D:0700-1530 Day 8hr", date: "Monday, 13 April, 2026", start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 14, label: "D:0700-1530 Day 8hr", type: "day", detail: { workshift: "D:0700-1530 Day 8hr", date: "Tuesday, 14 April, 2026", start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 15, label: "D:0700-1530 Day 8hr", type: "day", detail: { workshift: "D:0700-1530 Day 8hr", date: "Wednesday, 15 April, 2026", start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 16, label: "D:0700-1530 Day 8hr", type: "day", detail: { workshift: "D:0700-1530 Day 8hr", date: "Thursday, 16 April, 2026", start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 17, label: "D:0700-1530 Day 8hr", type: "day", detail: { workshift: "D:0700-1530 Day 8hr", date: "Friday, 17 April, 2026", start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 20, label: "D:0700-1530 Day 8hr", type: "day", detail: { workshift: "D:0700-1530 Day 8hr", date: "Monday, 20 April, 2026", start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 21, label: "D:0700-1530 Day 8hr", type: "day", detail: { workshift: "D:0700-1530 Day 8hr", date: "Tuesday, 21 April, 2026", start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 22, label: "D:0700-1530 Day 8hr", type: "day", detail: { workshift: "D:0700-1530 Day 8hr", date: "Wednesday, 22 April, 2026", start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 23, label: "D:0700-1530 Day 8hr", type: "day", detail: { workshift: "D:0700-1530 Day 8hr", date: "Thursday, 23 April, 2026", start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 24, label: "D:0700-1530 Day 8hr", type: "day", detail: { workshift: "D:0700-1530 Day 8hr", date: "Friday, 24 April, 2026", start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } }
    ],

    "2026-2": [
      { day: 3,  label: "D:0700-1530 Day 8hr", type: "day",     detail: { workshift: "D:0700-1530 Day 8hr", date: "Tuesday, 3 Feb, 2026",   start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 5,  label: "N:2300-0730 Night",   type: "night",   detail: { workshift: "N:2300-0730 Night",   date: "Thursday, 5 Feb, 2026",   start: "2300", end: "0730", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 10, label: "E:1500-2330 Evening",  type: "evening", detail: { workshift: "E:1500-2330 Evening",  date: "Tuesday, 10 Feb, 2026",   start: "1500", end: "2330", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 17, label: "D:0700-1530 Day 8hr", type: "day",     detail: { workshift: "D:0700-1530 Day 8hr", date: "Tuesday, 17 Feb, 2026",   start: "0700", end: "1530", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } },
      { day: 24, label: "E:1500-2330 Evening",  type: "evening", detail: { workshift: "E:1500-2330 Evening",  date: "Tuesday, 24 Feb, 2026",   start: "1500", end: "2330", duration: "8:00 hours", area: "AA Nsg Acut:6/W", workshiftType: "Work", status: "Approved" } }
    ]
  },

  /* ── Available-shift star days (month: [days]) ── */
  availableStarDays: {
    "2026-3": [23, 25, 26, 27]
  },

  /* ── Requests page: clock/orange icon days ── */
  requestIconDays: {
    "2026-4": [12,13,14,15,16,17,18,19,20,21,22,23,24,25]
  },

  /* ═══════════════════════════════════════════════
     MY SCHEDULE GRID DATA
     period: 15 Mar 2026 – 11 Apr 2026 (28 days)
     Each entry: { day: <1-28 index>, letter, cls, tri?, dot? }
  ═══════════════════════════════════════════════ */
  scheduleGrid: {
    periods: [
      { label: "15/03/2026-11/04/2026" },
      { label: "12/04/2026-09/05/2026" },
      { label: "10/05/2026-06/06/2026" }
    ],
    activePeriod: 0,

    /* Date headers for default period (15 Mar – 11 Apr 2026) */
    /* dow = day-of-week index 0=Sun, col index 0-27 */
    dateHeaders: [
      /* 15 Mar = Sunday */
      {col:0,  dow:0, date:15, month:"Mar", weekend:true,  today:false},
      {col:1,  dow:1, date:16, month:"Mar", weekend:false, today:false},
      {col:2,  dow:2, date:17, month:"Mar", weekend:false, today:false},
      {col:3,  dow:3, date:18, month:"Mar", weekend:false, today:false},
      {col:4,  dow:4, date:19, month:"Mar", weekend:false, today:false},
      {col:5,  dow:5, date:20, month:"Mar", weekend:false, today:false},
      {col:6,  dow:6, date:21, month:"Mar", weekend:true,  today:false},
      {col:7,  dow:0, date:22, month:"Mar", weekend:true,  today:false},
      {col:8,  dow:1, date:23, month:"Mar", weekend:false, today:false},
      {col:9,  dow:2, date:24, month:"Mar", weekend:false, today:false},
      {col:10, dow:3, date:25, month:"Mar", weekend:false, today:true },
      {col:11, dow:4, date:26, month:"Mar", weekend:false, today:false},
      {col:12, dow:5, date:27, month:"Mar", weekend:false, today:false},
      {col:13, dow:6, date:28, month:"Mar", weekend:true,  today:false},
      {col:14, dow:0, date:29, month:"Mar", weekend:true,  today:false},
      {col:15, dow:1, date:30, month:"Mar", weekend:false, today:false},
      {col:16, dow:2, date:31, month:"Mar", weekend:false, today:false},
      {col:17, dow:3, date:1,  month:"Apr", weekend:false, today:false},
      {col:18, dow:4, date:2,  month:"Apr", weekend:false, today:false},
      {col:19, dow:5, date:3,  month:"Apr", weekend:false, today:false},
      {col:20, dow:6, date:4,  month:"Apr", weekend:true,  today:false},
      {col:21, dow:0, date:5,  month:"Apr", weekend:true,  today:false},
      {col:22, dow:1, date:6,  month:"Apr", weekend:false, today:false},
      {col:23, dow:2, date:7,  month:"Apr", weekend:false, today:false},
      {col:24, dow:3, date:8,  month:"Apr", weekend:false, today:false},
      {col:25, dow:4, date:9,  month:"Apr", weekend:false, today:false},
      {col:26, dow:5, date:10, month:"Apr", weekend:false, today:false},
      {col:27, dow:6, date:11, month:"Apr", weekend:true,  today:false}
    ],

    /* My own schedule row – col index → { letter, cls, extras } */
    mySchedule: {
      1:  {letter:"D", cls:"sc-D"},
      3:  {letter:"E", cls:"sc-E"},
      5:  {letter:"E", cls:"sc-E"},
      8:  {letter:"D", cls:"sc-D"},
      10: {letter:"Q", cls:"sc-Q"},
      11: {letter:"E", cls:"sc-E"},
      12: {letter:"N", cls:"sc-N", tri:true},
      14: {letter:"N", cls:"sc-N", tri:true},
      16: {letter:"G", cls:"sc-G"},
      22: {letter:"A", cls:"sc-A"},
      24: {letter:"E", cls:"sc-E"},
      27: {letter:"D", cls:"sc-D"},
      /* second sub-row */
      11: {letter:"E", cls:"sc-E"},
      13: {letter:"G", cls:"sc-G", dot:true}
    },
    myScheduleRow2: {
      11: {letter:"E", cls:"sc-E"},
      13: {letter:"G", cls:"sc-G", dot:true}
    },

    /* Home area section */
    homeArea: "AA Nsg Acut:6/W",
    skills: "RLATUSM",

    /* Staff rows */
    staff: [
      {
        dcpos: "AA102", name: "Nurse, Rn", sk: "R",
        cells: {
          1:  {letter:"X", cls:"sc-X"},
          22: {letter:"X", cls:"sc-X", dot:true},
          24: {letter:"X", cls:"sc-X"}
        }
      },
      {
        dcpos: "AA103", name: "Gibbs, Maryann", sk: "R",
        cells: {
          3:  {letter:"E", cls:"sc-E"},
          5:  {letter:"D", cls:"sc-D"},
          12: {letter:"N", cls:"sc-N"},
          15: {letter:"D", cls:"sc-D"},
          19: {letter:"E", cls:"sc-E"},
          22: {letter:"D", cls:"sc-D"},
          24: {letter:"D", cls:"sc-D"},
          26: {letter:"G", cls:"sc-G"},
          27: {letter:"E", cls:"sc-E"}
        }
      },
      {
        dcpos: "AA108", name: "Deardon, Irene", sk: "R",
        cells: {}
      },
      {
        dcpos: "AA110", name: "Conners, Elizabeth", sk: "R",
        cells: {}
      },
      {
        dcpos: "AA111", name: "Jabz", sk: "R",
        cells: {
          5:  {letter:"D", cls:"sc-D"},
          9:  {letter:"X", cls:"sc-X", dot:true},
          11: {letter:"D", cls:"sc-D"},
          13: {letter:"E", cls:"sc-E"},
          16: {letter:"G", cls:"sc-G"},
          22: {letter:"X", cls:"sc-X", dot:true},
          23: {letter:"X", cls:"sc-X"},
          24: {letter:"D", cls:"sc-D"},
          27: {letter:"N", cls:"sc-N"}
        }
      }
    ],

    /* Legend key items */
    keyItems: [
      {letter:"D", cls:"sc-D", desc:"Day (0700-1530)"},
      {letter:"E", cls:"sc-E", desc:"Evening (1500-2330)"},
      {letter:"N", cls:"sc-N", desc:"Night (2300-0730)"},
      {letter:"G", cls:"sc-G", desc:"Extra/Float"},
      {letter:"Q", cls:"sc-Q", desc:"Overlap (1100-2330)"},
      {letter:"A", cls:"sc-A", desc:"Day 12hr (0700-1930)"},
      {letter:"X", cls:"sc-X", desc:"Time Off / Not Working"}
    ]
  }
};