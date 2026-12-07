const P = {
  home: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  act: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  set: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  edit: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  trash:
    '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  heart:
    '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  alg: '<path d="m10.29 3.86-8.18 14.14A2 2 0 0 0 3.83 21h16.34a2 2 0 0 0 1.72-3l-8.18-14.14a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  next: '<path d="m9 18 6-6-6-6"/>',
  arr: '<path d="M7 17 17 7M7 7h10v10"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  mon: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  calendar:
    '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  printer:
    '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>',
  download:
    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
  history:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
};
const LM = {
  home: "layout-dashboard",
  users: "users",
  act: "stethoscope",
  file: "file-text",
  set: "sliders-horizontal",
  plus: "plus",
  search: "search",
  edit: "pencil",
  trash: "trash-2",
  eye: "eye",
  heart: "heart-pulse",
  alg: "triangle-alert",
  back: "chevron-left",
  next: "chevron-right",
  arr: "arrow-up-right",
  moon: "moon",
  ok: "circle-check",
  sun: "sun",
  mon: "monitor",
  calendar: "calendar",
  printer: "printer",
  download: "download",
  history: "history",
  x: "x",
};
const ic = (n) =>
  window.lucide
    ? `<i data-lucide="${LM[n]}"></i>`
    : `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const $ = (s) => document.querySelector(s);
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const uid = () =>
  Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
const today = () => new Date().toISOString().slice(0, 10);
const KEY = "medisync.v1";
const PREFS_KEY = "medisync.preferences.v1";
const AUDIT_KEY = "medisync.audit.v1";
const AUDIT_LIMIT = 500;
const BACKUP_STATUS_KEY = "medisync.backup.lastDownloadedAt";
const BACKUP_REMINDER_MS = 30 * 24 * 60 * 60 * 1000;
const PREFS = { compact: false, largeText: false, reduceMotion: false };
try {
  const savedPrefs = JSON.parse(localStorage.getItem(PREFS_KEY) || "null");
  if (savedPrefs && typeof savedPrefs === "object" && !Array.isArray(savedPrefs))
    Object.keys(PREFS).forEach((key) => (PREFS[key] = savedPrefs[key] === true));
} catch (error) {
  console.error("Could not read saved preferences.", error);
}
const motionPreference = matchMedia("(prefers-reduced-motion:reduce)");
const M = window.Motion,
  EZ = [0.22, 1, 0.36, 1];
let RM = motionPreference.matches || PREFS.reduceMotion;
let LN = null;
try {
  if (window.Lenis && !RM) {
    LN = new Lenis({ lerp: 0.09 });
    requestAnimationFrame(function raf(t) {
      LN.raf(t);
      requestAnimationFrame(raf);
    });
  }
} catch (e) {
  LN = null;
}
function savePreferences() {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(PREFS));
    return true;
  } catch (error) {
    console.error("Could not save preferences.", error);
    toast("Could not save settings in this browser.");
    return false;
  }
}
function lastBackupTimestamp() {
  try {
    const timestamp = Number(localStorage.getItem(BACKUP_STATUS_KEY));
    return Number.isFinite(timestamp) && timestamp > 0 ? timestamp : null;
  } catch (error) {
    console.error("Could not read backup status.", error);
    return null;
  }
}
function applyAccessibilityPreferences(preservingSwitch = null) {
  const root = document.documentElement;
  root.classList.toggle("compact-layout", PREFS.compact);
  root.classList.toggle("large-text", PREFS.largeText);
  RM = motionPreference.matches || PREFS.reduceMotion;
  root.classList.toggle("reduce-motion", RM);
  // Keep native scrolling available instead of stopping Lenis entirely.
  if (LN) LN.options.smoothWheel = !RM;
  if (RM) {
    document.getAnimations?.().forEach((animation) => {
      const target = animation.effect?.target;
      if (
        !(target instanceof Element) ||
        !preservingSwitch?.contains(target)
      ) {
        animation.cancel();
      }
    });
    document
      .querySelectorAll("#main [style*='opacity: 0']")
      .forEach((element) => (element.style.opacity = ""));
  }
}
motionPreference.addEventListener?.("change", () =>
  applyAccessibilityPreferences(),
);
const top0 = () => {
  LN ? LN.scrollTo(0, { immediate: true }) : scrollTo(0, 0);
};
let roots = [];
function syncCond() {
  document.querySelectorAll(".cp").forEach((cp) => {
    const k = [...cp.querySelectorAll("[data-cond]:checked")].map(
      (x) => x.dataset.cond,
    );
    const other = cp.querySelector("#c_other");
    const otherInput = cp.querySelector("#c_oth");
    if (!other || !otherInput) return;
    otherInput.hidden = !other.checked;
    const ot = other.checked
      ? otherInput.value
          .split(/[,;\n]/)
          .map((x) => x.trim())
          .filter(Boolean)
      : [];
    cp.querySelector("#f_conditions").value = [...k, ...ot].join(", ");
  });

  document.querySelectorAll(".check-group").forEach((group) => {
    const hidden = group.querySelector('input[type="hidden"]');
    if (!hidden) return;
    const selected = [
      ...group.querySelectorAll(
        'input[type="checkbox"]:not(.other-review-toggle):checked',
      ),
    ].map((input) => input.value);
    const otherToggle = group.querySelector(".other-review-toggle");
    const otherInput = group.querySelector(".other-review-text");
    if (otherToggle && otherInput) {
      otherInput.hidden = !otherToggle.checked;
      if (otherToggle.checked) {
        selected.push(
          ...otherInput.value
            .split(/[,;\n]/)
            .map((item) => item.trim())
            .filter(Boolean),
        );
      }
    }
    hidden.value = [...new Set(selected)].join(", ");
  });
}
function syncContacts() {
  const container = document.querySelector(".emergency-contacts");
  const hidden = $("#emergencyContacts");
  if (!container || !hidden) return;
  const availability = $("#contactAvailability")?.value || "available";
  if (availability === "na") {
    hidden.value = "N/A";
    container.querySelector(".emergency-contact-list").hidden = true;
    container.querySelector("[data-add-contact]").hidden = true;
    return;
  }
  container.querySelector(".emergency-contact-list").hidden = false;
  container.querySelector("[data-add-contact]").hidden = false;
  const contacts = [...container.querySelectorAll("[data-contact-row]")]
    .map((row) => ({
      name: row.querySelector(".contact-name")?.value.trim() || "",
      relationship:
        row.querySelector(".contact-relationship")?.value.trim() || "",
      age: row.querySelector(".contact-age")?.value.trim() || "",
      phone: row.querySelector(".contact-phone")?.value.trim() || "",
    }))
    .filter((contact) => Object.values(contact).some((value) => value !== ""));
  hidden.value = JSON.stringify(contacts);
}
function hasEmergencyContact(student) {
  if (student.emergencyContacts === "N/A") return false;
  if (!student.emergencyContacts) return Boolean(student.ecPhone);
  try {
    const contacts = JSON.parse(student.emergencyContacts);
    if (Array.isArray(contacts)) {
      return contacts.some((contact) => contact.name || contact.phone);
    }
  } catch (e) {}
  return Boolean(student.ecPhone);
}
function syncBmi() {
  const height = Number($("#f_height")?.value);
  const weight = Number($("#f_weight")?.value);
  const tracker = $(".bmi-value");
  if (!tracker) return;
  if (!(height > 0 && weight > 0)) {
    tracker.innerHTML = "Not calculated";
    tracker.className = "bmi-value";
    return;
  }
  const bmi = weight / (height / 100) ** 2;
  const studentAge = age($("#f_dob")?.value);
  const status =
    studentAge === ""
      ? "Add date of birth"
      : studentAge < 20
        ? "Use age-specific growth chart"
        : bmi < 18.5
          ? "Underweight"
          : bmi < 25
            ? "Normal weight"
            : bmi < 30
              ? "Overweight"
              : "Obese";
  tracker.innerHTML = `<strong>${bmi.toFixed(1)}</strong><span>${status}</span>`;
  tracker.className = "bmi-value";
}
const curTheme = () => {
  try {
    return localStorage.getItem("medisync.theme") || "system";
  } catch (e) {
    return "system";
  }
};
function themeIcon() {
  const t = curTheme(),
    b = $("#thb");
  b.innerHTML = ic({ system: "mon", light: "sun", dark: "moon" }[t]);
  b.setAttribute("aria-label", "Theme: " + t + ". Click to change");
}
function setTheme(v) {
  const previous = curTheme();
  let saved = true;
  try {
    localStorage.setItem("medisync.theme", v);
  } catch (error) {
    saved = false;
    console.error("Could not save theme preference.", error);
    toast("Theme changed, but could not be saved in this browser.");
  }
  if (saved && previous !== v) recordAudit("settings", `Changed theme to ${v}.`);
  const apply = () => {
    applyTheme(v);
    render(1);
    themeIcon();
  };
  const root = document.documentElement;
  root.classList.add("theme-changing");
  setTimeout(() => root.classList.remove("theme-changing"), 520);
  if (document.startViewTransition && !RM) {
    const r = $("#thb").getBoundingClientRect(),
      x = r.left + r.width / 2,
      y = r.top + r.height / 2,
      rad = Math.hypot(
        Math.max(x, innerWidth - x),
        Math.max(y, innerHeight - y),
      );
    try {
      document
        .startViewTransition(apply)
        .ready.then(() =>
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${rad}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 700,
              easing: "cubic-bezier(.22,1,.36,1)",
              pseudoElement: "::view-transition-new(root)",
            },
          ),
        )
        .catch(() => {});
    } catch (e) {
      apply();
    }
  } else {
    const d = document.documentElement;
    d.classList.add("tt");
    apply();
    setTimeout(() => d.classList.remove("tt"), 500);
  }
}
let DB = { students: [], visits: [] };
let ui = {
  view: "dashboard",
  sel: null,
  form: null,
  q: "",
  fc: "all",
  fg: "all",
  sort: "name",
  range: 6,
  fcond: "all",
  vq: "",
  vm: "all",
  reportPages: { allergies: 0, conditions: 0, medications: 0 },
};
try {
  const r = localStorage.getItem(KEY);
  if (r) {
    const d = JSON.parse(r);
    if (d && Array.isArray(d.students) && Array.isArray(d.visits)) DB = d;
  }
} catch (e) {}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(DB));
    return true;
  } catch (e) {
    toast("Could not save in this browser. Export a backup from Settings.");
    return false;
  }
}
function toast(m) {
  const bad = /fix the|could not|isn’t a valid|record first|manually/i.test(m),
    box = $("#toasts"),
    t = document.createElement("div");
  if (!box) return;
  t.className = "toast" + (bad ? " bad" : "");
  t.setAttribute("role", bad ? "alert" : "status");
  t.innerHTML = `${ic(bad ? "alg" : "ok")}<span class="toast-message"></span><button class="toast-close" type="button" aria-label="Dismiss notification">${ic("x")}</button>`;
  t.querySelector(".toast-message").textContent = m;
  while (box.children.length >= 3) {
    const oldest = box.firstElementChild;
    clearTimeout(oldest.toastTimer);
    oldest.remove();
  }
  const dismiss = () => {
    if (!t.isConnected || t.classList.contains("is-leaving")) return;
    clearTimeout(t.toastTimer);
    t.classList.remove("is-visible");
    t.classList.add("is-leaving");
    setTimeout(() => t.remove(), RM ? 0 : 180);
  };
  t.querySelector(".toast-close").addEventListener("click", dismiss);
  box.append(t);
  requestAnimationFrame(() => t.classList.add("is-visible"));
  t.toastTimer = setTimeout(dismiss, 3000);
}
let AUDIT = [];
try {
  const storedAudit = localStorage.getItem(AUDIT_KEY);
  if (storedAudit) {
    const parsedAudit = JSON.parse(storedAudit);
    if (!Array.isArray(parsedAudit))
      throw new Error("Stored activity log is not a list.");
    AUDIT = parsedAudit
      .filter(
        (entry) =>
          entry &&
          typeof entry.id === "string" &&
          typeof entry.kind === "string" &&
          typeof entry.description === "string" &&
          typeof entry.at === "string" &&
          Number.isFinite(Date.parse(entry.at)),
      )
      .slice(0, AUDIT_LIMIT);
    if (AUDIT.length !== parsedAudit.length)
      console.warn("Ignored invalid entries in the saved activity log.");
  }
} catch (error) {
  console.error("Could not read the saved activity log.", error);
  toast("Could not read the activity log saved in this browser.");
}
function saveAudit(next, failureMessage) {
  try {
    localStorage.setItem(AUDIT_KEY, JSON.stringify(next));
    AUDIT = next;
    return true;
  } catch (error) {
    console.error("Could not update the activity log.", error);
    toast(failureMessage);
    return false;
  }
}
function recordAudit(kind, description) {
  const event = {
    id: uid(),
    kind,
    description,
    at: new Date().toISOString(),
  };
  return saveAudit(
    [event, ...AUDIT].slice(0, AUDIT_LIMIT),
    "The change was saved, but its activity log entry could not be saved.",
  );
}
function deleteAuditEntry(id) {
  const next = AUDIT.filter((entry) => entry.id !== id);
  if (next.length === AUDIT.length) return false;
  return saveAudit(next, "Could not delete the activity entry.");
}
function clearAuditLog() {
  if (!AUDIT.length) return true;
  return saveAudit([], "Could not clear the activity log.");
}
const has = (v) =>
  !!v && !/^(none|n\/a|na|nil|no|-)\.?$/i.test(String(v).trim());
const KNOWN = [
  "Asthma",
  "Allergic rhinitis",
  "Eczema",
  "Diabetes",
  "Epilepsy",
  "Hypertension",
  "Heart condition",
  "Anemia",
  "Migraine",
  "ADHD",
  "Scoliosis",
  "Vision impairment",
  "Hearing impairment",
];
const items = (v) =>
  has(v)
    ? [
        ...new Set(
          String(v)
            .split(/[,;\n]/)
            .map((s) => s.trim())
            .filter(Boolean)
            .map(
              (s) =>
                KNOWN.find((k) => k.toLowerCase() === s.toLowerCase()) ||
                (s.length <= 6 && s === s.toUpperCase()
                  ? s
                  : s[0].toUpperCase() + s.slice(1).toLowerCase()),
            ),
        ),
      ]
    : [];
const fullName = (s) =>
  [
    normalizeStudentText("lastName", s.lastName),
    [
      normalizeStudentText("firstName", s.firstName),
      normalizeStudentText("middleName", s.middleName),
    ]
      .filter(Boolean)
      .join(" "),
    normalizeStudentText("suffix", s.suffix),
  ]
    .filter(Boolean)
    .join(", ");
const age = (d) => {
  if (!d) return "";
  const b = new Date(d),
    n = new Date();
  let a = n.getFullYear() - b.getFullYear();
  if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--;
  return a;
};
const fmt = (d) =>
  d
    ? new Date(d + "T00:00").toLocaleDateString("en", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";
const stu = (id) => DB.students.find((s) => s.id === id);
const lastVisit = (id) =>
  DB.visits
    .filter((v) => v.sid === id)
    .sort((a, b) => b.date.localeCompare(a.date))[0];

/* One field definition drives both Add and Edit, so they always match. [key,label,type,required,options] */
const F = [
  [
    "Student identification",
    [
      ["lastName", "Last name", "text", 1],
      ["firstName", "First name", "text", 1],
      ["middleName", "Middle name", "text"],
      ["studentId", "Student ID", "text", 1],
      ["suffix", "Suffix", "text"],
      ["dob", "Date of birth", "date", 1],
      ["sex", "Sex", "select", 0, ["", "Female", "Male"]],
      ["grade", "Grade / section", "text", 0],
    ],
  ],
  [
    "Health profile",
    [
      [
        "bloodType",
        "Blood type",
        "select",
        0,
        ["", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
      ],
      ["height", "Height (cm)", "number"],
      ["weight", "Weight (kg)", "number"],
      ["bmi", "BMI", "bmi"],
    ],
  ],
  [
    "Medical information",
    [
      ["conditions", "Existing conditions", "cond"],
      ["allergies", "Allergies", "area"],
      ["medications", "Medications", "area"],
    ],
  ],
  [
    "Past medical history",
    [
      [
        "pastMedicalHistory",
        "Past medical history",
        "checks",
        0,
        [
          "Hypertension",
          "Diabetes mellitus",
          "Bronchial asthma",
          "Tuberculosis",
          "Cancer",
          "Mental illness",
        ],
      ],
    ],
  ],
  [
    "Family medical history",
    [
      [
        "familyMedicalHistory",
        "Family medical history",
        "checks",
        0,
        [
          "Hypertension",
          "Diabetes mellitus",
          "Bronchial asthma",
          "Tuberculosis",
          "Cancer",
          "Mental illness",
        ],
      ],
    ],
  ],
  [
    "OB-Gyne history",
    [
      ["menarche", "Menarche", "text"],
      ["menstrualInterval", "Interval", "text"],
      ["menstrualDuration", "Duration / amount", "text"],
      ["menstrualSymptoms", "Symptoms", "area"],
    ],
  ],
  [
    "Social history",
    [
      [
        "personalSocialHistory",
        "Personal and social history",
        "checks",
        0,
        [
          "Home",
          "Education",
          "Activities",
          "Drugs",
          "Alcohol",
          "Tobacco",
          "Sexuality and gender",
          "Safety",
          "Suicide",
        ],
      ],
    ],
  ],
  [
    "Review of systems",
    [
      [
        "reviewSystems",
        "Review of systems",
        "checks",
        0,
        [
          "Headache",
          "Weight change",
          "Difficulty breathing",
          "Chest pain",
          "Palpitations",
          "Abdominal pain",
          "Bowel irregularity",
          "Urinary problem",
          "Anxiety attacks",
          "Menstrual problems",
        ],
      ],
      [
        "physicalReview",
        "Physical findings",
        "checks",
        0,
        [
          "Vision passed",
          "Vision failed",
          "Auditory passed",
          "Auditory failed",
          "Normal skin",
          "Presence of lice",
          "Redness of skin",
          "White spots",
          "Flaky skin",
          "Infected wounds",
          "Normal lungs",
          "Rales",
          "Wheeze",
          "Murmur",
          "Irregular heart rate",
          "Normal abdomen",
          "Distended abdomen",
          "Tenderness",
          "Dysmenorrhea",
        ],
      ],
    ],
  ],
  [
    "Immunizations and nutrition",
    [
      ["immunizations", "Immunization history", "area"],
      ["nutrition", "Nutrition", "area"],
    ],
  ],
  [
    "Emergency contacts",
    [["emergencyContacts", "Emergency contacts", "contacts"]],
  ],
  ["Health notes", [["notes", "Observations and notes", "area"]]],
];
const KEYS = F.flatMap((s) => s[1]).filter((field) => field[2] !== "bmi");
const STUDENT_NAME_FIELDS = new Set([
  "firstName",
  "middleName",
  "lastName",
  "suffix",
]);
const STUDENT_TEXT_FIELDS = new Set(
  KEYS.filter(([, , type]) =>
    ["text", "area", "cond", "checks"].includes(type),
  )
    .map(([key]) => key)
    .filter((key) => key !== "studentId" && key !== "suffix"),
);
const capitalizeNameWords = (value) => {
  const text = String(value ?? "").trim();
  if (/^(ii|iii|iv|v)$/i.test(text)) return text.toUpperCase();
  return text
    .toLowerCase()
    .replace(/(^|[\s'’-])(\p{L})/gu, (_, prefix, letter) =>
      prefix + letter.toUpperCase(),
    );
};
const capitalizeFirstText = (value) =>
  String(value ?? "").replace(/^(\s*)(\p{L})/u, (_, prefix, letter) =>
    prefix + letter.toUpperCase(),
  );
function normalizeEmergencyContacts(value) {
  const text = String(value ?? "").trim();
  if (!text || text.toUpperCase() === "N/A") return text;
  let contacts;
  try {
    contacts = JSON.parse(text);
  } catch {
    return text;
  }
  if (!Array.isArray(contacts)) return text;
  return JSON.stringify(
    contacts.map((contact) => {
      if (!contact || typeof contact !== "object" || Array.isArray(contact))
        return contact;
      return {
        ...contact,
        name: capitalizeNameWords(contact.name),
        relationship: capitalizeFirstText(contact.relationship),
      };
    }),
  );
}
function normalizeStudentText(key, value) {
  if (typeof value !== "string") return value;
  if (key === "emergencyContacts") return normalizeEmergencyContacts(value);
  if (STUDENT_NAME_FIELDS.has(key)) return capitalizeNameWords(value);
  if (STUDENT_TEXT_FIELDS.has(key)) return capitalizeFirstText(value);
  if (key === "ecName") return capitalizeNameWords(value);
  if (key === "ecRelation") return capitalizeFirstText(value);
  return value;
}
function normalizeStudentRecord(record) {
  const normalized = { ...record };
  KEYS.forEach(([key]) => {
    if (typeof normalized[key] === "string")
      normalized[key] = normalizeStudentText(key, normalized[key]);
  });
  ["ecName", "ecRelation"].forEach((key) => {
    if (typeof normalized[key] === "string")
      normalized[key] = normalizeStudentText(key, normalized[key]);
  });
  return normalized;
}
function normalizeVisitRecord(record) {
  const normalized = { ...record };
  ["concern", "treatment", "notes"].forEach((key) => {
    if (typeof normalized[key] === "string")
      normalized[key] = capitalizeFirstText(normalized[key]);
  });
  return normalized;
}
