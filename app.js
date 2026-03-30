// ============================================================
// SYSTEM DASHBOARD — app.js (Single-file application)
// State Manager, Router, UI Utilities, All Module Renderers
// ============================================================

// ── STATE MANAGER ─────────────────────────────────────────────
let state = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      state = migrateState(JSON.parse(raw));
    } else {
      state = getDefaultState();
    }
  } catch (e) {
    console.error('State corrupted, resetting:', e);
    state = getDefaultState();
  }
  return state;
}

function saveState() {
  try {
    state.meta.lastModified = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    if (e.name === 'QuotaExceededError') {
      showToast('Storage full! Export your data and clear old entries.');
    }
  }
}

function resetState() {
  if (confirm('This will erase ALL data. Are you sure?')) {
    state = getDefaultState();
    saveState();
    navigate('dashboard');
    renderCurrentSection();
    showToast('All data reset.');
  }
}

function exportData() {
  const jsonStr = JSON.stringify(state, null, 2);
  const filename = `system-dashboard-${new Date().toISOString().split('T')[0]}.json`;
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const file = new File([blob], filename, { type: 'application/json' });
  
  // Use Web Share API on mobile if available (shares file to email, messages, etc.)
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({ title: 'System Dashboard Export', files: [file] })
      .then(() => showToast('Shared successfully!'))
      .catch(err => { if (err.name !== 'AbortError') fallbackDownload(blob, filename); });
    return;
  }
  fallbackDownload(blob, filename);
}

function fallbackDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported!');
}

function shareToEmail() {
  const date = new Date().toISOString().split('T')[0];
  const streak = getStreak();
  const mornings = (state.morningEntries || []).length;
  const nights = (state.nightEntries || []).length;
  const journals = (state.journalEntries || []).length;
  const patterns = (state.patternMaps || []).length;
  const subject = encodeURIComponent(`System Dashboard Backup — ${date}`);
  const body = encodeURIComponent(
    `System Dashboard Export — ${date}\n` +
    `━━━━━━━━━━━━━━━━━━━━\n\n` +
    `Identity: ${state.profile.identityStatement}\n\n` +
    `Streak: ${streak} days\n` +
    `Morning Calibrations: ${mornings}\n` +
    `Night Audits: ${nights}\n` +
    `Journal Entries: ${journals}\n` +
    `Patterns Mapped: ${patterns}\n\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `Full JSON Data:\n\n` +
    JSON.stringify(state)
  );
  window.open(`mailto:?subject=${subject}&body=${body}`, '_self');
  showToast('Opening email...');
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const imported = JSON.parse(e.target.result);
      if (imported.version) {
        state = migrateState(imported);
        saveState();
        navigate('dashboard');
        renderCurrentSection();
        showToast('Data imported successfully!');
      } else {
        showToast('Invalid file format.');
      }
    } catch (err) {
      showToast('Import failed: invalid JSON.');
    }
  };
  reader.readAsText(file);
}

function getStorageUsage() {
  try {
    const total = 5 * 1024 * 1024;
    const used = new Blob([localStorage.getItem(STORAGE_KEY) || '']).size;
    return { used, total, percent: Math.round((used / total) * 100) };
  } catch { return { used: 0, total: 5242880, percent: 0 }; }
}

// ── SANITIZATION ──────────────────────────────────────────────
function sanitize(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[<>]/g, c => c === '<' ? '&lt;' : '&gt;').trim();
}

function stripHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.textContent;
}

// ── ROUTER ────────────────────────────────────────────────────
const VALID_SECTIONS = ['dashboard','systems','morning','night','weekly','patterns','journal','reinforcement','pricing','history','progress','settings'];
let currentSection = 'dashboard';

function navigate(section) {
  if (!VALID_SECTIONS.includes(section)) section = 'dashboard';
  window.location.hash = section;
}

function handleRoute() {
  const hash = window.location.hash.replace('#', '') || 'dashboard';
  const section = VALID_SECTIONS.includes(hash) ? hash : 'dashboard';
  currentSection = section;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const el = document.getElementById(`section-${section}`);
  if (el) el.classList.add('active');
  const navLink = document.querySelector(`.nav-link[data-section="${section}"]`);
  if (navLink) navLink.classList.add('active');
  closeMobileNav();
  window.scrollTo(0, 0);
  renderCurrentSection();
}

function renderCurrentSection() {
  const renderers = {
    dashboard: renderDashboard, systems: renderSystems, morning: renderMorning,
    night: renderNight, weekly: renderWeekly, patterns: renderPatterns,
    journal: renderJournal, reinforcement: renderReinforcement, pricing: renderPricing,
    history: renderHistory, progress: renderProgress, settings: renderSettings
  };
  if (renderers[currentSection]) renderers[currentSection]();
}

// ── UI UTILITIES ──────────────────────────────────────────────
function showToast(msg) {
  const el = document.getElementById('copy-feedback');
  el.textContent = msg;
  el.classList.add('visible');
  setTimeout(() => el.classList.remove('visible'), 2000);
}

function openModal(title, bodyHTML, footerHTML) {
  document.getElementById('generic-modal-title').textContent = title;
  document.getElementById('generic-modal-body').innerHTML = bodyHTML;
  document.getElementById('generic-modal-footer').innerHTML = footerHTML || '';
  document.getElementById('generic-modal').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('generic-modal').classList.remove('visible');
  document.body.style.overflow = '';
}

function closeMobileNav() {
  document.getElementById('side-nav').classList.remove('open');
  document.getElementById('nav-backdrop').classList.remove('visible');
  document.body.style.overflow = '';
}

function openMobileNav() {
  document.getElementById('side-nav').classList.add('open');
  document.getElementById('nav-backdrop').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDateShort(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function todayStr() { return new Date().toISOString().split('T')[0]; }

function generateId() { return Date.now().toString(36) + Math.random().toString(36).substr(2, 5); }

function getWeekDates() {
  const now = new Date();
  const day = now.getDay();
  const mon = new Date(now); mon.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
  const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
  return { start: mon.toISOString().split('T')[0], end: sun.toISOString().split('T')[0] };
}

function getStreak() {
  const entries = [...(state.morningEntries || []), ...(state.nightEntries || [])];
  const dates = [...new Set(entries.map(e => e.date))].sort().reverse();
  let streak = 0;
  const today = todayStr();
  let checkDate = new Date(today);
  for (let i = 0; i < 365; i++) {
    const ds = checkDate.toISOString().split('T')[0];
    const hasMorning = state.morningEntries?.some(e => e.date === ds);
    const hasNight = state.nightEntries?.some(e => e.date === ds);
    if (hasMorning || hasNight) { streak++; checkDate.setDate(checkDate.getDate() - 1); }
    else if (ds === today) { checkDate.setDate(checkDate.getDate() - 1); }
    else break;
  }
  return streak;
}

function isMorningDone() { return state.morningEntries?.some(e => e.date === todayStr()); }
function isNightDone() { return state.nightEntries?.some(e => e.date === todayStr()); }

// ── DASHBOARD ─────────────────────────────────────────────────
function renderDashboard() {
  const today = todayStr();
  document.getElementById('identity-text').textContent = state.profile.identityStatement;
  document.getElementById('dashboard-date').textContent = formatDate(today);
  
  // Banners
  let banners = '';
  const hour = new Date().getHours();
  if (!isMorningDone() && hour < 12) {
    banners += '<div class="banner banner-warning">☀️ Morning not calibrated yet — start your day with intention.</div>';
  }
  if (!isNightDone() && hour >= 21) {
    banners += '<div class="banner banner-danger">🌙 Night audit not complete — close your day before midnight.</div>';
  }
  const week = getWeekDates();
  const dayOfWeek = new Date().getDay();
  if (dayOfWeek >= 5) {
    const weeklyDone = state.weeklyReviews?.some(r => r.weekStart === week.start);
    if (!weeklyDone) banners += '<div class="banner banner-info">📋 Week closing soon — complete your weekly review.</div>';
  }
  document.getElementById('dashboard-banners').innerHTML = banners;
  
  // Main content
  const streak = getStreak();
  const revenueGoal = state.settings.revenueGoal || 5000;
  const biz = state.systems.business;
  const currentRevenue = biz?.weeklyMetrics?.revenue || 0;
  const revPercent = Math.min(100, Math.round((currentRevenue / revenueGoal) * 100));
  
  const patternCount = state.patternMaps?.length || 0;
  const journalCount = state.journalEntries?.length || 0;
  const topLaws = getTopMappedLaws(3);

  document.getElementById('dashboard-content').innerHTML = `
    <div class="card-grid">
      <div class="card card-glow">
        <div class="card-header"><h3 class="card-title">Streak</h3></div>
        <div class="streak-display">
          <span class="streak-fire">${streak > 0 ? '🔥' : '💤'}</span>
          <span class="streak-number">${streak}</span>
          <div><span class="streak-label">day${streak !== 1 ? 's' : ''}</span></div>
        </div>
        <div style="margin-top:var(--space-sm)">
          <span class="tag ${isMorningDone() ? 'tag-accent' : ''}">${isMorningDone() ? '✓' : '○'} Morning</span>
          <span class="tag ${isNightDone() ? 'tag-accent' : ''}">${isNightDone() ? '✓' : '○'} Night</span>
        </div>
      </div>
      <div class="card card-glow">
        <div class="card-header"><h3 class="card-title">Revenue vs Goal</h3></div>
        <div class="metric"><div class="metric-value">$${currentRevenue.toLocaleString()}</div><div class="metric-label">of $${revenueGoal.toLocaleString()} goal</div></div>
        <div class="progress-bar"><div class="progress-fill ${revPercent >= 100 ? 'progress-fill-success' : ''}" style="width:${revPercent}%"></div></div>
      </div>
      <div class="card card-glow">
        <div class="card-header"><h3 class="card-title">Activity</h3></div>
        <div class="metric-grid">
          <div class="metric"><div class="metric-value">${patternCount}</div><div class="metric-label">Patterns</div></div>
          <div class="metric"><div class="metric-value">${journalCount}</div><div class="metric-label">Entries</div></div>
        </div>
      </div>
      <div class="card card-glow">
        <div class="card-header"><h3 class="card-title">Top Patterns</h3></div>
        ${topLaws.length ? topLaws.map(l => `<div class="tag tag-accent" style="margin:2px">${l.title} (${l.count})</div>`).join('') : '<p class="text-muted text-sm">No patterns mapped yet.</p>'}
      </div>
    </div>
    <div class="card" style="margin-top:var(--space-md)">
      <div class="card-header"><h3 class="card-title">Quote of the Day</h3></div>
      <div class="quote-text">"${getDailyQuote(ALL_QUOTES).text}"</div>
      <div class="quote-category">${getDailyQuote(ALL_QUOTES).category}</div>
    </div>
    <div class="card-grid" style="margin-top:var(--space-md)">
      ${['Income','Business','Knowledge','Energy'].map(name => {
        const key = name.toLowerCase();
        const sys = state.systems[key];
        const checked = sys?.checklist ? Object.values(sys.checklist).filter(Boolean).length : 0;
        const total = sys?.checklist ? Object.keys(sys.checklist).length : 0;
        return `<div class="system-card" onclick="navigate('systems')">
          <div class="system-card-header"><span class="system-card-title">${name}</span></div>
          <p class="text-sm text-muted">${total > 0 ? `${checked}/${total} items` : 'No items yet'}</p>
        </div>`;
      }).join('')}
    </div>`;
}

function getTopMappedLaws(n) {
  const counts = {};
  (state.patternMaps || []).forEach(p => { if (p.lawId) counts[p.lawId] = (counts[p.lawId] || 0) + 1; });
  return Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0, n).map(([id, count]) => {
    const law = LAWS_LIBRARY.find(l => l.id === id);
    return { title: law ? law.title : id, count };
  });
}

// ── SYSTEMS ───────────────────────────────────────────────────
function renderSystems() {
  const systems = [
    { key: 'income', title: 'Income System', icon: '💼', defaults: ['Track hours','Log new skills learned','Capture process notes','Update certifications'] },
    { key: 'business', title: 'Business System', icon: '📊', defaults: ['Outreach (leads contacted)','Follow-up calls','Client deliverables','Revenue logged'] },
    { key: 'knowledge', title: 'Knowledge System', icon: '📚', defaults: ['Capture one reusable insight','Create or update a framework','Document a lesson','Build an asset'] },
    { key: 'energy', title: 'Energy System', icon: '⚡', defaults: ['Sleep quality check','Focus blocks completed','Exercise or movement','Recovery time taken'] }
  ];

  document.getElementById('systems-content').innerHTML = systems.map(sys => {
    const data = state.systems[sys.key];
    if (!data.checklist || Object.keys(data.checklist).length === 0) {
      data.checklist = {};
      sys.defaults.forEach(d => data.checklist[d] = false);
      saveState();
    }
    const items = Object.entries(data.checklist);
    const checked = items.filter(([,v]) => v).length;
    return `<div class="system-card">
      <div class="system-card-header">
        <span class="system-card-title">${sys.icon} ${sys.title}</span>
        <span class="tag">${checked}/${items.length}</span>
      </div>
      <ul class="checklist">${items.map(([name, done]) => `
        <li class="checklist-item ${done ? 'completed' : ''}">
          <button class="checklist-check ${done ? 'checked' : ''}" onclick="toggleChecklist('${sys.key}','${sanitize(name)}')" aria-label="Toggle ${sanitize(name)}">
            ${done ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
          </button>
          <span class="checklist-label">${sanitize(name)}</span>
        </li>`).join('')}
      </ul>
      <div class="form-group" style="margin-top:var(--space-md)">
        <label class="form-label">Notes</label>
        <textarea class="form-textarea" rows="2" placeholder="System notes..." onchange="updateSystemNotes('${sys.key}', this.value)">${sanitize(data.notes || '')}</textarea>
      </div>
      ${sys.key === 'business' ? `
      <div style="margin-top:var(--space-md)">
        <h4 class="text-sm" style="margin-bottom:var(--space-sm)">Weekly Metrics</h4>
        <div class="form-row">
          <div class="form-group"><label class="form-label">Leads</label><input class="form-input" type="number" min="0" value="${data.weeklyMetrics?.leads||0}" onchange="updateBizMetric('leads',this.value)"></div>
          <div class="form-group"><label class="form-label">Calls</label><input class="form-input" type="number" min="0" value="${data.weeklyMetrics?.calls||0}" onchange="updateBizMetric('calls',this.value)"></div>
          <div class="form-group"><label class="form-label">Revenue</label><input class="form-input" type="number" min="0" value="${data.weeklyMetrics?.revenue||0}" onchange="updateBizMetric('revenue',this.value)"></div>
        </div>
      </div>` : ''}
      ${sys.key === 'energy' ? `
      <div style="margin-top:var(--space-md)">
        <h4 class="text-sm" style="margin-bottom:var(--space-sm)">Today's Scores (1-10)</h4>
        <div class="form-row">
          <div class="form-group"><label class="form-label">Sleep</label><input class="form-input" type="number" min="1" max="10" value="${data.scores?.sleep||''}" onchange="updateEnergyScore('sleep',this.value)"></div>
          <div class="form-group"><label class="form-label">Focus</label><input class="form-input" type="number" min="1" max="10" value="${data.scores?.focus||''}" onchange="updateEnergyScore('focus',this.value)"></div>
          <div class="form-group"><label class="form-label">Energy</label><input class="form-input" type="number" min="1" max="10" value="${data.scores?.energy||''}" onchange="updateEnergyScore('energy',this.value)"></div>
        </div>
      </div>` : ''}
    </div>`;
  }).join('');
}

function toggleChecklist(sysKey, item) {
  state.systems[sysKey].checklist[item] = !state.systems[sysKey].checklist[item];
  saveState();
  renderSystems();
}

function updateSystemNotes(sysKey, val) {
  state.systems[sysKey].notes = stripHTML(val).substring(0, 10000);
  saveState();
}

function updateBizMetric(metric, val) {
  state.systems.business.weeklyMetrics[metric] = parseInt(val) || 0;
  saveState();
}

function updateEnergyScore(metric, val) {
  if (!state.systems.energy.scores) state.systems.energy.scores = {};
  state.systems.energy.scores[metric] = Math.min(10, Math.max(1, parseInt(val) || 0));
  saveState();
}

// ── MORNING CALIBRATION ───────────────────────────────────────
function renderMorning() {
  const today = todayStr();
  document.getElementById('morning-identity-text').textContent = state.profile.identityStatement;
  document.getElementById('morning-date').textContent = formatDate(today);
  const existing = state.morningEntries?.find(e => e.date === today);
  const quote = getMorningQuote();

  if (existing) {
    document.getElementById('morning-content').innerHTML = `
      <div class="banner banner-success">✅ Morning calibration complete for today.</div>
      <div class="card"><div class="quote-text">"${quote.text}"</div><div class="quote-category">${quote.category}</div></div>
      <div class="card" style="margin-top:var(--space-md)">
        <h3 class="card-title">Your Calibration</h3>
        <p><strong>Today's Focus:</strong> ${sanitize(existing.responses.focus)}</p>
        <p><strong>Priority System:</strong> ${sanitize(existing.responses.prioritySystem)}</p>
        <p><strong>Identity Intention:</strong> ${sanitize(existing.responses.identityIntention)}</p>
      </div>`;
  } else {
    document.getElementById('morning-content').innerHTML = `
      <div class="card" style="margin-bottom:var(--space-lg)"><div class="quote-text">"${quote.text}"</div><div class="quote-category">${quote.category}</div></div>
      <div class="card">
        <h3 class="card-title" style="margin-bottom:var(--space-lg)">Calibrate Your Day</h3>
        <div class="form-group">
          <label class="form-label">What is your primary focus today?</label>
          <textarea class="form-textarea" id="morning-focus" rows="2" placeholder="One clear focus..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Which system gets priority?</label>
          <select class="form-select" id="morning-system">
            <option value="">Select system...</option>
            <option value="Income">Income</option>
            <option value="Business">Business</option>
            <option value="Knowledge">Knowledge</option>
            <option value="Energy">Energy</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">How will you embody your identity today?</label>
          <textarea class="form-textarea" id="morning-identity-input" rows="2" placeholder="I will operate as..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Energy Level (1-10)</label>
          <input class="form-input" type="number" id="morning-energy" min="1" max="10" placeholder="How do you feel?">
        </div>
        <button class="btn btn-ritual btn-lock-in" onclick="submitMorning()">☀️ Lock In</button>
      </div>`;
  }
}

function submitMorning() {
  const focus = stripHTML(document.getElementById('morning-focus').value);
  const system = document.getElementById('morning-system').value;
  const identity = stripHTML(document.getElementById('morning-identity-input').value);
  const energy = parseInt(document.getElementById('morning-energy').value) || 5;
  if (!focus) { showToast('Enter your focus for today.'); return; }
  
  const entry = {
    id: generateId(), date: todayStr(), type: 'morning', createdAt: new Date().toISOString(),
    responses: { focus, prioritySystem: system, identityIntention: identity, energyLevel: energy },
    quote: getMorningQuote()
  };
  if (!state.morningEntries) state.morningEntries = [];
  state.morningEntries.push(entry);
  saveState();
  
  const btn = document.querySelector('.btn-lock-in');
  if (btn) { btn.classList.add('confirmed'); setTimeout(() => btn.classList.remove('confirmed'), 500); }
  setTimeout(() => renderMorning(), 300);
  showToast('Morning locked in! 🔥');
}

// ── NIGHT AUDIT ───────────────────────────────────────────────
function renderNight() {
  const today = todayStr();
  document.getElementById('night-date').textContent = formatDate(today);
  const existing = state.nightEntries?.find(e => e.date === today);
  const quote = getNightQuote();

  if (existing) {
    document.getElementById('night-content').innerHTML = `
      <div class="banner banner-success">✅ Night audit complete. Rest well.</div>
      <div class="card">
        <h3 class="card-title">Today's Audit</h3>
        <p><strong>Win:</strong> ${sanitize(existing.responses.win)}</p>
        <p><strong>Lesson:</strong> ${sanitize(existing.responses.lesson)}</p>
        <p><strong>Alignment:</strong> ${existing.responses.aligned ? 'Yes' : 'No'}</p>
        <p><strong>Tomorrow's Priority:</strong> ${sanitize(existing.responses.tomorrow)}</p>
      </div>
      <div class="identity-banner" style="margin-top:var(--space-lg)">
        <p class="identity-statement">${state.profile.identityStatement}</p>
        <p class="text-muted text-sm" style="margin-top:var(--space-sm)">This is how I operate now.</p>
      </div>`;
  } else {
    document.getElementById('night-content').innerHTML = `
      <div class="card" style="margin-bottom:var(--space-lg)"><div class="quote-text">"${quote.text}"</div><div class="quote-category">${quote.category}</div></div>
      <div class="card">
        <h3 class="card-title" style="margin-bottom:var(--space-lg)">Close Your Day</h3>
        <div class="form-group">
          <label class="form-label">What was your biggest win today?</label>
          <textarea class="form-textarea" id="night-win" rows="2" placeholder="Today I..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">What did you learn?</label>
          <textarea class="form-textarea" id="night-lesson" rows="2" placeholder="The lesson was..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Did you act in alignment with your identity today?</label>
          <select class="form-select" id="night-aligned">
            <option value="yes">Yes — I operated as intended</option>
            <option value="no">No — I drifted from my identity</option>
            <option value="partial">Partially — mixed results</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">What is tomorrow's #1 priority?</label>
          <input class="form-input" type="text" id="night-tomorrow" placeholder="Tomorrow I focus on...">
        </div>
        <div class="form-group">
          <label class="form-label">Energy Level (1-10)</label>
          <input class="form-input" type="number" id="night-energy" min="1" max="10" placeholder="How do you feel?">
        </div>
        <button class="btn btn-ritual btn-close-day" onclick="submitNight()">🌙 Close the Day</button>
      </div>`;
  }
}

function submitNight() {
  const win = stripHTML(document.getElementById('night-win').value);
  const lesson = stripHTML(document.getElementById('night-lesson').value);
  const aligned = document.getElementById('night-aligned').value;
  const tomorrow = stripHTML(document.getElementById('night-tomorrow').value);
  const energy = parseInt(document.getElementById('night-energy').value) || 5;
  if (!win) { showToast('Reflect on your win today.'); return; }

  const entry = {
    id: generateId(), date: todayStr(), type: 'night', createdAt: new Date().toISOString(),
    responses: { win, lesson, aligned: aligned === 'yes', alignedRaw: aligned, tomorrow, energyLevel: energy },
    quote: getNightQuote()
  };
  if (!state.nightEntries) state.nightEntries = [];
  state.nightEntries.push(entry);
  
  // Check 3-day alignment pattern
  const recent = state.nightEntries.slice(-3);
  if (recent.length >= 3 && recent.every(e => !e.responses.aligned)) {
    setTimeout(() => showToast('⚠️ 3 days off-script. What is pulling you away from your identity?'), 1000);
  }
  
  saveState();
  const btn = document.querySelector('.btn-close-day');
  if (btn) { btn.classList.add('confirmed'); setTimeout(() => btn.classList.remove('confirmed'), 500); }
  setTimeout(() => renderNight(), 300);
  showToast('Day closed. Rest well. 🌙');
}

// ── WEEKLY REVIEW ─────────────────────────────────────────────
function renderWeekly() {
  const week = getWeekDates();
  document.getElementById('weekly-date-range').textContent = `${formatDateShort(week.start)} — ${formatDateShort(week.end)}`;
  const existing = state.weeklyReviews?.find(r => r.weekStart === week.start);

  const mornings = (state.morningEntries || []).filter(e => e.date >= week.start && e.date <= week.end).length;
  const nights = (state.nightEntries || []).filter(e => e.date >= week.start && e.date <= week.end).length;
  const journals = (state.journalEntries || []).filter(e => { const d = e.createdAt?.split('T')[0]; return d >= week.start && d <= week.end; }).length;
  const patterns = (state.patternMaps || []).filter(p => { const d = p.createdAt?.split('T')[0]; return d >= week.start && d <= week.end; }).length;
  const biz = state.systems.business?.weeklyMetrics || {};
  const revenueGoal = state.settings.revenueGoal || 5000;

  if (existing) {
    document.getElementById('weekly-content').innerHTML = `
      <div class="banner banner-success">✅ Weekly review completed for this week.</div>
      <div class="card">
        <h3 class="card-title">Review Summary</h3>
        <p><strong>Top Win:</strong> ${sanitize(existing.topWin)}</p>
        <p><strong>Biggest Lesson:</strong> ${sanitize(existing.lesson)}</p>
        <p><strong>Next Week Focus:</strong> ${sanitize(existing.nextFocus)}</p>
        <p><strong>Alignment Score:</strong> ${existing.alignmentScore}/10</p>
      </div>`;
  } else {
    document.getElementById('weekly-content').innerHTML = `
      <div class="card-grid" style="margin-bottom:var(--space-lg)">
        <div class="card"><div class="metric"><div class="metric-value">${mornings}/7</div><div class="metric-label">Morning Calibrations</div></div></div>
        <div class="card"><div class="metric"><div class="metric-value">${nights}/7</div><div class="metric-label">Night Audits</div></div></div>
        <div class="card"><div class="metric"><div class="metric-value">$${(biz.revenue||0).toLocaleString()}</div><div class="metric-label">Revenue (Goal: $${revenueGoal.toLocaleString()})</div></div></div>
        <div class="card"><div class="metric"><div class="metric-value">${journals}</div><div class="metric-label">Journal Entries</div></div></div>
      </div>
      <div class="card">
        <h3 class="card-title" style="margin-bottom:var(--space-lg)">Complete Your Weekly Review</h3>
        <div class="form-group"><label class="form-label">Top Win This Week</label><textarea class="form-textarea" id="weekly-win" rows="2"></textarea></div>
        <div class="form-group"><label class="form-label">Biggest Lesson</label><textarea class="form-textarea" id="weekly-lesson" rows="2"></textarea></div>
        <div class="form-group"><label class="form-label">Next Week's Focus</label><textarea class="form-textarea" id="weekly-focus" rows="2"></textarea></div>
        <div class="form-group"><label class="form-label">Alignment Score (1-10): How well did you live your identity?</label><input class="form-input" type="number" id="weekly-alignment" min="1" max="10"></div>
        <button class="btn btn-primary btn-lg" onclick="submitWeekly()">Submit Weekly Review</button>
      </div>`;
  }
}

function submitWeekly() {
  const topWin = stripHTML(document.getElementById('weekly-win').value);
  const lesson = stripHTML(document.getElementById('weekly-lesson').value);
  const nextFocus = stripHTML(document.getElementById('weekly-focus').value);
  const alignmentScore = parseInt(document.getElementById('weekly-alignment').value) || 5;
  if (!topWin) { showToast('Reflect on your top win.'); return; }
  const week = getWeekDates();
  if (!state.weeklyReviews) state.weeklyReviews = [];
  state.weeklyReviews.push({ id: generateId(), weekStart: week.start, weekEnd: week.end, createdAt: new Date().toISOString(), topWin, lesson, nextFocus, alignmentScore });
  saveState();
  renderWeekly();
  showToast('Weekly review submitted! 📋');
}

// ── PATTERN INTELLIGENCE ──────────────────────────────────────
let patternTab = 'laws-library';
let lawSearchQuery = '';
let lawCategoryFilter = '';
let selectedLawId = null;

function renderPatterns() {
  setupTabs('pattern-tabs', (tab) => { patternTab = tab; renderPatternTab(); });
  renderPatternTab();
}

function renderPatternTab() {
  if (patternTab === 'laws-library') renderLawsLibrary();
  else if (patternTab === 'pattern-mapper') renderPatternMapper();
  else if (patternTab === 'pattern-decoder') renderPatternDecoder();
}

function renderLawsLibrary() {
  const el = document.getElementById('tab-laws-library');
  const categories = [...new Set(LAWS_LIBRARY.map(l => l.category))];
  let filtered = LAWS_LIBRARY;
  if (lawCategoryFilter) filtered = filtered.filter(l => l.category === lawCategoryFilter);
  if (lawSearchQuery) {
    const q = lawSearchQuery.toLowerCase();
    filtered = filtered.filter(l => l.title.toLowerCase().includes(q) || l.essence.toLowerCase().includes(q) || l.explanation.toLowerCase().includes(q));
  }

  if (selectedLawId) {
    const law = LAWS_LIBRARY.find(l => l.id === selectedLawId);
    if (law) { renderLawDetail(el, law); return; }
  }

  el.innerHTML = `
    <div class="search-bar">
      <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input class="search-input" type="text" placeholder="Search laws..." value="${sanitize(lawSearchQuery)}" oninput="lawSearchQuery=this.value;renderLawsLibrary()">
    </div>
    <div class="filter-bar">
      <button class="filter-chip ${!lawCategoryFilter ? 'active' : ''}" onclick="lawCategoryFilter='';renderLawsLibrary()">All</button>
      ${categories.map(c => `<button class="filter-chip ${lawCategoryFilter===c?'active':''}" onclick="lawCategoryFilter='${c}';renderLawsLibrary()">${c}</button>`).join('')}
    </div>
    <div class="card-grid">${filtered.map(l => `
      <div class="law-card" onclick="selectedLawId='${l.id}';renderLawsLibrary()">
        <div class="law-card-category">${l.category}</div>
        <div class="law-card-title">${l.title}</div>
        <div class="law-card-essence">${l.essence}</div>
      </div>`).join('')}
    </div>`;
}

function renderLawDetail(el, law) {
  const domains = Object.entries(law.examples);
  el.innerHTML = `
    <button class="btn btn-ghost" onclick="selectedLawId=null;renderLawsLibrary()" style="margin-bottom:var(--space-md)">← Back to Library</button>
    <div class="card">
      <div class="law-card-category">${law.category}</div>
      <h2>${law.title}</h2>
      <p class="identity-statement" style="font-size:var(--font-lg);margin:var(--space-md) 0">"${law.essence}"</p>
      <div class="law-detail-section"><h4>Explanation</h4><p>${law.explanation}</p></div>
      <div class="law-detail-section"><h4>Why It Matters</h4><p>${law.whyItMatters}</p></div>
      <div class="law-detail-section"><h4>Healthy Expression</h4><p>${law.healthyExpression}</p></div>
      <div class="law-detail-section"><h4>Shadow Expression</h4><p>${law.shadowExpression}</p></div>
      <div class="law-detail-section"><h4>Warning Signs</h4><ul>${law.warningSigns.map(w=>`<li style="margin-bottom:4px;color:var(--color-text-secondary)">${w}</li>`).join('')}</ul></div>
      <div class="law-detail-section"><h4>Examples by Domain</h4>
        <div class="law-examples-grid">${domains.map(([domain, exs]) => `
          <div class="law-example-card"><div class="law-example-domain">${domain}</div>${exs.map(e=>`<p class="text-sm text-muted" style="margin-bottom:4px">• ${e}</p>`).join('')}</div>`).join('')}
        </div>
      </div>
      <div class="law-detail-section"><h4>Diagnostic Questions</h4>${law.diagnosticQuestions.map(q=>`<div class="doctrine-statement">${q}</div>`).join('')}</div>
      <div class="law-detail-section"><h4>Quotes</h4>${law.quotes.map(q=>`<div class="quote-panel" style="margin-bottom:var(--space-sm);padding:var(--space-md);cursor:pointer" onclick="copyText('${q.replace(/'/g,"\\'")}')">"${q}"</div>`).join('')}</div>
      <div class="law-detail-section"><h4>Related Laws</h4><div class="tags-list">${law.relatedLaws.map(r => { const rl=LAWS_LIBRARY.find(l=>l.id===r); return rl?`<span class="tag tag-accent" style="cursor:pointer" onclick="selectedLawId='${r}';renderLawsLibrary()">${rl.title}</span>`:''; }).join('')}</div></div>
    </div>`;
}

function renderPatternMapper() {
  const el = document.getElementById('tab-pattern-mapper');
  const maps = state.patternMaps || [];
  el.innerHTML = `
    <div class="card" style="margin-bottom:var(--space-lg)">
      <h3 class="card-title">Map a Pattern</h3>
      <p class="text-sm text-muted" style="margin-bottom:var(--space-md)">Identify a recurring pattern using 5 guided prompts.</p>
      <div class="form-group"><label class="form-label">1. Situation — What happened?</label><textarea class="form-textarea" id="pm-situation" rows="2"></textarea></div>
      <div class="form-group"><label class="form-label">2. Tension — What was the friction or challenge?</label><textarea class="form-textarea" id="pm-tension" rows="2"></textarea></div>
      <div class="form-group"><label class="form-label">3. Dominant Law — Which law best explains this?</label>
        <select class="form-select" id="pm-law"><option value="">Select a law...</option>${LAWS_LIBRARY.map(l=>`<option value="${l.id}">${l.title} — ${l.essence.substring(0,50)}...</option>`).join('')}</select>
      </div>
      <div class="form-group"><label class="form-label">4. Insight — What did you realize?</label><textarea class="form-textarea" id="pm-insight" rows="2"></textarea></div>
      <div class="form-group"><label class="form-label">5. Action — What will you do differently?</label><textarea class="form-textarea" id="pm-action" rows="2"></textarea></div>
      <button class="btn btn-primary" onclick="submitPatternMap()">Save Pattern</button>
    </div>
    <h3 style="margin-bottom:var(--space-md)">Saved Patterns (${maps.length})</h3>
    ${maps.length === 0 ? '<div class="empty-state"><div class="empty-state-icon">🔍</div><p class="empty-state-text">No patterns mapped yet.</p></div>' : 
      maps.slice().reverse().map(m => {
        const law = LAWS_LIBRARY.find(l=>l.id===m.lawId);
        return `<div class="card" style="margin-bottom:var(--space-sm)">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="text-xs text-muted">${formatDate(m.createdAt)}</span>
            ${law?`<span class="tag tag-accent">${law.title}</span>`:''}
          </div>
          <p class="text-sm" style="margin-top:var(--space-sm)"><strong>Situation:</strong> ${sanitize(m.situation)}</p>
          <p class="text-sm"><strong>Insight:</strong> ${sanitize(m.insight)}</p>
          <p class="text-sm"><strong>Action:</strong> ${sanitize(m.action)}</p>
        </div>`;
      }).join('')}`;
}

function submitPatternMap() {
  const situation = stripHTML(document.getElementById('pm-situation').value);
  const tension = stripHTML(document.getElementById('pm-tension').value);
  const lawId = document.getElementById('pm-law').value;
  const insight = stripHTML(document.getElementById('pm-insight').value);
  const action = stripHTML(document.getElementById('pm-action').value);
  if (!situation || !insight) { showToast('Describe the situation and insight.'); return; }
  if (!state.patternMaps) state.patternMaps = [];
  state.patternMaps.push({ id: generateId(), createdAt: new Date().toISOString(), situation, tension, lawId, insight, action });
  saveState();
  renderPatternMapper();
  showToast('Pattern saved! ⭐');
}

function renderPatternDecoder() {
  const el = document.getElementById('tab-pattern-decoder');
  const maps = state.patternMaps || [];
  if (maps.length < 3) {
    el.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🧩</div><p class="empty-state-text">Map at least 3 patterns to unlock the decoder.</p></div>';
    return;
  }
  const lawCounts = {};
  maps.forEach(m => { if (m.lawId) lawCounts[m.lawId] = (lawCounts[m.lawId]||0)+1; });
  const sorted = Object.entries(lawCounts).sort((a,b)=>b[1]-a[1]);
  const topLaw = sorted[0] ? LAWS_LIBRARY.find(l=>l.id===sorted[0][0]) : null;
  const traps = maps.filter(m => m.tension && m.tension.length > 20).slice(-3);

  el.innerHTML = `
    <div class="card-grid">
      <div class="card"><h3 class="card-title">Trends</h3><p class="text-sm text-muted">Most frequent patterns:</p>
        ${sorted.slice(0,5).map(([id,count]) => { const l=LAWS_LIBRARY.find(x=>x.id===id); return `<div style="display:flex;justify-content:space-between;padding:4px 0"><span>${l?l.title:id}</span><span class="tag">${count}</span></div>`; }).join('')}
      </div>
      <div class="card"><h3 class="card-title">Growth Signals</h3>
        <p class="text-sm text-muted">${maps.length} patterns mapped total.</p>
        ${topLaw ? `<p class="text-sm" style="margin-top:var(--space-sm)">Your dominant pattern is <strong>${topLaw.title}</strong>. Study its healthy expression.</p>` : ''}
      </div>
      <div class="card"><h3 class="card-title">Potential Traps</h3>
        <p class="text-sm text-muted">Recent tensions to watch:</p>
        ${traps.map(t=>`<p class="text-sm" style="margin:4px 0">• ${sanitize(t.tension).substring(0,80)}</p>`).join('')}
      </div>
    </div>`;
}

// ── JOURNAL ───────────────────────────────────────────────────
let journalFilter = '';
let journalSearchQuery = '';

function renderJournal() {
  const el = document.getElementById('journal-content');
  let entries = state.journalEntries || [];
  
  // Filters
  const templates = JOURNAL_TEMPLATES;
  document.getElementById('journal-filters').innerHTML = `
    <input class="search-input" style="max-width:300px;padding-left:var(--space-md)" type="text" placeholder="Search entries..." value="${sanitize(journalSearchQuery)}" oninput="journalSearchQuery=this.value;renderJournal()">
    <button class="filter-chip ${!journalFilter?'active':''}" onclick="journalFilter='';renderJournal()">All</button>
    ${templates.map(t=>`<button class="filter-chip ${journalFilter===t.id?'active':''}" onclick="journalFilter='${t.id}';renderJournal()">${t.name}</button>`).join('')}`;

  if (journalFilter) entries = entries.filter(e => e.template === journalFilter);
  if (journalSearchQuery) {
    const q = journalSearchQuery.toLowerCase();
    entries = entries.filter(e => e.content.toLowerCase().includes(q) || (e.tags||[]).some(t=>t.toLowerCase().includes(q)));
  }

  if (entries.length === 0) {
    el.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📓</div><p class="empty-state-text">No journal entries yet. Start writing!</p><button class="btn btn-primary" onclick="openJournalEditor()">New Entry</button></div>';
    return;
  }

  el.innerHTML = entries.slice().reverse().map(e => `
    <div class="journal-entry">
      <div class="journal-entry-header">
        <div><span class="journal-entry-date">${formatDate(e.createdAt)}</span> ${e.template ? `<span class="tag" style="margin-left:4px">${JOURNAL_TEMPLATES.find(t=>t.id===e.template)?.name||e.template}</span>`:''}</div>
        <div class="journal-entry-actions">
          <button class="btn btn-ghost btn-sm" onclick="openJournalEditor('${e.id}')">Edit</button>
          <button class="btn btn-ghost btn-sm text-danger" onclick="deleteJournal('${e.id}')">Delete</button>
        </div>
      </div>
      <div class="journal-entry-content">${sanitize(e.content).substring(0, 500)}${e.content.length > 500 ? '...' : ''}</div>
      ${(e.tags||[]).length ? `<div class="journal-entry-tags tags-list">${e.tags.map(t=>`<span class="tag">${sanitize(t)}</span>`).join('')}</div>` : ''}
    </div>`).join('');
}

function openJournalEditor(editId) {
  const existing = editId ? (state.journalEntries||[]).find(e=>e.id===editId) : null;
  const templates = JOURNAL_TEMPLATES;
  
  let body = `
    <div class="form-group"><label class="form-label">Template</label>
      <select class="form-select" id="journal-template" onchange="updateJournalPrompts()">
        ${templates.map(t=>`<option value="${t.id}" ${existing?.template===t.id?'selected':''}>${t.name}</option>`).join('')}
      </select>
    </div>
    <div id="journal-prompts" class="text-sm text-muted" style="margin-bottom:var(--space-md)"></div>
    <div class="form-group"><label class="form-label">Entry</label>
      <textarea class="form-textarea" id="journal-content-input" rows="8" maxlength="50000">${existing ? sanitize(existing.content) : ''}</textarea>
    </div>
    <div class="form-group"><label class="form-label">Tags (comma-separated)</label>
      <input class="form-input" id="journal-tags" value="${existing ? (existing.tags||[]).join(', ') : ''}" placeholder="reflection, business, pattern">
    </div>`;

  const footer = `
    <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveJournal('${editId||''}')">${editId?'Update':'Save'} Entry</button>`;
  
  openModal(editId ? 'Edit Entry' : 'New Journal Entry', body, footer);
  setTimeout(updateJournalPrompts, 100);
}

function updateJournalPrompts() {
  const sel = document.getElementById('journal-template');
  if (!sel) return;
  const tmpl = JOURNAL_TEMPLATES.find(t=>t.id===sel.value);
  const el = document.getElementById('journal-prompts');
  if (el && tmpl) el.innerHTML = tmpl.prompts.map(p=>`<p style="margin:2px 0">• ${p}</p>`).join('');
}

function saveJournal(editId) {
  const content = stripHTML(document.getElementById('journal-content-input').value).substring(0, 50000);
  const template = document.getElementById('journal-template').value;
  const tagsRaw = document.getElementById('journal-tags').value;
  const tags = tagsRaw.split(',').map(t=>t.trim()).filter(Boolean).slice(0, 20);
  if (!content) { showToast('Write something first.'); return; }
  if (!state.journalEntries) state.journalEntries = [];
  
  if (editId) {
    const idx = state.journalEntries.findIndex(e=>e.id===editId);
    if (idx>=0) { state.journalEntries[idx].content = content; state.journalEntries[idx].tags = tags; state.journalEntries[idx].template = template; state.journalEntries[idx].updatedAt = new Date().toISOString(); }
  } else {
    state.journalEntries.push({ id: generateId(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), content, tags, template });
  }
  saveState(); closeModal(); renderJournal();
  showToast(editId ? 'Entry updated!' : 'Entry saved! 📓');
}

function deleteJournal(id) {
  if (!confirm('Delete this entry?')) return;
  state.journalEntries = (state.journalEntries||[]).filter(e=>e.id!==id);
  saveState(); renderJournal();
  showToast('Entry deleted.');
}

// ── REINFORCEMENT ─────────────────────────────────────────────
let reinfTab = 'reinf-daily';

function renderReinforcement() {
  setupTabs('reinforcement-tabs', (tab) => { reinfTab = tab; renderReinfTab(); });
  renderReinfTab();
}

function renderReinfTab() {
  if (reinfTab === 'reinf-daily') renderReinfDaily();
  else if (reinfTab === 'reinf-random') renderReinfRandom();
  else if (reinfTab === 'reinf-favorites') renderReinfFavorites();
  else if (reinfTab === 'reinf-browse') renderReinfBrowse();
}

function renderReinfDaily() {
  const q = getDailyQuote(ALL_QUOTES);
  const isFav = (state.favoriteQuotes||[]).includes(q.id);
  document.getElementById('tab-reinf-daily').innerHTML = `
    <div class="quote-panel" style="padding:var(--space-2xl)">
      <div class="quote-text" style="font-size:var(--font-2xl)">"${q.text}"</div>
      <div class="quote-category" style="margin-top:var(--space-md)">${q.category}</div>
      <div class="btn-group" style="margin-top:var(--space-lg);justify-content:center">
        <button class="btn btn-ghost" onclick="copyText('${q.text.replace(/'/g,"\\'")}')">📋 Copy</button>
        <button class="btn ${isFav?'btn-primary':'btn-ghost'}" onclick="toggleFavorite('${q.id}')">${isFav?'★ Saved':'☆ Save'}</button>
      </div>
    </div>`;
}

function renderReinfRandom() {
  const q = ALL_QUOTES[Math.floor(Math.random()*ALL_QUOTES.length)];
  const isFav = (state.favoriteQuotes||[]).includes(q.id);
  document.getElementById('tab-reinf-random').innerHTML = `
    <div class="quote-panel" style="padding:var(--space-2xl)">
      <div class="quote-text" style="font-size:var(--font-2xl)">"${q.text}"</div>
      <div class="quote-category" style="margin-top:var(--space-md)">${q.category}</div>
      <div class="btn-group" style="margin-top:var(--space-lg);justify-content:center">
        <button class="btn btn-ghost" onclick="copyText('${q.text.replace(/'/g,"\\'")}')">📋 Copy</button>
        <button class="btn ${isFav?'btn-primary':'btn-ghost'}" onclick="toggleFavorite('${q.id}')">${isFav?'★ Saved':'☆ Save'}</button>
        <button class="btn btn-secondary" onclick="renderReinfRandom()">🎲 Another</button>
      </div>
    </div>`;
}

function renderReinfFavorites() {
  const favIds = state.favoriteQuotes || [];
  const favs = ALL_QUOTES.filter(q => favIds.includes(q.id));
  document.getElementById('tab-reinf-favorites').innerHTML = favs.length === 0 ?
    '<div class="empty-state"><div class="empty-state-icon">⭐</div><p class="empty-state-text">No favorites yet. Save quotes you want to revisit.</p></div>' :
    favs.map(q => `<div class="quote-panel" style="margin-bottom:var(--space-sm);cursor:pointer;padding:var(--space-md)" onclick="copyText('${q.text.replace(/'/g,"\\'")}')">
      <div class="quote-text" style="font-size:var(--font-base)">"${q.text}"</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:var(--space-sm)">
        <span class="quote-category">${q.category}</span>
        <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();toggleFavorite('${q.id}')">Remove</button>
      </div></div>`).join('');
}

function renderReinfBrowse() {
  const categories = Object.keys(QUOTE_BANKS);
  document.getElementById('tab-reinf-browse').innerHTML = categories.map(cat => `
    <h3 style="margin:var(--space-lg) 0 var(--space-sm);text-transform:capitalize">${cat}</h3>
    ${QUOTE_BANKS[cat].map(q => {
      const isFav = (state.favoriteQuotes||[]).includes(q.id);
      return `<div class="quote-panel" style="margin-bottom:var(--space-xs);padding:var(--space-sm) var(--space-md);text-align:left;display:flex;justify-content:space-between;align-items:center">
        <span class="text-sm" style="cursor:pointer" onclick="copyText('${q.text.replace(/'/g,"\\'")}')">"${q.text}"</span>
        <button class="btn btn-ghost btn-sm" onclick="toggleFavorite('${q.id}')">${isFav?'★':'☆'}</button>
      </div>`;
    }).join('')}`).join('');
}

function toggleFavorite(id) {
  if (!state.favoriteQuotes) state.favoriteQuotes = [];
  const idx = state.favoriteQuotes.indexOf(id);
  if (idx >= 0) state.favoriteQuotes.splice(idx, 1);
  else state.favoriteQuotes.push(id);
  saveState();
  renderReinfTab();
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => showToast('Copied!')).catch(() => showToast('Copy failed.'));
}

// ── PRICING OS ────────────────────────────────────────────────
let pricingTab = 'pricing-doctrine';

function renderPricing() {
  setupTabs('pricing-tabs', (tab) => { pricingTab = tab; renderPricingTab(); });
  renderPricingTab();
}

function renderPricingTab() {
  if (pricingTab === 'pricing-doctrine') renderDoctrine();
  else if (pricingTab === 'pricing-offers') renderOffers();
  else if (pricingTab === 'pricing-quote-builder') renderQuoteBuilder();
  else if (pricingTab === 'pricing-reviews') renderPricingReviews();
}

function renderDoctrine() {
  const d = state.pricing.doctrine;
  document.getElementById('tab-pricing-doctrine').innerHTML = `
    <div class="card" style="margin-bottom:var(--space-lg)">
      <h3 class="card-title">Pricing Doctrine</h3>
      <p class="text-sm text-muted" style="margin-bottom:var(--space-md)">Non-negotiable pricing principles.</p>
      ${d.doctrineStatements.map(s => `<div class="doctrine-statement">${sanitize(s)}</div>`).join('')}
    </div>
    <div class="card-grid">
      <div class="card"><div class="metric"><div class="metric-value">$${d.minimumProjectPrice}</div><div class="metric-label">Min Project Price</div></div></div>
      <div class="card"><div class="metric"><div class="metric-value">$${d.minimumQuickTaskPrice}</div><div class="metric-label">Min Quick Task</div></div></div>
      <div class="card"><div class="metric"><div class="metric-value">${d.depositPercentage}%</div><div class="metric-label">Deposit Required</div></div></div>
      <div class="card"><div class="metric"><div class="metric-value">${d.revisionLimits}</div><div class="metric-label">Revisions Included</div></div></div>
    </div>
    <div class="card" style="margin-top:var(--space-md)">
      <h4>Rush Fee Policy</h4><p class="text-sm text-muted">${sanitize(d.rushFeePolicy)}</p>
      <h4 style="margin-top:var(--space-md)">Retainer Boundaries</h4><p class="text-sm text-muted">${sanitize(d.retainerBoundaries)}</p>
      <h4 style="margin-top:var(--space-md)">Partner Rate Policy</h4><p class="text-sm text-muted">${sanitize(d.partnerRatePolicy)}</p>
    </div>`;
}

function renderOffers() {
  const offers = state.pricing.offers || [];
  document.getElementById('tab-pricing-offers').innerHTML = `
    <button class="btn btn-primary" onclick="openOfferEditor()" style="margin-bottom:var(--space-lg)">+ Add Offer</button>
    <div class="card-grid">${offers.map(o => `
      <div class="offer-card">
        <div class="tag tag-accent" style="margin-bottom:var(--space-sm)">${sanitize(o.category)}</div>
        <h3 class="card-title">${sanitize(o.name)}</h3>
        <div class="offer-price">$${o.basePrice.toLocaleString()}</div>
        <div class="offer-range">${sanitize(o.priceRange)}</div>
        <p class="offer-detail">${sanitize(o.scope)}</p>
        <div class="offer-meta">
          <span>⏱ ${sanitize(o.turnaround)}</span>
          <span>🔄 ${o.revisions} revision${o.revisions!==1?'s':''}</span>
          <span>📋 ${sanitize(o.pricingModel)}</span>
        </div>
        <div class="btn-group" style="margin-top:var(--space-md)">
          <button class="btn btn-ghost btn-sm" onclick="openOfferEditor('${o.id}')">Edit</button>
          <button class="btn btn-ghost btn-sm text-danger" onclick="deleteOffer('${o.id}')">Delete</button>
        </div>
      </div>`).join('')}
    </div>`;
}

function openOfferEditor(editId) {
  const existing = editId ? (state.pricing.offers||[]).find(o=>o.id===editId) : null;
  const body = `
    <div class="form-group"><label class="form-label">Name</label><input class="form-input" id="offer-name" value="${existing?sanitize(existing.name):''}"></div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Category</label><select class="form-select" id="offer-cat">${PRICING_CATEGORIES.map(c=>`<option value="${c}" ${existing?.category===c?'selected':''}>${c}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">Pricing Model</label><select class="form-select" id="offer-model">${PRICING_MODELS.map(m=>`<option value="${m}" ${existing?.pricingModel===m?'selected':''}>${m}</option>`).join('')}</select></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Base Price ($)</label><input class="form-input" type="number" id="offer-price" value="${existing?.basePrice||0}"></div>
      <div class="form-group"><label class="form-label">Price Range</label><input class="form-input" id="offer-range" value="${existing?sanitize(existing.priceRange):''}"></div>
    </div>
    <div class="form-group"><label class="form-label">Scope</label><textarea class="form-textarea" id="offer-scope" rows="3">${existing?sanitize(existing.scope):''}</textarea></div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Turnaround</label><input class="form-input" id="offer-turn" value="${existing?sanitize(existing.turnaround):''}"></div>
      <div class="form-group"><label class="form-label">Revisions</label><input class="form-input" type="number" id="offer-rev" min="0" value="${existing?.revisions||0}"></div>
    </div>`;
  const footer = `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveOffer('${editId||''}')">${editId?'Update':'Add'}</button>`;
  openModal(editId ? 'Edit Offer' : 'New Offer', body, footer);
}

function saveOffer(editId) {
  const name = stripHTML(document.getElementById('offer-name').value);
  if (!name) { showToast('Enter offer name.'); return; }
  const offer = {
    id: editId || generateId(), name,
    category: document.getElementById('offer-cat').value,
    pricingModel: document.getElementById('offer-model').value,
    basePrice: parseInt(document.getElementById('offer-price').value)||0,
    priceRange: stripHTML(document.getElementById('offer-range').value),
    scope: stripHTML(document.getElementById('offer-scope').value),
    turnaround: stripHTML(document.getElementById('offer-turn').value),
    revisions: parseInt(document.getElementById('offer-rev').value)||0,
    addOns: [], upsellPath: '', notes: '', idealClient: ''
  };
  if (!state.pricing.offers) state.pricing.offers = [];
  if (editId) { const idx = state.pricing.offers.findIndex(o=>o.id===editId); if (idx>=0) state.pricing.offers[idx] = {...state.pricing.offers[idx], ...offer}; }
  else state.pricing.offers.push(offer);
  saveState(); closeModal(); renderOffers();
  showToast(editId ? 'Offer updated!' : 'Offer added! 💰');
}

function deleteOffer(id) {
  if (!confirm('Delete this offer?')) return;
  state.pricing.offers = (state.pricing.offers||[]).filter(o=>o.id!==id);
  saveState(); renderOffers();
}

function renderQuoteBuilder() {
  const offers = state.pricing.offers || [];
  document.getElementById('tab-pricing-quote-builder').innerHTML = `
    <div class="card">
      <h3 class="card-title">Build a Quote</h3>
      <p class="text-sm text-muted" style="margin-bottom:var(--space-md)">Select services and add-ons to generate a client quote.</p>
      <div id="qb-items"></div>
      <button class="btn btn-secondary" onclick="addQuoteItem()" style="margin-top:var(--space-md)">+ Add Line Item</button>
      <div class="quote-builder-total" id="qb-total">$0</div>
      <div class="form-group"><label class="form-label">Notes / Scope Clarification</label><textarea class="form-textarea" id="qb-notes" rows="3"></textarea></div>
      <div class="btn-group" style="justify-content:center">
        <button class="btn btn-primary" onclick="saveQuote()">Save Quote</button>
        <button class="btn btn-secondary" onclick="copyQuoteSummary()">Copy Summary</button>
      </div>
    </div>
    <h3 style="margin:var(--space-xl) 0 var(--space-md)">Saved Quotes (${(state.pricing.quotes||[]).length})</h3>
    ${(state.pricing.quotes||[]).slice().reverse().map(q => `
      <div class="card" style="margin-bottom:var(--space-sm)">
        <div style="display:flex;justify-content:space-between"><span class="text-xs text-muted">${formatDate(q.createdAt)}</span><span class="offer-price" style="font-size:var(--font-xl)">$${q.total.toLocaleString()}</span></div>
        <p class="text-sm text-muted">${q.items.map(i=>i.name).join(', ')}</p>
      </div>`).join('')}`;
  
  if (!document.getElementById('qb-items').children.length) addQuoteItem();
}

function addQuoteItem() {
  const container = document.getElementById('qb-items');
  if (!container) return;
  const div = document.createElement('div');
  div.className = 'quote-builder-item';
  div.innerHTML = `
    <input class="form-input" style="flex:1;max-width:300px" placeholder="Service name" onchange="updateQuoteTotal()">
    <input class="form-input" style="width:120px" type="number" placeholder="Price" onchange="updateQuoteTotal()">
    <button class="btn btn-ghost btn-sm" onclick="this.parentElement.remove();updateQuoteTotal()">✕</button>`;
  container.appendChild(div);
}

function updateQuoteTotal() {
  const items = document.querySelectorAll('#qb-items .quote-builder-item');
  let total = 0;
  items.forEach(item => { total += parseInt(item.querySelectorAll('input')[1]?.value) || 0; });
  const el = document.getElementById('qb-total');
  if (el) el.textContent = '$' + total.toLocaleString();
}

function saveQuote() {
  const items = [];
  document.querySelectorAll('#qb-items .quote-builder-item').forEach(item => {
    const inputs = item.querySelectorAll('input');
    const name = stripHTML(inputs[0]?.value||'');
    const price = parseInt(inputs[1]?.value)||0;
    if (name) items.push({name, price});
  });
  if (!items.length) { showToast('Add at least one item.'); return; }
  const total = items.reduce((s,i)=>s+i.price,0);
  const notes = stripHTML(document.getElementById('qb-notes')?.value||'');
  if (!state.pricing.quotes) state.pricing.quotes = [];
  state.pricing.quotes.push({ id: generateId(), createdAt: new Date().toISOString(), items, total, notes });
  saveState(); renderQuoteBuilder();
  showToast('Quote saved! 💰');
}

function copyQuoteSummary() {
  const items = [];
  document.querySelectorAll('#qb-items .quote-builder-item').forEach(item => {
    const inputs = item.querySelectorAll('input');
    const name = inputs[0]?.value||'';
    const price = parseInt(inputs[1]?.value)||0;
    if (name) items.push(`${name}: $${price.toLocaleString()}`);
  });
  const total = items.length ? items.reduce((s,_,i) => s + (parseInt(document.querySelectorAll('#qb-items .quote-builder-item')[i]?.querySelectorAll('input')[1]?.value)||0), 0) : 0;
  const summary = items.join('\n') + `\n\nTotal: $${total.toLocaleString()}`;
  copyText(summary);
}

function renderPricingReviews() {
  const reviews = state.pricing.weeklyPricingReviews || [];
  document.getElementById('tab-pricing-reviews').innerHTML = `
    <div class="card" style="margin-bottom:var(--space-lg)">
      <h3 class="card-title">Weekly Pricing Review</h3>
      <div class="form-group"><label class="form-label">What worked well this week?</label><textarea class="form-textarea" id="pr-worked" rows="2"></textarea></div>
      <div class="form-group"><label class="form-label">What needs adjustment?</label><textarea class="form-textarea" id="pr-adjust" rows="2"></textarea></div>
      <div class="form-group"><label class="form-label">Biggest pricing insight</label><textarea class="form-textarea" id="pr-insight" rows="2"></textarea></div>
      <button class="btn btn-primary" onclick="submitPricingReview()">Submit Review</button>
    </div>
    ${reviews.slice().reverse().map(r => `<div class="card" style="margin-bottom:var(--space-sm)"><span class="text-xs text-muted">${formatDate(r.createdAt)}</span><p class="text-sm" style="margin-top:4px"><strong>Worked:</strong> ${sanitize(r.worked)}</p><p class="text-sm"><strong>Adjust:</strong> ${sanitize(r.adjust)}</p><p class="text-sm"><strong>Insight:</strong> ${sanitize(r.insight)}</p></div>`).join('')}`;
}

function submitPricingReview() {
  const worked = stripHTML(document.getElementById('pr-worked').value);
  const adjust = stripHTML(document.getElementById('pr-adjust').value);
  const insight = stripHTML(document.getElementById('pr-insight').value);
  if (!worked && !insight) { showToast('Share at least one insight.'); return; }
  if (!state.pricing.weeklyPricingReviews) state.pricing.weeklyPricingReviews = [];
  state.pricing.weeklyPricingReviews.push({ id: generateId(), createdAt: new Date().toISOString(), worked, adjust, insight });
  saveState(); renderPricingReviews();
  showToast('Pricing review saved!');
}

// ── HISTORY ───────────────────────────────────────────────────
let historyFilter = 'all';

function renderHistory() {
  const filters = ['all','morning','night','journal','pattern','weekly'];
  document.getElementById('history-filters').innerHTML = filters.map(f => `<button class="filter-chip ${historyFilter===f?'active':''}" onclick="historyFilter='${f}';renderHistory()">${f==='all'?'All':f.charAt(0).toUpperCase()+f.slice(1)}</button>`).join('');
  
  let items = [];
  if (historyFilter==='all'||historyFilter==='morning') (state.morningEntries||[]).forEach(e => items.push({type:'morning',date:e.date,createdAt:e.createdAt,summary:`Focus: ${e.responses.focus}`}));
  if (historyFilter==='all'||historyFilter==='night') (state.nightEntries||[]).forEach(e => items.push({type:'night',date:e.date,createdAt:e.createdAt,summary:`Win: ${e.responses.win}`}));
  if (historyFilter==='all'||historyFilter==='journal') (state.journalEntries||[]).forEach(e => items.push({type:'journal',date:e.createdAt?.split('T')[0],createdAt:e.createdAt,summary:e.content.substring(0,100)}));
  if (historyFilter==='all'||historyFilter==='pattern') (state.patternMaps||[]).forEach(e => items.push({type:'pattern',date:e.createdAt?.split('T')[0],createdAt:e.createdAt,summary:`Pattern: ${e.situation?.substring(0,80)}`}));
  if (historyFilter==='all'||historyFilter==='weekly') (state.weeklyReviews||[]).forEach(e => items.push({type:'weekly',date:e.weekStart,createdAt:e.createdAt,summary:`Weekly: ${e.topWin?.substring(0,80)}`}));

  items.sort((a,b) => (b.createdAt||'').localeCompare(a.createdAt||''));
  
  // Default to this week
  const week = getWeekDates();
  const thisWeek = items.filter(i => i.date >= week.start);
  const older = items.filter(i => i.date < week.start);

  const el = document.getElementById('history-content');
  if (items.length === 0) {
    el.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📜</div><p class="empty-state-text">No history yet. Start logging!</p></div>';
    return;
  }

  el.innerHTML = `
    <h3 style="margin-bottom:var(--space-md)">This Week</h3>
    ${thisWeek.length ? thisWeek.map(renderHistoryItem).join('') : '<p class="text-sm text-muted">No entries this week.</p>'}
    ${older.length ? `<h3 style="margin:var(--space-xl) 0 var(--space-md)">Earlier</h3>${older.slice(0,50).map(renderHistoryItem).join('')}` : ''}`;
}

function renderHistoryItem(item) {
  return `<div class="history-item">
    <div class="history-dot history-dot-${item.type}"></div>
    <div class="history-content">
      <div class="history-meta">${formatDate(item.createdAt)} · <span style="text-transform:capitalize">${item.type}</span></div>
      <div class="history-summary">${sanitize(item.summary)}</div>
    </div>
  </div>`;
}

// ── PROGRESS ──────────────────────────────────────────────────
function renderProgress() {
  const streak = getStreak();
  const totalMornings = (state.morningEntries||[]).length;
  const totalNights = (state.nightEntries||[]).length;
  const totalJournals = (state.journalEntries||[]).length;
  const totalPatterns = (state.patternMaps||[]).length;
  const totalWeekly = (state.weeklyReviews||[]).length;
  const favCount = (state.favoriteQuotes||[]).length;
  const revenueGoal = state.settings.revenueGoal || 5000;
  const rev = state.systems.business?.weeklyMetrics?.revenue || 0;
  
  // Alignment trend
  const recentNights = (state.nightEntries||[]).slice(-7);
  const alignedCount = recentNights.filter(e => e.responses?.aligned).length;
  const alignPercent = recentNights.length ? Math.round((alignedCount / recentNights.length) * 100) : 0;

  document.getElementById('progress-content').innerHTML = `
    <div class="card-grid">
      <div class="card card-glow"><div class="metric"><div class="metric-value">${streak}</div><div class="metric-label">Current Streak</div></div></div>
      <div class="card"><div class="metric"><div class="metric-value">${totalMornings}</div><div class="metric-label">Total Calibrations</div></div></div>
      <div class="card"><div class="metric"><div class="metric-value">${totalNights}</div><div class="metric-label">Total Audits</div></div></div>
      <div class="card"><div class="metric"><div class="metric-value">${totalJournals}</div><div class="metric-label">Journal Entries</div></div></div>
    </div>
    <div class="card" style="margin-top:var(--space-md)">
      <h3 class="card-title">Identity Alignment (Last 7 Audits)</h3>
      <div class="progress-label"><span>Aligned</span><span>${alignPercent}%</span></div>
      <div class="progress-bar"><div class="progress-fill ${alignPercent>=70?'progress-fill-success':alignPercent>=40?'progress-fill-warning':'progress-fill-danger'}" style="width:${alignPercent}%"></div></div>
    </div>
    <div class="card" style="margin-top:var(--space-md)">
      <h3 class="card-title">Revenue Progress</h3>
      <div class="progress-label"><span>$${rev.toLocaleString()}</span><span>$${revenueGoal.toLocaleString()} goal</span></div>
      <div class="progress-bar"><div class="progress-fill ${rev>=revenueGoal?'progress-fill-success':''}" style="width:${Math.min(100,Math.round(rev/revenueGoal*100))}%"></div></div>
    </div>
    <div class="card-grid" style="margin-top:var(--space-md)">
      <div class="card"><div class="metric"><div class="metric-value">${totalPatterns}</div><div class="metric-label">Patterns Mapped</div></div></div>
      <div class="card"><div class="metric"><div class="metric-value">${totalWeekly}</div><div class="metric-label">Weekly Reviews</div></div></div>
      <div class="card"><div class="metric"><div class="metric-value">${favCount}</div><div class="metric-label">Saved Quotes</div></div></div>
    </div>`;
}

// ── SETTINGS ──────────────────────────────────────────────────
function renderSettings() {
  const storage = getStorageUsage();
  document.getElementById('settings-content').innerHTML = `
    <div class="settings-section">
      <h3>Identity</h3>
      <div class="form-group">
        <label class="form-label">Identity Statement</label>
        <textarea class="form-textarea" id="settings-identity" rows="2">${sanitize(state.profile.identityStatement)}</textarea>
        <button class="btn btn-secondary btn-sm" style="margin-top:var(--space-sm)" onclick="updateIdentity()">Update</button>
      </div>
      <div class="form-group">
        <label class="form-label">Weekly Objective</label>
        <input class="form-input" id="settings-objective" value="${sanitize(state.profile.weeklyObjective||'')}">
        <button class="btn btn-secondary btn-sm" style="margin-top:var(--space-sm)" onclick="updateObjective()">Update</button>
      </div>
    </div>
    <div class="settings-section">
      <h3>Preferences</h3>
      <div class="settings-row">
        <div><span class="settings-label">Font Size</span><p class="settings-description">Adjust text size across the dashboard.</p></div>
        <div class="font-size-selector">
          <button class="font-size-option ${state.settings.fontSize==='small'?'active':''}" onclick="setFontSize('small')">S</button>
          <button class="font-size-option ${state.settings.fontSize==='medium'?'active':''}" onclick="setFontSize('medium')">M</button>
          <button class="font-size-option ${state.settings.fontSize==='large'?'active':''}" onclick="setFontSize('large')">L</button>
        </div>
      </div>
      <div class="settings-row">
        <div><span class="settings-label">Animations</span><p class="settings-description">Enable subtle UI animations.</p></div>
        <label class="toggle"><input type="checkbox" ${state.settings.animations?'checked':''} onchange="state.settings.animations=this.checked;saveState()"><span class="toggle-slider"></span></label>
      </div>
      <div class="settings-row">
        <div><span class="settings-label">Revenue Goal</span><p class="settings-description">Used by Dashboard and Progress modules.</p></div>
        <input class="form-input" type="number" style="width:120px" value="${state.settings.revenueGoal||5000}" onchange="state.settings.revenueGoal=parseInt(this.value)||5000;saveState()">
      </div>
    </div>
    <div class="settings-section">
      <h3>Data Management</h3>
      <div class="storage-bar">
        <div class="storage-info"><span>Storage Used</span><span>${storage.percent}% (${(storage.used/1024).toFixed(1)} KB)</span></div>
        <div class="progress-bar"><div class="progress-fill ${storage.percent>80?'progress-fill-warning':''}" style="width:${storage.percent}%"></div></div>
      </div>
      <div class="btn-group" style="margin-top:var(--space-lg)">
        <button class="btn btn-secondary" onclick="exportData()">📤 Export${navigator.canShare ? ' / Share' : ''}</button>
        <button class="btn btn-secondary" onclick="shareToEmail()">📧 Email Backup</button>
        <label class="btn btn-secondary" style="cursor:pointer">📥 Import JSON<input type="file" accept=".json" style="display:none" onchange="importData(this.files[0])"></label>
        <button class="btn btn-danger" onclick="resetState()">🗑️ Reset All Data</button>
      </div>
    </div>
    <div class="settings-section">
      <h3>About</h3>
      <p class="text-sm text-muted">System Dashboard v1.0.0</p>
      <p class="text-sm text-muted">All data stored locally in your browser. No cloud. No tracking.</p>
    </div>`;
}

function updateIdentity() {
  const val = stripHTML(document.getElementById('settings-identity').value).substring(0, 500);
  if (!val) { showToast('Identity cannot be empty.'); return; }
  state.profile.identityStatement = val;
  saveState();
  showToast('Identity updated!');
}

function updateObjective() {
  state.profile.weeklyObjective = stripHTML(document.getElementById('settings-objective').value).substring(0, 500);
  saveState();
  showToast('Objective updated!');
}

function setFontSize(size) {
  state.settings.fontSize = size;
  document.documentElement.setAttribute('data-font-size', size);
  saveState();
  renderSettings();
}

// ── ONBOARDING ────────────────────────────────────────────────
let onboardingStep = 0;
const ONBOARDING_STEPS = [
  { title: 'Welcome, Operator', fields: [] },
  { title: 'Your Identity', fields: ['identityStatement'] },
  { title: 'Your Systems', fields: ['priorityDomains'] },
  { title: 'Ready to Operate', fields: [] }
];

function showOnboarding() {
  document.getElementById('onboarding-modal').classList.add('visible');
  renderOnboardingStep();
}

function hideOnboarding() {
  document.getElementById('onboarding-modal').classList.remove('visible');
}

function renderOnboardingStep() {
  const step = ONBOARDING_STEPS[onboardingStep];
  document.getElementById('onboarding-title').textContent = step.title;
  
  // Stepper dots
  document.getElementById('onboarding-stepper').innerHTML = ONBOARDING_STEPS.map((_, i) => 
    `<div class="stepper-dot ${i === onboardingStep ? 'active' : i < onboardingStep ? 'complete' : ''}"></div>`).join('');

  let body = '', footer = '';
  
  if (onboardingStep === 0) {
    body = `<p class="text-secondary">This is your personal operating system. Track systems, calibrate daily, map patterns, and reinforce your identity.</p><p class="text-secondary">Everything stays on your device. No cloud. No tracking. Just you and your systems.</p>`;
    footer = `<button class="btn btn-primary" onclick="nextOnboarding()">Let's Begin →</button>`;
  } else if (onboardingStep === 1) {
    body = `<div class="form-group"><label class="form-label">Who are you becoming? Write your identity statement.</label><textarea class="form-textarea" id="ob-identity" rows="3">${sanitize(state.profile.identityStatement)}</textarea><p class="form-hint">Example: "I am a systems operator who converts complexity into clarity and leverage."</p></div>`;
    footer = `<button class="btn btn-ghost" onclick="prevOnboarding()">← Back</button><button class="btn btn-primary" onclick="nextOnboarding()">Next →</button>`;
  } else if (onboardingStep === 2) {
    body = `<p class="text-secondary" style="margin-bottom:var(--space-md)">Which domains matter most right now?</p>
      ${['Income','Business','Knowledge','Energy'].map(d => `<label style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-sm);cursor:pointer"><input type="checkbox" value="${d}" class="ob-domain" ${(state.profile.priorityDomains||[]).includes(d)?'checked':''}> ${d}</label>`).join('')}`;
    footer = `<button class="btn btn-ghost" onclick="prevOnboarding()">← Back</button><button class="btn btn-primary" onclick="nextOnboarding()">Next →</button>`;
  } else if (onboardingStep === 3) {
    body = `<div class="identity-banner"><p class="identity-statement">${sanitize(state.profile.identityStatement)}</p></div><p class="text-secondary">Your dashboard is ready. Start with a Morning Calibration to lock in your day.</p>`;
    footer = `<button class="btn btn-ritual btn-lock-in" onclick="completeOnboarding()">⚡ Start Operating</button>`;
  }

  document.getElementById('onboarding-body').innerHTML = body;
  document.getElementById('onboarding-footer').innerHTML = footer;
}

function nextOnboarding() {
  if (onboardingStep === 1) {
    const val = document.getElementById('ob-identity')?.value;
    if (val) { state.profile.identityStatement = stripHTML(val).substring(0, 500); saveState(); }
  } else if (onboardingStep === 2) {
    const checked = [...document.querySelectorAll('.ob-domain:checked')].map(el => el.value);
    state.profile.priorityDomains = checked;
    saveState();
  }
  onboardingStep = Math.min(onboardingStep + 1, ONBOARDING_STEPS.length - 1);
  renderOnboardingStep();
}

function prevOnboarding() {
  onboardingStep = Math.max(0, onboardingStep - 1);
  renderOnboardingStep();
}

function completeOnboarding() {
  state.profile.onboardingComplete = true;
  saveState();
  hideOnboarding();
  navigate('dashboard');
  renderCurrentSection();
}

// ── TAB UTILITY ───────────────────────────────────────────────
function setupTabs(containerId, callback) {
  const container = document.getElementById(containerId);
  if (!container || container.dataset.bound) return;
  container.dataset.bound = 'true';
  container.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    const tabId = tab.dataset.tab;
    container.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    // Show/hide panels
    const panels = container.parentElement.querySelectorAll('.tab-panel');
    panels.forEach(p => p.classList.remove('active'));
    const panel = document.getElementById(`tab-${tabId}`);
    if (panel) panel.classList.add('active');
    callback(tabId);
  });
}

// ── INITIALIZATION ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  
  // Font size
  document.documentElement.setAttribute('data-font-size', state.settings.fontSize || 'medium');
  
  // Navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navigate(link.dataset.section));
  });

  // Quick actions
  document.getElementById('quick-actions')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.quick-action-btn');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'journal-new') { navigate('journal'); setTimeout(() => openJournalEditor(), 100); }
    else if (action) navigate(action);
  });

  // Mobile nav
  document.getElementById('hamburger')?.addEventListener('click', openMobileNav);
  document.getElementById('nav-backdrop')?.addEventListener('click', closeMobileNav);

  // Generic modal close
  document.getElementById('generic-modal-close')?.addEventListener('click', closeModal);
  document.getElementById('generic-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'generic-modal') closeModal();
  });

  // New journal button
  document.getElementById('btn-new-journal')?.addEventListener('click', () => openJournalEditor());

  // Hash routing
  window.addEventListener('hashchange', handleRoute);

  // Escape key — close modal or nav
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('generic-modal');
      if (modal.classList.contains('visible')) { closeModal(); return; }
      const nav = document.getElementById('side-nav');
      if (nav.classList.contains('open')) { closeMobileNav(); }
    }
  });
  
  // Onboarding check
  if (!state.profile.onboardingComplete) {
    showOnboarding();
  }
  
  // Initial render
  handleRoute();
});
