const AUDIT_ICONS = {
  student: "users",
  consultation: "act",
  import: "file",
  backup: "download",
  restore: "file",
  settings: "set",
  system: "history",
};

const AUDIT_LABELS = {
  student: "Student profile",
  consultation: "Consultation",
  import: "CSV import",
  backup: "Backup",
  restore: "Restore",
  settings: "Settings",
  system: "Records",
};

const AUDIT_PAGE_SIZE = 10;
let auditPage = 0;
const AUDIT_PREFERENCE_LABELS = {
  compact: "Compact layout",
  largetext: "Larger text",
  reducemotion: "Reduce motion",
};

function setAuditPage(page) {
  const pageCount = Math.max(1, Math.ceil(AUDIT.length / AUDIT_PAGE_SIZE));
  if (!Number.isInteger(page) || page < 0 || page >= pageCount) return;
  auditPage = page;
  render();
}

function resetAuditPage() {
  auditPage = 0;
}

function auditDescription(event) {
  const description = String(event.description ?? "").trim();
  const preference = description.match(
    /^(compact|largeText|reduceMotion)\s+(enabled|disabled)\.?$/i,
  );
  if (preference) {
    const label = AUDIT_PREFERENCE_LABELS[preference[1].toLowerCase()];
    return `${label} ${preference[2].toLowerCase()}.`;
  }
  return capitalizeFirstText(description);
}

function auditV() {
  const events = AUDIT;
  const pageCount = Math.max(1, Math.ceil(events.length / AUDIT_PAGE_SIZE));
  auditPage = Math.min(auditPage, pageCount - 1);
  const start = auditPage * AUDIT_PAGE_SIZE;
  const visibleEvents = events.slice(start, start + AUDIT_PAGE_SIZE);
  const rows = visibleEvents
    .map((event) => {
      const timestamp = new Date(event.at).toLocaleString("en", {
        dateStyle: "medium",
        timeStyle: "short",
      });
      const label = AUDIT_LABELS[event.kind] || "Activity";
      return `<li class="audit-entry"><span class="audit-icon" aria-hidden="true">${ic(AUDIT_ICONS[event.kind] || "history")}</span><div class="audit-entry-copy"><div class="audit-entry-meta"><span class="audit-kind">${esc(label)}</span><time datetime="${esc(event.at)}">${esc(timestamp)}</time></div><p>${esc(auditDescription(event))}</p></div><button class="btn s audit-delete" type="button" data-a="delete-audit" data-id="${esc(event.id)}" aria-label="Delete activity entry" title="Delete entry">${ic("trash")}</button></li>`;
    })
    .join("");
  const pagination =
    events.length > AUDIT_PAGE_SIZE
      ? `<div class="report-pagination audit-pagination"><span>Showing ${start + 1}–${Math.min(start + AUDIT_PAGE_SIZE, events.length)} of ${events.length}</span><div class="report-page-controls"><button class="btn s" type="button" data-a="audit-page" data-page="${auditPage - 1}" title="Previous page" ${auditPage === 0 ? "disabled" : ""}>${ic("back")}Previous</button><span class="report-page-number" aria-live="polite">Page ${auditPage + 1} of ${pageCount}</span><button class="btn s" type="button" data-a="audit-page" data-page="${auditPage + 1}" title="Next page" ${auditPage === pageCount - 1 ? "disabled" : ""}>Next${ic("next")}</button></div></div>`
      : "";
  const empty = `<div class="audit-empty"><span class="audit-empty-icon" aria-hidden="true">${ic("history")}</span><strong>No activity yet</strong><p>Changes made in this browser will appear here.</p></div>`;
  return `<div class="audit-page"><div class="hd audit-heading"><div><h2>Recent changes</h2><p class="muted">A history of changes to student profiles, consultations, and settings.</p></div><div class="audit-controls"><span class="audit-count"><strong>${events.length}</strong>${events.length === 1 ? "entry" : "entries"}</span><button class="btn" type="button" data-a="download-audit" ${events.length ? "" : "disabled"}>${ic("download")}Download CSV</button><button class="btn s d audit-clear" type="button" data-a="clear-audit" ${events.length ? "" : "disabled"}>${ic("trash")}Clear log</button></div></div><section class="card audit-log" aria-label="Audit log"><aside class="audit-notice"><span class="audit-notice-icon" aria-hidden="true">${ic("history")}</span><div><strong>Stored in this browser</strong><p>This log is visible to anyone using this browser. It does not identify who made a change, sync to other devices, or appear in backups. The latest ${AUDIT_LIMIT} entries are kept.</p></div></aside>${rows ? `<ol class="audit-list" aria-label="Recent activity entries" start="${start + 1}">${rows}</ol>${pagination}` : empty}</section></div>`;
}
