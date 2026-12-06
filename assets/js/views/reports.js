function repV() {
  const S = DB.students;
  const blk = (t, L, fn) =>
    `<div class="card" style="margin-bottom:16px"><h2>${t} (${L.length})</h2>${L.length ? `<table><tbody>${L.map(fn).join("")}</tbody></table>` : '<div class="empty">None recorded.</div>'}</div>`;
  return `<div class="hd"><div><h2>Health summary report</h2><span class="muted">Generated ${fmt(today())} from ${S.length} records and ${DB.visits.length} consultations</span></div><div class="a"><button class="btn" data-a="csv">${ic("download")}Student profiles CSV</button><button class="btn" data-a="csvv">${ic("download")}Consultations CSV</button></div></div>
<div class="card" style="margin-bottom:16px"><h2>Merge student profiles from CSV</h2><p class="muted">Import one or more MediSync student-profile CSV files. New Student IDs are added; duplicates are skipped and existing profiles stay unchanged.</p><div class="qa"><button class="btn" data-a="import-csv">${ic("file")}Import CSV files</button><input id="studentCsvFiles" type="file" accept=".csv,text/csv" multiple hidden></div></div>
${blk(
  "Students with allergies",
  S.filter((s) => has(s.allergies)),
  (s) =>
    `<tr><td><span class="student-name">${esc(fullName(s))}</span> <span class="muted">${esc(s.studentId)}</span></td><td>${esc(s.allergies)}</td></tr>`,
)}
${blk(
  "Students with existing conditions",
  S.filter((s) => has(s.conditions)),
  (s) =>
    `<tr><td><span class="student-name">${esc(fullName(s))}</span> <span class="muted">${esc(s.studentId)}</span></td><td>${esc(s.conditions)}</td></tr>`,
)}
${blk(
  "Students on medication",
  S.filter((s) => has(s.medications)),
  (s) =>
    `<tr><td><span class="student-name">${esc(fullName(s))}</span> <span class="muted">${esc(s.studentId)}</span></td><td>${esc(s.medications)}</td></tr>`,
)}
<div class="note">To print or save this report as a PDF, use Export → PDF in the artifact menu. Print layout hides the navigation.</div>`;
}
