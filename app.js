// NoteBloom app - complete UI logic

const qs = (selector, ctx = document) => ctx.querySelector(selector);
const qsa = (selector, ctx = document) => Array.from(ctx.querySelectorAll(selector));

const STORAGE_KEYS = {
  NOTES: 'notebloom-notes',
  SETTINGS: 'notebloom-settings',
  THEME: 'notebloom-theme',
  XP: 'notebloom-xp',
  LEVEL: 'notebloom-level',
};

const CHAT_HISTORY_LIMIT = 20;
const AI_MAX_TOKENS_CHAT = 1024;
const AI_MAX_TOKENS_SUMMARY = 512;

let chatHistory = [];
let chatSending = false;

// Highlighting preferences (markdown syntax `==text==`)
let highlightColor = '#ffeb3b'; // default highlight colour
let highlightSize = '18px'; // default font size for highlighted text

const ICONS = {
  volumeOn: '<svg class="icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  volumeOff: '<svg class="icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
  play: '<svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
  pause: '<svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  sun: '<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  book: '<svg class="icon-svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  close: '<svg class="icon-svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
};

// Companion & Animat Templates
const COMPANIONS = {
  owl: {
    name: 'Blinky the Owl',
    greeting: "Hoot! I'm Blinky! Ready to study?",
    idleBubble: "Hoot! Keep focusing!",
    sleepBubble: "Zzz... Hoot...",
    wakeyBubble: "Wakey wakey! Rise and HOOT! Your notes miss you!",
    svg: `<svg viewBox="0 0 100 100" style="width:100%; height:100%;">
      <!-- glow ring -->
      <circle cx="50" cy="50" r="46" fill="#8B5CF6" opacity="0.08"/>
      <!-- body -->
      <ellipse cx="50" cy="58" rx="24" ry="22" fill="#7C3AED"/>
      <!-- belly -->
      <ellipse cx="50" cy="62" rx="14" ry="13" fill="#C4B5FD" opacity="0.6"/>
      <!-- left wing -->
      <ellipse cx="28" cy="62" rx="8" ry="13" fill="#6D28D9" transform="rotate(-15 28 62)"/>
      <!-- right wing -->
      <ellipse cx="72" cy="62" rx="8" ry="13" fill="#6D28D9" transform="rotate(15 72 62)"/>
      <!-- face circle -->
      <circle cx="50" cy="44" r="18" fill="#8B5CF6"/>
      <!-- face disc -->
      <ellipse cx="50" cy="44" rx="14" ry="13" fill="#C4B5FD" opacity="0.45"/>
      <!-- ears / horns -->
      <ellipse cx="38" cy="28" rx="4" ry="7" fill="#7C3AED" transform="rotate(-15 38 28)"/>
      <ellipse cx="62" cy="28" rx="4" ry="7" fill="#7C3AED" transform="rotate(15 62 28)"/>
      <!-- blush cheeks -->
      <circle cx="34" cy="49" r="5" fill="#F9A8D4" opacity="0.55" class="svg-eye"/>
      <circle cx="66" cy="49" r="5" fill="#F9A8D4" opacity="0.55" class="svg-eye"/>
      <!-- left eye white -->
      <circle cx="41" cy="43" r="9" fill="#FFF" class="svg-eye"/>
      <circle cx="41" cy="43" r="5" fill="#1e1b4b" class="svg-eye"/>
      <circle cx="43" cy="41" r="2" fill="#FFF" class="svg-eye"/>
      <!-- right eye white -->
      <circle cx="59" cy="43" r="9" fill="#FFF" class="svg-eye"/>
      <circle cx="59" cy="43" r="5" fill="#1e1b4b" class="svg-eye"/>
      <circle cx="61" cy="41" r="2" fill="#FFF" class="svg-eye"/>
      <!-- closed eyes -->
      <path d="M 33 43 Q 41 51 49 43" stroke="#C4B5FD" stroke-width="3" fill="none" stroke-linecap="round" class="svg-eye-closed"/>
      <path d="M 51 43 Q 59 51 67 43" stroke="#C4B5FD" stroke-width="3" fill="none" stroke-linecap="round" class="svg-eye-closed"/>
      <!-- beak -->
      <polygon points="50,50 47,55 53,55" fill="#F59E0B"/>
      <!-- tiny feet -->
      <ellipse cx="43" cy="79" rx="5" ry="3" fill="#F59E0B"/>
      <ellipse cx="57" cy="79" rx="5" ry="3" fill="#F59E0B"/>
    </svg>`
  },
  cat: {
    name: 'Neko the Cat',
    greeting: "Meow! I'm Neko. Let's purr-sue study!",
    idleBubble: "Purr... you are doing great!",
    sleepBubble: "Zzz... meow...",
    wakeyBubble: "Meoooow! Wakey wakey! Neko is getting lonely over here~",
    svg: `<svg viewBox="0 0 100 100" style="width:100%; height:100%;">
      <!-- glow -->
      <circle cx="50" cy="50" r="46" fill="#D946EF" opacity="0.08"/>
      <!-- body -->
      <ellipse cx="50" cy="65" rx="22" ry="18" fill="#C026D3"/>
      <!-- belly -->
      <ellipse cx="50" cy="68" rx="13" ry="11" fill="#F0ABFC" opacity="0.6"/>
      <!-- tail -->
      <path d="M 68 72 Q 82 60 76 48" stroke="#C026D3" stroke-width="6" fill="none" stroke-linecap="round"/>
      <!-- head -->
      <circle cx="50" cy="43" r="20" fill="#D946EF"/>
      <!-- inner face -->
      <circle cx="50" cy="43" r="15" fill="#E879F9" opacity="0.4"/>
      <!-- left ear -->
      <polygon points="29,25 38,43 20,38" fill="#D946EF"/>
      <polygon points="30,27 37,41 23,38" fill="#F9A8D4" opacity="0.7"/>
      <!-- right ear -->
      <polygon points="71,25 62,43 80,38" fill="#D946EF"/>
      <polygon points="70,27 63,41 77,38" fill="#F9A8D4" opacity="0.7"/>
      <!-- blush -->
      <circle cx="35" cy="50" r="5" fill="#F9A8D4" opacity="0.6" class="svg-eye"/>
      <circle cx="65" cy="50" r="5" fill="#F9A8D4" opacity="0.6" class="svg-eye"/>
      <!-- left eye -->
      <circle cx="42" cy="42" r="7" fill="#FFF" class="svg-eye"/>
      <ellipse cx="42" cy="42" rx="4" ry="5" fill="#0f172a" class="svg-eye"/>
      <circle cx="44" cy="40" r="1.5" fill="#FFF" class="svg-eye"/>
      <!-- right eye -->
      <circle cx="58" cy="42" r="7" fill="#FFF" class="svg-eye"/>
      <ellipse cx="58" cy="42" rx="4" ry="5" fill="#0f172a" class="svg-eye"/>
      <circle cx="60" cy="40" r="1.5" fill="#FFF" class="svg-eye"/>
      <!-- closed eyes -->
      <path d="M 35 42 Q 42 50 49 42" stroke="#F0ABFC" stroke-width="2.5" fill="none" stroke-linecap="round" class="svg-eye-closed"/>
      <path d="M 51 42 Q 58 50 65 42" stroke="#F0ABFC" stroke-width="2.5" fill="none" stroke-linecap="round" class="svg-eye-closed"/>
      <!-- nose -->
      <ellipse cx="50" cy="50" rx="2" ry="1.5" fill="#FB7185"/>
      <!-- whiskers -->
      <line x1="32" y1="50" x2="46" y2="51" stroke="#FFF" stroke-width="1" opacity="0.7"/>
      <line x1="32" y1="53" x2="46" y2="53" stroke="#FFF" stroke-width="1" opacity="0.7"/>
      <line x1="68" y1="50" x2="54" y2="51" stroke="#FFF" stroke-width="1" opacity="0.7"/>
      <line x1="68" y1="53" x2="54" y2="53" stroke="#FFF" stroke-width="1" opacity="0.7"/>
      <!-- tiny smile -->
      <path d="M 47 53 Q 50 56 53 53" stroke="#FB7185" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <!-- paws -->
      <circle cx="35" cy="79" r="7" fill="#C026D3"/>
      <circle cx="65" cy="79" r="7" fill="#C026D3"/>
      <circle cx="32" cy="77" r="2" fill="#F0ABFC" opacity="0.5"/>
      <circle cx="35" cy="75" r="2" fill="#F0ABFC" opacity="0.5"/>
      <circle cx="38" cy="77" r="2" fill="#F0ABFC" opacity="0.5"/>
    </svg>`
  },
  rabbit: {
    name: 'Usagi the Rabbit',
    greeting: "Boing! I'm Usagi. Hop into your flow state!",
    idleBubble: "Hop hop! Keep it up!",
    sleepBubble: "Zzz... munch munch...",
    wakeyBubble: "BOING! Wakey wakey! Usagi is doing bunny zoomies waiting for you!",
    svg: `<svg viewBox="0 0 100 100" style="width:100%; height:100%;">
      <!-- glow -->
      <circle cx="50" cy="50" r="46" fill="#10B981" opacity="0.08"/>
      <!-- left ear outer -->
      <ellipse cx="38" cy="24" rx="7" ry="20" fill="#10B981"/>
      <!-- left ear inner -->
      <ellipse cx="38" cy="24" rx="3.5" ry="14" fill="#F9A8D4" opacity="0.8"/>
      <!-- right ear outer -->
      <ellipse cx="62" cy="24" rx="7" ry="20" fill="#10B981"/>
      <!-- right ear inner -->
      <ellipse cx="62" cy="24" rx="3.5" ry="14" fill="#F9A8D4" opacity="0.8"/>
      <!-- body -->
      <ellipse cx="50" cy="68" rx="22" ry="18" fill="#059669"/>
      <!-- belly -->
      <ellipse cx="50" cy="70" rx="13" ry="11" fill="#6EE7B7" opacity="0.5"/>
      <!-- head -->
      <circle cx="50" cy="47" r="20" fill="#10B981"/>
      <!-- face highlight -->
      <circle cx="50" cy="47" r="15" fill="#34D399" opacity="0.3"/>
      <!-- blush cheeks -->
      <circle cx="34" cy="53" r="5.5" fill="#F9A8D4" opacity="0.6" class="svg-eye"/>
      <circle cx="66" cy="53" r="5.5" fill="#F9A8D4" opacity="0.6" class="svg-eye"/>
      <!-- left eye -->
      <circle cx="42" cy="44" r="7" fill="#FFF" class="svg-eye"/>
      <circle cx="42" cy="44" r="4" fill="#0f172a" class="svg-eye"/>
      <circle cx="44" cy="42" r="1.5" fill="#FFF" class="svg-eye"/>
      <!-- right eye -->
      <circle cx="58" cy="44" r="7" fill="#FFF" class="svg-eye"/>
      <circle cx="58" cy="44" r="4" fill="#0f172a" class="svg-eye"/>
      <circle cx="60" cy="42" r="1.5" fill="#FFF" class="svg-eye"/>
      <!-- closed eyes -->
      <path d="M 35 44 Q 42 52 49 44" stroke="#6EE7B7" stroke-width="2.5" fill="none" stroke-linecap="round" class="svg-eye-closed"/>
      <path d="M 51 44 Q 58 52 65 44" stroke="#6EE7B7" stroke-width="2.5" fill="none" stroke-linecap="round" class="svg-eye-closed"/>
      <!-- tiny nose -->
      <ellipse cx="50" cy="52" rx="2" ry="1.5" fill="#FB7185"/>
      <!-- tiny smile -->
      <path d="M 47 55 Q 50 58 53 55" stroke="#FB7185" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <!-- cute fluffy tail -->
      <circle cx="70" cy="72" r="6" fill="#A7F3D0" opacity="0.9"/>
      <!-- feet -->
      <ellipse cx="38" cy="82" rx="9" ry="5" fill="#059669"/>
      <ellipse cx="62" cy="82" rx="9" ry="5" fill="#059669"/>
    </svg>`
  },
  penguin: {
    name: 'Pippin the Penguin',
    greeting: "Waddle! I'm Pippin. Let's keep notes cool and structured!",
    idleBubble: "Cool minds write cool notes!",
    sleepBubble: "Zzz... slide...",
    wakeyBubble: "Wakey wakey! Pippin has been waddling in circles for 30 mins! Come back!",
    svg: `<svg viewBox="0 0 100 100" style="width:100%; height:100%;">
      <!-- glow -->
      <circle cx="50" cy="50" r="46" fill="#06B6D4" opacity="0.08"/>
      <!-- body -->
      <ellipse cx="50" cy="62" rx="22" ry="24" fill="#0F172A"/>
      <!-- belly -->
      <ellipse cx="50" cy="64" rx="14" ry="17" fill="#F1F5F9"/>
      <!-- left flipper -->
      <ellipse cx="28" cy="64" rx="7" ry="14" fill="#1e293b" transform="rotate(-20 28 64)"/>
      <!-- right flipper -->
      <ellipse cx="72" cy="64" rx="7" ry="14" fill="#1e293b" transform="rotate(20 72 64)"/>
      <!-- head -->
      <circle cx="50" cy="38" r="20" fill="#0F172A"/>
      <!-- face white patch -->
      <ellipse cx="50" cy="40" rx="12" ry="13" fill="#F1F5F9"/>
      <!-- blush cheeks -->
      <circle cx="35" cy="47" r="5" fill="#F9A8D4" opacity="0.65" class="svg-eye"/>
      <circle cx="65" cy="47" r="5" fill="#F9A8D4" opacity="0.65" class="svg-eye"/>
      <!-- left eye -->
      <circle cx="43" cy="36" r="6.5" fill="#FFF" class="svg-eye"/>
      <circle cx="43" cy="36" r="3.5" fill="#0f172a" class="svg-eye"/>
      <circle cx="44.5" cy="34.5" r="1.2" fill="#FFF" class="svg-eye"/>
      <!-- right eye -->
      <circle cx="57" cy="36" r="6.5" fill="#FFF" class="svg-eye"/>
      <circle cx="57" cy="36" r="3.5" fill="#0f172a" class="svg-eye"/>
      <circle cx="58.5" cy="34.5" r="1.2" fill="#FFF" class="svg-eye"/>
      <!-- closed eyes -->
      <path d="M 36 36 Q 43 44 50 36" stroke="#CBD5E1" stroke-width="2.5" fill="none" stroke-linecap="round" class="svg-eye-closed"/>
      <path d="M 50 36 Q 57 44 64 36" stroke="#CBD5E1" stroke-width="2.5" fill="none" stroke-linecap="round" class="svg-eye-closed"/>
      <!-- beak -->
      <ellipse cx="50" cy="46" rx="4" ry="3" fill="#F59E0B"/>
      <!-- tiny smile -->
      <path d="M 46 49 Q 50 52 54 49" stroke="#F59E0B" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <!-- tiny feet -->
      <ellipse cx="42" cy="84" rx="7" ry="4" fill="#F59E0B"/>
      <ellipse cx="58" cy="84" rx="7" ry="4" fill="#F59E0B"/>
    </svg>`
  }
};

// Companion State Variables
let activeCompanion = 'owl';
let isSleeping = false;
let sleepTimeout = null;
let wakeyTimeout = null;
let zzzInterval = null;

function setCompanion(id, playSoundAndBounce = true) {
  if (!COMPANIONS[id]) return;
  activeCompanion = id;
  localStorage.setItem('notebloom-companion', id);

  qsa('.animat-thumb').forEach(thumb => {
    thumb.classList.toggle('active', thumb.getAttribute('data-animat') === id);
  });

  const stage = qs('#animat-stage');
  if (stage) {
    stage.innerHTML = COMPANIONS[id].svg;
    stage.className = 'animat-svg-container anim-floating';
    stage.style.setProperty('--animat-tilt', '0deg');
  }

  const bubble = qs('#animat-bubble');
  if (bubble) {
    bubble.textContent = COMPANIONS[id].greeting;
  }

  isSleeping = false;
  if (zzzInterval) {
    clearInterval(zzzInterval);
    zzzInterval = null;
  }
  
  const card = qs('.animat-card');
  if (card) {
    card.classList.remove('animat-sleeping-state');
  }

  if (playSoundAndBounce) {
    sounds.playSuccess();
    if (stage) {
      stage.classList.remove('anim-floating');
      stage.classList.add('anim-celebrate');
      setTimeout(() => {
        stage.classList.remove('anim-celebrate');
        if (!isSleeping) {
          stage.classList.add('anim-floating');
        }
      }, 800);
    }
  }

  resetSleepTimer();
}

function resetSleepTimer() {
  if (sleepTimeout) clearTimeout(sleepTimeout);
  if (wakeyTimeout) clearTimeout(wakeyTimeout);
  if (isSleeping) {
    wakeUpCompanion();
  }
  // Dismiss any existing wakey wakey banner
  const existingBanner = qs('#wakey-banner');
  if (existingBanner) existingBanner.remove();

  sleepTimeout = setTimeout(goToSleep, 12000);       // 12 sec idle → sleep
  wakeyTimeout = setTimeout(showWakeyWakey, 30 * 60 * 1000); // 30 min idle → wakey wakey
}

function showWakeyWakey() {
  // Show cute wakey wakey banner
  const existing = qs('#wakey-banner');
  if (existing) existing.remove();

  const banner = document.createElement('div');
  banner.id = 'wakey-banner';
  banner.innerHTML = `
    <div class="wakey-inner">
      <span class="wakey-emoji">${ICONS.sun}</span>
      <div class="wakey-text">
        <div class="wakey-title">Wakey Wakey!</div>
        <div class="wakey-sub"></div>
      </div>
      <button class="wakey-close" id="wakey-close-btn" aria-label="Dismiss">${ICONS.close}</button>
    </div>
  `;
  const wakeySub = banner.querySelector('.wakey-sub');
  if (wakeySub) wakeySub.textContent = COMPANIONS[activeCompanion].wakeyBubble;
  document.body.appendChild(banner);

  // Force reflow then animate in
  requestAnimationFrame(() => {
    banner.classList.add('wakey-visible');
  });

  qs('#wakey-close-btn').addEventListener('click', () => {
    banner.classList.remove('wakey-visible');
    setTimeout(() => banner.remove(), 400);
  });

  // Bounce & wake the companion
  wakeUpCompanion();
  const stage = qs('#animat-stage');
  if (stage) {
    stage.classList.remove('anim-floating', 'anim-sleeping');
    stage.classList.add('anim-celebrate');
    setTimeout(() => {
      stage.classList.remove('anim-celebrate');
      stage.classList.add('anim-floating');
    }, 900);
  }

  const bubble = qs('#animat-bubble');
  if (bubble) {
    bubble.textContent = COMPANIONS[activeCompanion].wakeyBubble;
  }

  sounds.playLevelUp();
}

function goToSleep() {
  if (isSleeping) return;
  isSleeping = true;
  
  const stage = qs('#animat-stage');
  const card = qs('.animat-card');
  const bubble = qs('#animat-bubble');

  if (card) {
    card.classList.add('animat-sleeping-state');
  }
  if (stage) {
    stage.classList.remove('anim-floating');
    stage.classList.add('anim-sleeping');
  }
  if (bubble) {
    bubble.textContent = COMPANIONS[activeCompanion].sleepBubble;
  }

  startZzzSpawning();
}

function wakeUpCompanion() {
  isSleeping = false;
  
  const stage = qs('#animat-stage');
  const card = qs('.animat-card');
  const bubble = qs('#animat-bubble');

  if (card) {
    card.classList.remove('animat-sleeping-state');
  }
  if (stage) {
    stage.classList.remove('anim-sleeping');
    stage.classList.add('anim-floating');
  }
  if (bubble) {
    bubble.textContent = COMPANIONS[activeCompanion].idleBubble;
  }

  if (zzzInterval) {
    clearInterval(zzzInterval);
    zzzInterval = null;
  }
}

function startZzzSpawning() {
  if (zzzInterval) clearInterval(zzzInterval);
  
  const zzzLayer = qs('#zzz-layer');
  if (!zzzLayer) return;

  zzzInterval = setInterval(() => {
    if (!isSleeping) {
      clearInterval(zzzInterval);
      return;
    }
    const particle = document.createElement('div');
    particle.className = 'zzz-particle run-zzz';
    particle.style.left = `${45 + Math.random() * 20}%`;
    particle.style.top = `${25 + Math.random() * 15}%`;
    particle.textContent = Math.random() > 0.5 ? 'z' : 'Z';
    
    zzzLayer.appendChild(particle);
    
    setTimeout(() => {
      particle.remove();
    }, 2500);
  }, 1000);
}

function initializeTabs() {
  qsa('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('.tab-btn').forEach(t => t.classList.remove('active'));
      qsa('.tab-content-pane').forEach(p => p.classList.remove('active-pane'));
      
      btn.classList.add('active');
      const paneId = btn.getAttribute('data-tab');
      const pane = qs(`#${paneId}`);
      if (pane) {
        pane.classList.add('active-pane');
      }

          if (paneId === 'tab-chat') {
        qs('#chat-notify-dot')?.classList.remove('visible');
      } else if (paneId === 'tab-context') {
        qs('#context-notify-dot')?.classList.remove('visible');
      }
      
      sounds.playTick();
    });
  });
}

const defaultNote = {
  id: 'note-1',
  title: 'Educational Note Sandbox',
  content: '<h3>Welcome to NoteBloom!</h3><p>Start typing your notes here. Use the toolbar above to highlight, bold, change text color, or adjust font size.</p><ul><li>Enable <b>Auto-Heal</b> to fix common typos automatically as you type</li><li>Use <b>AI Summary</b> or <b>NoteBloom AI</b> in the right panel for study help</li><li>Track your typing flow and earn XP in <b>Flow State</b></li></ul>',
  updatedAt: Date.now(),
};

let notes = [];
let activeNoteId = defaultNote.id;
let autoHealEnabled = true;
let currentTimer = null;
let timerRemaining = 25 * 60;
let timerRunning = false;
let lastTypingTimestamp = Date.now();
let lastPlainLength = 0;
let typingSamples = [];
let savedSelectionRange = null;
let serverHasAI = false;
let seenContextTerms = new Set();
let contextAiTimer = null;
let lastContextText = '';
let xp = 0;
let level = 1;
let targetXp = 100;
let contextArea = null;
let contextNotifyDot = null;

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { console.error('Storage save failed', error); }
}

function getNoteById(id) {
  return notes.find(note => note.id === id);
}

function getEditorPlainText() {
  const editor = qs('#raw-editor');
  if (!editor) return '';
  return (editor.innerText || editor.textContent || '').replace(/\r\n/g, '\n');
}

function setEditorContent(content) {
  const editor = qs('#raw-editor');
  if (!editor) return;
  const raw = content || '';
  if (/<[a-z][\s\S]*>/i.test(raw)) {
    editor.innerHTML = raw;
  } else {
    editor.innerHTML = parseMarkdown(raw);
  }
  lastPlainLength = getEditorPlainText().length;
}

function setActiveNote(id) {
  const note = getNoteById(id);
  if (!note) return;
  activeNoteId = id;
  qs('#note-title').value = note.title;
  setEditorContent(note.content);
  qs('#autosave-indicator').textContent = 'Loaded note';
  seenContextTerms.clear();
  lastContextText = '';
  renderContextPlaceholder();
  maybeGenerateContext(getEditorPlainText());
  renderNoteList();
}

function saveNote(note) {
  const index = notes.findIndex(item => item.id === note.id);
  if (index > -1) notes[index] = note;
  else notes.unshift(note);
  saveToStorage(STORAGE_KEYS.NOTES, notes);
}

function persistCurrentNote() {
  const titleInput = qs('#note-title');
  const editor = qs('#raw-editor');
  const note = getNoteById(activeNoteId);
  if (!note || !titleInput || !editor) return;
  note.title = titleInput.value || 'Untitled Note';
  note.content = editor.innerHTML;
  note.updatedAt = Date.now();
  saveNote(note);
  qs('#autosave-indicator').textContent = 'Saved locally';
}

function createNote() {
  const id = `note-${Date.now()}`;
  const newNote = {
    id,
    title: 'New Note',
    content: '<p>Start your note here...</p>',
    updatedAt: Date.now(),
  };
  notes.unshift(newNote);
  saveToStorage(STORAGE_KEYS.NOTES, notes);
  activeNoteId = id;
  setActiveNote(id);
  renderNoteList();
  sounds.playTick();
}

function deleteNote(id) {
  notes = notes.filter(note => note.id !== id);
  if (activeNoteId === id) activeNoteId = notes[0]?.id || defaultNote.id;
  saveToStorage(STORAGE_KEYS.NOTES, notes);
  if (!notes.length) {
    notes = [defaultNote];
    activeNoteId = defaultNote.id;
    saveToStorage(STORAGE_KEYS.NOTES, notes);
  }
  setActiveNote(activeNoteId);
  renderNoteList();
}

function renderNoteList() {
  const container = qs('#notes-container');
  if (!container) return;
  container.innerHTML = '';
  notes.forEach(note => {
    const item = document.createElement('div');
    item.className = `note-item${note.id === activeNoteId ? ' active' : ''}`;
    const titleEl = document.createElement('div');
    titleEl.className = 'note-title';
    titleEl.textContent = note.title || 'Untitled Note';
    item.appendChild(titleEl);
    item.addEventListener('click', () => {
      setActiveNote(note.id);
      if (window.innerWidth <= 1024) {
        closeResponsiveDrawers();
      }
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-note-btn';
    deleteBtn.title = 'Delete note';
    deleteBtn.setAttribute('aria-label', 'Delete note');
    deleteBtn.innerHTML = ICONS.close;
    deleteBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      deleteNote(note.id);
    });

    item.appendChild(deleteBtn);
    container.appendChild(item);
  });
}

function escapeHtml(text) {
  return text.replace(/[&<>\"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
}

function parseMarkdown(raw) {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const htmlLines = [];
  let inCodeBlock = false;
  let listMode = null;

  const flushList = () => {
    if (listMode) {
      htmlLines.push(`</${listMode}>`);
      listMode = null;
    }
  };

  for (let line of lines) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      htmlLines.push(inCodeBlock ? '<pre><code>' : '</code></pre>');
      continue;
    }
    if (inCodeBlock) {
      htmlLines.push(escapeHtml(line));
      continue;
    }
    const trimmed = line.trim();
    if (/^#{1,6}\s/.test(trimmed)) {
      flushList();
      const level = trimmed.match(/^#{1,6}/)[0].length;
      htmlLines.push(`<h${level}>${escapeHtml(trimmed.slice(level).trim())}</h${level}>`);
      continue;
    }
    if (/^[-*+]\s+/.test(trimmed)) {
      if (listMode !== 'ul') {
        flushList();
        listMode = 'ul';
        htmlLines.push('<ul>');
      }
      htmlLines.push(`<li>${escapeHtml(trimmed.replace(/^[-*+]\s+/, ''))}</li>`);
      continue;
    }
    if (/^\d+\.\s+/.test(trimmed)) {
      if (listMode !== 'ol') {
        flushList();
        listMode = 'ol';
        htmlLines.push('<ol>');
      }
      htmlLines.push(`<li>${escapeHtml(trimmed.replace(/^\d+\.\s+/, ''))}</li>`);
      continue;
    }
    if (trimmed.startsWith('>')) {
      flushList();
      htmlLines.push(`<blockquote>${escapeHtml(trimmed.replace(/^>\s?/, ''))}</blockquote>`);
      continue;
    }
    if (trimmed === '') {
      flushList();
      htmlLines.push('');
      continue;
    }
    flushList();
    let html = escapeHtml(trimmed)
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/==([^=]+)==/g, (m, p1) => `<mark style="background-color:${highlightColor};font-size:${highlightSize};">${escapeHtml(p1)}</mark>`);
    htmlLines.push(`<p>${html}</p>`);
  }
  flushList();
  return htmlLines.join('');
}

function renderPreview(content) {
  const preview = qs('#markdown-preview');
  if (!preview) return;
  preview.innerHTML = parseMarkdown(content);
}

function clearContextPlaceholder() {
  if (!contextArea) return;
  const placeholder = contextArea.querySelector('.context-placeholder');
  if (placeholder) placeholder.remove();
}

function renderContextPlaceholder() {
  if (!contextArea) return;
  contextArea.innerHTML = `
    <div class="context-placeholder">
      <div class="context-placeholder-icon">${ICONS.book}</div>
      <p class="context-placeholder-title">Study Context Expander</p>
      <p class="context-placeholder-desc">Start typing notes. Your companion will automatically fetch related vocabulary, definitions, and academic concepts here in real-time.</p>
    </div>
  `;
}

const STUDY_GLOSSARY = {
  photosynthesis: 'Process by which green plants convert light energy, water, and CO2 into glucose and oxygen.',
  mitochondria: 'Membrane-bound organelles that generate most of the cell\'s supply of ATP (chemical energy).',
  osmosis: 'Movement of water molecules across a semipermeable membrane from lower to higher solute concentration.',
  entropy: 'Thermodynamic measure of disorder or randomness in a system; tends to increase in isolated systems.',
  mitosis: 'Cell division resulting in two genetically identical daughter cells.',
  meiosis: 'Cell division that reduces chromosome number by half, producing four haploid gametes.',
  algorithm: 'A finite sequence of well-defined instructions used to solve a problem or perform a computation.',
  recursion: 'A programming and mathematical technique where a function solves a problem by calling itself on smaller subproblems.',
  derivative: 'The instantaneous rate of change of a function with respect to one of its variables.',
  integral: 'A mathematical operation representing the area under a curve or accumulation of quantities.',
  inflation: 'A general, sustained increase in prices and fall in the purchasing value of money over time.',
  equilibrium: 'A state in which opposing forces, influences, or rates of reaction are balanced.',
  hypothesis: 'A testable, falsifiable proposed explanation for an observable phenomenon.',
  catalyst: 'A substance that increases the rate of a chemical reaction without being consumed by it.',
  renaissance: 'European cultural, artistic, and scientific rebirth spanning roughly the 14th to 17th centuries.',
  democracy: 'A system of government where power is vested in the people, exercised directly or through elected representatives.',
  newton: 'Isaac Newton formulated the three laws of motion and universal gravitation.',
  dna: 'Deoxyribonucleic acid; the double-helix molecule carrying genetic instructions for living organisms.',
  rna: 'Ribonucleic acid; a single-stranded nucleic acid essential for coding, decoding, and regulating genes.',
  ecosystem: 'A biological community of interacting organisms and their physical environment.',
  syntax: 'The set of rules governing the structure of sentences in a language or statements in a programming language.',
  polymorphism: 'An object-oriented principle allowing objects of different types to be treated through a uniform interface.',
};

function addContextItem(term, def) {
  if (!contextArea) return;
  const key = term.trim().toLowerCase();
  if (!key || seenContextTerms.has(key)) return;
  seenContextTerms.add(key);

  clearContextPlaceholder();
  const card = document.createElement('div');
  card.className = 'context-flashcard';
  const title = document.createElement('div');
  title.className = 'context-flashcard-title';
  title.textContent = term;
  const desc = document.createElement('div');
  desc.className = 'context-flashcard-desc';
  desc.textContent = def;
  card.append(title, desc);
  contextArea.prepend(card);
  if (contextNotifyDot) contextNotifyDot.classList.add('visible');
}

function maybeGenerateContext(raw) {
  if (!contextArea) return;
  const clean = raw.trim();
  if (!clean) return;

  // 1. Match built-in study glossary terms
  const tokens = clean.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
  for (const token of tokens) {
    if (STUDY_GLOSSARY[token] && !seenContextTerms.has(token)) {
      addContextItem(token.charAt(0).toUpperCase() + token.slice(1), STUDY_GLOSSARY[token]);
    }
  }

  // 2. Extract inline definitions written in notes (e.g., "Term is ..." or "Term: ...")
  const defMatches = clean.matchAll(/\b([A-Z][a-zA-Z]{2,24})\s+(?:is|means|refers to)\s+([^.!?\n]{10,120})/g);
  for (const m of defMatches) {
    addContextItem(m[1], m[2].trim());
  }

  // 3. Debounced AI concept extraction when an AI provider is configured
  const { openaiKey, grokKey } = getApiKeys();
  if ((openaiKey || grokKey || serverHasAI) && clean.split(/\s+/).length >= 12 && clean !== lastContextText) {
    clearTimeout(contextAiTimer);
    contextAiTimer = setTimeout(async () => {
      lastContextText = clean;
      try {
        const reply = await callAI([
          {
            role: 'system',
            content: 'Extract 2 key study terms from the student notes and give a concise 1-sentence definition for each. Reply strictly as JSON array: [{"term":"...","definition":"..."}]',
          },
          { role: 'user', content: clean.slice(0, 1500) },
        ], { maxTokens: 256, temperature: 0.3 });

        const jsonMatch = reply.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          const items = JSON.parse(jsonMatch[0]);
          if (Array.isArray(items)) {
            items.forEach(item => {
              if (item?.term && item?.definition) {
                addContextItem(String(item.term), String(item.definition));
              }
            });
          }
        }
      } catch {
        // Silently ignore background context errors
      }
    }, 2500);
  }
}

function computeRollingWpm() {
  const now = Date.now();
  const windowMs = 10000;
  typingSamples = typingSamples.filter(s => now - s.t <= windowMs);
  const totalChars = typingSamples.reduce((sum, s) => sum + s.chars, 0);
  if (totalChars <= 0) return 0;
  const elapsedMs = Math.max(2000, now - typingSamples[0].t);
  return Math.round((totalChars / 5) / (elapsedMs / 60000));
}

function renderWpmDisplay(wpm, wordCount) {
  const wpmEl = qs('#wpm-value-display');
  const accEl = qs('#stat-accuracy');
  const synEl = qs('#stat-synthesis');
  const pointer = qs('#flow-pointer');
  if (wpmEl) wpmEl.textContent = String(Math.min(999, wpm));
  if (accEl) accEl.textContent = `${wpm > 0 ? 98 : 100}%`;
  if (synEl) synEl.textContent = `${Math.min(5, Math.max(1, Math.ceil((wordCount || 1) / 50)))}x`;
  if (pointer) pointer.style.transform = `rotate(${Math.min(160, Math.max(0, wpm * 1.5))}deg)`;
}

function updateFlowStats(text) {
  const now = Date.now();
  const delta = Math.max(1, Math.abs(text.length - lastPlainLength));
  lastPlainLength = text.length;
  typingSamples.push({ t: now, chars: Math.min(delta, 12) });

  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const wpm = computeRollingWpm();
  renderWpmDisplay(wpm, words);

  // Dynamic companion head-tilt reaction
  const tiltDegrees = (words % 2 === 0 ? 1 : -1) * Math.min(12, Math.max(3, wpm / 6));
  const stage = qs('#animat-stage');
  if (stage) {
    stage.style.setProperty('--animat-tilt', `${tiltDegrees}deg`);
  }
}

function incrementXp(amount) {
  xp += amount;
  if (xp >= targetXp) {
    level += 1;
    xp -= targetXp;
    targetXp = Math.round(targetXp * 1.2);
    const modal = qs('#level-modal-overlay');
    qs('#level-modal-num').textContent = String(level);
    qs('#level-modal-message').textContent = `Nice! You've reached level ${level}. Keep the flow alive.`;
    if (modal) {
      modal.style.display = 'flex';
      modal.classList.add('active');
    }
    sounds.playLevelUp();
  }
  qs('#current-xp-val').textContent = String(xp);
  qs('#target-xp-val').textContent = String(targetXp);
  const xpBar = qs('#xp-progress-bar');
  if (xpBar) xpBar.style.width = `${Math.min(100, (xp / targetXp) * 100)}%`;
  saveToStorage(STORAGE_KEYS.XP, xp);
  saveToStorage(STORAGE_KEYS.LEVEL, level);
}

const CORRECTIONS = {
  teh: 'the',
  recieve: 'receive',
  definately: 'definitely',
  seperate: 'separate',
  occurrance: 'occurrence',
  accomodate: 'accommodate',
  becuase: 'because',
  alot: 'a lot',
  theres: "there's",
  youre: "you're",
  dont: "don't",
  cant: "can't",
  wont: "won't",
  goverment: 'government',
  enviroment: 'environment',
  acheive: 'achieve',
  wierd: 'weird',
  truely: 'truly',
  untill: 'until',
  beleive: 'believe',
  freind: 'friend',
  tommorrow: 'tomorrow',
  tounge: 'tongue',
  calender: 'calendar',
  embarass: 'embarrass',
};

function preserveCaseReplacement(original, replacement) {
  if (original === original.toUpperCase()) return replacement.toUpperCase();
  if (original[0] === original[0].toUpperCase()) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

function cleanSpellingInTextNode(text, caretOffset, skipActiveWord) {
  let newText = '';
  let lastIndex = 0;
  let newCaret = caretOffset;

  const wordRegex = /\b([a-zA-Z']+)\b/g;
  let match;

  while ((match = wordRegex.exec(text)) !== null) {
    const word = match[1];
    const lowerWord = word.toLowerCase();
    const baseReplacement = CORRECTIONS[lowerWord];

    if (baseReplacement) {
      const matchIndex = match.index;
      const matchLength = word.length;

      if (skipActiveWord && caretOffset >= matchIndex && caretOffset <= matchIndex + matchLength) {
        continue;
      }

      const replacement = preserveCaseReplacement(word, baseReplacement);
      const before = text.substring(lastIndex, matchIndex);
      newText += before + replacement;
      lastIndex = matchIndex + matchLength;

      const lengthDiff = replacement.length - matchLength;
      if (matchIndex + matchLength <= caretOffset) {
        newCaret += lengthDiff;
      }
    }
  }

  newText += text.substring(lastIndex);
  return {
    text: newText,
    caretOffset: newCaret,
    wasModified: newText !== text,
  };
}

function autoHealAtCaret(editor) {
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount) return false;
  const range = sel.getRangeAt(0);
  const node = range.startContainer;
  if (!node || node.nodeType !== Node.TEXT_NODE || !editor.contains(node)) return false;

  const result = cleanSpellingInTextNode(node.nodeValue || '', range.startOffset, true);
  if (!result.wasModified) return false;

  node.nodeValue = result.text;
  const newRange = document.createRange();
  const safeOffset = Math.max(0, Math.min(result.caretOffset, node.nodeValue.length));
  newRange.setStart(node, safeOffset);
  newRange.collapse(true);
  sel.removeAllRanges();
  sel.addRange(newRange);
  return true;
}

function fixAllSpelling() {
  const editor = qs('#raw-editor');
  if (!editor) return;
  const walker = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  let n;
  while ((n = walker.nextNode())) nodes.push(n);

  let modified = false;
  nodes.forEach(node => {
    const result = cleanSpellingInTextNode(node.nodeValue || '', 0, false);
    if (result.wasModified) {
      node.nodeValue = result.text;
      modified = true;
    }
  });

  if (modified) {
    handleEditorInput(true);
    sounds.playSuccess();
    incrementXp(10);
  }
}

function celebrateCompanion() {
  const stage = qs('#animat-stage');
  if (stage) {
    stage.classList.remove('anim-floating');
    stage.classList.add('anim-celebrate');
    setTimeout(() => {
      stage.classList.remove('anim-celebrate');
      if (!isSleeping) {
        stage.classList.add('anim-floating');
      }
    }, 800);
  }
}

function handleEditorInput(skipAutoHeal = false) {
  const editor = qs('#raw-editor');
  if (!editor) return;
  if (autoHealEnabled && !skipAutoHeal) {
    if (autoHealAtCaret(editor)) {
      sounds.playTick();
      incrementXp(5);
      celebrateCompanion();
    }
  }
  const content = getEditorPlainText();
  updateFlowStats(content);
  lastTypingTimestamp = Date.now();
  persistCurrentNote();
  maybeGenerateContext(content);
  resetSleepTimer();
}

function cleanMarkdown() {
  const editor = qs('#raw-editor');
  if (!editor) return;
  let text = editor.value
    .replace(/\t/g, '  ')
    .replace(/ +$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^(#+)([^#\n])/gm, '$1 $2')
    .replace(/^-\s{2,}/gm, '- ')
    .replace(/\n\s+\*\s+/g, '\n- ');
  editor.value = text.trim();
  handleEditorInput();
  sounds.playSuccess();
}

async function generateAISummary(text) {
  const prompt = `Summarize the following student study notes in 3–5 clear bullet points. Be concise and capture the key ideas. Use plain text with bullet points (•), not HTML.\n\nNotes:\n${text}`;
  try {
    const messages = [
      { role: 'system', content: 'You are a helpful study assistant that creates clear, accurate note summaries for students.' },
      { role: 'user', content: prompt },
    ];
    const summary = await callAI(messages, { maxTokens: AI_MAX_TOKENS_SUMMARY, temperature: 0.5 });
    return summary.replace(/\n/g, '<br>').replace(/^[-•*]\s+/gm, '• ');
  } catch (err) {
    console.error('AI summary error', err);
    const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
    const summarySentences = sentences.slice(0, 3).join(' ');
    const fallback = summarySentences || 'Start writing to generate a quick summary.';
    const errMsg = err.message?.includes('API key') || err.message?.includes('npm start')
      ? `<strong>Note:</strong> ${err.message}<br><br>`
      : '';
    return `${errMsg}<strong>Local summary:</strong><br>${fallback}`;
  }
}

function summarizeContent() {
  const text = getEditorPlainText();
  if (!text.trim()) {
    alert('Please enter some notes to summarize!');
    return;
  }
  
  const modal = qs('#summary-modal-overlay');
  const textContainer = qs('#summary-modal-text');
  
  if (modal && textContainer) {
    textContainer.textContent = 'AI is synthesizing notes...';
    modal.style.display = 'flex';
    modal.classList.add('active');
  }

  generateAISummary(text).then(summary => {
    if (textContainer) {
      textContainer.innerHTML = summary;
    }
    sounds.playSuccess();
  }).catch(err => {
    if (textContainer) {
      textContainer.innerHTML = `<strong>Error:</strong> ${escapeHtml(err.message || 'Could not generate summary.')}`;
    }
  });
}

function changeTheme(themeName) {
  document.body.classList.remove('theme-periwinkle', 'theme-sunset', 'theme-forest', 'theme-cyberpunk');
  document.body.classList.add(`theme-${themeName}`);
  qsa('.theme-btn').forEach(btn => btn.classList.remove('active'));
  const map = {
    periwinkle: 'p-peri',
    sunset: 'p-sun',
    forest: 'p-forest',
    cyberpunk: 'p-cyber',
  };
  qs(`.${map[themeName]}`)?.classList.add('active');
  saveToStorage(STORAGE_KEYS.THEME, themeName);
}

// Update highlight preferences from UI controls
function syncHighlightControls() {
  const colorInput = qs('#highlight-color');
  const sizeSelect = qs('#highlight-size');
  if (colorInput) highlightColor = colorInput.value;
  if (sizeSelect) highlightSize = sizeSelect.value;
}

function loadSettings() {
  const savedSettings = loadFromStorage(STORAGE_KEYS.SETTINGS, {});
  if (qs('#grok-api-key')) qs('#grok-api-key').value = savedSettings.grokKey || '';
  if (qs('#openai-api-key')) qs('#openai-api-key').value = savedSettings.openAiKey || localStorage.getItem('openai-api-key') || '';
  if (qs('#ai-provider')) qs('#ai-provider').value = savedSettings.aiProvider || 'auto';
  if (qs('#custom-prompt-anchor')) qs('#custom-prompt-anchor').value = savedSettings.customPrompt || '';
  const theme = loadFromStorage(STORAGE_KEYS.THEME, 'periwinkle');
  changeTheme(theme);
  // Load highlight preferences if stored
  const storedColor = localStorage.getItem('notebloom-highlight-color');
  const storedSize = localStorage.getItem('notebloom-highlight-size');
  if (qs('#highlight-color')) qs('#highlight-color').value = storedColor || highlightColor;
  if (qs('#highlight-size')) qs('#highlight-size').value = storedSize || highlightSize;
  syncHighlightControls();
  const editor = qs('#raw-editor');
  if (editor && storedSize) editor.style.fontSize = storedSize;

  xp = loadFromStorage(STORAGE_KEYS.XP, 0);
  level = loadFromStorage(STORAGE_KEYS.LEVEL, 1);
  if (typeof xp !== 'number' || xp < 0) xp = 0;
  if (typeof level !== 'number' || level < 1) level = 1;
  targetXp = Math.round(100 * Math.pow(1.2, level - 1));
  incrementXp(0);

  // Load active companion
  const storedCompanion = localStorage.getItem('notebloom-companion') || 'owl';
  setCompanion(storedCompanion, false);
}

function saveSettings() {
  const settings = {
    grokKey: qs('#grok-api-key')?.value?.trim() || '',
    openAiKey: qs('#openai-api-key')?.value?.trim() || '',
    aiProvider: qs('#ai-provider')?.value || 'auto',
    customPrompt: qs('#custom-prompt-anchor')?.value || '',
  };
  saveToStorage(STORAGE_KEYS.SETTINGS, settings);
  if (settings.openAiKey) {
    localStorage.setItem('openai-api-key', settings.openAiKey);
  } else {
    localStorage.removeItem('openai-api-key');
  }
  // Persist highlight preferences
  if (qs('#highlight-color')) localStorage.setItem('notebloom-highlight-color', qs('#highlight-color').value);
  if (qs('#highlight-size')) localStorage.setItem('notebloom-highlight-size', qs('#highlight-size').value);
  alert('Settings saved locally.');
}

function clearNoteDatabase() {
  if (!confirm('Reset all local notes and settings?')) return;
  localStorage.removeItem(STORAGE_KEYS.NOTES);
  localStorage.removeItem(STORAGE_KEYS.SETTINGS);
  localStorage.removeItem(STORAGE_KEYS.THEME);
  localStorage.removeItem(STORAGE_KEYS.XP);
  localStorage.removeItem(STORAGE_KEYS.LEVEL);
  localStorage.removeItem('notebloom-companion');
  localStorage.removeItem('notebloom-highlight-color');
  localStorage.removeItem('notebloom-highlight-size');
  localStorage.removeItem('openai-api-key');
  notes = [{ ...defaultNote, updatedAt: Date.now() }];
  activeNoteId = defaultNote.id;
  chatHistory = [];
  const chatLog = qs('#chat-log');
  if (chatLog) {
    chatLog.innerHTML = '<div class="chat-bubble chat-ai">Hello! I am your NoteBloom AI. Ask me any study question -- history, science, math, or anything you\'re learning!</div>';
  }
  xp = 0;
  level = 1;
  targetXp = 100;
  loadSettings();
  setActiveNote(defaultNote.id);
  renderNoteList();
}

function toggleSettingsDrawer(open) {
  const drawer = qs('#settings-drawer');
  if (!drawer) return;
  drawer.classList.toggle('open', open);
  qs('.drawer-backdrop')?.classList.toggle('visible', open);
}

function addTypingIndicator(chatLog) {
  const indicator = document.createElement('div');
  indicator.className = 'chat-bubble chat-ai typing-dots';
  indicator.innerHTML = '<span class="typing-dot"></span>'.repeat(3);
  chatLog.appendChild(indicator);
  chatLog.scrollTop = chatLog.scrollHeight;
  return indicator;
}

function getAppSettings() {
  return loadFromStorage(STORAGE_KEYS.SETTINGS, {});
}

function getApiKeys() {
  const settings = getAppSettings();
  return {
    openaiKey: settings.openAiKey || localStorage.getItem('openai-api-key') || '',
    grokKey: settings.grokKey || '',
    provider: settings.aiProvider || 'auto',
    customPrompt: settings.customPrompt || '',
  };
}

function getActiveNoteContext() {
  const note = getNoteById(activeNoteId);
  const content = getEditorPlainText();
  if (!note && !content.trim()) return '';
  const title = note?.title || 'Untitled Note';
  const excerpt = content.trim().slice(0, 2500);
  if (!excerpt) return '';
  return `\n\nThe student is currently editing a note titled "${title}":\n---\n${excerpt}\n---\nUse this note context when they ask about their notes or current work.`;
}

function buildSystemPrompt() {
  const { customPrompt } = getApiKeys();
  const base = `You are NoteBloom AI, a friendly and knowledgeable study assistant built into a note-taking app for students.

Your job is to answer questions clearly, accurately, and helpfully across all subjects — history, science, math, literature, languages, coding, and more.

Guidelines:
- Give direct, complete answers. Explain concepts step-by-step when helpful.
- Use simple language for complex topics; match the student's level.
- If you're unsure, say so honestly rather than guessing.
- Keep responses focused and well-structured (short paragraphs or bullet points when useful).
- Be encouraging and supportive, like a great tutor.`;

  const custom = customPrompt.trim();
  const noteContext = getActiveNoteContext();
  return [base, custom, noteContext].filter(Boolean).join('\n');
}

function trimChatHistory() {
  if (chatHistory.length > CHAT_HISTORY_LIMIT) {
    chatHistory = chatHistory.slice(-CHAT_HISTORY_LIMIT);
  }
}

async function callAI(messages, options = {}) {
  const { openaiKey, grokKey, provider } = getApiKeys();
  const maxTokens = options.maxTokens ?? AI_MAX_TOKENS_CHAT;

  if (!openaiKey && !grokKey && !serverHasAI) {
    throw new Error('No API key configured. Open Settings and add an OpenAI or Grok API key, then click Save. Run the app with "npm start" if you opened the HTML file directly.');
  }

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages,
      openaiKey,
      grokKey,
      provider,
      maxTokens,
      temperature: options.temperature ?? 0.7,
    }),
  });

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Server error. Start NoteBloom with "npm start" in the project folder, then open http://localhost:3000');
  }

  if (!response.ok) {
    throw new Error(data?.error || `AI request failed (${response.status})`);
  }

  return data.content;
}

async function getAIChatResponse(userMessage) {
  chatHistory.push({ role: 'user', content: userMessage });
  trimChatHistory();

  const messages = [
    { role: 'system', content: buildSystemPrompt() },
    ...chatHistory,
  ];

  const reply = await callAI(messages, { maxTokens: AI_MAX_TOKENS_CHAT });
  chatHistory.push({ role: 'assistant', content: reply });
  trimChatHistory();
  return reply;
}

function sendChatMessage() {
  const chatLog = qs('#chat-log');
  const chatInput = qs('#chat-input');
  const sendBtn = qs('#chat-send-btn');
  if (!chatLog || !chatInput || chatSending) return;
  const text = chatInput.value.trim();
  if (!text) return;

  chatSending = true;
  if (sendBtn) sendBtn.disabled = true;

  const userBubble = document.createElement('div');
  userBubble.className = 'chat-bubble chat-user';
  userBubble.textContent = text;
  chatLog.appendChild(userBubble);
  chatInput.value = '';
  chatLog.scrollTop = chatLog.scrollHeight;

  const typing = addTypingIndicator(chatLog);

  getAIChatResponse(text)
    .then(response => {
      typing.remove();
      const aiBubble = document.createElement('div');
      aiBubble.className = 'chat-bubble chat-ai';
      aiBubble.textContent = response;
      chatLog.appendChild(aiBubble);
      chatLog.scrollTop = chatLog.scrollHeight;
      sounds.playTick();
      incrementXp(15);
    })
    .catch(err => {
      typing.remove();
      chatHistory.pop();
      const aiBubble = document.createElement('div');
      aiBubble.className = 'chat-bubble chat-ai chat-error';
      aiBubble.textContent = err.message || 'Something went wrong. Please try again.';
      chatLog.appendChild(aiBubble);
      chatLog.scrollTop = chatLog.scrollHeight;
    })
    .finally(() => {
      chatSending = false;
      if (sendBtn) sendBtn.disabled = false;
      chatInput.focus();
    });

  resetSleepTimer();
}

function saveSelection() {
  const editor = qs('#raw-editor');
  const sel = window.getSelection();
  if (!editor || !sel || !sel.rangeCount) return;
  const range = sel.getRangeAt(0);
  if (editor.contains(range.commonAncestorContainer)) {
    savedSelectionRange = range.cloneRange();
  }
}

function restoreSelection() {
  const editor = qs('#raw-editor');
  if (!editor) return;
  editor.focus();
  if (savedSelectionRange) {
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(savedSelectionRange);
  }
}

function updateToolbarState() {
  const boldBtn = qs('#btn-bold');
  if (boldBtn) {
    try {
      boldBtn.classList.toggle('active', document.queryCommandState('bold'));
    } catch {
      boldBtn.classList.remove('active');
    }
  }
}

function applyHighlight() {
  const editor = qs('#raw-editor');
  if (!editor) return;
  restoreSelection();
  const sel = window.getSelection();
  const color = qs('#highlight-color')?.value || highlightColor;
  if (!sel || sel.isCollapsed) return;

  try {
    document.execCommand('styleWithCSS', false, true);
    document.execCommand('hiliteColor', false, color);
    document.execCommand('foreColor', false, '#0f172a');
  } catch {
    const range = sel.getRangeAt(0);
    const mark = document.createElement('mark');
    mark.style.backgroundColor = color;
    mark.style.color = '#0f172a';
    try {
      range.surroundContents(mark);
    } catch {
      mark.appendChild(range.extractContents());
      range.insertNode(mark);
    }
  }
  saveSelection();
  handleEditorInput(true);
  sounds.playSuccess();
}

function applyFontColor() {
  const editor = qs('#raw-editor');
  if (!editor) return;
  restoreSelection();
  const sel = window.getSelection();
  const color = qs('#font-color')?.value || '#ffffff';
  if (!sel || sel.isCollapsed) return;

  try {
    document.execCommand('styleWithCSS', false, true);
    document.execCommand('foreColor', false, color);
  } catch {
    const range = sel.getRangeAt(0);
    const span = document.createElement('span');
    span.style.color = color;
    span.appendChild(range.extractContents());
    range.insertNode(span);
  }
  saveSelection();
  handleEditorInput(true);
  sounds.playTick();
}

function applyBold() {
  const editor = qs('#raw-editor');
  if (!editor) return;
  restoreSelection();
  document.execCommand('bold', false, null);
  saveSelection();
  updateToolbarState();
  handleEditorInput(true);
  sounds.playTick();
}

function applyFontSize(size) {
  const editor = qs('#raw-editor');
  if (!editor) return;
  restoreSelection();
  const sel = window.getSelection();
  if (sel && !sel.isCollapsed && sel.rangeCount) {
    const range = sel.getRangeAt(0);
    const span = document.createElement('span');
    span.style.fontSize = size;
    span.appendChild(range.extractContents());
    range.insertNode(span);
    saveSelection();
  } else {
    editor.style.fontSize = size;
  }
  handleEditorInput(true);
  sounds.playTick();
}

function closeResponsiveDrawers() {
  qs('aside')?.classList.remove('drawer-open');
  qs('.dashboard-panel')?.classList.remove('drawer-open');
  if (!qs('#settings-drawer')?.classList.contains('open')) {
    qs('.drawer-backdrop')?.classList.remove('visible');
  }
}

function toggleMute() {
  const btn = qs('#mute-toggle-btn');
  const muted = sounds.toggleMute();
  if (btn) btn.innerHTML = muted ? ICONS.volumeOff : ICONS.volumeOn;
  if (btn) btn.title = muted ? 'Sound muted' : 'Toggle sound';
}

function updateTimerDisplay() {
  const minutes = String(Math.floor(timerRemaining / 60)).padStart(2, '0');
  const seconds = String(timerRemaining % 60).padStart(2, '0');
  if (qs('#timer-display')) qs('#timer-display').textContent = `${minutes}:${seconds}`;
  const ring = qs('#timer-progress-ring');
  if (ring) {
    const percent = 1 - timerRemaining / (25 * 60);
    ring.style.strokeDashoffset = `${314 - Math.max(0, Math.min(1, percent)) * 314}`;
  }
}

function runTimer() {
  if (timerRunning) return;
  timerRunning = true;
  if (qs('#timer-status')) qs('#timer-status').textContent = 'Focusing...';
  const button = qs('#timer-toggle');
  if (button) button.innerHTML = ICONS.pause;
  currentTimer = setInterval(() => {
    if (timerRemaining <= 0) {
      clearInterval(currentTimer);
      timerRunning = false;
      timerRemaining = 25 * 60;
      if (qs('#timer-status')) qs('#timer-status').textContent = 'Pomodoro complete!';
      if (button) button.innerHTML = ICONS.play;
      updateTimerDisplay();
      sounds.playChime();
      incrementXp(15);
      return;
    }
    timerRemaining -= 1;
    updateTimerDisplay();
  }, 1000);
}

function resetTimer() {
  clearInterval(currentTimer);
  timerRunning = false;
  timerRemaining = 25 * 60;
  if (qs('#timer-status')) qs('#timer-status').textContent = 'Ready to Focus';
  if (qs('#timer-toggle')) qs('#timer-toggle').innerHTML = ICONS.play;
  updateTimerDisplay();
}

async function checkServerHealth() {
  try {
    const res = await fetch('/api/health');
    if (res.ok) {
      const data = await res.json();
      serverHasAI = Boolean(data.hasOpenAI || data.hasGrok);
    }
  } catch {
    serverHasAI = false;
  }
}

function initializeApp() {
  notes = loadFromStorage(STORAGE_KEYS.NOTES, [defaultNote]);
  if (!notes.length) notes = [defaultNote];
  activeNoteId = notes[0]?.id || defaultNote.id;
  contextArea = qs('#context-display-area');
  contextNotifyDot = qs('#context-notify-dot');
  loadSettings();
  renderNoteList();
  setActiveNote(activeNoteId);
  checkServerHealth();

  const autoHealToggle = qs('#toggle-auto-heal');
  if (autoHealToggle) {
    autoHealToggle.checked = autoHealEnabled;
    autoHealToggle.addEventListener('change', (event) => {
      autoHealEnabled = event.target.checked;
    });
  }

  qs('#new-note-btn')?.addEventListener('click', createNote);
  qs('#save-settings-btn')?.addEventListener('click', saveSettings);
  qs('#clear-local-btn')?.addEventListener('click', clearNoteDatabase);
  qs('#open-settings-btn')?.addEventListener('click', () => {
    closeResponsiveDrawers();
    toggleSettingsDrawer(true);
  });
  qs('#close-settings-btn')?.addEventListener('click', () => toggleSettingsDrawer(false));
  qs('.drawer-backdrop')?.addEventListener('click', () => {
    toggleSettingsDrawer(false);
    closeResponsiveDrawers();
  });

  qs('#toggle-sidebar-btn')?.addEventListener('click', () => {
    const aside = qs('aside');
    const dashboard = qs('.dashboard-panel');
    const willOpen = !aside?.classList.contains('drawer-open');
    dashboard?.classList.remove('drawer-open');
    aside?.classList.toggle('drawer-open', willOpen);
    qs('.drawer-backdrop')?.classList.toggle('visible', willOpen);
    sounds.playTick();
  });

  qs('#toggle-dashboard-btn')?.addEventListener('click', () => {
    const aside = qs('aside');
    const dashboard = qs('.dashboard-panel');
    const willOpen = !dashboard?.classList.contains('drawer-open');
    aside?.classList.remove('drawer-open');
    dashboard?.classList.toggle('drawer-open', willOpen);
    qs('.drawer-backdrop')?.classList.toggle('visible', willOpen);
    sounds.playTick();
  });

  qs('#mute-toggle-btn')?.addEventListener('click', toggleMute);
  qs('#btn-clean-markdown')?.addEventListener('click', cleanMarkdown);
  qs('#btn-ai-summary')?.addEventListener('click', summarizeContent);
  qs('#btn-fix-spelling')?.addEventListener('click', fixAllSpelling);

  // Rich text toolbar controls
  qs('#highlight-color')?.addEventListener('input', (e) => {
    highlightColor = e.target.value;
    localStorage.setItem('notebloom-highlight-color', highlightColor);
  });
  qs('#highlight-color')?.addEventListener('change', applyHighlight);
  qs('#btn-highlight')?.addEventListener('click', applyHighlight);
  qs('#font-color')?.addEventListener('change', applyFontColor);
  qs('#btn-font-color')?.addEventListener('click', applyFontColor);
  qs('#btn-bold')?.addEventListener('click', applyBold);
  qs('#highlight-size')?.addEventListener('change', (e) => {
    highlightSize = e.target.value;
    localStorage.setItem('notebloom-highlight-size', highlightSize);
    applyFontSize(highlightSize);
  });

  qs('#chat-send-btn')?.addEventListener('click', sendChatMessage);
  qs('#chat-input')?.addEventListener('keypress', (event) => { if (event.key === 'Enter') sendChatMessage(); });
  
  qs('#close-level-btn')?.addEventListener('click', () => {
    const modal = qs('#level-modal-overlay');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
  });

  // Close summary modal
  qs('#close-summary-btn')?.addEventListener('click', () => {
    const modal = qs('#summary-modal-overlay');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
  });

  qs('#timer-toggle')?.addEventListener('click', () => {
    if (timerRunning) {
      clearInterval(currentTimer);
      timerRunning = false;
      if (qs('#timer-toggle')) qs('#timer-toggle').innerHTML = ICONS.play;
      if (qs('#timer-status')) qs('#timer-status').textContent = 'Paused';
    } else {
      runTimer();
    }
  });
  qs('#timer-reset')?.addEventListener('click', resetTimer);

  const editor = qs('#raw-editor');
  editor?.addEventListener('input', () => handleEditorInput(false));
  editor?.addEventListener('mouseup', () => { saveSelection(); updateToolbarState(); });
  editor?.addEventListener('keyup', () => { saveSelection(); updateToolbarState(); });
  editor?.addEventListener('blur', () => { saveSelection(); persistCurrentNote(); });
  editor?.addEventListener('paste', (e) => {
    e.preventDefault();
    const text = e.clipboardData?.getData('text/plain') || '';
    document.execCommand('insertText', false, text);
  });

  qs('#note-title')?.addEventListener('input', () => {
    persistCurrentNote();
    resetSleepTimer();
  });

  // Companion selectors
  qsa('.animat-thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-animat');
      setCompanion(id, true);
    });
  });

  qsa('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.classList.contains('p-sun') ? 'sunset'
        : btn.classList.contains('p-forest') ? 'forest'
          : btn.classList.contains('p-cyber') ? 'cyberpunk'
            : 'periwinkle';
      changeTheme(theme);
    });
  });

  // Decay WPM back to 0 when user stops typing
  setInterval(() => {
    const wpm = computeRollingWpm();
    const words = getEditorPlainText().trim().split(/\s+/).filter(Boolean).length;
    renderWpmDisplay(wpm, words);
  }, 2000);

  // Initialize tabs switcher
  initializeTabs();

  updateTimerDisplay();
}

function initApp() {
  console.log('NoteBloom app loaded');
  initializeApp();
}

document.addEventListener('DOMContentLoaded', initApp);
window.setTheme = changeTheme;
window.NoteBloomApp = { switchTab: (id) => { const btn = qs(`.tab-btn[data-tab="${id}"]`); btn && btn.click(); } };
