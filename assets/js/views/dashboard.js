function tally(arr) {
  const m = {};
  arr.forEach((x) => (m[x] = (m[x] || 0) + 1));
  return Object.entries(m)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
}
function barsH(d, empty) {
  if (!d.length) return `<div class="empty">${empty}</div>`;
  const mx = d[0][1];
  return `<div class="bars">${d.map(([l, n]) => `<div class="r"><span class="n" title="${esc(l)}">${esc(l)}</span><div class="t"><i style="width:${(n / mx) * 100}%"></i></div><b>${n}</b></div>`).join("")}</div>`;
}
function monthChart() {
  const n = ui.range,
    now = new Date(),
    ms = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    ms.push({
      k: d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"),
      l: d.toLocaleString("en", { month: "short" }),
    });
  }
  ms.forEach(
    (m) => (m.n = DB.visits.filter((v) => v.date.startsWith(m.k)).length),
  );
  if (!DB.visits.length)
    return `<div class="empty">Visit trends appear once consultations are recorded.</div>`;
  const mx = Math.max(1, ...ms.map((m) => m.n)),
    st = 520 / n,
    bw = Math.min(44, st * 0.62);
  return `<svg viewBox="0 0 520 180" style="width:100%;height:auto" role="img" aria-label="Consultations per month"><defs><pattern id="hz" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--hz)"/><rect width="2" height="7" fill="var(--pri)" opacity=".5"/></pattern></defs>${[0, 1, 2].map((i) => `<line x1="0" x2="520" y1="${30 + i * 55}" y2="${30 + i * 55}" stroke="var(--line)" stroke-dasharray="3 5"/>`).join("")}${ms
    .map((m, i) => {
      const h = (m.n / mx) * 110,
        x = i * st + (st - bw) / 2;
      return `<rect x="${x}" y="${140 - h}" width="${bw}" height="${Math.max(h, 2)}" rx="9" fill="${i === n - 1 ? "var(--pri)" : "url(#hz)"}"/><text x="${x + bw / 2}" y="${131 - h}" text-anchor="middle" font-size="12" fill="var(--ink)">${m.n}</text><text x="${x + bw / 2}" y="162" text-anchor="middle" font-size="12" fill="var(--mut)">${m.l}</text>`;
    })
    .join("")}</svg>`;
}
function dashV() {
  const S = DB.students,
    V = DB.visits,
    mk = today().slice(0, 7);
  const nm = S.filter(
      (s) =>
        s.createdAt && new Date(s.createdAt).toISOString().slice(0, 7) === mk,
    ).length,
    vm = V.filter((v) => v.date.startsWith(mk)).length;
  const al = S.filter((s) => has(s.allergies)).length,
    co = S.filter((s) => has(s.conditions)).length,
    pc = (n) =>
      S.length
        ? Math.round((n / S.length) * 100) + "% of records"
        : "No records yet";
  const m = (l, n, t) =>
      `<div class="stat-item"><span class="stat-label">${l}</span><b class="stat-value">${n}</b><small class="stat-note">${t}</small></div>`;
  const noec = S.filter((s) => !hasEmergencyContact(s)),
    rec = S.slice()
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .slice(0, 5),
    rv = V.slice()
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 5);
  const hl = !S.length
    ? `<button class="hl" data-a="new"><span>Add the first health record</span><span class="ar">${ic("arr")}</span></button>`
    : noec.length
      ? `<button class="hl" data-a="attn"><span>Missing emergency contact: ${noec.length}</span><span class="ar">${ic("arr")}</span></button>`
      : `<p class="muted" style="margin:0 0 12px">All records have an emergency contact.</p>`;
  return `<div class="dash"><section class="card stats-panel" role="group" aria-label="Key metrics"><div class="stats-grid">${m("Health records", S.length, nm + " added this month")}${m("Consultations", V.length, vm + " this month")}${m("With allergies", al, pc(al))}${m("With conditions", co, pc(co))}</div></section>
<div class="grid g2"><div class="card"><div class="ch"><h2>Consultations</h2><select data-q="range" class="ps" aria-label="Period">${[3, 6, 12].map((n) => `<option value="${n}" ${ui.range == n ? "selected" : ""}>Last ${n} months</option>`).join("")}</select></div>${DB.visits.length ? '<div id="rc" style="height:190px"></div>' : monthChart()}</div>
<div class="card"><h2>Recorded conditions</h2>${barsH(tally(S.flatMap((s) => items(s.conditions))), "No conditions recorded yet.")}</div></div>
<div class="grid g3"><div class="card"><h2>Needs attention</h2>${hl}${noec
    .slice(0, 4)
    .map(
      (s) =>
        `<div style="padding:4px 4px"><a href="#students" data-a="open" data-id="${s.id}">${esc(fullName(s))}</a></div>`,
    )
    .join("")}</div>
<div class="card"><h2>Common health concerns</h2>${barsH(tally(V.map((v) => v.concern.trim().toLowerCase()).map((x) => x[0].toUpperCase() + x.slice(1))), "No consultations recorded yet.")}</div>
<div class="card"><h2>Recorded allergies</h2>${barsH(tally(S.flatMap((s) => items(s.allergies))), "No allergies recorded yet.")}</div></div>
<div class="grid g2"><div class="card"><h2>Recently updated records</h2>${rec.length ? `<table><tbody>${rec.map((s) => `<tr class="row" data-a="open" data-id="${s.id}"><td><span class="student-name">${esc(fullName(s))}</span></td><td class="muted" style="text-align:right">${new Date(s.updatedAt).toLocaleDateString("en", { month: "short", day: "numeric" })}</td></tr>`).join("")}</tbody></table>` : '<div class="empty">No records yet.</div>'}</div>
<div class="card"><h2>Recent consultations</h2>${
    rv.length
      ? `<table><tbody>${rv
          .map((v) => {
            const s = stu(v.sid);
            return `<tr><td><span class="student-name">${s ? esc(fullName(s)) : "–"}</span><div class="muted">${esc(capitalizeFirstText(v.concern))}</div></td><td class="muted" style="text-align:right">${fmt(v.date)}</td></tr>`;
          })
          .join("")}</tbody></table>`
      : '<div class="empty">No consultations yet.</div>'
  }</div></div></div>`;
}
