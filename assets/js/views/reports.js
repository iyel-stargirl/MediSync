function repV() {
  const S = DB.students;
  const pageSize = 5;
  const blk = (key, t, L, fn) => {
    const pageCount = Math.max(1, Math.ceil(L.length / pageSize));
    const page = Math.min(
      Math.max(0, Number(ui.reportPages[key]) || 0),
      pageCount - 1,
    );
    const start = page * pageSize;
    ui.reportPages[key] = page;
    const pagination =
      L.length > pageSize
        ? `<div class="report-pagination"><span>Showing ${start + 1}–${Math.min(start + pageSize, L.length)} of ${L.length}</span><div class="report-page-controls"><button class="btn s" type="button" data-a="report-page" data-category="${key}" data-page="${page - 1}" aria-label="Previous page of ${t}" ${page === 0 ? "disabled" : ""}>Previous</button><span class="report-page-number" aria-live="polite">Page ${page + 1} of ${pageCount}</span><button class="btn s" type="button" data-a="report-page" data-category="${key}" data-page="${page + 1}" aria-label="Next page of ${t}" ${page === pageCount - 1 ? "disabled" : ""}>Next</button></div></div>`
        : "";
    return `<div class="card report-category" data-report-category="${key}" style="margin-bottom:16px"><h2>${t} (${L.length})</h2>${L.length ? `<table><tbody>${L.slice(start, start + pageSize).map(fn).join("")}</tbody></table>${pagination}` : '<div class="empty">None recorded.</div>'}</div>`;
  };
  return `<div class="hd"><div><h2>Health summary report</h2><span class="muted">Generated ${fmt(today())} from ${S.length} records and ${DB.visits.length} consultations</span></div><div class="a"><button class="btn" data-a="csv">${ic("download")}Student profiles CSV</button><button class="btn" data-a="csvv">${ic("download")}Consultations CSV</button></div></div>
<div class="card" style="margin-bottom:16px"><h2>Merge student profiles from CSV</h2><p class="muted">Import one or more MediSync student-profile CSV files. New Student IDs are added; duplicates are skipped and existing profiles stay unchanged.</p><div class="qa"><button class="btn" data-a="import-csv">${ic("file")}Import CSV files</button><input id="studentCsvFiles" type="file" accept=".csv,text/csv" multiple hidden></div></div>
${blk(
  "allergies",
  "Students with allergies",
  S.filter((s) => has(s.allergies)),
  (s) =>
    `<tr><td><span class="student-name">${esc(fullName(s))}</span> <span class="muted">${esc(s.studentId)}</span></td><td>${esc(normalizeStudentText("allergies", s.allergies))}</td></tr>`,
)}
${blk(
  "conditions",
  "Students with existing conditions",
  S.filter((s) => has(s.conditions)),
  (s) =>
    `<tr><td><span class="student-name">${esc(fullName(s))}</span> <span class="muted">${esc(s.studentId)}</span></td><td>${esc(normalizeStudentText("conditions", s.conditions))}</td></tr>`,
)}
${blk(
  "medications",
  "Students on medication",
  S.filter((s) => has(s.medications)),
  (s) =>
    `<tr><td><span class="student-name">${esc(fullName(s))}</span> <span class="muted">${esc(s.studentId)}</span></td><td>${esc(normalizeStudentText("medications", s.medications))}</td></tr>`,
)}
<div class="note">To print or save this report as a PDF, use Export → PDF in the artifact menu. Print layout hides the navigation.</div>`;
}
