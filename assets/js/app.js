const NAV = [
  ["dashboard", "Dashboard", "home"],
  ["students", "Student records", "users"],
  ["consultations", "Consultations", "act"],
  ["reports", "Reports", "file"],
  ["activity", "Audit log", "history"],
  ["settings", "Settings", "set"],
];
const SUB = {
  dashboard: "Overview of student health records",
  students: "Search, view and manage health profiles",
  consultations: "All health visits",
  reports: "Summaries of recorded health information",
  activity: "Recent changes made in this browser",
  settings: "Appearance and data",
};
let rcRoot = null;
let nvAnimation = null;
let headerIntroPlayed = false;
let appReady = false;
const cv = (n) =>
  getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function mountCharts() {
  const el = $("#rc");
  if (!el) return;
  const fb = () => {
    try {
      rcRoot && rcRoot.unmount();
    } catch (e) {}
    rcRoot = null;
    if (el.isConnected) el.innerHTML = monthChart();
  };
  if (!(window.React && window.ReactDOM && window.Recharts)) return fb();
  try {
    const n = ui.range,
      now = new Date(),
      data = [];
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1),
        k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
      data.push({
        l: d.toLocaleString("en", { month: "short" }),
        n: DB.visits.filter((v) => v.date.startsWith(k)).length,
      });
    }
    const h = React.createElement,
      R = Recharts,
      pri = cv("--pri"),
      mut = cv("--mut"),
      ink = cv("--ink"),
      tk = { fontSize: 12, fill: mut };
    rcRoot = ReactDOM.createRoot(el);
    roots.push(rcRoot);
    rcRoot.render(
      h(
        R.ResponsiveContainer,
        { width: "100%", height: 190 },
        h(
          R.BarChart,
          { data, margin: { top: 20, right: 6, left: -26, bottom: 0 } },
          h(
            "defs",
            null,
            h(
              "pattern",
              {
                id: "hz",
                width: 7,
                height: 7,
                patternUnits: "userSpaceOnUse",
                patternTransform: "rotate(45)",
              },
              h("rect", { width: 7, height: 7, fill: cv("--hz") }),
              h("rect", { width: 2, height: 7, fill: pri, opacity: 0.5 }),
            ),
          ),
          h(R.CartesianGrid, {
            vertical: false,
            strokeDasharray: "3 5",
            stroke: cv("--line"),
          }),
          h(R.XAxis, {
            dataKey: "l",
            axisLine: false,
            tickLine: false,
            tick: tk,
          }),
          h(R.YAxis, {
            allowDecimals: false,
            axisLine: false,
            tickLine: false,
            tick: tk,
            width: 40,
          }),
          h(R.Tooltip, {
            cursor: { fill: "transparent" },
            formatter: (v) => [v, "Consultations"],
            labelStyle: { color: ink },
            contentStyle: {
              background: cv("--solid"),
              border: "1px solid " + cv("--line"),
              borderRadius: 12,
              fontSize: 12,
              color: ink,
              boxShadow: "none",
            },
          }),
          h(
            R.Bar,
            {
              dataKey: "n",
              radius: [9, 9, 9, 9],
              maxBarSize: 44,
              animationDuration: 700,
            },
            h(R.LabelList, {
              dataKey: "n",
              position: "top",
              fontSize: 12,
              fill: ink,
            }),
            data.map((d, i) =>
              h(R.Cell, {
                key: i,
                fill: i === data.length - 1 ? pri : "url(#hz)",
              }),
            ),
          ),
        ),
      ),
    );
    setTimeout(() => {
      if (el.isConnected && !el.querySelector("svg")) fb();
    }, 800);
  } catch (e) {
    fb();
  }
}
function moveNv(i) {
  const a = $("#nl a.on"),
    nv = $("#nv");
  if (!a || !nv) return;
  nvAnimation?.stop();
  nvAnimation = null;
  const x = a.offsetLeft,
    w = a.offsetWidth;
  if (M && !RM && !i && nv.dataset.r)
    nvAnimation = M.animate(
      nv,
      { x, width: w },
      { type: "spring", stiffness: 420, damping: 38 },
    );
  else {
    nv.style.transform = `translateX(${x}px)`;
    nv.style.width = w + "px";
    nv.dataset.r = 1;
  }
}
function enter() {
  if (!M || RM || !appReady) return;
  try {
    enter0();
    if (!headerIntroPlayed) {
      headerIntroPlayed = true;
      M.animate(
        "header.tb nav",
        { opacity: [0, 1], y: [-18, 0] },
        { duration: 0.85, delay: 0.08, ease: EZ },
      );
    }
  } catch (e) {
    document
      .querySelectorAll("#main [style*='opacity']")
      .forEach((x) => (x.style.opacity = ""));
  }
  setTimeout(
    () =>
      document
        .querySelectorAll("#main [style*='opacity: 0']")
        .forEach((x) => (x.style.opacity = "")),
    2200,
  );
}
function finishLoading() {
  const loader = $("#app-loader");
  if (!loader) {
    document.body.classList.remove("is-loading");
    appReady = true;
    enter();
    return;
  }
  loader.classList.add("is-leaving");
  setTimeout(
    () => {
      loader.remove();
      document.body.classList.remove("is-loading");
      appReady = true;
      enter();
    },
    RM ? 0 : 360,
  );
}
function enter0() {
  const els = [
    ...document.querySelectorAll(
      "#main .ph,#main .card,#main>.hd,#main>.btn,#main>p",
    ),
  ];
  els.forEach((e) => (e.style.opacity = 0));
  M.animate(
    els,
    { opacity: 1, y: [10, 0] },
    {
      duration: 0.78,
      delay: M.stagger(0.055),
      ease: [0.4, 0, 0.2, 1],
    },
  );
  document.querySelectorAll(".m b").forEach((b) => {
    const n = parseInt(b.textContent, 10);
    if (n > 0)
      M.animate(0, n, {
        duration: 0.9,
        ease: "easeOut",
        onUpdate: (v) => (b.textContent = Math.round(v)),
      });
  });
  document.querySelectorAll(".bars .t i").forEach((e, k) => {
    const w = e.style.width;
    M.animate(
      e,
      { width: ["0%", w] },
      { duration: 0.7, delay: 0.25 + k * 0.05, ease: EZ },
    );
  });
}
function render(quiet) {
  roots.forEach((r) => {
    try {
      r.unmount();
    } catch (e) {}
  });
  roots = [];
  rcRoot = null;
  $("#nl").innerHTML = NAV.map(
    ([k, l, i]) =>
      `<a href="#${k}" title="${l}" aria-label="${l}" class="${ui.view === k ? "on" : ""}" ${ui.view === k ? 'aria-current="page"' : ""}>${ic(i)}<span>${l}</span></a>`,
  ).join("");
  const body = ui.form
    ? formV()
    : ui.sel
      ? profileV()
      : {
          dashboard: dashV,
          students: studV,
          consultations: consV,
          reports: repV,
          activity: auditV,
          settings: setV,
        }[ui.view]();
  const n = NAV.find((x) => x[0] === ui.view),
    T = ui.form
      ? ui.form.id
        ? "Edit record"
        : "New record"
      : ui.sel
        ? "Student profile"
        : n[1];
  const headerClass = ui.form ? "ph student-form-header" : "ph";
  const add = `<button class="btn p" data-a="new">${ic("plus")}Add health record</button>`;
  const act =
    ui.form || ui.sel
      ? ""
      : ui.view === "dashboard"
        ? `<button class="btn" data-a="go" data-v="students" data-focus="1">${ic("search")}Search a student</button><button class="btn" data-a="go" data-v="consultations">${ic("act")}Recent consultations</button>` +
          add
        : ui.view === "consultations"
          ? `<button class="btn p" data-a="visit">${ic("plus")}Add consultation</button>`
          : ui.view === "students"
            ? add
            : "";
  $("#main").innerHTML =
    `<div class="${headerClass}"><h1>${T}</h1><div class="pa">${act}</div></div>${body}`;
  if (!quiet) enter();
  requestAnimationFrame(() => {
    moveNv();
    mountCharts();
    syncCond();
    syncContacts();
    syncBmi();
  });
}

function modal(h) {
  $("#modal").innerHTML =
    `<div class="mo" data-a="mclose"><div class="md" data-lenis-prevent role="dialog" aria-modal="true">${h}</div></div>`;
  LN && LN.stop();
  if (M && !RM) {
    M.animate(".mo", { opacity: [0, 1] }, { duration: 0.2 });
    M.animate(
      ".md",
      { opacity: [0, 1], y: [20, 0], scale: [0.97, 1] },
      { type: "spring", stiffness: 380, damping: 32 },
    );
  }
}
function close() {
  const mo = $(".mo"),
    done = () => {
      $("#modal").innerHTML = "";
      LN && LN.start();
    };
  if (!mo) return;
  if (M && !RM) {
    M.animate(mo, { opacity: 0 }, { duration: 0.15 });
    setTimeout(done, 150);
  } else done();
}
function printDocument(target) {
  const reset = () => {
    delete document.body.dataset.printTarget;
    window.removeEventListener("afterprint", reset);
  };
  document.body.dataset.printTarget = target;
  window.addEventListener("afterprint", reset, { once: true });
  requestAnimationFrame(() => window.print());
}
let cb = null;
function ask(msg, label, fn) {
  cb = fn;
  modal(
    `<h2 style="margin-top:0">${msg}</h2><div class="qa" style="margin-top:16px"><button class="btn d" data-a="yes">${label}</button><button class="btn" data-a="mclose2">Cancel</button></div>`,
  );
}
function studentLabel(student) {
  return `${fullName(student)} (${student.studentId})`;
}
function studentOptionsMarkup(query = "", selectedId = "") {
  const search = query.trim().toLowerCase();
  const matches = DB.students
    .slice()
    .sort((a, b) => fullName(a).localeCompare(fullName(b)))
    .filter((student) =>
      `${fullName(student)} ${student.studentId}`
        .toLowerCase()
        .includes(search),
    );
  if (!matches.length)
    return '<div class="student-options-empty">No students match that search.</div>';
  return matches
    .map((student) => {
      const initials =
        `${student.firstName?.[0] || ""}${student.lastName?.[0] || ""}`
          .toUpperCase()
          .slice(0, 2);
      return `<button class="student-option" type="button" role="option" data-a="chooseStudent" data-student-option data-sid="${esc(student.id)}" aria-selected="${student.id === selectedId}">
        <span class="student-option-avatar" aria-hidden="true">${esc(initials || "S")}</span>
        <span class="student-option-details"><span class="student-option-name">${esc(fullName(student))}</span><small>Student ID ${esc(student.studentId)}</small></span>
      </button>`;
    })
    .join("");
}
function renderStudentOptions(query = "") {
  const list = $("#v_student_options");
  if (list)
    list.innerHTML = studentOptionsMarkup(query, $("#v_s")?.value || "");
}
function openStudentOptions(input) {
  const selected = stu($("#v_s")?.value);
  renderStudentOptions(
    selected && input.value === studentLabel(selected) ? "" : input.value,
  );
  $("#v_student_options").hidden = false;
  input.setAttribute("aria-expanded", "true");
  input.select();
}
function closeStudentOptions() {
  const input = $("#v_student_search");
  const list = $("#v_student_options");
  if (!input || !list) return;
  list.hidden = true;
  input.setAttribute("aria-expanded", "false");
}
function visitModal(vid, sid) {
  const v = normalizeVisitRecord(
    vid ? DB.visits.find((x) => x.id === vid) : { date: today(), sid },
  );
  if (!DB.students.length) {
    toast("Add a student record first.");
    return;
  }
  const selectedStudent = DB.students.find((student) => student.id === v.sid);
  modal(`<h2 style="margin-top:0">${vid ? "Edit consultation" : "Add consultation"}</h2><form id="vform" novalidate data-vid="${vid || ""}" class="grid" style="gap:12px">
<div class="student-picker"><label for="v_student_search">Student <em>*</em></label><div class="student-search-wrap">${ic("search")}<input id="v_student_search" type="text" role="combobox" aria-autocomplete="list" aria-controls="v_student_options" aria-expanded="false" autocomplete="off" placeholder="Search by name or student ID" value="${esc(selectedStudent ? studentLabel(selectedStudent) : "")}" data-student-search></div><input id="v_s" name="sid" type="hidden" value="${esc(selectedStudent?.id || "")}"><div class="student-options" id="v_student_options" role="listbox" hidden>${studentOptionsMarkup("", selectedStudent?.id || "")}</div></div>
<div class="fg" style="grid-template-columns:1fr 1fr"><div><label for="v_d_display">Date <em>*</em></label><div class="date-control"><input id="v_d_display" class="date-display" type="text" value="${esc(fmt(v.date))}" placeholder="Choose date" readonly aria-haspopup="dialog" aria-expanded="false" data-open-date="v_d" aria-label="Consultation date"><input id="v_d" name="date" type="hidden" value="${v.date || ""}" data-date-max="${today()}"><button class="date-picker-button" type="button" data-open-date="v_d" aria-label="Choose consultation date">${ic("calendar")}</button></div></div><div><label for="v_t">Temperature (°C)</label><input id="v_t" name="temp" type="number" step="0.1" min="30" max="45" value="${esc(v.temp)}"></div></div>
<div><label for="v_c">Health concern <em>*</em></label><input id="v_c" name="concern" value="${esc(v.concern)}"></div><div><label for="v_tr">Treatment given</label><input id="v_tr" name="treatment" value="${esc(v.treatment)}"></div>
<div><label for="v_n">Notes</label><textarea id="v_n" name="notes">${esc(v.notes)}</textarea></div><div class="err" id="verr"></div>
<div class="qa"><button class="btn p" type="submit">${vid ? "Save changes" : "Save consultation"}</button><button class="btn" type="button" data-a="mclose2">Cancel</button></div></form>`);
}
function visitSummaryModal(vid) {
  const visit = DB.visits.find((item) => item.id === vid);
  if (!visit) {
    toast("Consultation not found.");
    return;
  }
  const student = stu(visit.sid);
  const details = [
    ["Student", student ? fullName(student) : "Student record unavailable"],
    ["Student ID", student?.studentId || "Not recorded"],
    ["Date", fmt(visit.date)],
    ["Temperature", visit.temp ? `${visit.temp} °C` : "Not recorded"],
    [
      "Treatment given",
      capitalizeFirstText(visit.treatment || "Not recorded"),
      true,
    ],
    ["Notes", capitalizeFirstText(visit.notes || "Not recorded"), true],
  ];
  modal(`<div class="print-document-heading"><span>MediSync</span><strong>Consultation record</strong></div>
    <h2 style="margin-top:0">Consultation summary</h2>
    <div class="visit-summary-concern"><span>Health concern</span><p>${esc(capitalizeFirstText(visit.concern || "Not recorded"))}</p></div>
    <dl class="visit-summary-grid">${details
      .map(
        ([label, value, wide]) =>
          `<div class="visit-summary-item ${wide ? "wide" : ""}"><dt>${label}</dt><dd>${esc(value)}</dd></div>`,
      )
      .join("")}</dl>
    <div class="qa visit-summary-actions"><button class="btn" data-a="print-consultation" aria-label="Print consultation">${ic("printer")}Print</button><button class="btn p" data-a="visit" data-vid="${esc(visit.id)}">Edit consultation</button><button class="btn" data-a="mclose2">Close</button></div>`);
}

const csvCell = (value) => {
  const text = String(value ?? "");
  const safeText = /^[\t\r\n ]*[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safeText.replace(/"/g, '""')}"`;
};
function downloadFile(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function downloadCsv(filename, headers, rows, label) {
  const csv = [headers, ...rows]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n");
  downloadFile(
    `${filename}-${today()}.csv`,
    `\uFEFF${csv}`,
    "text/csv;charset=utf-8",
  );
  toast(`${label} downloaded.`);
}
function downloadAuditCsv() {
  const headers = ["Date and time", "Category", "Description"];
  const rows = AUDIT.map((event) => [
    new Date(event.at).toLocaleString("en", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
    AUDIT_LABELS[event.kind] || "Activity",
    auditDescription(event),
  ]);
  downloadCsv("MediSync-activity-log", headers, rows, "Activity log");
}
function parseCsvRows(text) {
  const rows = [];
  let row = [],
    value = "",
    quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        value += '"';
        i++;
      } else if (char === '"') quoted = false;
      else value += char;
    } else if (char === '"') {
      if (value) throw new Error("CSV contains an unexpected quote.");
      quoted = true;
    } else if (char === ",") {
      row.push(value);
      value = "";
    } else if (char === "\r" || char === "\n") {
      row.push(value);
      rows.push(row);
      row = [];
      value = "";
      if (char === "\r" && text[i + 1] === "\n") i++;
    } else value += char;
  }
  if (quoted) throw new Error("CSV contains an unclosed quoted field.");
  if (value || row.length) {
    row.push(value);
    rows.push(row);
  }
  return rows.filter((cells) => cells.some((cell) => cell.trim()));
}
function parseCsvContacts(value) {
  const text = String(value ?? "").trim();
  if (!text) return "";
  if (/^(n\/?a|na)$/i.test(text)) return "N/A";
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed))
      return JSON.stringify(
        parsed.map((contact) => ({
          name: String(contact?.name ?? ""),
          relationship: String(contact?.relationship ?? ""),
          age: String(contact?.age ?? ""),
          phone: String(contact?.phone ?? ""),
        })),
      );
  } catch {}
  const contacts = text
    .split(/\s*;\s*/)
    .filter(Boolean)
    .map((entry) => {
      const parts = entry.split(/\s+·\s+/).filter(Boolean);
      const ageIndex = parts.findIndex((part) => /^\d+\s+yrs?$/i.test(part));
      const age = ageIndex < 0 ? "" : parts.splice(ageIndex, 1)[0].match(/\d+/)[0];
      let phone = "";
      const phoneIndex = parts.findIndex(
        (part) =>
          /^[\d\s+()\-]{6,20}$/.test(part) &&
          part.replace(/\D/g, "").length >= 6,
      );
      if (phoneIndex >= 0) phone = parts.splice(phoneIndex, 1)[0];
      return {
        name: parts.shift() || "",
        relationship: parts.join(" · "),
        age,
        phone,
      };
    });
  return JSON.stringify(contacts);
}
function parseStudentCsv(text) {
  const rows = parseCsvRows(text.replace(/^\uFEFF/, ""));
  if (!rows.length) throw new Error("CSV has no header row.");
  const fieldForHeader = new Map(
    KEYS.map(([key, label]) => [label.trim().toLowerCase(), key]),
  );
  const columnByKey = new Map();
  rows[0].forEach((header, index) => {
    const key = fieldForHeader.get(header.trim().toLowerCase());
    if (!key) return;
    if (columnByKey.has(key))
      throw new Error(`CSV has a duplicate "${header}" column.`);
    columnByKey.set(key, index);
  });
  const required = ["lastName", "firstName", "studentId", "dob"];
  const missing = required.filter((key) => !columnByKey.has(key));
  if (missing.length)
    throw new Error(
      "CSV must include Last name, First name, Student ID, and Date of birth columns.",
    );
  return rows.slice(1).map((cells, index) => {
    if (cells.length > rows[0].length)
      return { rowNumber: index + 2, invalid: true };
    const values = {};
    KEYS.forEach(([key]) => {
      const raw = cells[columnByKey.get(key)] ?? "";
      let value = raw.trim();
      if (/^'(?=[\t\r\n ]*[=+\-@])/.test(value))
        value = value.slice(1).trim();
      values[key] = value;
    });
    values.emergencyContacts = parseCsvContacts(values.emergencyContacts);
    return {
      rowNumber: index + 2,
      values: normalizeStudentRecord(values),
    };
  });
}
async function importStudentCsvFiles(files) {
  const rows = [];
  for (const file of files) {
    let text;
    try {
      text = await file.text();
    } catch (error) {
      console.error(`Could not read student CSV "${file.name}".`, error);
      toast(`Could not read ${file.name}. No profiles were imported.`);
      return;
    }
    try {
      rows.push(...parseStudentCsv(text));
    } catch (error) {
      toast(`Could not import ${file.name}: ${error.message}`);
      return;
    }
  }
  if (!rows.length) {
    toast("The selected CSV files contain no student rows.");
    return;
  }
  const seenIds = new Set(
    DB.students.map((student) =>
      String(student.studentId ?? "")
        .trim()
        .toLowerCase(),
    ),
  );
  const students = [];
  let duplicates = 0,
    invalid = 0;
  rows.forEach(({ values, invalid: malformed }) => {
    if (malformed || !values) {
      invalid++;
      return;
    }
    const studentId = values.studentId.trim();
    if (!studentId) {
      invalid++;
      return;
    }
    const key = studentId.toLowerCase();
    if (seenIds.has(key)) {
      duplicates++;
      return;
    }
    values.studentId = studentId;
    const [year, month, day] = values.dob.split("-").map(Number);
    const dob = new Date(year, month - 1, day);
    const validDob =
      /^\d{4}-\d{2}-\d{2}$/.test(values.dob) &&
      Number.isFinite(dob.getTime()) &&
      dob.getFullYear() === year &&
      dob.getMonth() === month - 1 &&
      dob.getDate() === day;
    const errors = validate(values);
    if (!validDob || Object.keys(errors).length) {
      invalid++;
      return;
    }
    seenIds.add(key);
    const timestamp = Date.now();
    students.push({
      id: uid(),
      createdAt: timestamp,
      ...values,
      updatedAt: timestamp,
    });
  });
  if (!students.length) {
    toast(
      `No new profiles imported. Skipped ${duplicates} duplicate and ${invalid} invalid rows.`,
    );
    return;
  }
  ask(
    `Import ${students.length} new student profiles? ${duplicates} duplicate rows and ${invalid} invalid rows will be skipped. Existing profiles will not be changed.`,
    "Import profiles",
    () => {
      const previous = DB;
      DB = { ...DB, students: [...DB.students, ...students] };
      if (!save()) {
        DB = previous;
        return;
      }
      recordAudit(
        "import",
        `Imported ${students.length} student profiles from CSV. Skipped ${duplicates} duplicates and ${invalid} invalid rows.`,
      );
      toast(
        `Imported ${students.length} student profiles. Skipped ${duplicates} duplicate and ${invalid} invalid rows.`,
      );
      close();
      render();
    },
  );
}
function formatEmergencyContacts(value) {
  const normalized = normalizeStudentText("emergencyContacts", value);
  if (normalized === "N/A") return normalized;
  let contacts = normalized;
  if (typeof normalized === "string") {
    try {
      contacts = JSON.parse(normalized);
    } catch {
      return normalized;
    }
  }
  if (!Array.isArray(contacts)) return normalized;
  return contacts
    .map((contact) =>
      [
        contact.name,
        contact.relationship,
        contact.age ? `${contact.age} yrs` : "",
        contact.phone,
      ]
        .filter(Boolean)
        .join(" · "),
    )
    .filter(Boolean)
    .join("; ");
}
function downloadBackup() {
  const timestamp = Date.now();
  const backup = {
    format: "MediSync backup",
    version: 1,
    exportedAt: new Date(timestamp).toISOString(),
    studentProfiles: DB.students,
    consultations: DB.visits,
  };
  downloadFile(
    `MediSync-backup-${today()}.json`,
    JSON.stringify(backup, null, 2),
    "application/json;charset=utf-8",
  );
  recordAudit(
    "backup",
    `Downloaded a backup containing ${DB.students.length} student profiles and ${DB.visits.length} consultations.`,
  );
  try {
    localStorage.setItem(BACKUP_STATUS_KEY, String(timestamp));
  } catch (error) {
    console.error("Could not save backup status.", error);
    toast("Backup downloaded, but its status could not be saved in this browser.");
    render(1);
    return;
  }
  toast(
    `Backup downloaded: ${DB.students.length} student profiles and ${DB.visits.length} consultations.`,
  );
  render(1);
}
async function restoreBackupFile(file) {
  let backup;
  try {
    backup = JSON.parse(await file.text());
  } catch {
    toast("Could not read that file as a MediSync JSON backup.");
    return;
  }
  if (!backup || typeof backup !== "object" || Array.isArray(backup)) {
    toast("That is not a valid MediSync backup.");
    return;
  }
  const students = backup.studentProfiles ?? backup.students;
  const visits = backup.consultations ?? backup.visits;
  const isRecordList = (records) =>
    Array.isArray(records) &&
    records.every(
      (record) =>
        record && typeof record === "object" && !Array.isArray(record),
    );
  if (!isRecordList(students) || !isRecordList(visits)) {
    toast("That backup must contain student profiles and consultations.");
    return;
  }
  ask(
    "Restoring replaces the student profiles and consultations in this browser.",
    "Restore backup",
    () => {
      const previous = DB;
      DB = {
        students: students.map(normalizeStudentRecord),
        visits: visits.map(normalizeVisitRecord),
      };
      if (!save()) {
        DB = previous;
        return;
      }
      recordAudit(
        "restore",
        `Restored a backup with ${students.length} student profiles and ${visits.length} consultations.`,
      );
      toast("Backup restored.");
      close();
      render();
    },
  );
}
let calendarState = null;
const dateIso = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

function positionDatePicker() {
  const popover = $(".date-popover");
  if (!popover || !calendarState) return;
  const rect = calendarState.display.getBoundingClientRect();
  const width = Math.min(320, innerWidth - 24);
  const estimatedHeight = 400;
  popover.style.width = `${width}px`;
  popover.style.left = `${Math.max(12, Math.min(rect.left, innerWidth - width - 12))}px`;
  popover.style.top =
    rect.bottom + estimatedHeight + 8 <= innerHeight
      ? `${rect.bottom + 8}px`
      : `${Math.max(12, rect.top - estimatedHeight - 8)}px`;
}

function renderDatePicker(focusSelector) {
  if (!calendarState) return;
  const { input, display, year, month } = calendarState;
  let popover = $(".date-popover");
  if (!popover) {
    popover = document.createElement("div");
    popover.className = "date-popover";
    popover.setAttribute("role", "dialog");
    popover.setAttribute("aria-label", "Choose date");
    document.body.append(popover);
  }
  const selected = input.value;
  const maxDate = input.dataset.dateMax || "";
  const todayDate = today();
  const monthNames = Array.from({ length: 12 }, (_, index) =>
    new Date(year, index, 1).toLocaleString("en", { month: "long" }),
  );
  const firstDay = new Date(year, month, 1).getDay();
  const calendarStart = new Date(year, month, 1 - firstDay);
  const nextMonth = dateIso(new Date(year, month + 1, 1)).slice(0, 7);
  const days = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(
      calendarStart.getFullYear(),
      calendarStart.getMonth(),
      calendarStart.getDate() + index,
    );
    const value = dateIso(date);
    const classes = [
      "calendar-day",
      date.getMonth() === month ? "" : "outside-month",
      value === selected ? "selected-day" : "",
      value === todayDate ? "today-day" : "",
    ]
      .filter(Boolean)
      .join(" ");
    return `<button type="button" class="${classes}" data-calendar-action="select" data-date-value="${value}" aria-label="Choose ${fmt(value)}" aria-pressed="${value === selected}" ${maxDate && value > maxDate ? "disabled" : ""}>${date.getDate()}</button>`;
  }).join("");
  const currentYear = Number(todayDate.slice(0, 4));
  const startYear = Math.min(1900, year);
  const years = Array.from(
    { length: currentYear - startYear + 1 },
    (_, index) => currentYear - index,
  );
  popover.innerHTML = `<div class="calendar-header">
    <button class="calendar-nav-button" type="button" data-calendar-action="previous" aria-label="Previous month">‹</button>
    <div class="calendar-selects">
      <select class="calendar-month" data-calendar-month aria-label="Month">${monthNames.map((name, index) => `<option value="${index}" ${index === month ? "selected" : ""}>${name}</option>`).join("")}</select>
      <select class="calendar-year" data-calendar-year aria-label="Year">${years.map((value) => `<option value="${value}" ${value === year ? "selected" : ""}>${value}</option>`).join("")}</select>
    </div>
    <button class="calendar-nav-button" type="button" data-calendar-action="next" aria-label="Next month" ${maxDate && nextMonth > maxDate.slice(0, 7) ? "disabled" : ""}>›</button>
  </div>
  <div class="calendar-weekdays" aria-hidden="true">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => `<span>${day}</span>`).join("")}</div>
  <div class="calendar-days" role="group" aria-label="${monthNames[month]} ${year}">${days}</div>
  <div class="calendar-footer"><button type="button" class="calendar-today" data-calendar-action="today">Today</button></div>`;
  positionDatePicker();
  const focusTarget = focusSelector
    ? popover.querySelector(focusSelector)
    : popover.querySelector(".selected-day:not(:disabled)") ||
      popover.querySelector(".today-day:not(:disabled)") ||
      popover.querySelector(".calendar-day:not(:disabled)");
  focusTarget?.focus();
}

function openDatePicker(inputId, trigger) {
  if (calendarState) closeDatePicker();
  const input = document.getElementById(inputId);
  const display = document.getElementById(`${inputId}_display`);
  if (!input || !display) return;
  const value = input.value;
  const [selectedYear, selectedMonth] = value
    ? value.split("-").map(Number)
    : [new Date().getFullYear(), new Date().getMonth() + 1];
  calendarState = {
    input,
    display,
    trigger: trigger || display,
    year: selectedYear,
    month: selectedMonth - 1,
  };
  display.setAttribute("aria-expanded", "true");
  renderDatePicker();
}

function closeDatePicker(restoreFocus = false) {
  if (!calendarState) return;
  const { display, trigger } = calendarState;
  $(".date-popover")?.remove();
  display.setAttribute("aria-expanded", "false");
  calendarState = null;
  if (restoreFocus) trigger.focus();
}

document.addEventListener("click", (e) => {
  const preferenceToggle = e.target.closest("[data-pref-toggle]");
  if (preferenceToggle) {
    const preferenceKey = {
      compact: "compact",
      largeText: "largeText",
      reduceMotion: "reduceMotion",
    }[preferenceToggle.dataset.prefToggle];
    if (!preferenceKey) return;
    const previous = PREFS[preferenceKey];
    PREFS[preferenceKey] = !previous;
    if (!savePreferences()) {
      PREFS[preferenceKey] = previous;
      return;
    }
    preferenceToggle.classList.toggle("is-on", PREFS[preferenceKey]);
    preferenceToggle.setAttribute(
      "aria-checked",
      String(PREFS[preferenceKey]),
    );
    applyAccessibilityPreferences(preferenceToggle);
    const preferenceLabels = {
      compact: "Compact layout",
      largeText: "Larger text",
      reduceMotion: "Reduce motion",
    };
    const preferenceLabel =
      preferenceToggle.querySelector("strong")?.textContent?.trim() ||
      preferenceLabels[preferenceKey];
    recordAudit(
      "settings",
      `${capitalizeFirstText(preferenceLabel)} ${PREFS[preferenceKey] ? "enabled" : "disabled"}.`,
    );
    return;
  }
  const t = e.target.closest("[data-a]");
  if (!t) {
    const studentSearch = e.target.closest("[data-student-search]");
    if (studentSearch) {
      openStudentOptions(studentSearch);
      return;
    }
    const calendarAction = e.target.closest("[data-calendar-action]");
    if (calendarAction && calendarState) {
      const { input } = calendarState;
      if (calendarAction.dataset.calendarAction === "select") {
        const value = calendarAction.dataset.dateValue;
        input.value = value;
        calendarState.display.value = fmt(value);
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
        closeDatePicker(true);
      } else if (calendarAction.dataset.calendarAction === "today") {
        const value = today();
        if (!input.dataset.dateMax || value <= input.dataset.dateMax) {
          input.value = value;
          calendarState.display.value = fmt(value);
          input.dispatchEvent(new Event("input", { bubbles: true }));
          input.dispatchEvent(new Event("change", { bubbles: true }));
          closeDatePicker(true);
        }
      } else {
        const offset =
          calendarAction.dataset.calendarAction === "previous" ? -1 : 1;
        const date = new Date(
          calendarState.year,
          calendarState.month + offset,
          1,
        );
        calendarState.year = date.getFullYear();
        calendarState.month = date.getMonth();
        renderDatePicker(
          calendarAction.dataset.calendarAction === "previous"
            ? '[data-calendar-action="previous"]'
            : '[data-calendar-action="next"]',
        );
      }
      return;
    }
    const dateButton = e.target.closest("[data-open-date]");
    if (dateButton) {
      openDatePicker(dateButton.dataset.openDate, dateButton);
      return;
    }
    if (e.target.closest("[data-add-contact]")) {
      const list = $(".emergency-contact-list tbody");
      if (!list) return;
      const row = document.createElement("tr");
      row.className = "emergency-contact-row";
      row.dataset.contactRow = String(
        list.querySelectorAll("[data-contact-row]").length,
      );
      row.innerHTML = `<td><input class="contact-name" aria-label="Full name"></td><td><input class="contact-relationship" placeholder="Mother, brother, guardian" aria-label="Relationship"></td><td><input class="contact-age" type="number" min="0" max="150" aria-label="Age"></td><td><input class="contact-phone" type="tel" placeholder="+63..." aria-label="Contact number"></td><td class="contact-actions"><button class="btn s d remove-contact" type="button" data-remove-contact aria-label="Remove contact">${ic("trash")}</button></td>`;
      list.append(row);
      syncContacts();
      return;
    }
    const removeButton = e.target.closest("[data-remove-contact]");
    if (removeButton) {
      removeButton
        .closest("[data-contact-row], .emergency-contact-row")
        ?.remove();
      syncContacts();
      return;
    }
    return;
  }
  const a = t.dataset.a,
    id = t.dataset.id;
  if (a === "mclose") {
    if (e.target === t) close();
    return;
  }
  if (a === "report-page") {
    const category = t.dataset.category;
    const page = Number(t.dataset.page);
    if (
      !Object.prototype.hasOwnProperty.call(ui.reportPages, category) ||
      !Number.isInteger(page) ||
      page < 0
    )
      return;
    ui.reportPages[category] = page;
    render();
  } else if (a === "audit-page") {
    setAuditPage(Number(t.dataset.page));
    return;
  } else if (a === "mclose2") {
    close();
    return;
  }
  if (a === "open") {
    if (t.tagName === "A") e.preventDefault();
    ui.view = "students";
    ui.sel = id;
    ui.form = null;
    if (location.hash !== "#students") location.hash = "students";
    render();
    top0();
  } else if (a === "back") {
    ui.sel = null;
    render();
  } else if (a === "theme") {
    const nx = { system: "light", light: "dark", dark: "system" }[curTheme()];
    setTheme(nx);
    toast("Theme: " + nx);
  } else if (a === "attn") {
    ui.view = "students";
    ui.sel = ui.form = null;
    ui.fc = "noec";
    ui.q = "";
    location.hash = "students";
    render();
  } else if (a === "new") {
    ui.view = "students";
    ui.sel = null;
    ui.form = { id: null };
    if (location.hash !== "#students") location.hash = "students";
    render();
    top0();
  } else if (a === "edit") {
    ui.form = { id };
    render();
    top0();
  } else if (a === "cancel") {
    ui.form = null;
    render();
  } else if (a === "go") {
    ui.view = t.dataset.v;
    ui.sel = ui.form = null;
    location.hash = ui.view;
    render();
    if (t.dataset.focus) $("#sq")?.focus();
  } else if (a === "del")
    ask(
      "Delete this health record and its consultations? This can’t be undone.",
      "Delete record",
      () => {
        const student = stu(id);
        const removedVisits = DB.visits.filter((visit) => visit.sid === id)
          .length;
        const previousStudents = DB.students;
        const previousVisits = DB.visits;
        DB.students = DB.students.filter((s) => s.id !== id);
        DB.visits = DB.visits.filter((v) => v.sid !== id);
        ui.sel = null;
        if (save()) {
          recordAudit(
            "student",
            `Deleted student profile for ${fullName(student)} (ID ${student.studentId}) and ${removedVisits} related consultations.`,
          );
          toast("Record deleted");
        } else {
          DB.students = previousStudents;
          DB.visits = previousVisits;
          ui.sel = id;
        }
        close();
        render();
      },
    );
  else if (a === "chooseStudent") {
    const student = stu(t.dataset.sid);
    const search = $("#v_student_search");
    const selected = $("#v_s");
    if (!student || !search || !selected) return;
    selected.value = student.id;
    search.value = studentLabel(student);
    search.focus();
    closeStudentOptions();
  } else if (a === "visit") visitModal(t.dataset.vid, t.dataset.sid);
  else if (a === "viewv") visitSummaryModal(t.dataset.vid);
  else if (a === "print-profile") printDocument("profile");
  else if (a === "print-consultation") printDocument("consultation");
  else if (a === "delv") {
    const vid = t.dataset.vid;
    ask("Delete this consultation?", "Delete consultation", () => {
      const visit = DB.visits.find((item) => item.id === vid);
      const student = visit ? stu(visit.sid) : null;
      const previousVisits = DB.visits;
      DB.visits = DB.visits.filter((v) => v.id !== vid);
      if (save()) {
        recordAudit(
          "consultation",
          `Deleted a consultation${student ? ` for ${fullName(student)}` : ""}${visit?.date ? ` dated ${fmt(visit.date)}` : ""}.`,
        );
        toast("Consultation deleted");
      } else DB.visits = previousVisits;
      close();
      render();
    });
  } else if (a === "yes") {
    const f = cb;
    cb = null;
    f && f();
  } else if (a === "backup") downloadBackup();
  else if (a === "download-audit") downloadAuditCsv();
  else if (a === "delete-audit") {
    const entry = AUDIT.find((item) => item.id === id);
    if (!entry) {
      toast("Activity entry not found.");
      return;
    }
    ask(
      "Delete this activity entry? This cannot be undone.",
      "Delete entry",
      () => {
        if (deleteAuditEntry(id)) toast("Activity entry deleted.");
        close();
        render();
      },
    );
  } else if (a === "clear-audit")
    ask(
      "Clear all activity history from this browser? This cannot be undone.",
      "Clear log",
      () => {
        if (clearAuditLog()) {
          resetAuditPage();
          toast("Activity history cleared.");
        }
        close();
        render();
      },
    );
  else if (a === "import-csv") {
    const input = $("#studentCsvFiles");
    if (!input) {
      toast("The student CSV importer is unavailable.");
      return;
    }
    input.click();
  }
  else if (a === "restore") {
    const input = $("#backupFile");
    if (!input) {
      toast("Backup file picker is unavailable.");
      return;
    }
    input.click();
  } else if (a === "wipe")
    ask(
      "Delete all student records and consultations? The activity log will be kept.",
      "Delete everything",
      () => {
        const studentCount = DB.students.length;
        const visitCount = DB.visits.length;
        const previous = DB;
        DB = { students: [], visits: [] };
        if (save()) {
          recordAudit(
            "system",
            `Deleted all records: ${studentCount} student profiles and ${visitCount} consultations. The activity log was retained.`,
          );
          toast("All records deleted");
        } else DB = previous;
        close();
        render();
      },
    );
  else if (a === "csv") {
    const headers = KEYS.map((field) => field[1]);
    const rows = DB.students.map((student) =>
      KEYS.map(([key]) =>
        key === "emergencyContacts"
          ? formatEmergencyContacts(student[key])
          : normalizeStudentText(key, student[key]),
      ),
    );
    downloadCsv(
      "MediSync-student-profiles",
      headers,
      rows,
      "Student profiles CSV",
    );
  } else if (a === "csvv") {
    const headers = [
      "Consultation ID",
      "Student ID",
      "Student name",
      "Date",
      "Concern",
      "Temperature (°C)",
      "Treatment",
      "Notes",
    ];
    const rows = DB.visits.map((visit) => {
      const student = stu(visit.sid);
      return [
        visit.id,
        student?.studentId,
        student ? fullName(student) : "",
        visit.date,
        capitalizeFirstText(visit.concern),
        visit.temp,
        capitalizeFirstText(visit.treatment),
        capitalizeFirstText(visit.notes),
      ];
    });
    downloadCsv("MediSync-consultations", headers, rows, "Consultations CSV");
  }
});
document.addEventListener("pointerdown", (e) => {
  if (calendarState && !e.target.closest(".date-control, .date-popover")) {
    closeDatePicker();
  }
  if (!e.target.closest(".student-picker")) closeStudentOptions();
});
document.addEventListener("focusout", (e) => {
  const field = e.target;
  if (
    !(field instanceof HTMLInputElement) &&
    !(field instanceof HTMLTextAreaElement)
  )
    return;
  if (field.closest("#sform")) {
    if (field.matches(".contact-name"))
      field.value = capitalizeNameWords(field.value);
    else if (field.matches(".contact-relationship"))
      field.value = capitalizeFirstText(field.value);
    else if (field.matches("#c_oth, .other-review-text"))
      field.value = capitalizeFirstText(field.value);
    else if (field.name)
      field.value = normalizeStudentText(field.name, field.value);
    if (field.matches(".contact-name, .contact-relationship")) syncContacts();
    if (field.matches("#c_oth, .other-review-text")) syncCond();
    return;
  }
  if (
    field.closest("#vform") &&
    ["concern", "treatment", "notes"].includes(field.name)
  )
    field.value = capitalizeFirstText(field.value);
});
document.addEventListener("focusin", (e) => {
  const search = e.target.closest("[data-student-search]");
  if (!search) {
    if (!e.target.closest(".student-picker")) closeStudentOptions();
    return;
  }
  openStudentOptions(search);
});
document.addEventListener("scroll", positionDatePicker, true);
addEventListener("resize", positionDatePicker);
document.addEventListener("keydown", (e) => {
  const picker = e.target.closest(".student-picker");
  const options = $("#v_student_options");
  if (picker && options && !options.hidden) {
    const choices = [...options.querySelectorAll("[data-student-option]")];
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closeStudentOptions();
      $("#v_student_search")?.focus();
      closeStudentOptions();
      return;
    }
    if (e.target.matches("[data-student-search]")) {
      if (e.key === "ArrowDown" && choices.length) {
        e.preventDefault();
        choices[0].focus();
        return;
      }
      if (e.key === "Enter" && choices.length) {
        e.preventDefault();
        choices[0].click();
        return;
      }
    } else if (e.target.matches("[data-student-option]")) {
      const index = choices.indexOf(e.target);
      if (choices.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        choices[
          (index + (e.key === "ArrowDown" ? 1 : choices.length - 1)) %
            choices.length
        ]?.focus();
        return;
      }
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.target.click();
        return;
      }
    }
  }
  const dateTrigger = e.target.closest("[data-open-date]");
  if (dateTrigger && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    openDatePicker(dateTrigger.dataset.openDate, dateTrigger);
    return;
  }
  if (e.key === "Escape" && calendarState) {
    closeDatePicker(true);
    e.stopPropagation();
    return;
  }
  if (e.key === "Enter" && e.target.matches("tr.row")) e.target.click();
  if (e.key === "Escape") close();
});
document.addEventListener("input", (e) => {
  syncCond();
  syncContacts();
  syncBmi();
  const studentSearch = e.target.closest("[data-student-search]");
  if (studentSearch) {
    $("#v_s").value = "";
    renderStudentOptions(studentSearch.value);
    $("#v_student_options").hidden = false;
    studentSearch.setAttribute("aria-expanded", "true");
    return;
  }
  const k = e.target.dataset.q;
  if (!k || k === "range") return;
  ui[k] = e.target.value;
  $("#res").innerHTML = ui.view === "consultations" ? consList() : listV();
});
document.addEventListener("change", async (e) => {
  if (e.target.id === "studentCsvFiles") {
    const input = e.target;
    const files = [...(input.files || [])];
    input.value = "";
    if (files.length) await importStudentCsvFiles(files);
    return;
  }
  if (e.target.id === "backupFile") {
    const input = e.target;
    const file = input.files?.[0];
    input.value = "";
    if (file) await restoreBackupFile(file);
    return;
  }
  if (
    calendarState &&
    e.target.matches("[data-calendar-month], [data-calendar-year]")
  ) {
    if (e.target.matches("[data-calendar-month]")) {
      calendarState.month = Number(e.target.value);
      renderDatePicker(".calendar-month");
    } else {
      calendarState.year = Number(e.target.value);
      renderDatePicker(".calendar-year");
    }
    return;
  }
  syncCond();
  syncContacts();
  syncBmi();
  const k = e.target.dataset.q;
  if (k) {
    ui[k] = e.target.value;
    if (k === "range") {
      ui.range = +ui.range;
      render(1);
      return;
    }
    $("#res").innerHTML = ui.view === "consultations" ? consList() : listV();
  }
  if (e.target.dataset.aChange === "theme") setTheme(e.target.value);
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.id === "sform") submitForm(new FormData(f));
  if (f.id === "vform") {
    const d = Object.fromEntries(new FormData(f));
    ["concern", "treatment", "notes"].forEach(
      (k) => (d[k] = capitalizeFirstText((d[k] || "").trim())),
    );
    const er = !d.sid
      ? "Select a student."
      : !d.date
        ? "Enter the date."
        : !d.concern
          ? "Enter the health concern."
          : d.temp && (d.temp < 30 || d.temp > 45)
            ? "Temperature must be between 30 and 45 °C."
            : "";
    if (er) {
      $("#verr").textContent = er;
      return;
    }
    const vid = f.dataset.vid;
    const existingVisit = vid
      ? DB.visits.find((visit) => visit.id === vid)
      : null;
    if (vid && !existingVisit) {
      toast("Consultation not found.");
      return;
    }
    const previous = existingVisit ? { ...existingVisit } : null;
    const newVisit = existingVisit ? null : { id: uid(), ...d };
    if (existingVisit) Object.assign(existingVisit, d);
    else DB.visits.push(newVisit);
    if (save()) {
      const student = stu(d.sid);
      if (!vid) {
        recordAudit(
          "consultation",
          `Recorded a consultation for ${student ? fullName(student) : "a student"} on ${fmt(d.date)}.`,
        );
      } else if (previous) {
        const labels = {
          sid: "Student",
          date: "Date",
          concern: "Health concern",
          temp: "Temperature",
          treatment: "Treatment",
          notes: "Notes",
        };
        const changedFields = Object.entries(labels)
          .filter(
            ([key]) =>
              String(previous[key] ?? "") !== String(d[key] ?? ""),
          )
          .map(([, label]) => label);
        if (changedFields.length)
          recordAudit(
            "consultation",
            `Updated a consultation for ${student ? fullName(student) : "a student"}. Changed: ${changedFields.join(", ")}.`,
          );
      }
      toast(vid ? "Consultation updated" : "Consultation saved");
      close();
      render();
    } else if (existingVisit) {
      Object.assign(existingVisit, previous);
    } else {
      DB.visits = DB.visits.filter((visit) => visit !== newVisit);
    }
  }
});
function applyTheme(v) {
  if (v === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", v);
}
try {
  applyTheme(localStorage.getItem("medisync.theme") || "system");
} catch (e) {}
const systemThemeMedia = matchMedia("(prefers-color-scheme: dark)");
systemThemeMedia.addEventListener?.("change", () => {
  if (curTheme() === "system") {
    applyTheme("system");
    render(1);
  }
});
function route() {
  const h = location.hash.slice(1);
  if (NAV.some((n) => n[0] === h) && h !== ui.view) {
    ui.view = h;
    ui.sel = ui.form = null;
  }
  render();
}
addEventListener("hashchange", route);
function tick() {
  const d = new Date();
  $("#clock").textContent =
    d.toLocaleDateString("en", {
      weekday: "long",
      day: "numeric",
      month: "short",
      year: "numeric",
    }) +
    " · " +
    d.toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" });
}
tick();
setInterval(tick, 30000);
const obs = new MutationObserver(() => {
  if (!window.lucide || !document.querySelector("i[data-lucide]")) return;
  try {
    lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
  } catch (error) {
    console.error("Failed to render Lucide icons.", error);
  }
  obs.takeRecords();
});
obs.observe(document.body, { childList: true, subtree: true });
addEventListener("resize", () => moveNv(1));
document.fonts && document.fonts.ready.then(() => moveNv(1));
applyAccessibilityPreferences();
themeIcon();
$("#logo").innerHTML = ic("heart");
route();
setTimeout(finishLoading, RM ? 420 : 2750);
