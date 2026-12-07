function condH(l, val, v) {
  const sel = items(val),
    oth = sel.filter((c) => !KNOWN.includes(c));
  const knownConditions = [...KNOWN].sort((a, b) => a.localeCompare(b));
  return `<div class="full cp condition-picker"><label>${l}</label><input type="hidden" name="conditions" id="f_conditions" value="${v}"><div class="chips" aria-label="Known conditions">${knownConditions.map((c) => `<label class="condition-chip"><input type="checkbox" data-cond="${esc(c)}" ${sel.includes(c) ? "checked" : ""}><span>${esc(c)}</span></label>`).join("")}<label class="condition-chip other-condition-chip"><input type="checkbox" id="c_other" ${oth.length ? "checked" : ""}><span>Other</span></label></div><input id="c_oth" placeholder="Enter any other condition, separated by commas" value="${esc(oth.join(", "))}" ${oth.length ? "" : "hidden"}></div>`;
}
function checkGroupH(key, val, options) {
  const selected = items(val);
  const custom = selected.filter((item) => !options.includes(item));
  const prompt =
    {
      pastMedicalHistory: "Select any previous diagnoses",
      familyMedicalHistory: "Select conditions reported in the family",
      personalSocialHistory: "Select all applicable areas",
      reviewSystems: "Select any reported symptoms",
      physicalReview: "Select any observed findings",
    }[key] || "Select all that apply";
  return `<div class="full check-group" data-check-key="${esc(key)}">
    <label>${esc(prompt)}</label>
    <input type="hidden" name="${esc(key)}" value="${esc(val ?? "")}">
    <div class="check-grid">
      ${options.map((option) => `<label class="review-check"><input type="checkbox" value="${esc(option)}" ${selected.includes(option) ? "checked" : ""}><span>${esc(option)}</span></label>`).join("")}
      <label class="review-check other-review-check"><input type="checkbox" class="other-review-toggle" ${custom.length ? "checked" : ""}><span>Other</span></label>
    </div>
    <input class="other-review-text" placeholder="Specify other items" value="${esc(custom.join(", "))}" ${custom.length ? "" : "hidden"}>
  </div>`;
}
function contactsH(val, error = "") {
  let contacts = [];
  const unavailable =
    String(val || "")
      .trim()
      .toUpperCase() === "N/A";
  try {
    if (!unavailable) {
      contacts = Array.isArray(JSON.parse(val || "[]")) ? JSON.parse(val) : [];
    }
  } catch (e) {}
  contacts = contacts.filter(
    (contact) =>
      contact.name || contact.relationship || contact.age || contact.phone,
  );
  if (!contacts.length && !unavailable)
    contacts = [{ name: "", relationship: "", age: "", phone: "" }];
  return `<div class="full emergency-contacts">
    <input type="hidden" name="emergencyContacts" id="emergencyContacts" value="${esc(val || "")}">
    <div class="contact-availability">
      <label for="contactAvailability">Emergency contact availability</label>
      <select id="contactAvailability" class="contact-availability-select">
        <option value="available" ${unavailable ? "" : "selected"}>Available</option>
        <option value="na" ${unavailable ? "selected" : ""}>N/A</option>
      </select>
    </div>
    <div class="emergency-contact-list">
      <table class="emergency-contact-table" aria-label="Emergency contacts">
        <colgroup><col><col><col><col><col></colgroup>
        <thead><tr><th scope="col">Full name</th><th scope="col">Relationship</th><th scope="col">Age</th><th scope="col">Contact number</th><th scope="col" aria-label="Actions"></th></tr></thead>
        <tbody>
          ${contacts
            .map(
              (
                contact,
                index,
              ) => `<tr class="emergency-contact-row" data-contact-row="${index}">
            <td><input class="contact-name" value="${esc(contact.name)}" aria-label="Full name"></td>
            <td><input class="contact-relationship" value="${esc(contact.relationship)}" placeholder="Mother, brother, guardian" aria-label="Relationship"></td>
            <td><input class="contact-age" type="number" min="0" max="150" value="${esc(contact.age)}" aria-label="Age"></td>
            <td><input class="contact-phone" type="tel" value="${esc(contact.phone)}" placeholder="+63..." aria-label="Contact number"></td>
            <td class="contact-actions"><button class="btn s d remove-contact" type="button" data-remove-contact aria-label="Remove contact">${ic("trash")}</button></td>
          </tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>
    <button class="btn s" type="button" data-add-contact>${ic("plus")}Add another contact</button>
    ${error ? `<div class="err">${esc(error)}</div>` : ""}
  </div>`;
}
function fieldH(f, val, err) {
  const [k, l, t, r, o] = f;
  const id = "f_" + k,
    normalizedVal = normalizeStudentText(k, val),
    v = esc(normalizedVal ?? "");
  if (t === "cond") return condH(l, normalizedVal, v);
  if (t === "checks") return checkGroupH(k, normalizedVal, o);
  if (t === "contacts") return contactsH(normalizedVal, err);
  if (t === "bmi")
    return `<div class="full bmi-tracker"><div class="bmi-tracker-heading"><label>BMI</label></div><div class="bmi-value" id="bmiValue">Not calculated</div></div>`;
  const labelId = t === "date" ? `${id}_display` : id;
  const lab = `<label for="${labelId}">${l}${r ? " <em>*</em>" : ""}</label>`;
  let c =
    t === "select"
      ? `<select id="${id}" name="${k}" class="${err ? "bad" : ""}">${o.map((x) => `<option ${x === val ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>`
      : t === "area"
        ? `<textarea id="${id}" name="${k}">${v}</textarea>`
        : t === "date"
          ? `<div class="date-control"><input id="${id}_display" class="date-display ${err ? "bad" : ""}" type="text" value="${esc(fmt(val))}" placeholder="Choose date" readonly aria-haspopup="dialog" aria-expanded="false" data-open-date="${id}" aria-label="${esc(l)}"><input id="${id}" name="${k}" type="hidden" value="${v}" data-date-max="${today()}"><button class="date-picker-button" type="button" data-open-date="${id}" aria-label="Choose ${esc(l)}">${ic("calendar")}</button></div>`
          : `<input id="${id}" name="${k}" type="${t}" value="${v}" class="${err ? "bad" : ""}" ${t === "number" ? 'min="0" step="any"' : ""}>`;
  return `<div class="${t === "area" ? "full" : ""}">${lab}${c}${err ? `<div class="err">${err}</div>` : ""}</div>`;
}

function validate(v, selfId) {
  const e = {};
  F.forEach((s) =>
    s[1].forEach((f) => {
      if (f[3] && !String(v[f[0]] || "").trim()) e[f[0]] = "Required.";
    }),
  );
  if (v.dob && v.dob > today()) e.dob = "Date of birth can’t be in the future.";
  ["height", "weight"].forEach((k) => {
    if (v[k] !== "" && !(Number(v[k]) > 0)) e[k] = "Enter a number above 0.";
  });
  if (
    !e.studentId &&
    DB.students.some(
      (s) =>
        s.id !== selfId &&
        s.studentId.toLowerCase() === v.studentId.trim().toLowerCase(),
    )
  )
    e.studentId = "This Student ID already has a record.";
  if (v.emergencyContacts && v.emergencyContacts !== "N/A") {
    try {
      const contacts = JSON.parse(v.emergencyContacts);
      contacts.forEach((contact, index) => {
        if (contact.phone && !/^[\d\s+()\-]{6,20}$/.test(contact.phone)) {
          e.emergencyContacts = `Check the contact number for contact ${index + 1}.`;
        }
      });
    } catch (error) {
      e.emergencyContacts = "Check the emergency contact information.";
    }
  }
  return e;
}

function formV(errs = {}, vals) {
  const rec = ui.form.id ? stu(ui.form.id) : null;
  const v = { ...(vals || rec || {}) };
  if (!v.emergencyContacts && (v.ecName || v.ecRelation || v.ecPhone)) {
    v.emergencyContacts = JSON.stringify([
      {
        name: v.ecName || "",
        relationship: v.ecRelation || "",
        age: "",
        phone: v.ecPhone || "",
      },
    ]);
  }
  return `<p class="muted student-form-intro">${rec ? esc(fullName(rec)) + " · " : ""}Fields marked * are required.</p>
<form id="sform" novalidate>${F.map(([t, fs]) => `<div class="card student-form-section"><h2>${t}</h2><div class="fg">${fs.map((f) => fieldH(f, v[f[0]], errs[f[0]])).join("")}</div></div>`).join("")}
<div class="qa"><button class="btn p" type="submit">${rec ? "Save changes" : "Save record"}</button><button class="btn" type="button" data-a="cancel">Cancel</button></div></form>`;
}

function submitForm(fd) {
  const v = {};
  KEYS.forEach((f) => (v[f[0]] = String(fd.get(f[0]) ?? "").trim()));
  Object.assign(v, normalizeStudentRecord(v));
  const id = ui.form.id,
    previous = id ? { ...stu(id) } : null,
    e = validate(v, id);
  if (Object.keys(e).length) {
    $("#main").innerHTML = formV(e, v);
    toast("Please fix the highlighted fields.");
    $("#main .err")?.scrollIntoView({ block: "center" });
    return;
  }
  let rec;
  if (id) {
    rec = stu(id);
    Object.assign(rec, v);
  } else {
    rec = { id: uid(), createdAt: Date.now() };
    Object.assign(rec, v);
    DB.students.push(rec);
  }
  rec.updatedAt = Date.now();
  if (save()) {
    const subject = `${fullName(rec)} (ID ${rec.studentId})`;
    if (!previous) {
      recordAudit("student", `Added student profile for ${subject}.`);
    } else {
      const changedFields = KEYS.filter(
        ([key]) =>
          JSON.stringify(previous[key] ?? "") !==
          JSON.stringify(v[key] ?? ""),
      ).map(([, label]) => label);
      if (changedFields.length)
        recordAudit(
          "student",
          `Updated student profile for ${subject}. Changed: ${changedFields.join(", ")}.`,
        );
    }
    toast(id ? "Record updated" : "Record saved");
    ui.form = null;
    ui.sel = rec.id;
    render();
  } else if (previous) {
    Object.assign(rec, previous);
  } else {
    DB.students = DB.students.filter((student) => student !== rec);
  }
}

function flags(s) {
  return (
    (items(s.allergies).length ? `<span class="chip w">Allergies</span>` : "") +
    (items(s.conditions).length ? `<span class="chip">Conditions</span>` : "")
  );
}
function listV() {
  let L = DB.students.slice();
  const q = ui.q.toLowerCase().trim();
  if (q)
    L = L.filter((s) =>
      [
        s.studentId,
        s.firstName,
        s.middleName || "",
        s.lastName,
        s.suffix || "",
        s.firstName + " " + s.lastName,
        [s.firstName, s.middleName, s.lastName, s.suffix]
          .filter(Boolean)
          .join(" "),
        s.lastName + " " + s.firstName,
        s.conditions || "",
      ].some((x) => x.toLowerCase().includes(q)),
    );
  if (ui.fcond !== "all")
    L = L.filter((s) => items(s.conditions).includes(ui.fcond));
  if (ui.fc === "allergy") L = L.filter((s) => has(s.allergies));
  if (ui.fc === "cond") L = L.filter((s) => has(s.conditions));
  if (ui.fc === "med") L = L.filter((s) => has(s.medications));
  if (ui.fc === "noec") L = L.filter((s) => !hasEmergencyContact(s));
  if (ui.fg !== "all") L = L.filter((s) => s.grade === ui.fg);
  L.sort((a, b) =>
    ui.sort === "recent"
      ? b.updatedAt - a.updatedAt
      : ui.sort === "id"
        ? a.studentId.localeCompare(b.studentId, undefined, { numeric: true })
        : fullName(a).localeCompare(fullName(b)),
  );
  if (!DB.students.length)
    return `<div class="empty"><b>No health records yet</b>Add the first student record to get started.<br><br><button class="btn p" data-a="new">${ic("plus")}Add health record</button></div>`;
  if (!L.length)
    return `<div class="empty"><b>No matching records</b>Try a different name, ID or filter.</div>`;
  return `<div class="tw"><table><thead><tr><th>Student</th><th>ID</th><th>Grade</th><th>Health flags</th><th>Last visit</th></tr></thead><tbody>${L.map(
    (s) => {
      const lv = lastVisit(s.id);
      return `<tr class="row" data-a="open" data-id="${s.id}" tabindex="0"><td><b>${esc(fullName(s))}</b><div class="muted">${age(s.dob)} yrs</div></td><td>${esc(s.studentId)}</td><td>${esc(normalizeStudentText("grade", s.grade)) || "–"}</td><td>${flags(s) || '<span class="muted">None recorded</span>'}</td><td>${lv ? fmt(lv.date) : "–"}</td></tr>`;
    },
  ).join(
    "",
  )}</tbody></table></div><div class="note">${L.length} of ${DB.students.length} records</div>`;
}
function studV() {
  const gr = [
    ...new Set(DB.students.map((s) => s.grade).filter(Boolean)),
  ].sort();
  const commonConditions = [...KNOWN].sort((a, b) => a.localeCompare(b));
  const cc = {};
  DB.students.forEach((s) =>
    items(s.conditions).forEach((c) => (cc[c] = (cc[c] || 0) + 1)),
  );
  const oc = Object.keys(cc)
    .filter((c) => !KNOWN.includes(c))
    .sort();
  if (ui.fcond !== "all" && !cc[ui.fcond] && !KNOWN.includes(ui.fcond))
    ui.fcond = "all";
  const co = (c) =>
    `<option value="${esc(c)}" ${ui.fcond === c ? "selected" : ""}>${esc(c)} (${cc[c] || 0})</option>`;
  return `<div class="card"><div class="bar student-filters"><div class="sr"><input data-q="q" type="search" placeholder="Search by name or student ID" value="${esc(ui.q)}" aria-label="Search students" id="sq"></div>
<select data-q="fc" aria-label="Filter by health flag"><option value="all">All records</option><option value="allergy" ${ui.fc == "allergy" ? "selected" : ""}>With allergies</option><option value="cond" ${ui.fc == "cond" ? "selected" : ""}>With conditions</option><option value="med" ${ui.fc == "med" ? "selected" : ""}>On medication</option><option value="noec" ${ui.fc == "noec" ? "selected" : ""}>No emergency contact</option></select>
<select class="condition-filter" data-q="fcond" aria-label="Filter by condition"><option value="all">All conditions</option><optgroup label="Common conditions">${commonConditions.map(co).join("")}</optgroup>${oc.length ? `<optgroup label="Other recorded">${oc.map(co).join("")}</optgroup>` : ""}</select>
<select data-q="fg" aria-label="Filter by grade"><option value="all">All grades</option>${gr.map((g) => `<option ${ui.fg === g ? "selected" : ""}>${esc(g)}</option>`).join("")}</select>
<select data-q="sort" aria-label="Sort"><option value="name">Sort: Name</option><option value="id" ${ui.sort == "id" ? "selected" : ""}>Sort: Student ID</option><option value="recent" ${ui.sort == "recent" ? "selected" : ""}>Sort: Recently updated</option></select></div>
<div id="res">${listV()}</div></div>`;
}

function profileV() {
  const s = stu(ui.sel);
  if (!s) {
    ui.sel = null;
    return studV();
  }
  const sec = (t, ks, className = "") =>
    `<div class="card ${className} ${ks.some((k) => String(s[k] ?? "").trim()) ? "" : "print-empty"}"><h2>${t}</h2><dl>${ks
      .map((k) => {
        const f = KEYS.find((x) => x[0] === k);
        const recorded = String(s[k] ?? "").trim() !== "";
        const emptyClass = recorded ? "" : ' class="print-empty"';
        return `<dt${emptyClass}>${f[1]}</dt><dd${emptyClass}>${esc(normalizeStudentText(k, s[k])) || '<span class="muted">Not recorded</span>'}</dd>`;
      })
      .join("")}</dl></div>`;
  const vs = DB.visits
    .filter((v) => v.sid === s.id)
    .sort((a, b) => b.date.localeCompare(a.date));
  const savedContacts = normalizeStudentText(
    "emergencyContacts",
    s.emergencyContacts ||
    (s.ecName || s.ecRelation || s.ecPhone
      ? JSON.stringify([
          {
            name: s.ecName || "",
            relationship: s.ecRelation || "",
            age: "",
            phone: s.ecPhone || "",
          },
        ])
      : ""),
  );
  let bmiMarkup = '<span class="muted">Not calculated</span>';
  if (Number(s.height) > 0 && Number(s.weight) > 0) {
    const bmi = Number(s.weight) / (Number(s.height) / 100) ** 2;
    const studentAge = age(s.dob);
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
    bmiMarkup = `<strong>${bmi.toFixed(1)}</strong> <span class="muted">${status}</span>`;
  }
  let emergencyMarkup = '<span class="muted">Not recorded</span>';
  if (savedContacts === "N/A") {
    emergencyMarkup = '<span class="chip">N/A</span>';
  } else if (savedContacts) {
    try {
      const contacts = JSON.parse(savedContacts);
      if (Array.isArray(contacts) && contacts.length) {
        emergencyMarkup = contacts
          .filter((contact) => contact.name || contact.phone)
          .map(
            (contact) =>
              `<div class="profile-contact"><b>${esc(capitalizeNameWords(contact.name || "Unnamed contact"))}</b><div class="muted">${esc([normalizeStudentText("ecRelation", contact.relationship), contact.age ? `${contact.age} yrs` : "", contact.phone].filter(Boolean).join(" · "))}</div></div>`,
          )
          .join("");
      }
    } catch (e) {}
  }
  return `<div class="print-document-heading"><span>MediSync</span><strong>Student health record</strong></div>
<button class="btn s" data-a="back" style="margin-bottom:14px">${ic("back")}All records</button>
<div class="hd profile-header"><div><h2>${esc(fullName(s))}</h2><span class="muted">ID ${esc(s.studentId)} · ${age(s.dob)} yrs · ${esc(normalizeStudentText("grade", s.grade)) || "No grade set"}</span></div>
<div class="a profile-actions"><button class="btn" data-a="print-profile" aria-label="Print student profile">${ic("printer")}Print</button><button class="btn" data-a="visit" data-sid="${s.id}">${ic("act")}Add consultation</button><button class="btn" data-a="edit" data-id="${s.id}">${ic("edit")}Edit</button><button class="btn d" data-a="del" data-id="${s.id}">${ic("trash")}Delete</button></div></div>
<div class="grid g2 profile-record-grid" style="margin-bottom:16px"><div class="grid">${sec("Student identification", ["lastName", "firstName", "middleName", "studentId", "suffix", "dob", "sex", "grade"], "profile-identification")}${sec("Medical information", ["conditions", "allergies", "medications"])}${sec("Past and family history", ["pastMedicalHistory", "familyMedicalHistory"])}${sec("Social history", ["personalSocialHistory"])}${sec("Review of systems", ["reviewSystems", "physicalReview"])}</div>
<div class="grid" style="align-content:start">${sec("Health profile", ["bloodType", "height", "weight"])}<div class="card bmi-profile-card ${Number(s.height) > 0 && Number(s.weight) > 0 ? "" : "print-empty"}"><div class="bmi-profile-heading"><h2>BMI</h2></div><div class="bmi-profile-value">${bmiMarkup}</div></div>${sec("OB-Gyne history", ["menarche", "menstrualInterval", "menstrualDuration", "menstrualSymptoms"])}${sec("Immunizations and nutrition", ["immunizations", "nutrition"])}<div class="card ${emergencyMarkup && !emergencyMarkup.includes("Not recorded") ? "" : "print-empty"}"><h2>Emergency contacts</h2>${emergencyMarkup}</div>${sec("Health notes", ["notes"], "profile-notes")}</div></div>
<div class="card profile-consultation-history"><h2>Consultation history</h2>${vs.length ? visTable(vs, false) : '<div class="empty"><b>No consultations yet</b>Record a visit to start the history.</div>'}</div>`;
}

function visTable(vs, showName) {
  return `<div class="tw"><table class="consultation-table${showName ? " with-student" : ""}">
    <thead><tr><th>Date</th>${showName ? "<th>Student</th>" : ""}<th>Concern</th><th>Temp</th><th>Treatment / notes</th><th class="consultation-actions-heading">Actions</th></tr></thead>
    <tbody>${vs
      .map((v) => {
        const s = stu(v.sid);
        const visit = normalizeVisitRecord(v);
        const studentCell = showName
          ? `<td>${s ? `<a href="#students" data-a="open" data-id="${s.id}">${esc(fullName(s))}</a>` : "–"}</td>`
          : "";
        return `<tr><td>${fmt(v.date)}</td>${studentCell}<td>${esc(visit.concern)}</td><td>${v.temp ? esc(v.temp) + " °C" : "–"}</td><td>${esc([visit.treatment, visit.notes].filter(Boolean).join(" — ")) || "–"}</td><td><div class="consultation-actions"><button class="btn s" data-a="viewv" data-vid="${v.id}" aria-label="View consultation summary">${ic("eye")}</button><button class="btn s" data-a="visit" data-vid="${v.id}" aria-label="Edit consultation">${ic("edit")}</button><button class="btn s d" data-a="delv" data-vid="${v.id}" aria-label="Delete consultation">${ic("trash")}</button></div></td></tr>`;
      })
      .join("")}</tbody>
  </table></div>`;
}
