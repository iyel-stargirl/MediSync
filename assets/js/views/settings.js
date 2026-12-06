function setV() {
  const th = localStorage.getItem("medisync.theme") || "system";
  return `<div class="grid g2"><div class="card"><h2>Appearance</h2><label for="th">Theme</label><select id="th" data-a-change="theme" style="max-width:240px"><option value="system" ${th == "system" ? "selected" : ""}>System</option><option value="light" ${th == "light" ? "selected" : ""}>Light</option><option value="dark" ${th == "dark" ? "selected" : ""}>Dark</option></select></div>
<div class="card"><h2>Backup and restore</h2><p class="muted" style="margin-top:0">Records are saved in this browser only. Copy a backup regularly and keep it somewhere secure; it contains health information.</p><div class="qa"><button class="btn" data-a="backup">Create backup</button><button class="btn" data-a="restore">Restore from backup</button><button class="btn d" data-a="wipe">${ic("trash")}Delete all data</button></div></div></div>`;
}
