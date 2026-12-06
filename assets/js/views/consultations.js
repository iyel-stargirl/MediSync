function consList() {
  let vs = DB.visits.slice().sort((a, b) => b.date.localeCompare(a.date));
  const q = ui.vq.toLowerCase().trim();
  if (q)
    vs = vs.filter((v) => {
      const s = stu(v.sid);
      return (
        v.concern.toLowerCase().includes(q) ||
        (s &&
          (fullName(s) + " " + s.firstName + " " + s.studentId)
            .toLowerCase()
            .includes(q))
      );
    });
  if (ui.vm !== "all") vs = vs.filter((v) => v.date.startsWith(ui.vm));
  if (!DB.visits.length)
    return `<div class="empty"><b>No consultations recorded</b>${DB.students.length ? "Add a consultation to begin tracking visits." : "Add a student record first, then log consultations here."}</div>`;
  return vs.length
    ? visTable(vs, true) + `<div class="note">${vs.length} consultations</div>`
    : `<div class="empty"><b>No matching consultations</b>Try a different search or month.</div>`;
}
function consV() {
  const ms = [...new Set(DB.visits.map((v) => v.date.slice(0, 7)))]
    .sort()
    .reverse();
  return `<div class="card"><div class="bar"><div class="sr"><input data-q="vq" type="search" placeholder="Search by student, ID or concern" value="${esc(ui.vq)}" aria-label="Search consultations"></div>
<select data-q="vm" aria-label="Month"><option value="all">All months</option>${ms.map((m) => `<option value="${m}" ${ui.vm === m ? "selected" : ""}>${m}</option>`).join("")}</select></div><div id="res">${consList()}</div></div>`;
}
