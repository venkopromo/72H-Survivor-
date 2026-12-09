const APP_VERSION = 'v1.7.0';
const ICE_STORAGE_KEY = 'ice_profile_eu_v1_7';
const KIT_CHECKED_KEY = 'survival_kit_checked_v1_7';
const KIT_DATA_KEY = 'survival_kit_custom_v1_7';
const STOCK180_CHECKED_KEY = 'stock180_checked_v1_7';
const STOCK180_DATA_KEY = 'stock180_custom_v1_7';
const LANG_STORAGE_KEY = 'survival_lang_eu_v1_7';
const TIMER_STORAGE_KEY = 'survival_timer_eu_v1_7';

const UI_STRINGS = {
  bg: {
    tab_ice: "ICE Карта", tab_kit: "72ч Раници", tab_180: "180д Запаси", tab_timer: "72ч Фази",
    ice_alert_title: "ПРИ СПЕШЕН СЛУЧАЙ (ICE)",
    ice_alert_sub: "Критична медицинска информация за спешни екипи (Европа 112).",
    placeholder_name: "Трите ви имена", lbl_dob: "Дата на раждане", lbl_blood: "Кръвна група",
    lbl_allergies: "⚠️ Алергии", lbl_meds: "💊 Лекарства / Заболявания",
    lbl_contact1: "📞 Спешен контакт 1", lbl_contact2: "📞 Спешен контакт 2",
    btn_lockscreen: "Създай тапет за заключен екран (PNG)", btn_edit_ice: "Редактирай",
    btn_clear_ice: "Изчисти", lockscreen_hint: "Запази снимката и я задай като тапет на заключения екран:",
    btn_download_png: "Изтегли PNG тапет", form_ice_title: "Редакция на ICE профил (пази се само в телефона)",
    lbl_fullname: "Пълно име", lbl_c1_name: "Контакт 1 (Име / Връзка)", lbl_c1_phone: "Телефон 1",
    lbl_c2_name: "Контакт 2 (Име / Връзка)", lbl_c2_phone: "Телефон 2", btn_save: "Запази",
    ice_saved_msg: "✅ ICE профилът е запазен локално.",
    ice_cleared_msg: "🗑️ ICE данните са изчистени.",
    kit_readiness: "Готовност на 72ч раници", timer_title: "Критично 72-часово броене",
    btn_start: "Старт", btn_pause: "Пауза", btn_reset: "Нулирай",
    p1_title: "Оценка и подслон (0–3 ч.)", p1_desc: "Проверете за травми, прегледайте ICE картите, осигурете топлина и радио.",
    p2_title: "Вода и комуникации (3–24 ч.)", p2_desc: "Осигурете поне 3 л вода на човек/ден. Пестете батерията (самолетен режим + офлайн карти).",
    p3_title: "Храна, хигиена и евакуация (24–72 ч.)", p3_desc: "Разпределете калориите, следете официалните канали и дръжте документите във водоустойчив плик.",
    packing_rule_title: "📐 Тегло и зони на подредба в раницата (35–45 L • Макс. 10–12 кг)",
    flt_all: "Всички", flt_5min: "⚡ 5-Мин", flt_main: "🎒 Основна раница", flt_pet: "🐾 Домашни любимци",
    flt_food: "💧 Вода и храна", flt_med: "🩺 Аптечка и кола", items_word: "бр.",
    stock180_title: "📦 180-дневни домашни запаси и периодична ротация",
    flt_due: "⏰ За обновяване", flt_180_water: "💧 Вода (6 мес.)", flt_180_food: "🥫 Суха и консервирана храна",
    flt_180_energy: "🔋 Ток, газ и гориво", flt_180_med: "🩺 Аптечка и хигиена", flt_180_pets: "🐾 Любимци (180д)",
    btn_add_item: "Добави", btn_reset_defaults: "Възстанови началните списъци", btn_delete: "Изтрий",
    lbl_category: "Категория / Раница", lbl_item_name: "Име на артикула", lbl_item_qty: "Количество / Обем",
    lbl_rotate_days: "Период на обновяване", lbl_next_rotation: "Следваща дата за проверка/подмяна",
    lbl_item_spec: "Конкретни детайли / Бележки",
    modal_edit_title: "Редакция на артикул", modal_add_title: "Добавяне на нов артикул",
    rot_ok_prefix: "✅ Валидно до:", rot_soon_prefix: "⚠️ Подмени скоро до:", rot_exp_prefix: "🚨 Изтекъл срок / Обнови:",
    btn_rotate_now: "🔄 Обновено днес",
    alert_rot_due: "⚠️ Има {n} позиции за периодично обновяване / проверка на срока!",
    alert_rot_ok: "✅ Всички запаси за 180 дни са в срок на годност."
  },
  en: {
    tab_ice: "ICE Card", tab_kit: "72h Backpacks", tab_180: "180d Stockpile", tab_timer: "72h Phases",
    ice_alert_title: "IN CASE OF EMERGENCY (ICE)",
    ice_alert_sub: "Critical medical info for paramedics and first responders (EU 112).",
    placeholder_name: "Your Full Name", lbl_dob: "Date of Birth", lbl_blood: "Blood Type",
    lbl_allergies: "⚠️ Allergies", lbl_meds: "💊 Medications / Conditions",
    lbl_contact1: "📞 Emergency Contact 1", lbl_contact2: "📞 Emergency Contact 2",
    btn_lockscreen: "Generate Lock Screen Wallpaper (PNG)", btn_edit_ice: "Edit Info",
    btn_clear_ice: "Clear Data", lockscreen_hint: "Save the image below and set it as your phone's Lock Screen wallpaper:",
    btn_download_png: "Download Lock Screen PNG", form_ice_title: "Edit ICE Profile (Stored Locally on Device)",
    lbl_fullname: "Full Name", lbl_c1_name: "Contact 1 (Name / Relation)", lbl_c1_phone: "Phone 1",
    lbl_c2_name: "Contact 2 (Name / Relation)", lbl_c2_phone: "Phone 2", btn_save: "Save",
    ice_saved_msg: "✅ ICE profile saved locally.",
    ice_cleared_msg: "🗑️ ICE profile cleared.",
    kit_readiness: "72h Backpacks Readiness", timer_title: "Critical 72-Hour Countdown",
    btn_start: "Start", btn_pause: "Pause", btn_reset: "Reset",
    p1_title: "Assessment & Shelter (0–3 hrs)", p1_desc: "Check for injuries, review ICE cards, secure warmth and emergency radio.",
    p2_title: "Water & Comms (3–24 hrs)", p2_desc: "Ensure at least 3L water per person/day. Conserve phone battery (airplane mode + offline maps).",
    p3_title: "Food, Hygiene & Evacuation (24–72 hrs)", p3_desc: "Ration calories, monitor official channels, and keep documents in a waterproof pouch.",
    packing_rule_title: "📐 Backpack Weight & Packing Zones (35–45 L • Max 10–12 kg)",
    flt_all: "All", flt_5min: "⚡ 5-Min", flt_main: "🎒 Main Bag", flt_pet: "🐾 Pet Bag",
    flt_food: "💧 Water & Food", flt_med: "🩺 Meds & Car", items_word: "items",
    stock180_title: "📦 180-Day Home Stockpile & Periodic Rotation",
    flt_due: "⏰ Needs Rotation", flt_180_water: "💧 Water (6 mo)", flt_180_food: "🥫 Dry & Canned Food",
    flt_180_energy: "🔋 Power, Fuel & Heat", flt_180_med: "🩺 Meds & Hygiene", flt_180_pets: "🐾 Pets (180d)",
    btn_add_item: "Add", btn_reset_defaults: "Restore Default Lists", btn_delete: "Delete",
    lbl_category: "Category / Backpack", lbl_item_name: "Item Name", lbl_item_qty: "Quantity / Volume",
    lbl_rotate_days: "Rotation Cycle", lbl_next_rotation: "Next Renewal / Expiry Date",
    lbl_item_spec: "Concrete Details / Notes",
    modal_edit_title: "Edit Item", modal_add_title: "Add New Item",
    rot_ok_prefix: "✅ Valid until:", rot_soon_prefix: "⚠️ Rotate soon:", rot_exp_prefix: "🚨 Overdue / Rotate:",
    btn_rotate_now: "🔄 Renewed Today",
    alert_rot_due: "⚠️ {n} stockpile item(s) due or expiring soon!",
    alert_rot_ok: "✅ All 180-day stockpile items are fresh and up to date."
  },
  cs: {
    tab_ice: "ICE Karta", tab_kit: "72h Batohy", tab_180: "180d Zásoby", tab_timer: "72h Fáze",
    ice_alert_title: "V PŘÍPADĚ NOUZE (ICE)",
    ice_alert_sub: "Kritické zdravotní údaje pro záchranáře (Evropa 112).",
    placeholder_name: "Vaše celé jméno", lbl_dob: "Datum narození", lbl_blood: "Krevní skupina",
    lbl_allergies: "⚠️ Alergie", lbl_meds: "💊 Léky / Onemocnění",
    lbl_contact1: "📞 Nouzový kontakt 1", lbl_contact2: "📞 Nouzový kontakt 2",
    btn_lockscreen: "Vytvořit tapetu na zamykací obrazovku (PNG)", btn_edit_ice: "Upravit",
    btn_clear_ice: "Vymazat", lockscreen_hint: "Uložte obrázek a nastavte jej jako tapetu zamykací obrazovky:",
    btn_download_png: "Stáhnout PNG tapetu", form_ice_title: "Upravit ICE profil (uloženo lokálně v zařízení)",
    lbl_fullname: "Celé jméno", lbl_c1_name: "Kontakt 1 (Jméno / Vztah)", lbl_c1_phone: "Telefon 1",
    lbl_c2_name: "Kontakt 2 (Jméno / Vztah)", lbl_c2_phone: "Telefon 2", btn_save: "Uložit",
    ice_saved_msg: "✅ ICE profil uložen lokálně.",
    ice_cleared_msg: "🗑️ ICE údaje vymazány.",
    kit_readiness: "Připravenost 72h batohů", timer_title: "Kritický 72hodinový odpočet",
    btn_start: "Start", btn_pause: "Pauza", btn_reset: "Reset",
    p1_title: "Vyhodnocení a úkryt (0–3 hod.)", p1_desc: "Zkontrolujte zranění, ICE karty, zajistěte teplo a nouzové rádio.",
    p2_title: "Voda a komunikace (3–24 hod.)", p2_desc: "Zajistěte alespoň 3 l vody na osobu/den. Šetřete baterii telefonu (režim letadlo + offline mapy).",
    p3_title: "Jídlo, hygiena a evakuace (24–72 hod.)", p3_desc: "Rozdělte kalorie, sledujte oficiální kanály a mějte doklady ve vodotěsném pouzdře.",
    packing_rule_title: "📐 Hmotnost a zóny balení batohu (35–45 l • Max. 10–12 kg)",
    flt_all: "Vše", flt_5min: "⚡ 5 Min", flt_main: "🎒 Hlavní batoh", flt_pet: "🐾 Mazlíčci",
    flt_food: "💧 Voda a jídlo", flt_med: "🩺 Lékárnička a auto", items_word: "pol.",
    stock180_title: "📦 180denní domácí zásoby a pravidelná obměna",
    flt_due: "⏰ K obměně", flt_180_water: "💧 Voda (6 měs.)", flt_180_food: "🥫 Trvanlivé potraviny",
    flt_180_energy: "🔋 Energie a palivo", flt_180_med: "🩺 Lékárnička a hygiena", flt_180_pets: "🐾 Mazlíčci (180d)",
    btn_add_item: "Přidat", btn_reset_defaults: "Obnovit výchozí seznamy", btn_delete: "Smazat",
    lbl_category: "Kategorie / Batoh", lbl_item_name: "Název položky", lbl_item_qty: "Množství / Objem",
    lbl_rotate_days: "Interval obměny", lbl_next_rotation: "Datum další kontroly / expirace",
    lbl_item_spec: "Konkrétní detaily / Poznámky",
    modal_edit_title: "Upravit položku", modal_add_title: "Přidat novou položku",
    rot_ok_prefix: "✅ Platné do:", rot_soon_prefix: "⚠️ Brzy obměnit:", rot_exp_prefix: "🚨 Prošlé / Obměnit:",
    btn_rotate_now: "🔄 Obnoveno dnes",
    alert_rot_due: "⚠️ {n} položek vyžaduje kontrolu nebo obměnu!",
    alert_rot_ok: "✅ Všechny 180denní zásoby jsou v pořádku."
  },
  de: {
    tab_ice: "ICE-Karte", tab_kit: "72h-Rucksäcke", tab_180: "180T-Vorrat", tab_timer: "72h-Phasen",
    ice_alert_title: "IM NOTFALL (ICE)", ice_alert_sub: "Wichtige medizinische Daten für Ersthelfer (Europa 112).",
    placeholder_name: "Ihr vollständiger Name", lbl_dob: "Geburtsdatum", lbl_blood: "Blutgruppe",
    lbl_allergies: "⚠️ Allergien", lbl_meds: "💊 Medikamente / Vorerkrankungen",
    lbl_contact1: "📞 Notfallkontakt 1", lbl_contact2: "📞 Notfallkontakt 2",
    btn_lockscreen: "Sperrbildschirm-Hintergrund erstellen (PNG)", btn_edit_ice: "Bearbeiten",
    btn_clear_ice: "Löschen", lockscreen_hint: "Bild speichern und als Sperrbildschirm festlegen:",
    btn_download_png: "PNG herunterladen", form_ice_title: "ICE-Profil bearbeiten (lokal gespeichert)",
    lbl_fullname: "Vollständiger Name", lbl_c1_name: "Kontakt 1 (Name / Beziehung)", lbl_c1_phone: "Telefon 1",
    lbl_c2_name: "Kontakt 2 (Name / Beziehung)", lbl_c2_phone: "Telefon 2", btn_save: "Speichern",
    ice_saved_msg: "✅ ICE-Profil lokal gespeichert.",
    ice_cleared_msg: "🗑️ ICE-Daten gelöscht.",
    kit_readiness: "72h-Rucksäcke Status", timer_title: "Kritischer 72-Stunden-Countdown",
    btn_start: "Start", btn_pause: "Pause", btn_reset: "Reset",
    p1_title: "Lage & Schutz (0–3 Std.)", p1_desc: "Verletzungen prüfen, ICE-Karten checken, Wärme und Notfallradio sichern.",
    p2_title: "Wasser & Kommunikation (3–24 Std.)", p2_desc: "Mindestens 3 L Wasser pro Person/Tag. Akku sparen (Flugmodus + Offline-Karten).",
    p3_title: "Nahrung, Hygiene & Evakuierung (24–72 Std.)", p3_desc: "Kalorien einteilen, offizielle Kanäle verfolgen, Dokumente wasserdicht verwahren.",
    packing_rule_title: "📐 Rucksackgewicht & Packzonen (35–45 L • Max. 10–12 kg)",
    flt_all: "Alle", flt_5min: "⚡ 5-Min", flt_main: "🎒 Hauptrucksack", flt_pet: "🐾 Haustiere",
    flt_food: "💧 Wasser & Essen", flt_med: "🩺 Erste Hilfe & Kfz", items_word: "Art.",
    stock180_title: "📦 180-Tage-Hausvorrat & regelmäßige Rotation",
    flt_due: "⏰ Rotation fällig", flt_180_water: "💧 Wasser (6 Mon.)", flt_180_food: "🥫 Haltbare Lebensmittel",
    flt_180_energy: "🔋 Strom & Brennstoff", flt_180_med: "🩺 Apotheke & Hygiene", flt_180_pets: "🐾 Haustiere (180T)",
    btn_add_item: "Hinzufügen", btn_reset_defaults: "Standardlisten wiederherstellen", btn_delete: "Löschen",
    lbl_category: "Kategorie / Rucksack", lbl_item_name: "Artikelname", lbl_item_qty: "Menge / Volumen",
    lbl_rotate_days: "Rotationszyklus", lbl_next_rotation: "Nächstes Prüf-/Ablaufdatum",
    lbl_item_spec: "Konkrete Details / Notizen",
    modal_edit_title: "Artikel bearbeiten", modal_add_title: "Neuen Artikel hinzufügen",
    rot_ok_prefix: "✅ Gültig bis:", rot_soon_prefix: "⚠️ Bald rotieren:", rot_exp_prefix: "🚨 Abgelaufen / Rotieren:",
    btn_rotate_now: "🔄 Heute erneuert",
    alert_rot_due: "⚠️ {n} Vorratsartikel müssen bald geprüft/erneuert werden!",
    alert_rot_ok: "✅ Alle 180-Tage-Vorräte sind aktuell."
  }
};

let currentLang = localStorage.getItem(LANG_STORAGE_KEY) || 'bg';
let currentFilter = 'all';
let currentFilter180 = 'all';
let baseJsonData = null;
let packs72 = [];
let stock180 = [];
let checked72 = JSON.parse(localStorage.getItem(KIT_CHECKED_KEY) || '{}');
let checked180 = JSON.parse(localStorage.getItem(STOCK180_CHECKED_KEY) || '{}');

function addDaysISO(days) {
  const d = new Date();
  d.setDate(d.getDate() + Number(days || 180));
  return d.toISOString().split('T')[0];
}

function daysUntil(isoDate) {
  if (!isoDate) return 999;
  const target = new Date(isoDate + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86400000);
}

function t(key) {
  const dict = UI_STRINGS[currentLang] || UI_STRINGS.en;
  return dict[key] || UI_STRINGS.en[key] || UI_STRINGS.bg[key] || key;
}

function getLocalized(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[currentLang] || obj.bg || obj.en || Object.values(obj)[0] || '';
}

function showIceFeedback(msgKey) {
  const el = document.getElementById('iceSaveFeedback');
  if (!el) return;
  el.textContent = t(msgKey);
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 2600);
}

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  loadIceProfile();
  renderChecklist();
  renderStock180();
  renderTimer();
}

// Navigation Tabs
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    const panel = document.getElementById(`panel-${btn.dataset.tab}`);
    if (panel) panel.classList.add('active');
  });
});

// 72h Filter Chips
document.querySelectorAll('#packFilters .filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#packFilters .filter-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    currentFilter = chip.dataset.filter;
    renderChecklist();
  });
});

// 180d Filter Chips
document.querySelectorAll('#stock180Filters .filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#stock180Filters .filter-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    currentFilter180 = chip.dataset.filter180;
    renderStock180();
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
  c1Link.href = data.c1Phone ? `tel:${data.c1Phone.replace(/[^+0-9]/g, '')}` : 'tel:112';

  document.getElementById('prevContact2Name').textContent = data.c2Name || '—';
  const c2Link = document.getElementById('prevContact2Link');
  c2Link.textContent = data.c2Phone || '—';
  c2Link.href = data.c2Phone ? `tel:${data.c2Phone.replace(/[^+0-9]/g, '')}` : 'tel:112';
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
  showIceFeedback('ice_saved_msg');
});

document.getElementById('btnToggleEditIce').addEventListener('click', () => {
  document.getElementById('iceForm').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('btnClearIce').addEventListener('click', () => {
  localStorage.removeItem(ICE_STORAGE_KEY);
  loadIceProfile();
  showIceFeedback('ice_cleared_msg');
});

document.getElementById('btnGenerateLockscreen').addEventListener('click', () => {
  const data = JSON.parse(localStorage.getItem(ICE_STORAGE_KEY) || '{}');
  const canvas = document.getElementById('lockscreenCanvas');
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#070d19';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#dc2626';
  ctx.fillRect(60, 420, 960, 110);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText('🆘 IN CASE OF EMERGENCY (EU 112)', 90, 490);

  ctx.fillStyle = '#162136';
  ctx.fillRect(60, 560, 960, 1120);

  let y = 650;
  const drawRow = (label, val, color = '#f8fafc') => {
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(label, 100, y);
    y += 52;
    ctx.fillStyle = color;
    ctx.font = 'bold 44px sans-serif';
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

// Load Default + Custom Editable Lists
function hydrateStockDates(groups) {
  return groups.map((g) => ({
    ...g,
    items: (g.items || []).map((it) => ({
      ...it,
      cycleDays: it.cycleDays || 180,
      nextDate: it.nextDate || addDaysISO(it.cycleDays || 180)
    }))
  }));
}

async function initData() {
  try {
    const res = await fetch(`./survival_checklist_data.json?v=${APP_VERSION}`, { cache: 'no-store' });
    baseJsonData = await res.json();
  } catch (err) {
    console.error('Failed to load checklist JSON', err);
    baseJsonData = { packs: [], stock180: [] };
  }

  const saved72 = localStorage.getItem(KIT_DATA_KEY);
  packs72 = saved72 ? JSON.parse(saved72) : JSON.parse(JSON.stringify(baseJsonData.packs || []));

  const saved180 = localStorage.getItem(STOCK180_DATA_KEY);
  stock180 = saved180
    ? JSON.parse(saved180)
    : hydrateStockDates(JSON.parse(JSON.stringify(baseJsonData.stock180 || [])));

  if (!saved180) {
    localStorage.setItem(STOCK180_DATA_KEY, JSON.stringify(stock180));
  }

  renderChecklist();
  renderStock180();
}

function savePacks72() {
  localStorage.setItem(KIT_DATA_KEY, JSON.stringify(packs72));
}

function saveStock180() {
  localStorage.setItem(STOCK180_DATA_KEY, JSON.stringify(stock180));
}

// Render 72h Backpacks
function renderChecklist() {
  const container = document.getElementById('checklistContainer');
  if (!container) return;
  container.innerHTML = '';

  if ((currentFilter === 'all' || currentFilter === 'main_backpack') && baseJsonData?.packing_rules?.zones) {
    const rulesCard = document.createElement('div');
    rulesCard.className = 'checklist-group';

    const gh = document.createElement('div');
    gh.className = 'group-header';
    const title = document.createElement('h3');
    title.textContent = t('packing_rule_title');
    gh.appendChild(title);
    rulesCard.appendChild(gh);

    const zGrid = document.createElement('div');
    zGrid.className = 'zone-grid';
    baseJsonData.packing_rules.zones.forEach((z) => {
      const box = document.createElement('div');
      box.className = 'zone-box';
      box.textContent = getLocalized(z.label);
      zGrid.appendChild(box);
    });
    rulesCard.appendChild(zGrid);
    container.appendChild(rulesCard);
  }

  let totalAll = 0;
  let doneAll = 0;

  packs72.forEach((pack) => {
    const items = pack.items || [];
    let groupDone = 0;
    items.forEach((it) => {
      totalAll++;
      if (checked72[it.id]) {
        doneAll++;
        groupDone++;
      }
    });

    if (currentFilter !== 'all' && pack.id !== currentFilter) return;

    const group = document.createElement('div');
    group.className = 'checklist-group';

    const gh = document.createElement('div');
    gh.className = 'group-header';

    const h3 = document.createElement('h3');
    h3.textContent = getLocalized(pack.title);

    const badge = document.createElement('span');
    badge.className = 'group-badge';
    badge.textContent = `${groupDone}/${items.length}`;

    gh.appendChild(h3);
    gh.appendChild(badge);
    group.appendChild(gh);

    items.forEach((item) => {
      const isChecked = !!checked72[item.id];
      const row = document.createElement('div');
      row.className = `check-item${isChecked ? ' is-checked' : ''}`;

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = isChecked;
      cb.setAttribute('aria-label', getLocalized(item.title));
      cb.addEventListener('change', () => {
        checked72[item.id] = cb.checked;
        localStorage.setItem(KIT_CHECKED_KEY, JSON.stringify(checked72));
        renderChecklist();
      });

      const body = document.createElement('div');
      body.className = 'item-body';

      const top = document.createElement('div');
      top.className = 'item-top';

      const titleSpan = document.createElement('span');
      titleSpan.className = 'item-title';
      titleSpan.textContent = getLocalized(item.title);
      top.appendChild(titleSpan);

      const badges = document.createElement('div');
      badges.className = 'item-badges';

      if (item.qty) {
        const qtySpan = document.createElement('span');
        qtySpan.className = 'item-qty';
        qtySpan.textContent = item.qty;
        badges.appendChild(qtySpan);
      }

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'edit-icon-btn';
      editBtn.textContent = '✏️';
      editBtn.title = t('modal_edit_title');
      editBtn.setAttribute('aria-label', `${t('modal_edit_title')}: ${getLocalized(item.title)}`);
      editBtn.addEventListener('click', () => openItemModal('edit', '72h', pack.id, item));
      badges.appendChild(editBtn);

      top.appendChild(badges);
      body.appendChild(top);

      const specText = getLocalized(item.spec);
      if (specText) {
        const specSpan = document.createElement('span');
        specSpan.className = 'item-spec';
        specSpan.textContent = specText;
        body.appendChild(specSpan);
      }

      row.appendChild(cb);
      row.appendChild(body);
      group.appendChild(row);
    });

    container.appendChild(group);
  });

  const pct = totalAll > 0 ? Math.round((doneAll / totalAll) * 100) : 0;
  document.getElementById('kitPercent').textContent = `${pct}%`;
  document.getElementById('kitProgressFill').style.width = `${pct}%`;
  document.getElementById('kitCountLabel').textContent = `${doneAll} / ${totalAll} ${t('items_word')}`;
}

// Render 180-Day Stockpile & Rotation
function renderStock180() {
  const container = document.getElementById('stock180Container');
  if (!container) return;
  container.innerHTML = '';

  let totalAll = 0;
  let doneAll = 0;
  let dueCount = 0;

  stock180.forEach((groupObj) => {
    const items = groupObj.items || [];
    let groupDone = 0;

    items.forEach((it) => {
      totalAll++;
      if (checked180[it.id]) {
        doneAll++;
        groupDone++;
      }
      if (daysUntil(it.nextDate) <= 30) {
        dueCount++;
      }
    });

    if (currentFilter180 !== 'all' && currentFilter180 !== 'due' && groupObj.id !== currentFilter180) return;

    const visibleItems = currentFilter180 === 'due'
      ? items.filter((it) => daysUntil(it.nextDate) <= 30)
      : items;

    if (visibleItems.length === 0) return;

    const group = document.createElement('div');
    group.className = 'checklist-group';

    const gh = document.createElement('div');
    gh.className = 'group-header';

    const h3 = document.createElement('h3');
    h3.textContent = getLocalized(groupObj.title);

    const badge = document.createElement('span');
    badge.className = 'group-badge';
    badge.textContent = `${groupDone}/${items.length}`;

    gh.appendChild(h3);
    gh.appendChild(badge);
    group.appendChild(gh);

    visibleItems.forEach((item) => {
      const isChecked = !!checked180[item.id];
      const remDays = daysUntil(item.nextDate);

      const row = document.createElement('div');
      row.className = `check-item${isChecked ? ' is-checked' : ''}`;

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = isChecked;
      cb.setAttribute('aria-label', getLocalized(item.title));
      cb.addEventListener('change', () => {
        checked180[item.id] = cb.checked;
        localStorage.setItem(STOCK180_CHECKED_KEY, JSON.stringify(checked180));
        renderStock180();
      });

      const body = document.createElement('div');
      body.className = 'item-body';

      const top = document.createElement('div');
      top.className = 'item-top';

      const titleSpan = document.createElement('span');
      titleSpan.className = 'item-title';
      titleSpan.textContent = getLocalized(item.title);
      top.appendChild(titleSpan);

      const badges = document.createElement('div');
      badges.className = 'item-badges';

      if (item.qty) {
        const qtySpan = document.createElement('span');
        qtySpan.className = 'item-qty';
        qtySpan.textContent = item.qty;
        badges.appendChild(qtySpan);
      }

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'edit-icon-btn';
      editBtn.textContent = '✏️';
      editBtn.title = t('modal_edit_title');
      editBtn.setAttribute('aria-label', `${t('modal_edit_title')}: ${getLocalized(item.title)}`);
      editBtn.addEventListener('click', () => openItemModal('edit', '180d', groupObj.id, item));
      badges.appendChild(editBtn);

      top.appendChild(badges);
      body.appendChild(top);

      const specText = getLocalized(item.spec);
      if (specText) {
        const specSpan = document.createElement('span');
        specSpan.className = 'item-spec';
        specSpan.textContent = specText;
        body.appendChild(specSpan);
      }

      const rotRow = document.createElement('div');
      rotRow.className = 'rotation-row';

      const statusSpan = document.createElement('span');
      if (remDays < 0) {
        statusSpan.className = 'rot-status rot-expired';
        statusSpan.textContent = `${t('rot_exp_prefix')} ${item.nextDate}`;
      } else if (remDays <= 30) {
        statusSpan.className = 'rot-status rot-soon';
        statusSpan.textContent = `${t('rot_soon_prefix')} ${item.nextDate} (${remDays}d)`;
      } else {
        statusSpan.className = 'rot-status rot-ok';
        statusSpan.textContent = `${t('rot_ok_prefix')} ${item.nextDate} (${remDays}d)`;
      }

      const renewBtn = document.createElement('button');
      renewBtn.type = 'button';
      renewBtn.className = 'rotate-now-btn';
      renewBtn.textContent = t('btn_rotate_now');
      renewBtn.addEventListener('click', () => {
        item.nextDate = addDaysISO(item.cycleDays || 180);
        checked180[item.id] = true;
        localStorage.setItem(STOCK180_CHECKED_KEY, JSON.stringify(checked180));
        saveStock180();
        renderStock180();
      });

      rotRow.appendChild(statusSpan);
      rotRow.appendChild(renewBtn);
      body.appendChild(rotRow);

      row.appendChild(cb);
      row.appendChild(body);
      group.appendChild(row);
    });

    container.appendChild(group);
  });

  const pct = totalAll > 0 ? Math.round((doneAll / totalAll) * 100) : 0;
  document.getElementById('stock180Percent').textContent = `${pct}%`;
  document.getElementById('stock180Fill').style.width = `${pct}%`;
  document.getElementById('stock180Summary').textContent = `${doneAll} / ${totalAll} ${t('items_word')}`;

  const alertBox = document.getElementById('rotationAlertBox');
  if (dueCount > 0) {
    alertBox.className = 'rotation-banner';
    alertBox.textContent = t('alert_rot_due').replace('{n}', String(dueCount));
  } else {
    alertBox.className = 'rotation-banner all-good';
    alertBox.textContent = t('alert_rot_ok');
  }
}

// Modal Logic (Add / Edit / Delete for both 72h & 180d)
const modal = document.getElementById('itemModal');

function openItemModal(mode, scope, groupId, item = null) {
  document.getElementById('modMode').value = mode;
  document.getElementById('modScope').value = scope;
  document.getElementById('modGroupId').value = groupId || '';
  document.getElementById('modItemId').value = item ? item.id : '';

  document.getElementById('modalHeading').textContent =
    mode === 'edit' ? t('modal_edit_title') : t('modal_add_title');

  const catWrap = document.getElementById('modCategoryWrap');
  const catSelect = document.getElementById('modCategorySelect');
  const groups = scope === '72h' ? packs72 : stock180;

  if (mode === 'add') {
    catWrap.classList.remove('hidden');
    catSelect.innerHTML = '';
    groups.forEach((g) => {
      const opt = document.createElement('option');
      opt.value = g.id;
      opt.textContent = getLocalized(g.title);
      catSelect.appendChild(opt);
    });
    if (groupId && groups.some((g) => g.id === groupId)) {
      catSelect.value = groupId;
    }
  } else {
    catWrap.classList.add('hidden');
  }

  const is180 = scope === '180d';
  document.getElementById('modCycleWrap').classList.toggle('hidden', !is180);
  document.getElementById('modNextDateWrap').classList.toggle('hidden', !is180);
  document.getElementById('btnDeleteItem').classList.toggle('hidden', mode !== 'edit');

  document.getElementById('modTitle').value = item ? getLocalized(item.title) : '';
  document.getElementById('modQty').value = item ? (item.qty || '') : '';
  document.getElementById('modSpec').value = item ? getLocalized(item.spec) : '';

  if (is180) {
    const cDays = item ? (item.cycleDays || 180) : 180;
    document.getElementById('modCycleDays').value = String(cDays);
    document.getElementById('modNextDate').value = item && item.nextDate ? item.nextDate : addDaysISO(cDays);
  }

  modal.classList.remove('hidden');
  document.getElementById('modTitle').focus();
}

function closeItemModal() {
  modal.classList.add('hidden');
}

document.getElementById('btnCloseModal').addEventListener('click', closeItemModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeItemModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeItemModal();
  }
});

document.getElementById('modCycleDays').addEventListener('change', (e) => {
  document.getElementById('modNextDate').value = addDaysISO(e.target.value);
});

document.getElementById('btnAdd72Item').addEventListener('click', () => {
  const defaultGroup = currentFilter !== 'all' && packs72.some((p) => p.id === currentFilter)
    ? currentFilter
    : (packs72[0]?.id || '');
  openItemModal('add', '72h', defaultGroup);
});

document.getElementById('btnAdd180Item').addEventListener('click', () => {
  const defaultGroup = currentFilter180 !== 'all' && currentFilter180 !== 'due' && stock180.some((s) => s.id === currentFilter180)
    ? currentFilter180
    : (stock180[0]?.id || '');
  openItemModal('add', '180d', defaultGroup);
});

document.getElementById('itemModalForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const mode = document.getElementById('modMode').value;
  const scope = document.getElementById('modScope').value;
  const groupId = mode === 'add'
    ? document.getElementById('modCategorySelect').value
    : document.getElementById('modGroupId').value;
  const itemId = document.getElementById('modItemId').value;

  const newTitle = document.getElementById('modTitle').value.trim();
  const newQty = document.getElementById('modQty').value.trim();
  const newSpec = document.getElementById('modSpec').value.trim();
  const cycleDays = Number(document.getElementById('modCycleDays').value || 180);
  const nextDate = document.getElementById('modNextDate').value || addDaysISO(cycleDays);

  if (!newTitle) return;

  const list = scope === '72h' ? packs72 : stock180;
  const grp = list.find((g) => g.id === groupId);
  if (!grp) return;

  if (mode === 'add') {
    const newItem = {
      id: `custom_${Date.now()}`,
      title: newTitle,
      qty: newQty,
      spec: newSpec
    };
    if (scope === '180d') {
      newItem.cycleDays = cycleDays;
      newItem.nextDate = nextDate;
    }
    grp.items.push(newItem);
  } else {
    const it = grp.items.find((x) => x.id === itemId);
    if (it) {
      it.title = newTitle;
      it.qty = newQty;
      it.spec = newSpec;
      if (scope === '180d') {
        it.cycleDays = cycleDays;
        it.nextDate = nextDate;
      }
    }
  }

  if (scope === '72h') {
    savePacks72();
    renderChecklist();
  } else {
    saveStock180();
    renderStock180();
  }

  closeItemModal();
});

document.getElementById('btnDeleteItem').addEventListener('click', () => {
  const scope = document.getElementById('modScope').value;
  const groupId = document.getElementById('modGroupId').value;
  const itemId = document.getElementById('modItemId').value;

  const list = scope === '72h' ? packs72 : stock180;
  const grp = list.find((g) => g.id === groupId);
  if (grp) {
    grp.items = grp.items.filter((x) => x.id !== itemId);
  }

  if (scope === '72h') {
    savePacks72();
    renderChecklist();
  } else {
    saveStock180();
    renderStock180();
  }

  closeItemModal();
});

document.getElementById('btnReset72Defaults').addEventListener('click', () => {
  localStorage.removeItem(KIT_DATA_KEY);
  packs72 = JSON.parse(JSON.stringify(baseJsonData.packs || []));
  renderChecklist();
});

document.getElementById('btnReset180Defaults').addEventListener('click', () => {
  localStorage.removeItem(STOCK180_DATA_KEY);
  stock180 = hydrateStockDates(JSON.parse(JSON.stringify(baseJsonData.stock180 || [])));
  saveStock180();
  renderStock180();
});

// 72h Countdown Timer
let remainingSec = parseInt(localStorage.getItem(TIMER_STORAGE_KEY) || String(72 * 3600), 10);
if (Number.isNaN(remainingSec) || remainingSec < 0) remainingSec = 72 * 3600;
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
  const startBtn = document.getElementById('btnStartTimer');
  if (startBtn) {
    startBtn.innerHTML = timerInterval
      ? `⏸️ <span>${t('btn_pause')}</span>`
      : `▶️ <span>${t('btn_start')}</span>`;
  }
}

document.getElementById('btnStartTimer').addEventListener('click', () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  } else {
    timerInterval = setInterval(() => {
      if (remainingSec > 0) {
        remainingSec--;
        localStorage.setItem(TIMER_STORAGE_KEY, String(remainingSec));
        renderTimer();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        renderTimer();
      }
    }, 1000);
  }
  renderTimer();
});

document.getElementById('btnResetTimer').addEventListener('click', () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  remainingSec = 72 * 3600;
  localStorage.setItem(TIMER_STORAGE_KEY, String(remainingSec));
  renderTimer();
});

// Service Worker Auto-Update
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then((reg) => reg.update()).catch(() => {});
  });
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
}

applyTranslations();
initData();
