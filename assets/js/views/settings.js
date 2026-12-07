function setV() {
  const th = localStorage.getItem("medisync.theme") || "system";
  const lastBackup = lastBackupTimestamp();
  const backupDue =
    !lastBackup || Date.now() - lastBackup >= BACKUP_REMINDER_MS;
  const lastBackupLabel = lastBackup
    ? new Date(lastBackup).toLocaleString("en", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "Never";
  const backupMessage = !lastBackup
    ? "No backup downloaded yet."
    : backupDue
      ? "It has been 30 days or more since the last download."
      : "Next reminder in 30 days.";
  const preferenceToggle = (key, label, description, enabled) => `
<div class="setting-option"><span><strong>${label}</strong><small>${description}</small></span><button type="button" class="setting-switch ${enabled ? "is-on" : ""}" data-pref-toggle="${key}" role="switch" aria-label="${label}" aria-checked="${enabled}"><span class="setting-switch-track" aria-hidden="true"><span class="setting-switch-thumb"></span></span></button></div>`;
  return `<div class="settings-page">
<section class="card settings-preferences">
  <div class="settings-section">
    <h2>Appearance</h2>
    <div class="settings-theme-row"><label for="th">Theme</label><select id="th" data-a-change="theme"><option value="system" ${th == "system" ? "selected" : ""}>System</option><option value="light" ${th == "light" ? "selected" : ""}>Light</option><option value="dark" ${th == "dark" ? "selected" : ""}>Dark</option></select></div>
  </div>
  <div class="settings-section">
    <h2>Accessibility</h2>
    <p class="muted settings-section-copy">Saved in this browser. Your device’s reduced-motion preference is always respected.</p>
    <div class="setting-options">
${preferenceToggle("compact", "Compact layout", "Reduce spacing and card padding.", PREFS.compact)}
${preferenceToggle("largeText", "Larger text", "Increase the size of common interface text.", PREFS.largeText)}
${preferenceToggle("reduceMotion", "Reduce motion", "Turn off app animations and smooth scrolling.", PREFS.reduceMotion)}
    </div>
  </div>
</section>
<section class="card settings-data">
  <div class="settings-section">
    <h2>Backup and restore</h2>
    <p class="muted settings-description">Download a JSON copy of student profiles and consultations.</p>
    <div class="backup-status ${backupDue ? "is-due" : ""}" role="status">
      <div class="backup-status-heading"><strong>${backupDue ? "Backup recommended" : "Backup status"}</strong><span>Last downloaded: ${lastBackupLabel}</span></div>
      <small>${backupMessage}</small>
    </div>
    <div class="qa settings-actions"><button class="btn" data-a="backup">${ic("download")}Download backup</button><button class="btn" data-a="restore">Restore from file</button><button class="btn d" data-a="wipe">${ic("trash")}Delete records</button><input id="backupFile" type="file" accept=".json,application/json" hidden></div>
  </div>
  <div class="settings-section settings-privacy">
    <h2>Data and privacy</h2>
    <p class="muted">Student records, activity history, and preferences stay in this browser. They are not uploaded to Vercel or synced to other devices. Clearing browser data may erase records, so keep a secure backup.</p>
  </div>
</section>
</div>`;
}
