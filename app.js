import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  GoogleAuthProvider,
  GithubAuthProvider,
  OAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

import { FIREBASE_CONFIG } from './firebase-config.js';
import {
  AESTHETICS_PLANS,
  AB_ROLLER_STAGES,
  SUB_PLANS,
  DIET_DAILY_TEMPLATES,
  CALISTHENICS_MILESTONES,
  PLANCHE_LEVELS,
  DEFAULT_RESOURCES
} from './data.js';

const LOCAL_STATE_KEY = 'forge_local_state_v1';
const OWNER_KEY = 'forge_local_owner';
let fbApp = null, fbAuth = null, fbDb = null, unsubCloud = null;
let currentUser = null;
let demoMode = false;
let authMode = 'signin';
let suppressAutoUnlock = false;

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function safeUrl(url) {
  return /^https:\/\//i.test(url || '') ? esc(url) : '#';
}

function formatDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
const todayKey = formatDateKey(new Date());

const state = {
  activePage: 'aesthetics',
  previousPage: 'aesthetics',
  dates: { aesthetics: todayKey, hybrid: todayKey, running: todayKey, calisthenics: todayKey, fight: todayKey, stretch: todayKey, diet: todayKey },
  profileName: '',
  recordsOpen: false,
  records: [],
  logs: {},
  subLogs: {},
  dietChecks: {},
  dietCustom: {},
  bwLogs: [],
  settings: { pullUpMax: 2, chinUpMax: 2, abRollerStage: 1, calMilestones: {}, plancheLevel: 1 },
  resources: [...DEFAULT_RESOURCES],
  guided: { open: false, page: 'aesthetics', exIdx: 0, setIdx: 0, phase: 'ready', timeLeft: 10, timeTotal: 10, elapsed: 0, paused: false, timerId: null }
};

function saveLocalBackup() {
  try {
    localStorage.setItem(LOCAL_STATE_KEY, JSON.stringify({
      profileName: state.profileName,
      records: state.records,
      logs: state.logs,
      subLogs: state.subLogs,
      dietChecks: state.dietChecks,
      dietCustom: state.dietCustom,
      bwLogs: state.bwLogs,
      settings: state.settings,
      resources: state.resources
    }));
  } catch {}
}

function loadLocalBackup() {
  try {
    const raw = localStorage.getItem(LOCAL_STATE_KEY);
    if (!raw) return;
    const d = JSON.parse(raw);
    if (typeof d.profileName === 'string') state.profileName = d.profileName;
    if (Array.isArray(d.records)) state.records = d.records;
    if (d.logs) state.logs = d.logs;
    if (d.subLogs) state.subLogs = d.subLogs;
    if (d.dietChecks) state.dietChecks = d.dietChecks;
    if (d.dietCustom) state.dietCustom = d.dietCustom;
    if (Array.isArray(d.bwLogs)) state.bwLogs = d.bwLogs;
    if (d.settings) state.settings = { ...state.settings, ...d.settings };
    if (Array.isArray(d.resources) && d.resources.length) state.resources = d.resources;
  } catch {}
}

let wakeLockSentinel = null;
async function requestWakeLock() {
  try {
    if ('wakeLock' in navigator && !wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => { wakeLockSentinel = null; });
    }
  } catch {}
}
async function releaseWakeLock() {
  try {
    if (wakeLockSentinel) {
      await wakeLockSentinel.release();
      wakeLockSentinel = null;
    }
  } catch {}
}

function playBeep(freq = 880, dur = 0.28) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.16, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + dur);
  } catch {}
}

function formatMMSS(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function getDow(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, m - 1, d).getDay();
}

function getPlanForPage(page, dateKey) {
  const dow = getDow(dateKey);
  if (page === 'aesthetics') return AESTHETICS_PLANS[dow];
  return SUB_PLANS[page]?.[dow] || { title: 'Rest Day', subtitle: 'Recovery', isRest: true, exercises: [] };
}

function getLogForPage(page, dateKey) {
  if (page === 'aesthetics') return state.logs[dateKey] || { sets: {}, proteinDone: false };
  return state.subLogs[page]?.[dateKey] || { sets: {} };
}

function setLogForPage(page, dateKey, logObj) {
  if (page === 'aesthetics') state.logs[dateKey] = logObj;
  else {
    if (!state.subLogs[page]) state.subLogs[page] = {};
    state.subLogs[page][dateKey] = logObj;
  }
}

function getProgress(plan, log) {
  if (!plan || plan.isRest || !plan.exercises?.length) return { done: 0, total: 0, pct: 0 };
  let total = 0, done = 0;
  plan.exercises.forEach(ex => {
    total += ex.sets;
    const arr = log?.sets?.[ex.id] || [];
    for (let i = 0; i < ex.sets; i++) if (arr[i]?.done) done++;
  });
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

function getWeekDates(centerDateKey) {
  const [y, m, d] = centerDateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const day = dt.getDay();
  const diffToMon = day === 0 ? -6 : 1 - day;
  const mon = new Date(dt);
  mon.setDate(dt.getDate() + diffToMon);
  return Array.from({ length: 7 }, (_, i) => {
    const cur = new Date(mon);
    cur.setDate(mon.getDate() + i);
    return { dateKey: formatDateKey(cur), dayShort: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][cur.getDay()], dayNum: cur.getDate() };
  });
}

function formatDisplayDate(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function showAuthMessage(text, isError = true) {
  const el = document.getElementById('auth-message');
  if (!el) return;
  el.textContent = text;
  el.className = `text-[11px] text-center leading-relaxed px-3 py-2 rounded-xl border ${isError ? 'bg-red-950/60 border-red-500/40 text-red-200' : 'bg-zinc-900/90 border-emerald-500/40 text-emerald-300'}`;
  el.classList.remove('hidden');
}

function hideAuthMessage() {
  const el = document.getElementById('auth-message');
  if (el) el.classList.add('hidden');
}

function setAuthMode(mode) {
  authMode = mode;
  hideAuthMessage();
  const isUp = mode === 'signup';
  document.getElementById('auth-heading').textContent = isUp ? 'Create account' : 'Welcome back';
  document.getElementById('auth-subheading').textContent = isUp ? 'Sign up to save your workouts and records.' : 'Sign in to continue your training.';
  document.getElementById('auth-name-wrap').classList.toggle('hidden', !isUp);
  document.getElementById('auth-confirm-wrap').classList.toggle('hidden', !isUp);
  document.getElementById('auth-submit-btn').textContent = isUp ? 'Create Account' : 'Sign In';
  document.getElementById('auth-tab-signin').className = `py-2 rounded-xl text-xs transition-all ${!isUp ? 'font-semibold bg-emerald-500 text-white' : 'font-medium text-zinc-400 hover:text-white'}`;
  document.getElementById('auth-tab-signup').className = `py-2 rounded-xl text-xs transition-all ${isUp ? 'font-semibold bg-emerald-500 text-white' : 'font-medium text-zinc-400 hover:text-white'}`;
}

function updateHeaderName() {
  const pill = document.getElementById('auth-user-pill');
  if (!pill) return;
  const cleanName = (state.profileName || currentUser?.displayName || '').trim();
  pill.textContent = cleanName || 'Set Name';
}

function applyAuthUI(user) {
  if (user) {
    try {
      const owner = localStorage.getItem(OWNER_KEY);
      localStorage.setItem(OWNER_KEY, user.uid);
      if (owner && owner !== user.uid) {
        localStorage.removeItem(LOCAL_STATE_KEY);
        location.reload();
        return;
      }
    } catch {}
  }
  currentUser = user;
  const gate = document.getElementById('auth-firewall');
  const profBtn = document.getElementById('auth-profile-btn');
  if (user || demoMode) {
    gate.classList.add('hidden');
    profBtn.classList.remove('hidden');
    if (user && !state.profileName && user.displayName) state.profileName = user.displayName;
    if (demoMode && !state.profileName) state.profileName = 'Athlete';
    updateHeaderName();
  } else {
    gate.classList.remove('hidden');
    profBtn.classList.add('hidden');
  }
}

async function saveCloudState() {
  saveLocalBackup();
  if (!fbDb || !currentUser) return;
  const dot = document.getElementById('sync-dot');
  if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse';
  try {
    await setDoc(doc(fbDb, 'users', currentUser.uid, 'appData', 'forgeState'), {
      profileName: state.profileName || '',
      records: state.records || [],
      logs: state.logs || {},
      subLogs: state.subLogs || {},
      dietChecks: state.dietChecks || {},
      dietCustom: state.dietCustom || {},
      bwLogs: state.bwLogs || [],
      settings: state.settings || {},
      resources: (state.resources || []).slice(0, 40),
      updatedAt: Date.now()
    }, { merge: true });
    if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-emerald-400';
  } catch (e) {
    if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-red-500';
  }
}

function subscribeCloudSnapshot(uid) {
  if (unsubCloud) { unsubCloud(); unsubCloud = null; }
  if (!fbDb || !uid) return;
  unsubCloud = onSnapshot(doc(fbDb, 'users', uid, 'appData', 'forgeState'), (snap) => {
    if (snap.exists()) {
      const d = snap.data();
      if (typeof d.profileName === 'string') state.profileName = d.profileName;
      if (Array.isArray(d.records)) state.records = d.records;
      if (d.logs) state.logs = d.logs;
      if (d.subLogs) state.subLogs = d.subLogs;
      if (d.dietChecks) state.dietChecks = d.dietChecks;
      if (d.dietCustom) state.dietCustom = d.dietCustom;
      if (Array.isArray(d.bwLogs)) state.bwLogs = d.bwLogs;
      if (d.settings) state.settings = { ...state.settings, ...d.settings };
      if (Array.isArray(d.resources) && d.resources.length) state.resources = d.resources;
    }
    saveLocalBackup();
    updateHeaderName();
    renderAll();
  });
}

async function handleEmailAuth(e) {
  e.preventDefault();
  hideAuthMessage();
  if (!fbAuth) {
    demoMode = true;
    applyAuthUI(null);
    renderAll();
    return;
  }
  const email = (document.getElementById('auth-email').value || '').trim();
  const password = document.getElementById('auth-password').value || '';
  const submitBtn = document.getElementById('auth-submit-btn');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showAuthMessage('Please enter a valid email address.');
    return;
  }
  if (authMode === 'signup') {
    const fullName = (document.getElementById('auth-name').value || '').trim();
    const confirmPw = document.getElementById('auth-confirm-password').value || '';
    if (fullName.length < 2) { showAuthMessage('Please enter your full name.'); return; }
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
      showAuthMessage('Password must be at least 8 characters with letters and numbers.'); return;
    }
    if (password !== confirmPw) { showAuthMessage('Passwords do not match.'); return; }
    submitBtn.disabled = true;
    submitBtn.textContent = 'Creating account...';
    suppressAutoUnlock = true;
    try {
      const cred = await createUserWithEmailAndPassword(fbAuth, email, password);
      try { await updateProfile(cred.user, { displayName: fullName }); } catch {}
      state.profileName = fullName;
      try { await setDoc(doc(fbDb, 'users', cred.user.uid, 'appData', 'forgeState'), { profileName: fullName, createdAt: Date.now() }, { merge: true }); } catch {}
      await signOut(fbAuth);
      suppressAutoUnlock = false;
      setAuthMode('signin');
      document.getElementById('auth-email').value = email;
      showAuthMessage('Account created! Please sign in.', false);
    } catch (err) {
      suppressAutoUnlock = false;
      showAuthMessage(err?.message || 'Sign up failed. Try Demo Preview if offline.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Create Account';
    }
  } else {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';
    try {
      const cred = await signInWithEmailAndPassword(fbAuth, email, password);
      applyAuthUI(cred.user);
      subscribeCloudSnapshot(cred.user.uid);
      renderAll();
    } catch (err) {
      showAuthMessage('Sign-in unavailable here. Please use email signup on HTTPS or tap Enter Demo Preview.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign In';
    }
  }
}

async function handleOAuth(providerName) {
  hideAuthMessage();
  if (!fbAuth) return;
  const provider = providerName === 'google' ? new GoogleAuthProvider() : providerName === 'github' ? new GithubAuthProvider() : new OAuthProvider('microsoft.com');
  try {
    const res = await signInWithPopup(fbAuth, provider);
    if (res?.user) { applyAuthUI(res.user); subscribeCloudSnapshot(res.user.uid); renderAll(); }
  } catch {
    showAuthMessage('Third-party sign-in is unavailable in this preview. Use Email or Demo Preview.');
  }
}

async function initFirebase() {
  try {
    fbApp = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
    fbAuth = getAuth(fbApp);
    fbDb = getFirestore(fbApp);
    try { await getRedirectResult(fbAuth); } catch {}
    onAuthStateChanged(fbAuth, (user) => {
      if (suppressAutoUnlock) return;
      if (user) { applyAuthUI(user); subscribeCloudSnapshot(user.uid); }
      else { if (unsubCloud) { unsubCloud(); unsubCloud = null; } applyAuthUI(null); }
    });
  } catch {}
}

function getDietItemsForDate(dateKey) {
  return [...(DIET_DAILY_TEMPLATES[getDow(dateKey)] || []), ...(state.dietCustom[dateKey] || [])];
}

function renderCalendarHTML(pageKey) {
  const selKey = state.dates[pageKey] || todayKey;
  const week = getWeekDates(selKey);
  return `
    <div class="space-y-4">
      <div class="flex items-end justify-between gap-3 px-1">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">01 • DAILY SESSION</p>
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-0.5">${formatDisplayDate(selKey)}</h2>
        </div>
        <div class="flex items-center gap-1.5">
          <button data-cal-shift="-7" data-cal-page="${pageKey}" class="cal-shift-btn w-9 h-9 rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 flex items-center justify-center"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>
          <button data-cal-today="${pageKey}" class="cal-today-btn px-3.5 h-9 rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-200">Today</button>
          <button data-cal-shift="7" data-cal-page="${pageKey}" class="cal-shift-btn w-9 h-9 rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 flex items-center justify-center"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>
        </div>
      </div>
      <div class="grid grid-cols-7 gap-1.5 sm:gap-2">
        ${week.map(wd => {
          const isSel = wd.dateKey === selKey;
          const p = getProgress(getPlanForPage(pageKey, wd.dateKey), getLogForPage(pageKey, wd.dateKey));
          const done = p.total > 0 && p.done === p.total;
          return `
            <button data-cal-date="${wd.dateKey}" data-cal-page="${pageKey}" class="cal-day-btn flex flex-col items-center py-3 rounded-2xl border transition-all ${isSel ? 'bg-white text-zinc-950 border-white shadow-lg' : 'bg-zinc-950/75 text-zinc-300 border-zinc-800/80 hover:border-zinc-700'}">
              <span class="text-[10px] font-semibold tracking-wider ${isSel ? 'text-zinc-600' : 'text-zinc-500'}">${wd.dayShort}</span>
              <span class="text-base font-bold mt-1 tabular-nums">${wd.dayNum}</span>
              <span class="mt-1.5 h-1.5 flex items-center">${done ? `<span class="w-1.5 h-1.5 rounded-full ${isSel ? 'bg-red-600' : 'bg-emerald-400'}"></span>` : ''}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function wireCalendarEvents(container) {
  container.querySelectorAll('.cal-shift-btn').forEach(btn => btn.onclick = () => {
    const p = btn.dataset.calPage;
    const [y, m, d] = (state.dates[p] || todayKey).split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + Number(btn.dataset.calShift));
    state.dates[p] = formatDateKey(dt);
    renderAll();
  });
  container.querySelectorAll('.cal-today-btn').forEach(btn => btn.onclick = () => { state.dates[btn.dataset.calToday] = todayKey; renderAll(); });
  container.querySelectorAll('.cal-day-btn').forEach(btn => btn.onclick = () => { state.dates[btn.dataset.calPage] = btn.dataset.calDate; renderAll(); });
}

function renderSessionBlockHTML(pageKey, label = 'Start Session') {
  const dateKey = state.dates[pageKey] || todayKey;
  const plan = getPlanForPage(pageKey, dateKey);
  const log = getLogForPage(pageKey, dateKey);
  const stats = getProgress(plan, log);
  if (plan.isRest) {
    return `<div class="glass-card rounded-3xl p-8 text-center space-y-3"><h3 class="text-xl font-bold text-white">${plan.title}</h3><p class="text-sm text-zinc-400">${plan.subtitle}</p></div>`;
  }
  return `
    <div class="glass-card rounded-3xl p-5 sm:p-6 space-y-5">
      <div class="flex items-start justify-between gap-3">
        <div><h3 class="text-xl sm:text-2xl font-bold text-white">${plan.title}</h3><p class="text-xs text-zinc-400 mt-1">${plan.subtitle}</p></div>
        <div class="text-right shrink-0"><span class="text-xl font-bold tabular-nums text-emerald-400">${stats.pct}%</span><p class="text-[10px] text-zinc-500 uppercase">${stats.done}/${stats.total} sets</p></div>
      </div>
      <div class="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden"><div class="h-full bg-emerald-500 rounded-full transition-all" style="width:${stats.pct}%"></div></div>
      <button data-start-page="${pageKey}" class="start-session-btn w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold text-sm flex items-center justify-center gap-2"><i data-lucide="play" class="w-4 h-4 fill-current"></i>${label}</button>
      <div class="divide-y divide-zinc-800/70 rounded-2xl bg-zinc-950/55 border border-zinc-800/70 overflow-hidden">
        ${plan.exercises.map((ex, idx) => {
          const c = (log.sets?.[ex.id] || []).filter(s => s?.done).length;
          const allDone = c === ex.sets;
          return `
            <button data-jump-page="${pageKey}" data-jump-idx="${idx}" class="jump-ex-btn w-full px-4 py-3.5 flex items-start justify-between gap-3 text-left hover:bg-zinc-900/70">
              <div class="flex items-start gap-3 min-w-0">
                <span class="mt-0.5 w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${allDone ? 'bg-emerald-500 text-white' : 'bg-zinc-900 border border-zinc-800 text-zinc-400'}">${allDone ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : idx + 1}</span>
                <div class="min-w-0">
                  <p class="text-sm font-medium text-zinc-100">${ex.name}</p>
                  <p class="text-xs text-zinc-500 mt-0.5">${ex.sets} × ${ex.repsLabel} • ${ex.defaultRest}s rest</p>
                  ${ex.note ? `<p class="text-[11px] text-zinc-400 mt-1 leading-snug">${ex.note}</p>` : ''}
                </div>
              </div>
              <span class="text-xs text-zinc-500 tabular-nums shrink-0 mt-1">${c}/${ex.sets}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function wireSessionEvents(container) {
  container.querySelectorAll('.start-session-btn').forEach(btn => btn.onclick = () => startGuided(btn.dataset.startPage, null));
  container.querySelectorAll('.jump-ex-btn').forEach(btn => btn.onclick = () => startGuided(btn.dataset.jumpPage, Number(btn.dataset.jumpIdx)));
}

function renderAesthetics() {
  const calMount = document.getElementById('aesthetics-calendar-mount');
  calMount.innerHTML = renderCalendarHTML('aesthetics');
  wireCalendarEvents(calMount);

  const container = document.getElementById('today-card-container');
  const dateKey = state.dates.aesthetics;
  const log = getLogForPage('aesthetics', dateKey);
  container.innerHTML = renderSessionBlockHTML('aesthetics', "Start Today's Workout") + `
    <div class="glass-card rounded-2xl p-4">
      <button id="protein-toggle-btn" class="w-full flex items-center justify-between text-left">
        <div class="flex items-center gap-3"><i data-lucide="beef" class="w-4 h-4 ${log.proteinDone ? 'text-emerald-400' : 'text-zinc-500'}"></i><div><p class="text-sm font-medium text-zinc-200">Daily Protein Target: 100–120 g</p><p class="text-[11px] text-zinc-500">Eggs, milk, curd, paneer, dal, soya chunks</p></div></div>
        <span class="w-6 h-6 rounded-lg flex items-center justify-center border ${log.proteinDone ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-zinc-700 bg-zinc-900'}">${log.proteinDone ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : ''}</span>
      </button>
    </div>
  `;
  wireSessionEvents(container);
  document.getElementById('protein-toggle-btn').onclick = () => {
    const cur = getLogForPage('aesthetics', dateKey);
    cur.proteinDone = !cur.proteinDone;
    setLogForPage('aesthetics', dateKey, cur);
    saveCloudState();
    renderAesthetics();
  };

  document.getElementById('pullup-controls').innerHTML = [
    { k: 'pullUpMax', label: 'Pull-ups' },
    { k: 'chinUpMax', label: 'Chin-ups' }
  ].map(item => `<div class="p-3 rounded-2xl bg-zinc-950/75 border border-zinc-800/80 flex flex-col items-center"><span class="text-[11px] text-zinc-400">${item.label}</span><div class="flex items-center gap-3 mt-2"><button data-stat="${item.k}" data-d="-1" class="stat-adj w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300"><i data-lucide="minus" class="w-3.5 h-3.5"></i></button><span class="text-xl font-bold text-white tabular-nums w-6 text-center">${state.settings[item.k] ?? 2}</span><button data-stat="${item.k}" data-d="1" class="stat-adj w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300"><i data-lucide="plus" class="w-3.5 h-3.5"></i></button></div></div>`).join('');
  document.querySelectorAll('.stat-adj').forEach(btn => btn.onclick = () => {
    const k = btn.dataset.stat;
    state.settings[k] = Math.max(0, (state.settings[k] || 0) + Number(btn.dataset.d));
    saveCloudState();
    renderAesthetics();
  });

  const bwDate = document.getElementById('bw-date');
  if (bwDate && !bwDate.value) bwDate.value = todayKey;
  document.getElementById('bw-list').innerHTML = state.bwLogs.length === 0
    ? '<p class="text-xs text-zinc-500 text-center py-2">No weigh-ins yet.</p>'
    : state.bwLogs.map(b => `<div class="flex items-center justify-between px-3 py-2 rounded-xl bg-zinc-950/70 border border-zinc-800/70"><span class="text-xs text-zinc-400">${esc(b.dateKey)}</span><div class="flex items-center gap-3"><span class="text-xs font-bold text-white tabular-nums">${esc(b.weight)} kg</span><button data-bw-del="${esc(b.dateKey)}" class="bw-del text-zinc-600 hover:text-red-400"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button></div></div>`).join('');
  document.querySelectorAll('.bw-del').forEach(btn => btn.onclick = () => {
    state.bwLogs = state.bwLogs.filter(x => x.dateKey !== btn.dataset.bwDel);
    saveCloudState();
    renderAesthetics();
  });

  document.getElementById('ab-stages-grid').innerHTML = AB_ROLLER_STAGES.map(st => {
    const active = state.settings.abRollerStage === st.stage;
    return `<button data-ab-stage="${st.stage}" class="ab-stage-btn text-left p-3.5 rounded-2xl border ${active ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-zinc-950/70 border-zinc-800/80'}"><div class="flex items-center justify-between"><span class="text-xs font-semibold ${active ? 'text-emerald-400' : 'text-zinc-200'}">Stage ${st.stage}: ${st.name}</span>${active ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500 text-white font-bold">Active</span>' : ''}</div><p class="text-[11px] text-zinc-400 mt-1">${st.desc}</p></button>`;
  }).join('');
  document.querySelectorAll('.ab-stage-btn').forEach(btn => btn.onclick = () => { state.settings.abRollerStage = Number(btn.dataset.abStage); saveCloudState(); renderAesthetics(); });

  const splitDays = [
    { dow: 1, day: 'Monday', title: 'Push A + ab roller' },
    { dow: 2, day: 'Tuesday', title: 'Pull A (23 sets)' },
    { dow: 3, day: 'Wednesday', title: 'Legs A + core' },
    { dow: 4, day: 'Thursday', title: 'Push B + ab roller' },
    { dow: 5, day: 'Friday', title: 'Pull B' },
    { dow: 6, day: 'Saturday', title: 'Legs B + ab roller' },
    { dow: 0, day: 'Sunday', title: 'Rest (8,000+ steps)' }
  ];
  document.getElementById('split-grid').innerHTML = splitDays.map(item => `<button data-split-dow="${item.dow}" class="split-jump-btn glass-card rounded-2xl p-4 flex items-center justify-between text-left"><div><span class="text-[10px] font-bold uppercase tracking-widest text-emerald-400">${item.day}</span><p class="text-sm font-semibold text-white mt-0.5">${item.title}</p></div><i data-lucide="arrow-right" class="w-4 h-4 text-zinc-500"></i></button>`).join('');
  document.querySelectorAll('.split-jump-btn').forEach(btn => btn.onclick = () => {
    const found = getWeekDates(state.dates.aesthetics).find(w => getDow(w.dateKey) === Number(btn.dataset.splitDow));
    if (found) state.dates.aesthetics = found.dateKey;
    renderAesthetics();
    document.getElementById('today-section').scrollIntoView({ behavior: 'smooth' });
  });
  lucide.createIcons();
}

function renderSubPages() {
  const pageMeta = {
    hybrid: { label: 'Hybrid Training', title: 'Hybrid', sub: '3 strength sessions + 3 run sessions + beginner scaling.' },
    running: { label: 'Endurance & Speed', title: 'Running', sub: 'Aerobic base, VO2 max, plyometrics & tendon care.' },
    calisthenics: { label: 'Bodyweight Mastery', title: 'Calisthenics', sub: 'Full daily progressions with beginner-safe regressions.' },
    fight: { label: 'Combat Readiness', title: 'Train to Fight', sub: 'Footwork, defense, mobility, Russian kicks & rounds.' },
    stretch: { label: 'Flexibility & Recovery', title: 'Stretch', sub: 'Full daily decompression & mobility sequences.' }
  };

  ['hybrid', 'running', 'calisthenics', 'fight', 'stretch'].forEach(pageKey => {
    const el = document.getElementById(`page-${pageKey}`);
    const meta = pageMeta[pageKey];
    let extraHtml = '';
    if (pageKey === 'calisthenics') {
      extraHtml = `
        <div class="glass-card rounded-3xl p-5 space-y-4">
          <h3 class="text-sm font-semibold text-emerald-400">90° Hold / Planche Ladder</h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            ${PLANCHE_LEVELS.map((lvl, idx) => {
              const active = state.settings.plancheLevel === idx + 1;
              return `<button data-pl-lvl="${idx + 1}" class="pl-lvl-btn p-3 rounded-xl border text-left text-xs font-medium transition-all ${active ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' : 'bg-zinc-950/70 border-zinc-800 text-zinc-400'}">${lvl}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="glass-card rounded-3xl p-5 space-y-3">
          <h3 class="text-sm font-semibold text-emerald-400">Skill Milestones</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${CALISTHENICS_MILESTONES.map(m => {
              const done = !!state.settings.calMilestones?.[m.id];
              return `<button data-cm="${m.id}" class="cm-btn flex items-center justify-between p-3 rounded-xl border text-left transition-all ${done ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-zinc-950/70 border-zinc-800 text-zinc-300'}"><span class="text-xs font-medium">${m.label}</span><span class="w-5 h-5 rounded-md border flex items-center justify-center ${done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-zinc-700'}">${done ? '<i data-lucide="check" class="w-3 h-3"></i>' : ''}</span></button>`;
            }).join('')}
          </div>
        </div>
      `;
    }
    el.innerHTML = `<div class="space-y-1"><p class="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">${meta.label}</p><h2 class="text-3xl font-bold text-white">${meta.title}</h2><p class="text-sm text-zinc-400">${meta.sub}</p></div>${renderCalendarHTML(pageKey)}${renderSessionBlockHTML(pageKey, 'Start Session')}${extraHtml}`;
    wireCalendarEvents(el);
    wireSessionEvents(el);
    el.querySelectorAll('.pl-lvl-btn').forEach(btn => btn.onclick = () => { state.settings.plancheLevel = Number(btn.dataset.plLvl); saveCloudState(); renderSubPages(); });
    el.querySelectorAll('.cm-btn').forEach(btn => btn.onclick = () => {
      state.settings.calMilestones = state.settings.calMilestones || {};
      state.settings.calMilestones[btn.dataset.cm] = !state.settings.calMilestones[btn.dataset.cm];
      saveCloudState(); renderSubPages();
    });
  });

  const dietEl = document.getElementById('page-diet');
  const dKey = state.dates.diet;
  const dItems = getDietItemsForDate(dKey);
  const dChecks = state.dietChecks[dKey] || {};
  const dDone = dItems.filter((_, i) => dChecks[i]).length;
  const dPct = dItems.length ? Math.round((dDone / dItems.length) * 100) : 0;
  dietEl.innerHTML = `
    <div class="space-y-1"><p class="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">Daily Nutrition</p><h2 class="text-3xl font-bold text-white">Diet Checklist</h2></div>
    ${renderCalendarHTML('diet')}
    <div class="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
      <div class="flex items-center justify-between"><h3 class="text-lg font-bold text-white">Today's Food Plan</h3><span class="text-xl font-bold text-emerald-400 tabular-nums">${dPct}%</span></div>
      <div class="space-y-2">${dItems.map((item, idx) => `<button data-diet-idx="${idx}" class="diet-check-btn w-full flex items-center justify-between p-3.5 rounded-2xl border text-left ${dChecks[idx] ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-zinc-950/65 border-zinc-800/80'}"><span class="text-sm ${dChecks[idx] ? 'line-through text-zinc-500' : 'text-zinc-100'}">${esc(item)}</span><span class="w-6 h-6 rounded-lg border flex items-center justify-center ${dChecks[idx] ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-zinc-700 bg-zinc-900'}">${dChecks[idx] ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : ''}</span></button>`).join('')}</div>
      <form id="diet-add-form" class="flex gap-2"><input id="diet-add-input" type="text" placeholder="Add custom meal..." class="flex-1 bg-zinc-950/90 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white" /><button type="submit" class="px-4 py-2.5 rounded-xl bg-emerald-500 text-white text-xs font-semibold">Add</button></form>
    </div>
  `;
  wireCalendarEvents(dietEl);
  dietEl.querySelectorAll('.diet-check-btn').forEach(btn => btn.onclick = () => {
    const idx = Number(btn.dataset.dietIdx);
    state.dietChecks[dKey] = state.dietChecks[dKey] || {};
    state.dietChecks[dKey][idx] = !state.dietChecks[dKey][idx];
    saveCloudState();
    renderSubPages();
  });
  document.getElementById('diet-add-form').onsubmit = (e) => {
    e.preventDefault();
    const val = (document.getElementById('diet-add-input').value || '').trim();
    if (!val) return;
    state.dietCustom[dKey] = state.dietCustom[dKey] || [];
    state.dietCustom[dKey].push(val);
    saveCloudState();
    renderSubPages();
  };

  const resEl = document.getElementById('page-resources');
  resEl.innerHTML = `
    <div class="space-y-1"><p class="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">Library</p><h2 class="text-3xl font-bold text-white">Resources</h2></div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${state.resources.map(r => `<div class="glass-card rounded-2xl p-4 space-y-2"><span class="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">${esc(r.category)}</span><p class="text-sm font-semibold text-white">${esc(r.title)}</p><a href="${safeUrl(r.url)}" target="_blank" rel="noopener noreferrer" class="text-xs text-emerald-400 hover:underline inline-flex items-center gap-1">Open Link <i data-lucide="external-link" class="w-3 h-3"></i></a></div>`).join('')}</div>
  `;
  lucide.createIcons();
}

function getAllCompletedRecords() {
  const merged = [...(state.records || [])];
  const seen = new Set(merged.map(r => `${r.page}_${r.dateKey}`));
  Object.entries(state.logs || {}).forEach(([dateKey, log]) => {
    const plan = getPlanForPage('aesthetics', dateKey);
    const p = getProgress(plan, log);
    if (p.total > 0 && p.done === p.total && !seen.has(`aesthetics_${dateKey}`)) {
      merged.push({ id: `rec_aes_${dateKey}`, page: 'Build Muscle', title: plan.shortTitle || plan.title, dateKey, completedAt: null });
      seen.add(`aesthetics_${dateKey}`);
    }
  });
  return merged;
}

function renderProfilePage() {
  const el = document.getElementById('page-profile');
  const allRecords = getAllCompletedRecords();
  const displayName = (state.profileName || '').trim();
  el.innerHTML = `
    <div class="flex items-center justify-between">
      <button id="profile-back-btn" class="px-3.5 py-2 rounded-xl bg-zinc-900/90 border border-zinc-800 text-xs font-medium text-zinc-200 flex items-center gap-1.5"><i data-lucide="arrow-left" class="w-4 h-4"></i> Back</button>
      <button id="profile-signout-btn" class="px-3.5 py-2 rounded-xl bg-red-950/60 border border-red-500/30 text-xs font-semibold text-red-200 flex items-center gap-1.5"><i data-lucide="log-out" class="w-3.5 h-3.5"></i> Sign Out</button>
    </div>
    <div class="glass-card rounded-3xl p-6 space-y-5">
      <div class="flex items-center gap-4">
        <div class="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400"><i data-lucide="user" class="w-7 h-7"></i></div>
        <div><h2 class="text-xl font-bold text-white">${esc(displayName) || 'Set Your Name'}</h2><p class="text-xs text-zinc-400">${currentUser?.email || 'Local / Demo Session'}</p></div>
      </div>
      <form id="profile-name-form" class="flex gap-2">
        <input id="profile-name-input" type="text" value="${esc(displayName)}" placeholder="Enter your name" class="flex-1 bg-zinc-950/90 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white" />
        <button type="submit" class="px-4 py-2.5 rounded-xl bg-emerald-500 text-white text-xs font-semibold">Save Name</button>
      </form>
    </div>
    <div class="glass-card rounded-3xl p-5 space-y-4">
      <button id="records-toggle-btn" class="w-full flex items-center justify-between text-left">
        <div class="flex items-center gap-2.5"><i data-lucide="award" class="w-5 h-5 text-emerald-400"></i><div><h3 class="text-base font-bold text-white">Records</h3><p class="text-xs text-zinc-400">${allRecords.length} completed workout${allRecords.length === 1 ? '' : 's'}</p></div></div>
        <span class="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-200">${state.recordsOpen ? 'Hide' : 'Show'}</span>
      </button>
      ${state.recordsOpen ? `<div class="space-y-2 pt-2 border-t border-zinc-800/80">${allRecords.length === 0 ? '<p class="text-xs text-zinc-500 text-center py-4">Complete a workout to see it recorded here.</p>' : allRecords.map(r => `<div class="flex items-center justify-between px-4 py-3 rounded-2xl bg-zinc-950/75 border border-zinc-800/80"><div><p class="text-sm font-semibold text-white">${esc(r.title)}</p><p class="text-[11px] text-zinc-400">${esc(r.page)} • ${r.completedAt ? new Date(r.completedAt).toLocaleString() : formatDisplayDate(r.dateKey)}</p></div><span class="text-[10px] font-bold uppercase px-2 py-1 rounded-lg bg-emerald-500/15 text-emerald-300">Done</span></div>`).join('')}</div>` : ''}
    </div>
  `;
  document.getElementById('profile-back-btn').onclick = () => switchPage(state.previousPage || 'aesthetics');
  document.getElementById('profile-signout-btn').onclick = async () => {
    demoMode = false;
    if (fbAuth) { try { await signOut(fbAuth); } catch {} }
    applyAuthUI(null);
  };
  document.getElementById('profile-name-form').onsubmit = async (e) => {
    e.preventDefault();
    const val = (document.getElementById('profile-name-input').value || '').trim();
    if (!val) return;
    state.profileName = val;
    if (currentUser) { try { await updateProfile(currentUser, { displayName: val }); } catch {} }
    updateHeaderName();
    await saveCloudState();
    renderProfilePage();
  };
  document.getElementById('records-toggle-btn').onclick = () => { state.recordsOpen = !state.recordsOpen; renderProfilePage(); };
  lucide.createIcons();
}

function openProfilePage() {
  if (state.activePage !== 'profile') state.previousPage = state.activePage;
  switchPage('profile');
  renderProfilePage();
}

function switchPage(page) {
  state.activePage = page;
  ['aesthetics', 'hybrid', 'running', 'calisthenics', 'fight', 'stretch', 'diet', 'resources', 'profile'].forEach(p => {
    const el = document.getElementById(`page-${p}`);
    if (el) el.classList.toggle('hidden', p !== page);
  });
  document.querySelectorAll('.page-pill').forEach(btn => {
    const isActive = btn.dataset.page === page;
    btn.className = `page-pill shrink-0 px-4 py-2 rounded-full text-sm transition-all ${isActive ? 'font-semibold bg-emerald-500 text-white' : 'font-medium text-zinc-400 hover:text-zinc-100'}`;
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (page === 'profile') renderProfilePage();
  else renderAll();
}

function renderAll() {
  renderAesthetics();
  renderSubPages();
  if (state.activePage === 'profile') renderProfilePage();
  lucide.createIcons();
}

function stopGuidedTimer() { if (state.guided.timerId) { clearInterval(state.guided.timerId); state.guided.timerId = null; } }

function startGuided(page, jumpExIdx = null) {
  const dateKey = state.dates[page] || todayKey;
  const plan = getPlanForPage(page, dateKey);
  if (!plan || plan.isRest || !plan.exercises?.length) return;
  const g = state.guided;
  g.open = true; g.page = page; g.exIdx = jumpExIdx ?? 0; g.setIdx = 0; g.elapsed = 0; g.paused = false; g.phase = 'ready'; g.timeTotal = 10; g.timeLeft = 10;
  requestWakeLock();
  stopGuidedTimer();
  g.timerId = setInterval(() => {
    if (!g.open || g.paused || g.phase === 'done') return;
    g.elapsed++; g.timeLeft--;
    if (g.timeLeft <= 0) {
      playBeep(880, 0.3);
      if (g.phase === 'ready') { const ex = plan.exercises[g.exIdx]; g.phase = 'work'; g.timeTotal = ex.durationSec || 45; g.timeLeft = g.timeTotal; renderGuided(); return; }
      if (g.phase === 'work') { completeCurrentSet(); return; }
      if (g.phase === 'rest') { advanceAfterRest(); return; }
    }
    const elEl = document.getElementById('guided-elapsed');
    const tEl = document.getElementById('guided-countdown');
    const ringEl = document.getElementById('guided-ring');
    if (elEl) elEl.textContent = formatMMSS(g.elapsed);
    if (tEl) tEl.textContent = formatMMSS(g.timeLeft);
    if (ringEl) { const circ = 2 * Math.PI * 84; ringEl.style.strokeDashoffset = circ * (1 - g.timeLeft / Math.max(1, g.timeTotal)); }
  }, 1000);
  renderGuided();
}

function closeGuided() {
  stopGuidedTimer(); releaseWakeLock(); state.guided.open = false;
  document.getElementById('guided-overlay').classList.add('hidden');
  renderAll();
}

function completeCurrentSet() {
  const g = state.guided;
  const dateKey = state.dates[g.page];
  const plan = getPlanForPage(g.page, dateKey);
  const ex = plan.exercises[g.exIdx];
  const log = getLogForPage(g.page, dateKey);
  log.sets = log.sets || {};
  log.sets[ex.id] = log.sets[ex.id] || [];
  log.sets[ex.id][g.setIdx] = { done: true };
  setLogForPage(g.page, dateKey, log);
  const isLast = g.exIdx === plan.exercises.length - 1 && g.setIdx === ex.sets - 1;
  if (isLast) {
    g.phase = 'done';
    state.records.unshift({ id: `rec_${Date.now()}`, page: g.page === 'aesthetics' ? 'Build Muscle' : g.page, title: plan.shortTitle || plan.title, dateKey, completedAt: Date.now() });
    releaseWakeLock();
  } else {
    g.phase = 'rest'; g.timeTotal = ex.defaultRest || 90; g.timeLeft = g.timeTotal;
  }
  saveCloudState();
  renderGuided();
}

function advanceAfterRest() {
  const g = state.guided;
  const plan = getPlanForPage(g.page, state.dates[g.page]);
  const ex = plan.exercises[g.exIdx];
  if (g.setIdx + 1 < ex.sets) g.setIdx++;
  else if (g.exIdx + 1 < plan.exercises.length) { g.exIdx++; g.setIdx = 0; }
  else { g.phase = 'done'; releaseWakeLock(); renderGuided(); return; }
  const nextEx = plan.exercises[g.exIdx];
  g.phase = 'work'; g.timeTotal = nextEx.durationSec || 45; g.timeLeft = g.timeTotal;
  renderGuided();
}

function renderGuided() {
  const g = state.guided;
  const overlay = document.getElementById('guided-overlay');
  if (!g.open) { overlay.classList.add('hidden'); return; }
  overlay.classList.remove('hidden');
  const plan = getPlanForPage(g.page, state.dates[g.page]);
  const ex = plan.exercises[g.exIdx];
  const stats = getProgress(plan, getLogForPage(g.page, state.dates[g.page]));
  document.getElementById('guided-elapsed').textContent = formatMMSS(g.elapsed);
  document.getElementById('guided-progress-bar').style.width = `${stats.pct}%`;
  const phaseEl = document.getElementById('guided-phase-label');
  const progEl = document.getElementById('guided-progress-label');
  const bodyEl = document.getElementById('guided-body');
  const footerEl = document.getElementById('guided-footer');
  if (g.phase === 'done') {
    phaseEl.textContent = 'Finished'; progEl.textContent = plan.title;
    bodyEl.innerHTML = `<h2 class="text-2xl font-bold text-white">Session Complete</h2><p class="text-sm text-zinc-400 mt-2">Saved to your profile records.</p>`;
    footerEl.innerHTML = `<button id="g-done-btn" class="w-full py-4 rounded-2xl bg-emerald-500 text-white font-semibold">Done</button>`;
    document.getElementById('g-done-btn').onclick = closeGuided;
    lucide.createIcons(); return;
  }
  const circ = 2 * Math.PI * 84;
  const offset = circ * (1 - g.timeLeft / Math.max(1, g.timeTotal));
  phaseEl.textContent = g.phase === 'ready' ? 'Get Ready' : g.phase === 'rest' ? 'Rest' : `Set ${g.setIdx + 1} of ${ex.sets}`;
  progEl.textContent = `Step ${g.exIdx + 1} of ${plan.exercises.length}`;
  bodyEl.innerHTML = `<h2 class="text-2xl font-bold text-white mb-1">${ex.name}</h2><p class="text-xs text-emerald-400 mb-2">${ex.sets} × ${ex.repsLabel}</p><p class="text-xs text-zinc-400 max-w-xs mb-6">${ex.note || ''}</p><div class="relative w-48 h-48 flex items-center justify-center"><svg class="w-48 h-48 -rotate-90" viewBox="0 0 192 192"><circle cx="96" cy="96" r="84" stroke="#18181b" stroke-width="10" fill="none" /><circle id="guided-ring" cx="96" cy="96" r="84" stroke="${g.phase === 'rest' ? '#a1a1aa' : '#dc2626'}" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}" /></svg><span id="guided-countdown" class="absolute text-5xl font-bold tabular-nums text-white">${formatMMSS(g.timeLeft)}</span></div>`;
  footerEl.innerHTML = `<div class="grid grid-cols-2 gap-2"><button id="g-pause-btn" class="py-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-white text-sm font-semibold">${g.paused ? 'Resume' : 'Pause'}</button><button id="g-primary-btn" class="py-3.5 rounded-2xl bg-emerald-500 text-white text-sm font-semibold">${g.phase === 'rest' ? 'Skip Rest' : g.phase === 'ready' ? 'Start Now' : 'Complete Set'}</button></div>`;
  document.getElementById('g-pause-btn').onclick = () => { g.paused = !g.paused; if (g.paused) releaseWakeLock(); else requestWakeLock(); renderGuided(); };
  document.getElementById('g-primary-btn').onclick = () => { if (g.phase === 'ready') { g.phase = 'work'; g.timeTotal = ex.durationSec || 45; g.timeLeft = g.timeTotal; renderGuided(); } else if (g.phase === 'work') completeCurrentSet(); else advanceAfterRest(); };
  lucide.createIcons();
}

function createSmokeTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  const puffs = [{ x: 256, y: 256, r: 205, a: 0.9 }, { x: 185, y: 220, r: 145, a: 0.7 }, { x: 335, y: 240, r: 155, a: 0.65 }];
  puffs.forEach(p => {
    const g = ctx.createRadialGradient(p.x, p.y, p.r * 0.08, p.x, p.y, p.r);
    g.addColorStop(0, `rgba(6, 6, 8, ${p.a})`); g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  });
  return new THREE.CanvasTexture(c);
}

function init3DScene() {
  const canvas = document.getElementById('bg-canvas');
  const bgArt = document.getElementById('app-bg-art');
  if (!canvas || typeof THREE === 'undefined') return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 10;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  const tex = createSmokeTexture();
  const plumes = [];
  for (let i = 0; i < 24; i++) {
    const layer = i % 3;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: layer === 0 ? 0.18 : layer === 1 ? 0.28 : 0.36, depthWrite: false, color: i % 4 === 0 ? 0x5c1118 : 0x09090b });
    const scale = 2.2 + layer * 0.6 + Math.random();
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(scale, scale * 1.25), mat);
    const side = i % 2 === 0 ? -1 : 1;
    const baseX = side * (2.6 + Math.random() * 3.8);
    const baseY = -14 + Math.random() * 28;
    mesh.position.set(baseX, baseY, layer === 0 ? -4 : layer === 1 ? -1 : 1.6);
    scene.add(mesh);
    plumes.push({ mesh, baseX, baseY, layer, scrollFactor: 0.025 + Math.random() * 0.025, driftSpeed: 0.015 + Math.random() * 0.02 });
  }
  let scrollY = 0, smoothScroll = 0;
  window.addEventListener('scroll', () => { scrollY = window.scrollY || 0; }, { passive: true });
  window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });
  function animate() {
    requestAnimationFrame(animate);
    const now = performance.now();
    smoothScroll += (scrollY - smoothScroll) * 0.085;
    if (bgArt) bgArt.style.transform = `translate3d(0, ${-Math.min(48, smoothScroll * 0.03)}px, 0) scale(${1 + Math.min(0.12, smoothScroll * 0.0001)})`;
    plumes.forEach((p, i) => {
      const rise = smoothScroll * p.scrollFactor + now * p.driftSpeed * 0.025;
      const y = ((p.baseY + rise + 14) % 28 + 28) % 28;
      p.mesh.position.y = y - 14;
      p.mesh.position.x = p.baseX + Math.sin(now * 0.0008 + i) * 0.45;
      p.mesh.rotation.z += 0.0012;
    });
    renderer.render(scene, camera);
  }
  animate();
}

function wireGlobalEvents() {
  document.querySelectorAll('.page-pill').forEach(btn => btn.onclick = () => switchPage(btn.dataset.page));
  document.getElementById('hero-start-btn').onclick = () => startGuided('aesthetics', null);
  document.getElementById('guided-close-btn').onclick = closeGuided;
  document.getElementById('auth-profile-btn').onclick = openProfilePage;
  document.getElementById('bw-form').onsubmit = (e) => {
    e.preventDefault();
    const dVal = document.getElementById('bw-date').value || todayKey;
    const wVal = parseFloat(document.getElementById('bw-val').value);
    if (isNaN(wVal)) return;
    state.bwLogs = [{ dateKey: dVal, weight: Number(wVal.toFixed(1)) }, ...state.bwLogs.filter(x => x.dateKey !== dVal)].sort((a, b) => a.dateKey > b.dateKey ? -1 : 1);
    document.getElementById('bw-val').value = '';
    saveCloudState(); renderAesthetics();
  };
  document.getElementById('auth-tab-signin').onclick = () => setAuthMode('signin');
  document.getElementById('auth-tab-signup').onclick = () => setAuthMode('signup');
  document.getElementById('auth-email-form').onsubmit = handleEmailAuth;
  document.querySelectorAll('.oauth-btn').forEach(btn => btn.onclick = () => handleOAuth(btn.dataset.provider));
  document.getElementById('demo-preview-btn').onclick = () => {
    demoMode = true;
    applyAuthUI(null);
    renderAll();
  };
}

window.onload = function () {
  loadLocalBackup();
  wireGlobalEvents();
  renderAll();
  init3DScene();
  initFirebase();
};
  
