const APP_VERSION = 'v1.4.0';
const ICE_STORAGE_KEY = 'ice_profile_eu_v1_4';
const KIT_STORAGE_KEY = 'survival_kit_eu_v1_4';
const LANG_STORAGE_KEY = 'survival_lang_eu_v1_4';
const TIMER_STORAGE_KEY = 'survival_timer_eu_v1_4';

const UI_STRINGS = {
  en: {
    tab_ice: "ICE Card", tab_kit: "72h Kit", tab_timer: "72h Phases",
    ice_alert_title: "IN CASE OF EMERGENCY (ICE)",
    ice_alert_sub: "Critical medical info for paramedics and first responders (EU 112).",
    placeholder_name: "Your Full Name", lbl_dob: "Date of Birth", lbl_blood: "Blood Type",
    lbl_allergies: "⚠️ Allergies", lbl_meds: "💊 Medications / Conditions",
    lbl_contact1: "📞 Emergency Contact 1", lbl_contact2: "📞 Emergency Contact 2",
    btn_lockscreen: "Generate Lock Screen Wallpaper (PNG)", btn_edit_ice: "Edit Info",
    btn_clear_ice: "Clear Data", lockscreen_hint: "Save the image below and set it as your phone's Lock Screen wallpaper:",
    btn_download_png: "Download Lock Screen PNG", form_ice_title: "Edit ICE Profile (Stored Locally on Device)",
    lbl_fullname: "Full Name", lbl_c1_name: "Contact 1 (Name / Relation)", lbl_c1_phone: "Phone 1",
    lbl_c2_name: "Contact 2 (Name / Relation)", lbl_c2_phone: "Phone 2", btn_save: "Save Offline",
    kit_readiness: "72h Go-Bag Readiness", timer_title: "Critical 72-Hour Countdown",
    btn_start: "Start", btn_pause: "Pause", btn_reset: "Reset",
    p1_title: "Assessment & Shelter (0–3 hrs)", p1_desc: "Check for injuries, review ICE cards, secure warmth and emergency radio.",
    p2_title: "Water & Comms (3–24 hrs)", p2_desc: "Ensure at least 3L water per person/day. Conserve phone battery (airplane mode + offline maps).",
    p3_title: "Food, Hygiene & Evacuation (24–72 hrs)", p3_desc: "Ration calories, monitor official channels, and keep documents in a waterproof pouch.",
    packing_rule_title: "🎒 Backpack Weight & Packing Zones (30–45 L • Max 10–12 kg)"
  },
  bg: {
    tab_ice: "ICE Карта", tab_kit: "72ч Раница", tab_timer: "72ч Фази",
    ice_alert_title: "ПРИ СПЕШЕН СЛУЧАЙ (ICE)",
    ice_alert_sub: "Критична медицинска информация за спешни екипи (Европа 112).",
    placeholder_name: "Трите ви имена", lbl_dob: "Дата на раждане", lbl_blood: "Кръвна група",
    lbl_allergies: "⚠️ Алергии", lbl_meds: "💊 Лекарства / Заболявания",
    lbl_contact1: "📞 Спешен контакт 1", lbl_contact2: "📞 Спешен контакт 2",
    btn_lockscreen: "Създай тапет за заключен екран (PNG)", btn_edit_ice: "Редактирай",
    btn_clear_ice: "Изчисти", lockscreen_hint: "Запази снимката и я задай като тапет на заключения екран:",
    btn_download_png: "Изтегли PNG тапет", form_ice_title: "Редакция на ICE профил (пази се само в телефона)",
    lbl_fullname: "Пълно име", lbl_c1_name: "Контакт 1 (Име / Връзка)", lbl_c1_phone: "Телефон 1",
    lbl_c2_name: "Контакт 2 (Име / Връзка)", lbl_c2_phone: "Телефон 2", btn_save: "Запази офлайн",
    kit_readiness: "Готовност на 72ч раница", timer_title: "Критично 72-часово броене",
    btn_start: "Старт", btn_pause: "Пауза", btn_reset: "Нулирай",
    p1_title: "Оценка и подслон (0–3 ч.)", p1_desc: "Проверете за травми, прегледайте ICE картите, осигурете топлина и радио.",
    p2_title: "Вода и комуникации (3–24 ч.)", p2_desc: "Осигурете поне 3 л вода на човек/ден. Пестете батерията (самолетен режим + офлайн карти).",
    p3_title: "Храна, хигиена и евакуация (24–72 ч.)", p3_desc: "Разпределете калориите, следете официалните канали и дръжте документите във водоустойчив плик.",
    packing_rule_title: "🎒 Тегло и подредба на раницата (30–45 L • Макс. 10–12 кг)"
  },
  cs: {
    tab_ice: "ICE Karta", tab_kit: "72h Batoh", tab_timer: "72h Fáze",
    ice_alert_title: "V PŘÍPADĚ NOUZE (ICE)",
    ice_alert_sub: "Kritické zdravotní údaje pro záchranáře (Evropa 112).",
    placeholder_name: "Vaše celé jméno", lbl_dob: "Datum narození", lbl_blood: "Krevní skupina",
    lbl_allergies: "⚠️ Alergie", lbl_meds: "💊 Léky / Onemocnění",
    lbl_contact1: "📞 Nouzový kontakt 1", lbl_contact2: "📞 Nouzový kontakt 2",
    btn_lockscreen: "Vytvořit tapetu na zamykací obrazovku (PNG)", btn_edit_ice: "Upravit",
    btn_clear_ice: "Vymazat", lockscreen_hint: "Uložte obrázek a nastavte jej jako tapetu zamykací obrazovky:",
    btn_download_png: "Stáhnout PNG tapetu", form_ice_title: "Upravit ICE profil (uloženo lokálně v zařízení)",
    lbl_fullname: "Celé jméno", lbl_c1_name: "Kontakt 1 (Jméno / Vztah)", lbl_c1_phone: "Telefon 1",
    lbl_c2_name: "Kontakt 2 (Jméno / Vztah)", lbl_c2_phone: "Telefon 2", btn_save: "Uložit offline",
    kit_readiness: "Připravenost 72h batohu", timer_title: "Kritický 72hodinový odpočet",
    btn_start: "Start", btn_pause: "Pauza", btn_reset: "Reset",
    p1_title: "Vyhodnocení a úkryt (0–3 hod.)", p1_desc: "Zkontrolujte zranění, ICE karty, zajistěte teplo a nouzové rádio.",
    p2_title: "Voda a komunikace (3–24 hod.)", p2_desc: "Zajistěte alespoň 3 l vody na osobu/den. Šetřete baterii telefonu (režim letadlo + offline mapy).",
    p3_title: "Jídlo, hygiena a evakuace (24–72 hod.)", p3_desc: "Rozdělte kalorie, sledujte oficiální kanály a mějte doklady ve vodotěsném pouzdře.",
    packing_rule_title: "🎒 Hmotnost a zóny balení batohu (30–45 l • Max. 10–12 kg)"
  },
  de: {
    tab_ice: "ICE-Karte", tab_kit: "72h-Rucksack", tab_timer: "72h-Phasen",
    ice_alert_title: "IM NOTFALL (ICE)", ice_alert_sub: "Wichtige medizinische Daten für Ersthelfer (Europa 112).",
    placeholder_name: "Ihr vollständiger Name", lbl_dob: "Geburtsdatum", lbl_blood: "Blutgruppe",
    lbl_allergies: "⚠️ Allergien", lbl_meds: "💊 Medikamente / Vorerkrankungen",
    lbl_contact1: "📞 Notfallkontakt 1", lbl_contact2: "📞 Notfallkontakt 2",
    btn_lockscreen: "Sperrbildschirm-Hintergrund erstellen (PNG)", btn_edit_ice: "Bearbeiten",
    btn_clear_ice: "Löschen", lockscreen_hint: "Bild speichern und als Sperrbildschirm festlegen:",
    btn_download_png: "PNG herunterladen", form_ice_title: "ICE-Profil bearbeiten (lokal gespeichert)",
    lbl_fullname: "Vollständiger Name", lbl_c1_name: "Kontakt 1 (Name / Beziehung)", lbl_c1_phone: "Telefon 1",
    lbl_c2_name: "Kontakt 2 (Name / Beziehung)", lbl_c2_phone: "Telefon 2", btn_save: "Offline speichern",
    kit_readiness: "72h-Notfallrucksack Status", timer_title: "Kritischer 72-Stunden-Countdown",
    btn_start: "Start", btn_pause: "Pause", btn_reset: "Reset",
    p1_title: "Lage & Schutz (0–3 Std.)", p1_desc: "Verletzungen prüfen, ICE-Karten checken, Wärme und Notfallradio sichern.",
    p2_title: "Wasser & Kommunikation (3–24 Std.)", p2_desc: "Mindestens 3 L Wasser pro Person/Tag. Akku sparen (Flugmodus + Offline-Karten).",
    p3_title: "Nahrung, Hygiene & Evakuierung (24–72 Std.)", p3_desc: "Kalorien einteilen, offizielle Kanäle verfolgen, Dokumente wasserdicht verwahren.",
    packing_rule_title: "🎒 Rucksackgewicht & Packzonen (30–45 L • Max. 10–12 kg)"
  }
};

let currentLang = localStorage.getItem(LANG_STORAGE_KEY) || 'en';
let checklistData = null;
let checkedMap = JSON.parse(localStorage.getItem(KIT_STORAGE_KEY) || '{}');

function t(key) {
  const dict = UI_STRINGS[currentLang] || UI_STRINGS.en;
  return dict[key] || UI_STRINGS.en[key] || key;
}

function getLocalized(obj) {
  if (!obj) return '';
  return obj[currentLang] || obj.en || Object.values(obj)[0] || '';
}

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  renderChecklist();
}

// Tabs
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = document.getElementById(`panel-${btn.dataset.tab}`);
    if (panel) panel.classList.add('active');
  });
});

// Language Selector
const langSelect = document.getElementById('langSelect');
if (langSelect) {
  if ([...langSelect.options].some((o) => o.value === currentLang)) {
    langSelect.value = currentLang;
  }
  langSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    applyTranslations();
  });
}

// ICE Card Logic
function loadIceProfile() {
  const data = JSON.parse(localStorage.getItem(ICE_STORAGE_KEY) || '{}');
  document.getElementById('inpName').value = data.name || '';
  document.getElementById('inpDob').value = data.dob || '';
  document.getElementById('inpBlood').value = data.blood || '';
  document.getElementById('inpAllergies').value = data.allergies || '';
  document.getElementById('inpMeds').value = data.meds || '';
  document.getElementById('inpC1Name').value = data.c1Name || '';
  document.getElementById('inpC1Phone').value = data.c1Phone || '';
  document.getElementById('inpC2Name').value = data.c2Name || '';
  document.getElementById('inpC2Phone').value = data.c2Phone || '';

  document.getElementById('prevName').textContent = data.name || t('placeholder_name');
  document.getElementById('prevDob').textContent = data.dob || '—';
  document.getElementById('prevBlood').textContent = data.blood || '—';
  document.getElementById('prevBloodText').textContent = data.blood || '—';
  document.getElementById('prevAllergies').textContent = data.allergies || '—';
  document.getElementById('prevMeds').textContent = data.meds || '—';

  document.getElementById('prevContact1Name').textContent = data.c1Name || '—';
  const c1Link = document.getElementById('prevContact1Link');
  c1Link.textContent = data.c1Phone || '—';
  c1Link.href = data.c1Phone ? `tel:${data.c1Phone.replace(/\s+/g, '')}` : 'tel:112';

  document.getElementById('prevContact2Name').textContent = data.c2Name || '—';
  const c2Link = document.getElementById('prevContact2Link');
  c2Link.textContent = data.c2Phone || '—';
  c2Link.href = data.c2Phone ? `tel:${data.c2Phone.replace(/\s+/g, '')}` : 'tel:112';
}

document.getElementById('iceForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById('inpName').value.trim(),
    dob: document.getElementById('inpDob').value,
    blood: document.getElementById('inpBlood').value,
    allergies: document.getElementById('inpAllergies').value.trim(),
    meds: document.getElementById('inpMeds').value.trim(),
    c1Name: document.getElementById('inpC1Name').value.trim(),
    c1Phone: document.getElementById('inpC1Phone').value.trim(),
    c2Name: document.getElementById('inpC2Name').value.trim(),
    c2Phone: document.getElementById('inpC2Phone').value.trim()
  };
  localStorage.setItem(ICE_STORAGE_KEY, JSON.stringify(payload));
  loadIceProfile();
});

document.getElementById('btnToggleEditIce').addEventListener('click', () => {
  const form = document.getElementById('iceForm');
  form.scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('btnClearIce').addEventListener('click', () => {
  localStorage.removeItem(ICE_STORAGE_KEY);
  loadIceProfile();
});

// Lock Screen PNG Generator
document.getElementById('btnGenerateLockscreen').addEventListener('click', () => {
  const data = JSON.parse(localStorage.getItem(ICE_STORAGE_KEY) || '{}');
  const canvas = document.getElementById('lockscreenCanvas');
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#dc2626';
  ctx.fillRect(60, 420, 960, 110);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px sans-serif';
  ctx.fillText('🆘 IN CASE OF EMERGENCY (112)', 95, 492);

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(60, 560, 960, 1120);

  let y = 650;
  const drawRow = (label, val, color = '#f8fafc') => {
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(label, 100, y);
    y += 52;
    ctx.fillStyle = color;
    ctx.font = 'bold 46px sans-serif';
    ctx.fillText((val || '—').slice(0, 34), 100, y);
    y += 88;
  };

  drawRow('NAME', data.name || 'Not set');
  drawRow('DOB / BLOOD TYPE', `${data.dob || '—'}   |   ${data.blood || '—'}`, '#38bdf8');
  drawRow('ALLERGIES', data.allergies || 'None', '#f87171');
  drawRow('MEDICATIONS / CONDITIONS', data.meds || 'None');
  drawRow('EMERGENCY CONTACT 1', `${data.c1Name || '—'}: ${data.c1Phone || '—'}`, '#4ade80');
  drawRow('EMERGENCY CONTACT 2', `${data.c2Name || '—'}: ${data.c2Phone || '—'}`, '#4ade80');

  const dataUrl = canvas.toDataURL('image/png');
  document.getElementById('lockscreenImg').src = dataUrl;
  document.getElementById('downloadLockscreen').href = dataUrl;
  document.getElementById('lockscreenOutput').classList.remove('hidden');
});

// Checklist Rendering
async function initChecklist() {
  try {
    const res = await fetch(`./survival_checklist_data.json?v=${APP_VERSION}`, { cache: 'no-store' });
    checklistData = await res.json();
  } catch (err) {
    console.error('Failed to load checklist JSON', err);
  }
  renderChecklist();
}

function renderChecklist() {
  const container = document.getElementById('checklistContainer');
  if (!container || !checklistData) return;

  container.innerHTML = '';

  // Packing rules card
  if (checklistData.packing_rules && checklistData.packing_rules.zones) {
    const rulesCard = document.createElement('div');
    rulesCard.className = 'checklist-group';
    const title = document.createElement('h3');
    title.textContent = t('packing_rule_title');
    rulesCard.appendChild(title);

    checklistData.packing_rules.zones.forEach((z) => {
      const p = document.createElement('p');
      p.style.margin = '6px 0';
      p.style.fontSize = '0.9rem';
      p.textContent = `• ${getLocalized(z.label)}`;
      rulesCard.appendChild(p);
    });
    container.appendChild(rulesCard);
  }

  let total = 0;
  let done = 0;

  (checklistData.packs || []).forEach((pack) => {
    const group = document.createElement('div');
    group.className = 'checklist-group';

    const h3 = document.createElement('h3');
    h3.textContent = getLocalized(pack.title);
    group.appendChild(h3);

    (pack.items || []).forEach((item) => {
      total++;
      const isChecked = !!checkedMap[item.id];
      if (isChecked) done++;

      const row = document.createElement('label');
      row.className = 'check-item';
      row.style.display = 'flex';
      row.style.alignItems = 'flex-start';
      row.style.gap = '10px';
      row.style.padding = '8px 0';
      row.style.cursor = 'pointer';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = isChecked;
      cb.addEventListener('change', () => {
        checkedMap[item.id] = cb.checked;
        localStorage.setItem(KIT_STORAGE_KEY, JSON.stringify(checkedMap));
        updateProgress();
      });

      const span = document.createElement('span');
      span.textContent = getLocalized(item.label);

      row.appendChild(cb);
      row.appendChild(span);
      group.appendChild(row);
    });

    container.appendChild(group);
  });

  updateProgress(done, total);
}

function updateProgress(doneCount, totalCount) {
  if (doneCount === undefined || totalCount === undefined) {
    totalCount = 0;
    doneCount = 0;
    (checklistData?.packs || []).forEach((p) => {
      (p.items || []).forEach((i) => {
        totalCount++;
        if (checkedMap[i.id]) doneCount++;
      });
    });
  }
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const pctEl = document.getElementById('kitPercent');
  const fillEl = document.getElementById('kitProgressFill');
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (fillEl) fillEl.style.width = `${pct}%`;
}

// 72h Countdown Timer
let remainingSec = parseInt(localStorage.getItem(TIMER_STORAGE_KEY) || String(72 * 3600), 10);
let timerInterval = null;

function formatTime(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function renderTimer() {
  const el = document.getElementById('timerDisplay');
  if (el) el.textContent = formatTime(remainingSec);
}

document.getElementById('btnStartTimer').addEventListener('click', () => {
  const btn = document.getElementById('btnStartTimer');
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    btn.innerHTML = `▶️ <span>${t('btn_start')}</span>`;
  } else {
    btn.innerHTML = `⏸️ <span>${t('btn_pause')}</span>`;
    timerInterval = setInterval(() => {
      if (remainingSec > 0) {
        remainingSec--;
        localStorage.setItem(TIMER_STORAGE_KEY, String(remainingSec));
        renderTimer();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    }, 1000);
  }
});

document.getElementById('btnResetTimer').addEventListener('click', () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  remainingSec = 72 * 3600;
  localStorage.setItem(TIMER_STORAGE_KEY, String(remainingSec));
  document.getElementById('btnStartTimer').innerHTML = `▶️ <span>${t('btn_start')}</span>`;
  renderTimer();
});

// Service Worker Auto-Update
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then((reg) => reg.update());
  });
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
}

// Init
loadIceProfile();
applyTranslations();
renderTimer();
initChecklist();
