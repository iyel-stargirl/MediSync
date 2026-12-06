function repV() {
  const S = DB.students;
  const blk = (t, L, fn) =>
    `<div class="card" style="margin-bottom:16px"><h2>${t} (${L.length})</h2>${L.length ? `<table><tbody>${L.map(fn).join("")}</tbody></table>` : '<div class="empty">None recorded.</div>'}</div>`;
  return `<div class="hd"><div><h2>Health summary report</h2><span class="muted">Generated ${fmt(today())} from ${S.length} records and ${DB.visits.length} consultations</span></div><div class="a"><button class="btn" data-a="csv">${ic("download")}Student profiles CSV</button><button class="btn" data-a="csvv">${ic("download")}Consultations CSV</button></div></div>
${blk(
  "Students with allergies",
  S.filter((s) => has(s.allergies)),
  (s) =>
    `<tr><td><b>${esc(fullName(s))}</b> <span class="muted">${esc(s.studentId)}</span></td><td>${esc(s.allergies)}</td></tr>`,
)}
${blk(
  "Students with existing conditions",
  S.filter((s) => has(s.conditions)),
  (s) =>
    `<tr><td><b>${esc(fullName(s))}</b> <span class="muted">${esc(s.studentId)}</span></td><td>${esc(s.conditions)}</td></tr>`,
)}
${blk(
  "Students on medication",
  S.filter((s) => has(s.medications)),
  (s) =>
    `<tr><td><b>${esc(fullName(s))}</b> <span class="muted">${esc(s.studentId)}</span></td><td>${esc(s.medications)}</td></tr>`,
)}
<div class="note">To print or save this report as a PDF, use Export → PDF in the artifact menu. Print layout hides the navigation.</div>`;
}
