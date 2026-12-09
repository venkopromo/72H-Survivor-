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
  },
  fr: {
    tab_ice: "Carte ICE",
    tab_kit: "Sacs 72h",
    tab_180: "Stock 180j",
    tab_timer: "Phases 72h",
    ice_alert_title: "EN CAS D'URGENCE (ICE)",
    ice_alert_sub: "Infos médicales critiques pour les secours (Europe 112).",
    placeholder_name: "Votre nom complet",
    lbl_dob: "Date de naissance",
    lbl_blood: "Groupe sanguin",
    lbl_allergies: "⚠️ Allergies",
    lbl_meds: "💊 Médicaments / Pathologies",
    lbl_contact1: "📞 Contact d'urgence 1",
    lbl_contact2: "📞 Contact d'urgence 2",
    btn_lockscreen: "Créer un fond d'écran verrouillé (PNG)",
    btn_edit_ice: "Modifier",
    btn_clear_ice: "Effacer",
    lockscreen_hint: "Enregistrez l'image et définissez-la comme fond d'écran de verrouillage :",
    btn_download_png: "Télécharger PNG",
    form_ice_title: "Modifier le profil ICE (stocké localement)",
    lbl_fullname: "Nom complet",
    lbl_c1_name: "Contact 1 (Nom / Lien)",
    lbl_c1_phone: "Téléphone 1",
    lbl_c2_name: "Contact 2 (Nom / Lien)",
    lbl_c2_phone: "Téléphone 2",
    btn_save: "Enregistrer",
    ice_saved_msg: "✅ Profil ICE enregistré localement.",
    ice_cleared_msg: "🗑️ Données ICE effacées.",
    kit_readiness: "État des sacs 72h",
    timer_title: "Compte à rebours critique 72h",
    btn_start: "Démarrer",
    btn_pause: "Pause",
    btn_reset: "Réinitialiser",
    p1_title: "Évaluation et abri (0–3 h)",
    p1_desc: "Vérifiez les blessures, cartes ICE, chaleur et radio d'urgence.",
    p2_title: "Eau et communications (3–24 h)",
    p2_desc: "Prévoyez au moins 3 L d'eau/pers./jour. Économisez la batterie (mode avion + cartes hors ligne).",
    p3_title: "Nourriture, hygiène et évacuation (24–72 h)",
    p3_desc: "Répartissez les calories, suivez les consignes officielles et gardez les papiers au sec.",
    packing_rule_title: "📐 Poids et zones du sac (35–45 L • Max. 10–12 kg)",
    flt_all: "Tous",
    flt_5min: "⚡ 5 Min",
    flt_main: "🎒 Sac principal",
    flt_pet: "🐾 Animaux",
    flt_food: "💧 Eau et repas",
    flt_med: "🩺 Santé et voiture",
    items_word: "articles",
    stock180_title: "📦 Réserve domestique 180 jours et rotation",
    flt_due: "⏰ Rotation due",
    flt_180_water: "💧 Eau (6 mois)",
    flt_180_food: "🥫 Sec et conserves",
    flt_180_energy: "🔋 Énergie et carburant",
    flt_180_med: "🩺 Pharmacie et hygiène",
    flt_180_pets: "🐾 Animaux (180j)",
    btn_add_item: "Ajouter",
    btn_reset_defaults: "Réinitialiser les listes",
    btn_delete: "Supprimer",
    lbl_category: "Catégorie / Sac",
    lbl_item_name: "Nom de l'article",
    lbl_item_qty: "Quantité / Volume",
    lbl_rotate_days: "Cycle de rotation",
    lbl_next_rotation: "Prochaine vérification / expiration",
    lbl_item_spec: "Détails / Notes",
    modal_edit_title: "Modifier l'article",
    modal_add_title: "Ajouter un article",
    rot_ok_prefix: "✅ Valide jusqu'au :",
    rot_soon_prefix: "⚠️ À renouveler bientôt :",
    rot_exp_prefix: "🚨 Expiré / À renouveler :",
    btn_rotate_now: "🔄 Renouvelé aujourd'hui",
    alert_rot_due: "⚠️ {n} article(s) de réserve à vérifier ou renouveler !",
    alert_rot_ok: "✅ Toutes les réserves 180 jours sont à jour."
  },
  es: {
    tab_ice: "Tarjeta ICE",
    tab_kit: "Mochilas 72h",
    tab_180: "Reserva 180d",
    tab_timer: "Fases 72h",
    ice_alert_title: "EN CASO DE EMERGENCIA (ICE)",
    ice_alert_sub: "Información médica crítica para emergencias (Europa 112).",
    placeholder_name: "Tu nombre completo",
    lbl_dob: "Fecha de nacimiento",
    lbl_blood: "Grupo sanguíneo",
    lbl_allergies: "⚠️ Alergias",
    lbl_meds: "💊 Medicación / Enfermedades",
    lbl_contact1: "📞 Contacto de emergencia 1",
    lbl_contact2: "📞 Contacto de emergencia 2",
    btn_lockscreen: "Crear fondo de pantalla de bloqueo (PNG)",
    btn_edit_ice: "Editar",
    btn_clear_ice: "Borrar",
    lockscreen_hint: "Guarda la imagen y ponla como fondo de pantalla de bloqueo:",
    btn_download_png: "Descargar PNG",
    form_ice_title: "Editar perfil ICE (guardado solo en el dispositivo)",
    lbl_fullname: "Nombre completo",
    lbl_c1_name: "Contacto 1 (Nombre / Relación)",
    lbl_c1_phone: "Teléfono 1",
    lbl_c2_name: "Contacto 2 (Nombre / Relación)",
    lbl_c2_phone: "Teléfono 2",
    btn_save: "Guardar",
    ice_saved_msg: "✅ Perfil ICE guardado localmente.",
    ice_cleared_msg: "🗑️ Datos ICE borrados.",
    kit_readiness: "Preparación de mochilas 72h",
    timer_title: "Cuenta atrás crítica de 72 horas",
    btn_start: "Iniciar",
    btn_pause: "Pausa",
    btn_reset: "Reiniciar",
    p1_title: "Evaluación y refugio (0–3 h)",
    p1_desc: "Revisa lesiones, tarjetas ICE, abrigo y radio de emergencia.",
    p2_title: "Agua y comunicaciones (3–24 h)",
    p2_desc: "Asegura al menos 3 L de agua/pers./día. Ahorra batería (modo avión + mapas sin conexión).",
    p3_title: "Comida, higiene y evacuación (24–72 h)",
    p3_desc: "Raciona calorías, sigue canales oficiales y guarda documentos en funda impermeable.",
    packing_rule_title: "📐 Peso y zonas de mochila (35–45 L • Máx. 10–12 kg)",
    flt_all: "Todo",
    flt_5min: "⚡ 5 Min",
    flt_main: "🎒 Mochila principal",
    flt_pet: "🐾 Mascotas",
    flt_food: "💧 Agua y comida",
    flt_med: "🩺 Botiquín y coche",
    items_word: "artículos",
    stock180_title: "📦 Reserva doméstica 180 días y rotación",
    flt_due: "⏰ Toca rotar",
    flt_180_water: "💧 Agua (6 meses)",
    flt_180_food: "🥫 Seca y conservas",
    flt_180_energy: "🔋 Energía y combustible",
    flt_180_med: "🩺 Botiquín e higiene",
    flt_180_pets: "🐾 Mascotas (180d)",
    btn_add_item: "Añadir",
    btn_reset_defaults: "Restaurar listas iniciales",
    btn_delete: "Eliminar",
    lbl_category: "Categoría / Mochila",
    lbl_item_name: "Nombre del artículo",
    lbl_item_qty: "Cantidad / Volumen",
    lbl_rotate_days: "Ciclo de rotación",
    lbl_next_rotation: "Próxima revisión / caducidad",
    lbl_item_spec: "Detalles / Notas",
    modal_edit_title: "Editar artículo",
    modal_add_title: "Añadir nuevo artículo",
    rot_ok_prefix: "✅ Válido hasta:",
    rot_soon_prefix: "⚠️ Rotar pronto:",
    rot_exp_prefix: "🚨 Vencido / Rotar:",
    btn_rotate_now: "🔄 Renovado hoy",
    alert_rot_due: "⚠️ ¡Hay {n} artículo(s) de reserva pendientes de rotación!",
    alert_rot_ok: "✅ Toda la reserva de 180 días está al día."
  },
  it: {
    tab_ice: "Scheda ICE",
    tab_kit: "Zaini 72h",
    tab_180: "Scorte 180g",
    tab_timer: "Fasi 72h",
    ice_alert_title: "IN CASO DI EMERGENZA (ICE)",
    ice_alert_sub: "Dati medici critici per i soccorritori (Europa 112).",
    placeholder_name: "Nome e cognome",
    lbl_dob: "Data di nascita",
    lbl_blood: "Gruppo sanguigno",
    lbl_allergies: "⚠️ Allergie",
    lbl_meds: "💊 Farmaci / Patologie",
    lbl_contact1: "📞 Contatto d'emergenza 1",
    lbl_contact2: "📞 Contatto d'emergenza 2",
    btn_lockscreen: "Crea sfondo schermata di blocco (PNG)",
    btn_edit_ice: "Modifica",
    btn_clear_ice: "Cancella",
    lockscreen_hint: "Salva l'immagine e impostala come sfondo della schermata di blocco:",
    btn_download_png: "Scarica PNG",
    form_ice_title: "Modifica profilo ICE (salvato solo sul dispositivo)",
    lbl_fullname: "Nome completo",
    lbl_c1_name: "Contatto 1 (Nome / Parentela)",
    lbl_c1_phone: "Telefono 1",
    lbl_c2_name: "Contatto 2 (Nome / Parentela)",
    lbl_c2_phone: "Telefono 2",
    btn_save: "Salva",
    ice_saved_msg: "✅ Profilo ICE salvato in locale.",
    ice_cleared_msg: "🗑️ Dati ICE cancellati.",
    kit_readiness: "Prontezza zaini 72h",
    timer_title: "Conto alla rovescia critico 72 ore",
    btn_start: "Avvia",
    btn_pause: "Pausa",
    btn_reset: "Azzera",
    p1_title: "Valutazione e riparo (0–3 h)",
    p1_desc: "Controlla ferite, schede ICE, calore e radio d'emergenza.",
    p2_title: "Acqua e comunicazioni (3–24 h)",
    p2_desc: "Assicura almeno 3 L d'acqua/pers./giorno. Risparmia batteria (modalità aereo + mappe offline).",
    p3_title: "Cibo, igiene ed evacuazione (24–72 h)",
    p3_desc: "Raziona le calorie, segui canali ufficiali e tieni i documenti all'asciutto.",
    packing_rule_title: "📐 Peso e zone dello zaino (35–45 L • Max 10–12 kg)",
    flt_all: "Tutti",
    flt_5min: "⚡ 5 Min",
    flt_main: "🎒 Zaino principale",
    flt_pet: "🐾 Animali",
    flt_food: "💧 Acqua e cibo",
    flt_med: "🩺 Medico e auto",
    items_word: "voci",
    stock180_title: "📦 Scorta domestica 180 giorni e rotazione",
    flt_due: "⏰ Da ruotare",
    flt_180_water: "💧 Acqua (6 mesi)",
    flt_180_food: "🥫 Secca e conserve",
    flt_180_energy: "🔋 Energia e carburante",
    flt_180_med: "🩺 Farmacia e igiene",
    flt_180_pets: "🐾 Animali (180g)",
    btn_add_item: "Aggiungi",
    btn_reset_defaults: "Ripristina elenchi predefiniti",
    btn_delete: "Elimina",
    lbl_category: "Categoria / Zaino",
    lbl_item_name: "Nome articolo",
    lbl_item_qty: "Quantità / Volume",
    lbl_rotate_days: "Ciclo di rotazione",
    lbl_next_rotation: "Prossima verifica / scadenza",
    lbl_item_spec: "Dettagli / Note",
    modal_edit_title: "Modifica articolo",
    modal_add_title: "Aggiungi nuovo articolo",
    rot_ok_prefix: "✅ Valido fino al:",
    rot_soon_prefix: "⚠️ Ruotare presto:",
    rot_exp_prefix: "🚨 Scaduto / Ruotare:",
    btn_rotate_now: "🔄 Rinnovato oggi",
    alert_rot_due: "⚠️ {n} articolo/i di scorta da controllare o ruotare!",
    alert_rot_ok: "✅ Tutte le scorte a 180 giorni sono aggiornate."
  },
  pl: {
    tab_ice: "Karta ICE",
    tab_kit: "Plecaki 72h",
    tab_180: "Zapasy 180d",
    tab_timer: "Fazy 72h",
    ice_alert_title: "W NAGŁYM WYPADKU (ICE)",
    ice_alert_sub: "Kluczowe informacje medyczne dla służb ratunkowych (Europa 112).",
    placeholder_name: "Imię i nazwisko",
    lbl_dob: "Data urodzenia",
    lbl_blood: "Grupa krwi",
    lbl_allergies: "⚠️ Alergie",
    lbl_meds: "💊 Leki / Schorzenia",
    lbl_contact1: "📞 Kontakt alarmowy 1",
    lbl_contact2: "📞 Kontakt alarmowy 2",
    btn_lockscreen: "Utwórz tapetę ekranu blokady (PNG)",
    btn_edit_ice: "Edytuj",
    btn_clear_ice: "Wyczyść",
    lockscreen_hint: "Zapisz obraz i ustaw jako tapetę ekranu blokady:",
    btn_download_png: "Pobierz PNG",
    form_ice_title: "Edycja profilu ICE (tylko w pamięci telefonu)",
    lbl_fullname: "Pełne imię i nazwisko",
    lbl_c1_name: "Kontakt 1 (Imię / Relacja)",
    lbl_c1_phone: "Telefon 1",
    lbl_c2_name: "Kontakt 2 (Imię / Relacja)",
    lbl_c2_phone: "Telefon 2",
    btn_save: "Zapisz",
    ice_saved_msg: "✅ Profil ICE zapisano lokalnie.",
    ice_cleared_msg: "🗑️ Dane ICE wyczyszczono.",
    kit_readiness: "Gotowość plecaków 72h",
    timer_title: "Krytyczne odliczanie 72 godziny",
    btn_start: "Start",
    btn_pause: "Pauza",
    btn_reset: "Reset",
    p1_title: "Ocena i schronienie (0–3 godz.)",
    p1_desc: "Sprawdź obrażenia, karty ICE, zapewnij ciepło i radio.",
    p2_title: "Woda i łączność (3–24 godz.)",
    p2_desc: "Zapewnij min. 3 L wody/os./dzień. Oszczędzaj baterię (tryb samolotowy + mapy offline).",
    p3_title: "Żywność, higiena i ewakuacja (24–72 godz.)",
    p3_desc: "Dziel kalorie, śledź komunikaty służb i trzymaj dokumenty w wodoszczelnym etui.",
    packing_rule_title: "📐 Waga i strefy pakowania plecaka (35–45 L • Maks. 10–12 kg)",
    flt_all: "Wszystkie",
    flt_5min: "⚡ 5 Min",
    flt_main: "🎒 Plecak główny",
    flt_pet: "🐾 Zwierzęta",
    flt_food: "💧 Woda i żywność",
    flt_med: "🩺 Apteczka i auto",
    items_word: "pozycji",
    stock180_title: "📦 Zapasy domowe na 180 dni i rotacja",
    flt_due: "⏰ Do wymiany",
    flt_180_water: "💧 Woda (6 mies.)",
    flt_180_food: "🥫 Sucha i konserwy",
    flt_180_energy: "🔋 Energia i paliwo",
    flt_180_med: "🩺 Apteczka i higiena",
    flt_180_pets: "🐾 Zwierzęta (180d)",
    btn_add_item: "Dodaj",
    btn_reset_defaults: "Przywróć listy domyślne",
    btn_delete: "Usuń",
    lbl_category: "Kategoria / Plecak",
    lbl_item_name: "Nazwa pozycji",
    lbl_item_qty: "Ilość / Objętość",
    lbl_rotate_days: "Okres rotacji",
    lbl_next_rotation: "Następny przegląd / ważność",
    lbl_item_spec: "Szczegóły / Uwagi",
    modal_edit_title: "Edytuj pozycję",
    modal_add_title: "Dodaj nową pozycję",
    rot_ok_prefix: "✅ Ważne do:",
    rot_soon_prefix: "⚠️ Wkrótce wymień:",
    rot_exp_prefix: "🚨 Po terminie / Wymień:",
    btn_rotate_now: "🔄 Odnowiono dzisiaj",
    alert_rot_due: "⚠️ {n} pozycji zapasów wymaga przeglądu lub wymiany!",
    alert_rot_ok: "✅ Wszystkie zapasy na 180 dni są aktualne."
  },
  ro: {
    tab_ice: "Card ICE",
    tab_kit: "Rucsacuri 72h",
    tab_180: "Rezerve 180z",
    tab_timer: "Faze 72h",
    ice_alert_title: "ÎN CAZ DE URGENȚĂ (ICE)",
    ice_alert_sub: "Informații medicale critice pentru salvatori (Europa 112).",
    placeholder_name: "Numele complet",
    lbl_dob: "Data nașterii",
    lbl_blood: "Grupa sanguină",
    lbl_allergies: "⚠️ Alergii",
    lbl_meds: "💊 Medicamente / Afecțiuni",
    lbl_contact1: "📞 Contact de urgență 1",
    lbl_contact2: "📞 Contact de urgență 2",
    btn_lockscreen: "Generează tapet ecran blocat (PNG)",
    btn_edit_ice: "Editează",
    btn_clear_ice: "Șterge",
    lockscreen_hint: "Salvează imaginea și seteaz-o ca tapet pe ecranul de blocare:",
    btn_download_png: "Descarcă PNG",
    form_ice_title: "Editare profil ICE (salvat local pe telefon)",
    lbl_fullname: "Nume complet",
    lbl_c1_name: "Contact 1 (Nume / Relație)",
    lbl_c1_phone: "Telefon 1",
    lbl_c2_name: "Contact 2 (Nume / Relație)",
    lbl_c2_phone: "Telefon 2",
    btn_save: "Salvează",
    ice_saved_msg: "✅ Profil ICE salvat local.",
    ice_cleared_msg: "🗑️ Date ICE șterse.",
    kit_readiness: "Pregătire rucsacuri 72h",
    timer_title: "Numărătoare inversă critică 72h",
    btn_start: "Start",
    btn_pause: "Pauză",
    btn_reset: "Resetare",
    p1_title: "Evaluare și adăpost (0–3 ore)",
    p1_desc: "Verifică rănile, cardurile ICE, căldura și radioul de urgență.",
    p2_title: "Apă și comunicații (3–24 ore)",
    p2_desc: "Asigură min. 3 L apă/pers./zi. Economisește bateria (mod avion + hărți offline).",
    p3_title: "Hrană, igienă și evacuare (24–72 ore)",
    p3_desc: "Raționalizează caloriile, urmărește canalele oficiale și păstrează actele la umezeală.",
    packing_rule_title: "📐 Greutate și zone în rucsac (35–45 L • Max. 10–12 kg)",
    flt_all: "Toate",
    flt_5min: "⚡ 5 Min",
    flt_main: "🎒 Rucsac principal",
    flt_pet: "🐾 Animale",
    flt_food: "💧 Apă și hrană",
    flt_med: "🩺 Trusă și mașină",
    items_word: "art.",
    stock180_title: "📦 Rezervă 180 zile acasă și rotație",
    flt_due: "⏰ De reînnoit",
    flt_180_water: "💧 Apă (6 luni)",
    flt_180_food: "🥫 Uscate și conserve",
    flt_180_energy: "🔋 Energie și combustibil",
    flt_180_med: "🩺 Farmacie și igienă",
    flt_180_pets: "🐾 Animale (180z)",
    btn_add_item: "Adaugă",
    btn_reset_defaults: "Resetează listele inițiale",
    btn_delete: "Șterge",
    lbl_category: "Categorie / Rucsac",
    lbl_item_name: "Denumire articol",
    lbl_item_qty: "Cantitate / Volum",
    lbl_rotate_days: "Ciclu de rotație",
    lbl_next_rotation: "Următoarea verificare / expirare",
    lbl_item_spec: "Detalii / Note",
    modal_edit_title: "Editează articolul",
    modal_add_title: "Adaugă articol nou",
    rot_ok_prefix: "✅ Valabil până la:",
    rot_soon_prefix: "⚠️ De reînnoit curând:",
    rot_exp_prefix: "🚨 Expirat / De reînnoit:",
    btn_rotate_now: "🔄 Reînnoit azi",
    alert_rot_due: "⚠️ {n} articol(e) de rezervă necesită verificare sau înnoire!",
    alert_rot_ok: "✅ Toate rezervele pe 180 de zile sunt în termen."
  },
  el: {
    tab_ice: "Κάρτα ICE",
    tab_kit: "Σακίδια 72ω",
    tab_180: "Απόθεμα 180ημ",
    tab_timer: "Φάσεις 72ω",
    ice_alert_title: "ΣΕ ΠΕΡΙΠΤΩΣΗ ΕΚΤΑΚΤΗΣ ΑΝΑΓΚΗΣ (ICE)",
    ice_alert_sub: "Κρίσιμες ιατρικές πληροφορίες για διασώστες (Ευρώπη 112).",
    placeholder_name: "Ονοματεπώνυμο",
    lbl_dob: "Ημερομηνία γέννησης",
    lbl_blood: "Ομάδα αίματος",
    lbl_allergies: "⚠️ Αλλεργίες",
    lbl_meds: "💊 Φάρμακα / Παθήσεις",
    lbl_contact1: "📞 Επείγουσα επαφή 1",
    lbl_contact2: "📞 Επείγουσα επαφή 2",
    btn_lockscreen: "Δημιουργία ταπετσαρίας κλειδώματος (PNG)",
    btn_edit_ice: "Επεξεργασία",
    btn_clear_ice: "Καθαρισμός",
    lockscreen_hint: "Αποθηκεύστε την εικόνα και ορίστε τη ως ταπετσαρία οθόνης κλειδώματος:",
    btn_download_png: "Λήψη PNG",
    form_ice_title: "Επεξεργασία προφίλ ICE (τοπική αποθήκευση)",
    lbl_fullname: "Πλήρες όνομα",
    lbl_c1_name: "Επαφή 1 (Όνομα / Σχέση)",
    lbl_c1_phone: "Τηλέφωνο 1",
    lbl_c2_name: "Επαφή 2 (Όνομα / Σχέση)",
    lbl_c2_phone: "Τηλέφωνο 2",
    btn_save: "Αποθήκευση",
    ice_saved_msg: "✅ Το προφίλ ICE αποθηκεύτηκε τοπικά.",
    ice_cleared_msg: "🗑️ Τα δεδομένα ICE διαγράφηκαν.",
    kit_readiness: "Ετοιμότητα σακιδίων 72ω",
    timer_title: "Κρίσιμη αντίστροφη μέτρηση 72ω",
    btn_start: "Έναρξη",
    btn_pause: "Παύση",
    btn_reset: "Επαναφορά",
    p1_title: "Εκτίμηση και καταφύγιο (0–3 ώρ.)",
    p1_desc: "Ελέγξτε για τραύματα, κάρτες ICE, θερμότητα και ραδιόφωνο.",
    p2_title: "Νερό και επικοινωνίες (3–24 ώρ.)",
    p2_desc: "Εξασφαλίστε τουλάχιστον 3 L νερό/άτομο/ημέρα. Εξοικονομήστε μπαταρία (λειτουργία πτήσης + χάρτες εκτός σύνδεσης).",
    p3_title: "Τροφή, υγιεινή και εκκένωση (24–72 ώρ.)",
    p3_desc: "Κατανείμετε τις θερμίδες, ακολουθήστε τις επίσημες ενημερώσεις και φυλάξτε τα έγγραφα αδιάβροχα.",
    packing_rule_title: "📐 Βάρος και ζώνες σακιδίου (35–45 L • Μέγ. 10–12 κιλά)",
    flt_all: "Όλα",
    flt_5min: "⚡ 5 Λεπτά",
    flt_main: "🎒 Κύριο σακίδιο",
    flt_pet: "🐾 Κατοικίδια",
    flt_food: "💧 Νερό και τροφή",
    flt_med: "🩺 Φαρμακείο & όχημα",
    items_word: "είδη",
    stock180_title: "📦 Απόθεμα 180 ημερών & ανανέωση",
    flt_due: "⏰ Προς ανανέωση",
    flt_180_water: "💧 Νερό (6 μήν.)",
    flt_180_food: "🥫 Ξηρά & κονσέρβες",
    flt_180_energy: "🔋 Ενέργεια & καύσιμα",
    flt_180_med: "🩺 Φαρμακείο & υγιεινή",
    flt_180_pets: "🐾 Κατοικίδια (180ημ)",
    btn_add_item: "Προσθήκη",
    btn_reset_defaults: "Επαναφορά αρχικών λιστών",
    btn_delete: "Διαγραφή",
    lbl_category: "Κατηγορία / Σακίδιο",
    lbl_item_name: "Όνομα είδους",
    lbl_item_qty: "Ποσότητα / Όγκος",
    lbl_rotate_days: "Κύκλος ανανέωσης",
    lbl_next_rotation: "Επόμενος έλεγχος / λήξη",
    lbl_item_spec: "Λεπτομέρειες / Σημειώσεις",
    modal_edit_title: "Επεξεργασία είδους",
    modal_add_title: "Προσθήκη νέου είδους",
    rot_ok_prefix: "✅ Έγκυρο έως:",
    rot_soon_prefix: "⚠️ Ανανέωση σύντομα:",
    rot_exp_prefix: "🚨 Ληγμένο / Ανανέωση:",
    btn_rotate_now: "🔄 Ανανέωση σήμερα",
    alert_rot_due: "⚠️ {n} είδη αποθέματος χρειάζονται έλεγχο ή ανανέωση!",
    alert_rot_ok: "✅ Όλα τα αποθέματα 180 ημερών είναι εντός ορίων."
  },
  uk: {
    tab_ice: "Картка ICE",
    tab_kit: "Наплічники 72г",
    tab_180: "Запаси 180д",
    tab_timer: "Фази 72г",
    ice_alert_title: "У РАЗІ НАДЗВИЧАЙНОЇ СИТУАЦІЇ (ICE)",
    ice_alert_sub: "Критична медична інформація для рятувальників (Європа 112).",
    placeholder_name: "Прізвище, ім'я, по батькові",
    lbl_dob: "Дата народження",
    lbl_blood: "Група крові",
    lbl_allergies: "⚠️ Алергії",
    lbl_meds: "💊 Ліки / Захворювання",
    lbl_contact1: "📞 Екстрений контакт 1",
    lbl_contact2: "📞 Екстрений контакт 2",
    btn_lockscreen: "Створити шпалери екрана блокування (PNG)",
    btn_edit_ice: "Редагувати",
    btn_clear_ice: "Очистити",
    lockscreen_hint: "Збережіть зображення та встановіть його як шпалери екрана блокування:",
    btn_download_png: "Завантажити PNG",
    form_ice_title: "Редагування профілю ICE (зберігається лише в телефоні)",
    lbl_fullname: "Повне ім'я",
    lbl_c1_name: "Контакт 1 (Ім'я / Зв'язок)",
    lbl_c1_phone: "Телефон 1",
    lbl_c2_name: "Контакт 2 (Ім'я / Зв'язок)",
    lbl_c2_phone: "Телефон 2",
    btn_save: "Зберегти",
    ice_saved_msg: "✅ Профіль ICE збережено локально.",
    ice_cleared_msg: "🗑️ Дані ICE очищено.",
    kit_readiness: "Готовність наплічників 72г",
    timer_title: "Критичний 72-годинний відлік",
    btn_start: "Старт",
    btn_pause: "Пауза",
    btn_reset: "Скинути",
    p1_title: "Оцінка та укриття (0–3 год)",
    p1_desc: "Перевірте травми, картки ICE, забезпечте тепло та радіо.",
    p2_title: "Вода та зв'язок (3–24 год)",
    p2_desc: "Забезпечте щонайменше 3 л води/особу/день. Бережіть батарею (авіарежим + офлайн-карти).",
    p3_title: "Їжа, гігієна та евакуація (24–72 год)",
    p3_desc: "Розподіліть калорії, стежте за офіційними каналами та тримайте документи у водонепроникному пакеті.",
    packing_rule_title: "📐 Вага та зони пакування наплічника (35–45 л • Макс. 10–12 кг)",
    flt_all: "Усі",
    flt_5min: "⚡ 5 Хв",
    flt_main: "🎒 Основний наплічник",
    flt_pet: "🐾 Тварини",
    flt_food: "💧 Вода та їжа",
    flt_med: "🩺 Аптечка й авто",
    items_word: "од.",
    stock180_title: "📦 Домашні запаси на 180 днів і ротація",
    flt_due: "⏰ Потребує оновлення",
    flt_180_water: "💧 Вода (6 міс.)",
    flt_180_food: "🥫 Сухі та консерви",
    flt_180_energy: "🔋 Енергія та пальне",
    flt_180_med: "🩺 Аптечка й гігієна",
    flt_180_pets: "🐾 Тварини (180д)",
    btn_add_item: "Додати",
    btn_reset_defaults: "Відновити початкові списки",
    btn_delete: "Видалити",
    lbl_category: "Категорія / Наплічник",
    lbl_item_name: "Назва позиції",
    lbl_item_qty: "Кількість / Об'єм",
    lbl_rotate_days: "Період оновлення",
    lbl_next_rotation: "Наступна перевірка / термін",
    lbl_item_spec: "Деталі / Нотатки",
    modal_edit_title: "Редагувати позицію",
    modal_add_title: "Додати нову позицію",
    rot_ok_prefix: "✅ Дійсне до:",
    rot_soon_prefix: "⚠️ Незабаром оновити:",
    rot_exp_prefix: "🚨 Прострочено / Оновити:",
    btn_rotate_now: "🔄 Оновлено сьогодні",
    alert_rot_due: "⚠️ {n} позицій запасів потребують перевірки або оновлення!",
    alert_rot_ok: "✅ Усі запаси на 180 днів у межах терміну."
  },
  nl: {
    tab_ice: "ICE-kaart",
    tab_kit: "72u-rugzakken",
    tab_180: "180d-voorraad",
    tab_timer: "72u-fasen",
    ice_alert_title: "IN NOODGEVAL (ICE)",
    ice_alert_sub: "Kritieke medische info voor hulpverleners (Europa 112).",
    placeholder_name: "Uw volledige naam",
    lbl_dob: "Geboortedatum",
    lbl_blood: "Bloedgroep",
    lbl_allergies: "⚠️ Allergieën",
    lbl_meds: "💊 Medicatie / Aandoeningen",
    lbl_contact1: "📞 Noodcontact 1",
    lbl_contact2: "📞 Noodcontact 2",
    btn_lockscreen: "Vergrendelscherm-achtergrond maken (PNG)",
    btn_edit_ice: "Bewerken",
    btn_clear_ice: "Wissen",
    lockscreen_hint: "Bewaar de afbeelding en stel deze in als achtergrond voor het vergrendelscherm:",
    btn_download_png: "PNG downloaden",
    form_ice_title: "ICE-profiel bewerken (lokaal opgeslagen)",
    lbl_fullname: "Volledige naam",
    lbl_c1_name: "Contact 1 (Naam / Relatie)",
    lbl_c1_phone: "Telefoon 1",
    lbl_c2_name: "Contact 2 (Naam / Relatie)",
    lbl_c2_phone: "Telefoon 2",
    btn_save: "Opslaan",
    ice_saved_msg: "✅ ICE-profiel lokaal opgeslagen.",
    ice_cleared_msg: "🗑️ ICE-gegevens gewist.",
    kit_readiness: "Gereedheid 72u-rugzakken",
    timer_title: "Kritieke 72-uur aftelling",
    btn_start: "Start",
    btn_pause: "Pauze",
    btn_reset: "Reset",
    p1_title: "Beoordeling en onderdak (0–3 u)",
    p1_desc: "Controleer op letsel, ICE-kaarten, warmte en noodradio.",
    p2_title: "Water en communicatie (3–24 u)",
    p2_desc: "Zorg voor minstens 3 L water/pers./dag. Spaar batterij (vliegtuigmodus + offline kaarten).",
    p3_title: "Voedsel, hygiëne en evacuatie (24–72 u)",
    p3_desc: "Verdeel calorieën, volg officiële kanalen en bewaar documenten waterdicht.",
    packing_rule_title: "📐 Gewicht en pakzones rugzak (35–45 L • Max. 10–12 kg)",
    flt_all: "Alles",
    flt_5min: "⚡ 5 Min",
    flt_main: "🎒 Hoofdrugzak",
    flt_pet: "🐾 Huisdieren",
    flt_food: "💧 Water en eten",
    flt_med: "🩺 EHBO en auto",
    items_word: "items",
    stock180_title: "📦 180-dagen thuisvoorraad en rotatie",
    flt_due: "⏰ Vernieuwen",
    flt_180_water: "💧 Water (6 mnd.)",
    flt_180_food: "🥫 Droog en conserven",
    flt_180_energy: "🔋 Stroom en brandstof",
    flt_180_med: "🩺 Apotheek en hygiëne",
    flt_180_pets: "🐾 Huisdieren (180d)",
    btn_add_item: "Toevoegen",
    btn_reset_defaults: "Standaardlijsten herstellen",
    btn_delete: "Verwijderen",
    lbl_category: "Categorie / Rugzak",
    lbl_item_name: "Artikelnaam",
    lbl_item_qty: "Hoeveelheid / Volume",
    lbl_rotate_days: "Rotatiecyclus",
    lbl_next_rotation: "Volgende controle / vervaldatum",
    lbl_item_spec: "Details / Notities",
    modal_edit_title: "Artikel bewerken",
    modal_add_title: "Nieuw item toevoegen",
    rot_ok_prefix: "✅ Geldig tot:",
    rot_soon_prefix: "⚠️ Binnenkort vernieuwen:",
    rot_exp_prefix: "🚨 Verlopen / Vernieuwen:",
    btn_rotate_now: "🔄 Vandaag vernieuwd",
    alert_rot_due: "⚠️ {n} voorraaditem(s) moeten worden gecontroleerd of vernieuwd!",
    alert_rot_ok: "✅ Alle 180-dagen voorraden zijn actueel."
  },
  pt: {
    tab_ice: "Cartão ICE",
    tab_kit: "Mochilas 72h",
    tab_180: "Reserva 180d",
    tab_timer: "Fases 72h",
    ice_alert_title: "EM CASO DE EMERGÊNCIA (ICE)",
    ice_alert_sub: "Informação médica crítica para socorristas (Europa 112).",
    placeholder_name: "Nome completo",
    lbl_dob: "Data de nascimento",
    lbl_blood: "Grupo sanguíneo",
    lbl_allergies: "⚠️ Alergias",
    lbl_meds: "💊 Medicamentos / Condições",
    lbl_contact1: "📞 Contacto de emergência 1",
    lbl_contact2: "📞 Contacto de emergência 2",
    btn_lockscreen: "Criar fundo de ecrã bloqueado (PNG)",
    btn_edit_ice: "Editar",
    btn_clear_ice: "Limpar",
    lockscreen_hint: "Guarde a imagem e defina-a como fundo do ecrã bloqueado:",
    btn_download_png: "Transferir PNG",
    form_ice_title: "Editar perfil ICE (guardado localmente)",
    lbl_fullname: "Nome completo",
    lbl_c1_name: "Contacto 1 (Nome / Relação)",
    lbl_c1_phone: "Telefone 1",
    lbl_c2_name: "Contacto 2 (Nome / Relação)",
    lbl_c2_phone: "Telefone 2",
    btn_save: "Guardar",
    ice_saved_msg: "✅ Perfil ICE guardado localmente.",
    ice_cleared_msg: "🗑️ Dados ICE limpos.",
    kit_readiness: "Prontidão mochilas 72h",
    timer_title: "Contagem decrescente crítica 72h",
    btn_start: "Iniciar",
    btn_pause: "Pausa",
    btn_reset: "Repor",
    p1_title: "Avaliação e abrigo (0–3 h)",
    p1_desc: "Verifique ferimentos, cartões ICE, calor e rádio de emergência.",
    p2_title: "Água e comunicações (3–24 h)",
    p2_desc: "Garanta pelo menos 3 L de água/pes./dia. Poupe bateria (modo de voo + mapas offline).",
    p3_title: "Comida, higiene e evacuação (24–72 h)",
    p3_desc: "Racionar calorias, acompanhar canais oficiais e manter documentos impermeáveis.",
    packing_rule_title: "📐 Peso e zonas da mochila (35–45 L • Máx. 10–12 kg)",
    flt_all: "Tudo",
    flt_5min: "⚡ 5 Min",
    flt_main: "🎒 Mochila principal",
    flt_pet: "🐾 Animais",
    flt_food: "💧 Água e comida",
    flt_med: "🩺 Saúde e carro",
    items_word: "itens",
    stock180_title: "📦 Reserva doméstica 180 dias e rotação",
    flt_due: "⏰ Para renovar",
    flt_180_water: "💧 Água (6 meses)",
    flt_180_food: "🥫 Secos e conservas",
    flt_180_energy: "🔋 Energia e combustível",
    flt_180_med: "🩺 Farmácia e higiene",
    flt_180_pets: "🐾 Animais (180d)",
    btn_add_item: "Adicionar",
    btn_reset_defaults: "Repor listas iniciais",
    btn_delete: "Eliminar",
    lbl_category: "Categoria / Mochila",
    lbl_item_name: "Nome do item",
    lbl_item_qty: "Quantidade / Volume",
    lbl_rotate_days: "Ciclo de rotação",
    lbl_next_rotation: "Próxima revisão / validade",
    lbl_item_spec: "Detalhes / Notas",
    modal_edit_title: "Editar item",
    modal_add_title: "Adicionar novo item",
    rot_ok_prefix: "✅ Válido até:",
    rot_soon_prefix: "⚠️ Renovar em breve:",
    rot_exp_prefix: "🚨 Expirado / Renovar:",
    btn_rotate_now: "🔄 Renovado hoje",
    alert_rot_due: "⚠️ {n} item(ns) de reserva a verificar ou renovar!",
    alert_rot_ok: "✅ Todas as reservas de 180 dias estão em dia."
  },
  sv: {
    tab_ice: "ICE-kort",
    tab_kit: "72h-ryggsäckar",
    tab_180: "180d-förråd",
    tab_timer: "72h-faser",
    ice_alert_title: "VID NÖDFALL (ICE)",
    ice_alert_sub: "Kritisk medicinsk info för räddningstjänst (Europa 112).",
    placeholder_name: "Fullständigt namn",
    lbl_dob: "Födelsedatum",
    lbl_blood: "Blodgrupp",
    lbl_allergies: "⚠️ Allergier",
    lbl_meds: "💊 Mediciner / Tillstånd",
    lbl_contact1: "📞 Nödkontakt 1",
    lbl_contact2: "📞 Nödkontakt 2",
    btn_lockscreen: "Skapa låsskärmsbakgrund (PNG)",
    btn_edit_ice: "Redigera",
    btn_clear_ice: "Rensa",
    lockscreen_hint: "Spara bilden och ange den som bakgrund på låsskärmen:",
    btn_download_png: "Ladda ner PNG",
    form_ice_title: "Redigera ICE-profil (sparas lokalt)",
    lbl_fullname: "Fullständigt namn",
    lbl_c1_name: "Kontakt 1 (Namn / Relation)",
    lbl_c1_phone: "Telefon 1",
    lbl_c2_name: "Kontakt 2 (Namn / Relation)",
    lbl_c2_phone: "Telefon 2",
    btn_save: "Spara",
    ice_saved_msg: "✅ ICE-profil sparad lokalt.",
    ice_cleared_msg: "🗑️ ICE-data rensad.",
    kit_readiness: "72h-ryggsäckars status",
    timer_title: "Kritisk 72-timmars nedräkning",
    btn_start: "Starta",
    btn_pause: "Paus",
    btn_reset: "Återställ",
    p1_title: "Bedömning och skydd (0–3 tim)",
    p1_desc: "Kontrollera skador, ICE-kort, värme och nödradio.",
    p2_title: "Vatten och kommunikation (3–24 tim)",
    p2_desc: "Säkra minst 3 L vatten/pers./dag. Spara batteri (flygläge + offlinekartor).",
    p3_title: "Mat, hygien och evakuering (24–72 tim)",
    p3_desc: "Fördela kalorier, följ officiella kanaler och förvara handlingar vattentätt.",
    packing_rule_title: "📐 Vikt och packzoner i ryggsäck (35–45 L • Max 10–12 kg)",
    flt_all: "Alla",
    flt_5min: "⚡ 5 Min",
    flt_main: "🎒 Huvudryggsäck",
    flt_pet: "🐾 Husdjur",
    flt_food: "💧 Vatten och mat",
    flt_med: "🩺 Förband och bil",
    items_word: "poster",
    stock180_title: "📦 180-dagars hemförråd och rotation",
    flt_due: "⏰ Dags att förnya",
    flt_180_water: "💧 Vatten (6 mån.)",
    flt_180_food: "🥫 Torrvaror och konserv",
    flt_180_energy: "🔋 El och bränsle",
    flt_180_med: "🩺 Apotek och hygien",
    flt_180_pets: "🐾 Husdjur (180d)",
    btn_add_item: "Lägg till",
    btn_reset_defaults: "Återställ standardlistor",
    btn_delete: "Ta bort",
    lbl_category: "Kategori / Ryggsäck",
    lbl_item_name: "Artikelnamn",
    lbl_item_qty: "Mängd / Volym",
    lbl_rotate_days: "Rotationscykel",
    lbl_next_rotation: "Nästa kontroll / utgång",
    lbl_item_spec: "Detaljer / Anteckningar",
    modal_edit_title: "Redigera artikel",
    modal_add_title: "Lägg till ny artikel",
    rot_ok_prefix: "✅ Giltig till:",
    rot_soon_prefix: "⚠️ Förnya snart:",
    rot_exp_prefix: "🚨 Utgången / Förnya:",
    btn_rotate_now: "🔄 Förnyad idag",
    alert_rot_due: "⚠️ {n} förrådspost(er) behöver kontrolleras eller förnyas!",
    alert_rot_ok: "✅ Alla 180-dagars förråd är aktuella."
  },
  hu: {
    tab_ice: "ICE-kártya",
    tab_kit: "72ó hátizsákok",
    tab_180: "180n készlet",
    tab_timer: "72ó fázisok",
    ice_alert_title: "VÉSZHELYZET ESETÉN (ICE)",
    ice_alert_sub: "Kritikus egészségügyi adatok mentőknek (Európa 112).",
    placeholder_name: "Teljes név",
    lbl_dob: "Születési dátum",
    lbl_blood: "Vércsoport",
    lbl_allergies: "⚠️ Allergiák",
    lbl_meds: "💊 Gyógyszerek / Betegségek",
    lbl_contact1: "📞 Vészkontakt 1",
    lbl_contact2: "📞 Vészkontakt 2",
    btn_lockscreen: "Lezárási képernyő háttérkép (PNG)",
    btn_edit_ice: "Szerkesztés",
    btn_clear_ice: "Törlés",
    lockscreen_hint: "Mentsd el a képet, és állítsd be lezárási képernyő háttérképnek:",
    btn_download_png: "PNG letöltése",
    form_ice_title: "ICE-profil szerkesztése (csak eszközön tárolva)",
    lbl_fullname: "Teljes név",
    lbl_c1_name: "1. kapcsolat (Név / Kapcsolat)",
    lbl_c1_phone: "1. telefon",
    lbl_c2_name: "2. kapcsolat (Név / Kapcsolat)",
    lbl_c2_phone: "2. telefon",
    btn_save: "Mentés",
    ice_saved_msg: "✅ ICE-profil helyben mentve.",
    ice_cleared_msg: "🗑️ ICE-adatok törölve.",
    kit_readiness: "72ó hátizsákok készültsége",
    timer_title: "Kritikus 72 órás visszaszámlálás",
    btn_start: "Indítás",
    btn_pause: "Szünet",
    btn_reset: "Visszaállít",
    p1_title: "Felmérés és menedék (0–3 óra)",
    p1_desc: "Ellenőrizd a sérüléseket, ICE-kártyákat, meleget és vészrádiót.",
    p2_title: "Víz és kommunikáció (3–24 óra)",
    p2_desc: "Biztosíts legalább 3 L vizet/fő/nap. Kíméld az akkut (repülőgép mód + offline térképek).",
    p3_title: "Élelem, higiénia és evakuálás (24–72 óra)",
    p3_desc: "Beosztva fogyaszd a kalóriákat, kövesd a hivatalos híreket, iratokat tartsd vízmentesen.",
    packing_rule_title: "📐 Hátizsák súlya és pakolási zónák (35–45 L • Max. 10–12 kg)",
    flt_all: "Mind",
    flt_5min: "⚡ 5 Perc",
    flt_main: "🎒 Fő hátizsák",
    flt_pet: "🐾 Kedvencek",
    flt_food: "💧 Víz és élelem",
    flt_med: "🩺 Elsősegély és autó",
    items_word: "tétel",
    stock180_title: "📦 180 napos otthoni készlet és forgatás",
    flt_due: "⏰ Cserélendő",
    flt_180_water: "💧 Víz (6 hó)",
    flt_180_food: "🥫 Száraz és konzerv",
    flt_180_energy: "🔋 Áram és üzemanyag",
    flt_180_med: "🩺 Gyógyszertár és higiénia",
    flt_180_pets: "🐾 Kedvencek (180n)",
    btn_add_item: "Hozzáad",
    btn_reset_defaults: "Alaplisták visszaállítása",
    btn_delete: "Törlés",
    lbl_category: "Kategória / Hátizsák",
    lbl_item_name: "Tétel neve",
    lbl_item_qty: "Mennyiség / Térfogat",
    lbl_rotate_days: "Forgatási ciklus",
    lbl_next_rotation: "Következő ellenőrzés / lejárat",
    lbl_item_spec: "Részletek / Megjegyzések",
    modal_edit_title: "Tétel szerkesztése",
    modal_add_title: "Új tétel hozzáadása",
    rot_ok_prefix: "✅ Érvényes eddig:",
    rot_soon_prefix: "⚠️ Hamarosan cserélendő:",
    rot_exp_prefix: "🚨 Lejárt / Cserélendő:",
    btn_rotate_now: "🔄 Ma megújítva",
    alert_rot_due: "⚠️ {n} készlettétel ellenőrzésre vagy cserére szorul!",
    alert_rot_ok: "✅ Minden 180 napos készlet naprakész."
  },
  hr: {
    tab_ice: "ICE kartica",
    tab_kit: "72h ruksaci",
    tab_180: "180d zalihe",
    tab_timer: "72h faze",
    ice_alert_title: "U SLUČAJU NUŽDE (ICE)",
    ice_alert_sub: "Ključni medicinski podaci za hitne službe (Europa 112).",
    placeholder_name: "Ime i prezime",
    lbl_dob: "Datum rođenja",
    lbl_blood: "Krvna grupa",
    lbl_allergies: "⚠️ Alergije",
    lbl_meds: "💊 Lijekovi / Stanja",
    lbl_contact1: "📞 Hitni kontakt 1",
    lbl_contact2: "📞 Hitni kontakt 2",
    btn_lockscreen: "Izradi pozadinu zaključanog zaslona (PNG)",
    btn_edit_ice: "Uredi",
    btn_clear_ice: "Obriši",
    lockscreen_hint: "Spremi sliku i postavi je kao pozadinu zaključanog zaslona:",
    btn_download_png: "Preuzmi PNG",
    form_ice_title: "Uredi ICE profil (spremljeno lokalno)",
    lbl_fullname: "Puno ime",
    lbl_c1_name: "Kontakt 1 (Ime / Odnos)",
    lbl_c1_phone: "Telefon 1",
    lbl_c2_name: "Kontakt 2 (Ime / Odnos)",
    lbl_c2_phone: "Telefon 2",
    btn_save: "Spremi",
    ice_saved_msg: "✅ ICE profil lokalno spremljen.",
    ice_cleared_msg: "🗑️ ICE podaci obrisani.",
    kit_readiness: "Spremnost 72h ruksaka",
    timer_title: "Kritično 72-satno odbrojavanje",
    btn_start: "Pokreni",
    btn_pause: "Pauza",
    btn_reset: "Resetiraj",
    p1_title: "Procjena i sklonište (0–3 h)",
    p1_desc: "Provjeri ozljede, ICE kartice, toplinu i hitni radio.",
    p2_title: "Voda i komunikacije (3–24 h)",
    p2_desc: "Osiguraj barem 3 L vode/os./dan. Štedi bateriju (zrakoplovni način + offline karte).",
    p3_title: "Hrana, higijena i evakuacija (24–72 h)",
    p3_desc: "Rasporedi kalorije, prati službene kanale i čuvaj dokumente na suhom.",
    packing_rule_title: "📐 Težina i zone pakiranja ruksaka (35–45 L • Maks. 10–12 kg)",
    flt_all: "Sve",
    flt_5min: "⚡ 5 Min",
    flt_main: "🎒 Glavni ruksak",
    flt_pet: "🐾 Ljubimci",
    flt_food: "💧 Voda i hrana",
    flt_med: "🩺 Prva pomoć i auto",
    items_word: "stavki",
    stock180_title: "📦 180-dnevne kućne zalihe i rotacija",
    flt_due: "⏰ Za obnovu",
    flt_180_water: "💧 Voda (6 mj.)",
    flt_180_food: "🥫 Suho i konzerve",
    flt_180_energy: "🔋 Energija i gorivo",
    flt_180_med: "🩺 Ljekarna i higijena",
    flt_180_pets: "🐾 Ljubimci (180d)",
    btn_add_item: "Dodaj",
    btn_reset_defaults: "Vrati zadane popise",
    btn_delete: "Obriši",
    lbl_category: "Kategorija / Ruksak",
    lbl_item_name: "Naziv stavke",
    lbl_item_qty: "Količina / Volumen",
    lbl_rotate_days: "Ciklus rotacije",
    lbl_next_rotation: "Sljedeća provjera / istek",
    lbl_item_spec: "Detalji / Bilješke",
    modal_edit_title: "Uredi stavku",
    modal_add_title: "Dodaj novu stavku",
    rot_ok_prefix: "✅ Valjano do:",
    rot_soon_prefix: "⚠️ Uskoro obnoviti:",
    rot_exp_prefix: "🚨 Isteklo / Obnoviti:",
    btn_rotate_now: "🔄 Obnovljeno danas",
    alert_rot_due: "⚠️ {n} stavki zaliha treba provjeru ili obnovu!",
    alert_rot_ok: "✅ Sve 180-dnevne zalihe su uredne."
  },
  sr: {
    tab_ice: "ICE картица",
    tab_kit: "72ч ранчеви",
    tab_180: "180д залихе",
    tab_timer: "72ч фазе",
    ice_alert_title: "У СЛУЧАЈУ ХИТНОСТИ (ICE)",
    ice_alert_sub: "Критични медицински подаци за хитне службе (Европа 112).",
    placeholder_name: "Име и презиме",
    lbl_dob: "Датум рођења",
    lbl_blood: "Крвна група",
    lbl_allergies: "⚠️ Алергије",
    lbl_meds: "💊 Лекови / Стања",
    lbl_contact1: "📞 Хитни контакт 1",
    lbl_contact2: "📞 Хитни контакт 2",
    btn_lockscreen: "Направи позадину за закључан екран (PNG)",
    btn_edit_ice: "Измени",
    btn_clear_ice: "Обриши",
    lockscreen_hint: "Сачувај слику и постави је као позадину закључаног екрана:",
    btn_download_png: "Преузми PNG",
    form_ice_title: "Измена ICE профила (чува се локално)",
    lbl_fullname: "Пуно име",
    lbl_c1_name: "Контакт 1 (Име / Однос)",
    lbl_c1_phone: "Телефон 1",
    lbl_c2_name: "Контакт 2 (Име / Однос)",
    lbl_c2_phone: "Телефон 2",
    btn_save: "Сачувај",
    ice_saved_msg: "✅ ICE профил је сачуван локално.",
    ice_cleared_msg: "🗑️ ICE подаци су обрисани.",
    kit_readiness: "Спремност 72ч ранчева",
    timer_title: "Критично 72-часовно одбројавање",
    btn_start: "Покрени",
    btn_pause: "Пауза",
    btn_reset: "Ресетуј",
    p1_title: "Процена и склониште (0–3 ч)",
    p1_desc: "Провери повреде, ICE картице, топлоту и радио.",
    p2_title: "Вода и комуникације (3–24 ч)",
    p2_desc: "Обезбеди најмање 3 л воде/особи/дан. Штеди батерију (авионски режим + офлајн мапе).",
    p3_title: "Храна, хигијена и евакуација (24–72 ч)",
    p3_desc: "Распореди калорије, прати званичне канале и чувај документа на сувом.",
    packing_rule_title: "📐 Тежина и зоне паковања ранца (35–45 л • Макс. 10–12 кг)",
    flt_all: "Све",
    flt_5min: "⚡ 5 Мин",
    flt_main: "🎒 Главни ранац",
    flt_pet: "🐾 Љубимци",
    flt_food: "💧 Вода и храна",
    flt_med: "🩺 Апотека и ауто",
    items_word: "ст.",
    stock180_title: "📦 180-дневне кућне залихе и ротација",
    flt_due: "⏰ За обнову",
    flt_180_water: "💧 Вода (6 мес.)",
    flt_180_food: "🥫 Суво и конзерве",
    flt_180_energy: "🔋 Енергија и гориво",
    flt_180_med: "🩺 Апотека и хигијена",
    flt_180_pets: "🐾 Љубимци (180д)",
    btn_add_item: "Додај",
    btn_reset_defaults: "Врати почетне листе",
    btn_delete: "Обриши",
    lbl_category: "Категорија / Ранац",
    lbl_item_name: "Назив ставке",
    lbl_item_qty: "Количина / Запремина",
    lbl_rotate_days: "Циклус ротације",
    lbl_next_rotation: "Следећа провера / рок",
    lbl_item_spec: "Детаљи / Напомене",
    modal_edit_title: "Измени ставку",
    modal_add_title: "Додај нову ставку",
    rot_ok_prefix: "✅ Важи до:",
    rot_soon_prefix: "⚠️ Ускоро обнови:",
    rot_exp_prefix: "🚨 Истекло / Обнови:",
    btn_rotate_now: "🔄 Обновљено данас",
    alert_rot_due: "⚠️ {n} ставки залиха захтева проверу или обнову!",
    alert_rot_ok: "✅ Све 180-дневне залихе су у року."
  },
  tr: {
    tab_ice: "ICE Kartı",
    tab_kit: "72sa Çantalar",
    tab_180: "180g Stok",
    tab_timer: "72sa Fazlar",
    ice_alert_title: "ACİL DURUMDA (ICE)",
    ice_alert_sub: "İlk müdahale ekipleri için kritik tıbbi bilgi (Avrupa 112).",
    placeholder_name: "Adınız Soyadınız",
    lbl_dob: "Doğum Tarihi",
    lbl_blood: "Kan Grubu",
    lbl_allergies: "⚠️ Alerjiler",
    lbl_meds: "💊 İlaçlar / Rahatsızlıklar",
    lbl_contact1: "📞 Acil Durum Kişisi 1",
    lbl_contact2: "📞 Acil Durum Kişisi 2",
    btn_lockscreen: "Kilit Ekranı Duvar Kağıdı Oluştur (PNG)",
    btn_edit_ice: "Düzenle",
    btn_clear_ice: "Temizle",
    lockscreen_hint: "Görseli kaydedip telefonunuzun kilit ekranı duvar kağıdı yapın:",
    btn_download_png: "PNG İndir",
    form_ice_title: "ICE Profilini Düzenle (Yalnızca Cihazda Saklanır)",
    lbl_fullname: "Tam Ad",
    lbl_c1_name: "Kişi 1 (Ad / Yakınlık)",
    lbl_c1_phone: "Telefon 1",
    lbl_c2_name: "Kişi 2 (Ad / Yakınlık)",
    lbl_c2_phone: "Telefon 2",
    btn_save: "Kaydet",
    ice_saved_msg: "✅ ICE profili yerel olarak kaydedildi.",
    ice_cleared_msg: "🗑️ ICE verileri temizlendi.",
    kit_readiness: "72sa Çanta Hazırlığı",
    timer_title: "Kritik 72 Saatlik Geri Sayım",
    btn_start: "Başlat",
    btn_pause: "Duraklat",
    btn_reset: "Sıfırla",
    p1_title: "Değerlendirme ve Barınak (0–3 sa)",
    p1_desc: "Yaralanmaları ve ICE kartlarını kontrol edin, ısı ve acil radyo sağlayın.",
    p2_title: "Su ve İletişim (3–24 sa)",
    p2_desc: "Kişi başı günde en az 3 L su sağlayın. Pili koruyun (uçak modu + çevrimdışı haritalar).",
    p3_title: "Gıda, Hijyen ve Tahliye (24–72 sa)",
    p3_desc: "Kalorileri paylaştırın, resmi kanalları izleyin, belgeleri su geçirmez kılıfta tutun.",
    packing_rule_title: "📐 Çanta Ağırlığı ve Yerleşim Bölgeleri (35–45 L • Maks. 10–12 kg)",
    flt_all: "Tümü",
    flt_5min: "⚡ 5 Dk",
    flt_main: "🎒 Ana Çanta",
    flt_pet: "🐾 Evcil Hayvan",
    flt_food: "💧 Su ve Gıda",
    flt_med: "🩺 İlk Yardım ve Araç",
    items_word: "öğe",
    stock180_title: "📦 180 Günlük Ev Stoğu ve Rotasyon",
    flt_due: "⏰ Yenilenecek",
    flt_180_water: "💧 Su (6 ay)",
    flt_180_food: "🥫 Kuru ve Konserve",
    flt_180_energy: "🔋 Enerji ve Yakıt",
    flt_180_med: "🩺 Ecza ve Hijyen",
    flt_180_pets: "🐾 Evcil Hayvan (180g)",
    btn_add_item: "Ekle",
    btn_reset_defaults: "Varsayılan Listeleri Geri Yükle",
    btn_delete: "Sil",
    lbl_category: "Kategori / Çanta",
    lbl_item_name: "Öğe Adı",
    lbl_item_qty: "Miktar / Hacim",
    lbl_rotate_days: "Rotasyon Döngüsü",
    lbl_next_rotation: "Sonraki Kontrol / Son Tarih",
    lbl_item_spec: "Detaylar / Notlar",
    modal_edit_title: "Öğeyi Düzenle",
    modal_add_title: "Yeni Öğe Ekle",
    rot_ok_prefix: "✅ Geçerlilik:",
    rot_soon_prefix: "⚠️ Yakında Yenile:",
    rot_exp_prefix: "🚨 Süresi Doldu / Yenile:",
    btn_rotate_now: "🔄 Bugün Yenilendi",
    alert_rot_due: "⚠️ {n} stok öğesinin kontrol edilmesi veya yenilenmesi gerekiyor!",
    alert_rot_ok: "✅ Tüm 180 günlük stoklar güncel."
  }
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