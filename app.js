const I18N = {
  bg: {
    tab_ice: "ICE Карта",
    tab_kit: "72ч Раница",
    tab_timer: "Фази 72ч",
    ice_alert_title: "IN CASE OF EMERGENCY (ICE)",
    ice_alert_sub: "Критична медицинска информация за парамедици и спасители.",
    lbl_dob: "Дата на раждане",
    lbl_blood: "Кръвна група",
    lbl_allergies: "⚠️ Алергии",
    lbl_meds: "💊 Медикаменти / Заболявания",
    lbl_contact1: "📞 Спешен контакт 1",
    lbl_contact2: "📞 Спешен контакт 2",
    btn_lockscreen: "Генерирай тапет за заключен екран (PNG)",
    btn_edit_ice: "Редактирай данните",
    lockscreen_hint: "Запазете изображението и го задайте като тапет на заключения екран (Lock Screen):",
    btn_download_png: "Изтегли PNG за заключен екран",
    form_ice_title: "Редакция на ICE профил",
    lbl_fullname: "Име и фамилия",
    lbl_c1_name: "Контакт 1 (Име/Връзка)",
    lbl_c1_phone: "Телефон 1",
    lbl_c2_name: "Контакт 2 (Име/Връзка)",
    lbl_c2_phone: "Телефон 2",
    btn_save: "Запази офлайн",
    kit_readiness: "Готовност на раницата (72ч)",
    timer_title: "Таймер за критични 72 часа",
    btn_start: "Старт",
    btn_reset: "Нулиране",
    p1_title: "Оценка и подслон (0–3 ч.)",
    p1_desc: "Проверете за наранявания, прегледайте ICE картите, осигурете топлина и радио връзка.",
    p2_title: "Вода и комуникация (3–24 ч.)",
    p2_desc: "Минимум 3 л вода на човек/ден. Пестете батерията (самолетен режим + офлайн карти).",
    p3_title: "Храна, хигиена и евакуация (24–72 ч.)",
    p3_desc: "Разпределете калориите и дръжте документите в непромокаем плик."
  },
  cs: {
    tab_ice: "ICE Karta",
    tab_kit: "72h Batoh",
    tab_timer: "Fáze 72h",
    ice_alert_title: "IN CASE OF EMERGENCY (ICE)",
    ice_alert_sub: "Kritické zdravotní údaje pro záchranáře.",
    lbl_dob: "Datum narození",
    lbl_blood: "Krevní skupina",
    lbl_allergies: "⚠️ Alergie",
    lbl_meds: "💊 Léky / Nemoci",
    lbl_contact1: "📞 Nouzový kontakt 1",
    lbl_contact2: "📞 Nouzový kontakt 2",
    btn_lockscreen: "Vytvořit tapetu na zamykací obrazovku (PNG)",
    btn_edit_ice: "Upravit údaje",
    lockscreen_hint: "Uložte obrázek a nastavte jej jako tapetu zamykací obrazovky:",
    btn_download_png: "Stáhnout PNG na zamykací obrazovku",
    form_ice_title: "Úprava ICE profilu",
    lbl_fullname: "Jméno a příjmení",
    lbl_c1_name: "Kontakt 1 (Jméno/Vztah)",
    lbl_c1_phone: "Telefon 1",
    lbl_c2_name: "Kontakt 2 (Jméno/Vztah)",
    lbl_c2_phone: "Telefon 2",
    btn_save: "Uložit offline",
    kit_readiness: "Připravenost batohu (72h)",
    timer_title: "Odpočet kritických 72 hodin",
    btn_start: "Start",
    btn_reset: "Reset",
    p1_title: "Vyhodnocení a úkryt (0–3 h)",
    p1_desc: "Zkontrolujte zranění, ICE karty, zajistěte teplo a nouzové rádio.",
    p2_title: "Voda a komunikace (3–24 h)",
    p2_desc: "Minimálně 3 l vody na osobu/den. Šetřete baterii telefonu.",
    p3_title: "Jídlo, hygiena a evakuace (24–72 h)",
    p3_desc: "Rozdělte zásoby a mějte doklady ve vodotěsném obalu."
  },
  en: {
    tab_ice: "ICE Card",
    tab_kit: "72h Kit",
    tab_timer: "72h Phases",
    ice_alert_title: "IN CASE OF EMERGENCY (ICE)",
    ice_alert_sub: "Critical medical info for paramedics and first responders.",
    lbl_dob: "Date of Birth",
    lbl_blood: "Blood Type",
    lbl_allergies: "⚠️ Allergies",
    lbl_meds: "💊 Medications / Conditions",
    lbl_contact1: "📞 Emergency Contact 1",
    lbl_contact2: "📞 Emergency Contact 2",
    btn_lockscreen: "Generate Lock Screen Wallpaper (PNG)",
    btn_edit_ice: "Edit Medical Info",
    lockscreen_hint: "Save the image below and set it as your phone's Lock Screen wallpaper:",
    btn_download_png: "Download Lock Screen PNG",
    form_ice_title: "Edit ICE Profile",
    lbl_fullname: "Full Name",
    lbl_c1_name: "Contact 1 (Name/Relation)",
    lbl_c1_phone: "Phone 1",
    lbl_c2_name: "Contact 2 (Name/Relation)",
    lbl_c2_phone: "Phone 2",
    btn_save: "Save Offline",
    kit_readiness: "72h Go-Bag Readiness",
    timer_title: "Critical 72-Hour Countdown",
    btn_start: "Start",
    btn_reset: "Reset",
    p1_title: "Assessment & Shelter (0–3 hrs)",
    p1_desc: "Check for injuries, review ICE cards, secure warmth and radio comms.",
    p2_title: "Water & Comms (3–24 hrs)",
    p2_desc: "Ensure at least 3L water per person/day. Conserve phone battery.",
    p3_title: "Food, Hygiene & Evacuation (24–72 hrs)",
    p3_desc: "Ration calories and keep documents in a waterproof pouch."
  }
};

const CHECKLIST_DATA = [
  {
    group: { bg: "💧 Вода и Храна (72 ч.)", cs: "💧 Voda a jídlo (72 h)", en: "💧 Water & Food (72h)" },
    items: [
      { id: "w1", bg: "9 литра питейна вода (3 л/ден)", cs: "9 litrů pitné vody (3 l/den)", en: "9L drinking water (3L/day)" },
      { id: "w2", bg: "Филтър за вода / таблетки за пречистване", cs: "Vodní filtr / tablety na čištění", en: "Water filter / purification tablets" },
      { id: "w3", bg: "Високоенергийна храна (консерви, ядки, барчета)", cs: "Trvanlivé potraviny (konzervy, ořechy)", en: "Non-perishable high-calorie food" }
    ]
  },
  {
    group: { bg: "🩺 Първа помощ и ICE", cs: "🩺 Lékárnička a ICE", en: "🩺 First Aid & ICE" },
    items: [
      { id: "m1", bg: "Разпечатана ICE карта + тапет на заключен екран", cs: "Vytištěná ICE karta + tapeta", en: "Printed ICE card + lock screen wallpaper" },
      { id: "m2", bg: "Аптечка (бинтове, турникет, дезинфектант, болкоуспокояващи)", cs: "Lékárnička (obvazy, škrtidlo, dezinfekce)", en: "Trauma & first aid kit (bandages, tourniquet)" },
      { id: "m3", bg: "Лични лекарства за 7 дни", cs: "Osobní léky na 7 dní", en: "7-day supply of personal medications" }
    ]
  },
  {
    group: { bg: "🔦 Енергия, Светлина и Документи", cs: "🔦 Energie, světlo a doklady", en: "🔦 Power, Light & Documents" },
    items: [
      { id: "p1", bg: "Power bank 20,000 mAh + кабели", cs: "Powerbanka 20 000 mAh + kabely", en: "20,000 mAh Power bank + cables" },
      { id: "p2", bg: "Челник / фенер + резервни батерии", cs: "Čelovka / svítilna + baterie", en: "Headlamp / flashlight + spare batteries" },
      { id: "p3", bg: "Копия на лични документи + пари в брой (EUR/CZK)", cs: "Kopie dokladů + hotovost (EUR/CZK)", en: "Document copies + cash (EUR/CZK)" }
    ]
  }
];

let currentLang = localStorage.getItem("survival_lang") || "bg";

const defaultIce = {
  name: "Венелин Николаев Колев",
  dob: "1985-06-07",
  blood: "A+",
  allergies: "Няма известни / None",
  meds: "Няма / None",
  c1Name: "Емилия (Съпруга)",
  c1Phone: "+359885363640",
  c2Name: "Спешен център ЕС",
  c2Phone: "112"
};

let iceData = JSON.parse(localStorage.getItem("survival_ice")) || defaultIce;

function renderIce() {
  document.getElementById("prevName").textContent = iceData.name || "—";
  document.getElementById("prevDob").textContent = iceData.dob || "—";
  document.getElementById("prevBlood").textContent = iceData.blood || "?";
  document.getElementById("prevBloodText").textContent = iceData.blood || "?";
  document.getElementById("prevAllergies").textContent = iceData.allergies || "—";
  document.getElementById("prevMeds").textContent = iceData.meds || "—";

  document.getElementById("prevContact1Name").textContent = iceData.c1Name || "—";
  const l1 = document.getElementById("prevContact1Link");
  l1.textContent = iceData.c1Phone || "—";
  l1.href = iceData.c1Phone ? `tel:${iceData.c1Phone.replace(/\s+/g, "")}` : "#";

  document.getElementById("prevContact2Name").textContent = iceData.c2Name || "—";
  const l2 = document.getElementById("prevContact2Link");
  l2.textContent = iceData.c2Phone || "—";
  l2.href = iceData.c2Phone ? `tel:${iceData.c2Phone.replace(/\s+/g, "")}` : "#";

  // Populate inputs
  document.getElementById("inpName").value = iceData.name;
  document.getElementById("inpDob").value = iceData.dob;
  document.getElementById("inpBlood").value = iceData.blood;
  document.getElementById("inpAllergies").value = iceData.allergies;
  document.getElementById("inpMeds").value = iceData.meds;
  document.getElementById("inpC1Name").value = iceData.c1Name;
  document.getElementById("inpC1Phone").value = iceData.c1Phone;
  document.getElementById("inpC2Name").value = iceData.c2Name;
  document.getElementById("inpC2Phone").value = iceData.c2Phone;
}

function generateLockScreenPNG() {
  const canvas = document.getElementById("lockscreenCanvas");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  // Dark background
  ctx.fillStyle = "#090d16";
  ctx.fillRect(0, 0, W, H);

  // Leave top 720px clear for phone lock screen clock & notifications
  const cardTop = 760;
  const cardMargin = 60;
  const cardW = W - cardMargin * 2;
  const cardH = 1280;

  // Red emergency header bar
  ctx.fillStyle = "#b91c1c";
  ctx.beginPath();
  ctx.roundRect(cardMargin, cardTop, cardW, 140, [32, 32, 0, 0]);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 46px sans-serif";
  ctx.fillText("🆘 IN CASE OF EMERGENCY (ICE)", cardMargin + 40, cardTop + 88);

  // Main card body
  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.roundRect(cardMargin, cardTop + 140, cardW, cardH - 140, [0, 0, 32, 32]);
  ctx.fill();

  ctx.strokeStyle = "#ef4444";
  ctx.lineWidth = 6;
  ctx.strokeRect(cardMargin, cardTop, cardW, cardH);

  // Blood type badge
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(W - cardMargin - 220, cardTop + 180, 180, 110, 20);
  ctx.fill();
  ctx.fillStyle = "#b91c1c";
  ctx.font = "900 58px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(iceData.blood || "?", W - cardMargin - 130, cardTop + 255);
  ctx.textAlign = "left";

  // Name & DOB
  let y = cardTop + 230;
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 30px sans-serif";
  ctx.fillText("NAME / ИМЕ:", cardMargin + 45, y);
  y += 55;
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 48px sans-serif";
  ctx.fillText((iceData.name || "").slice(0, 26), cardMargin + 45, y);

  y += 60;
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "36px sans-serif";
  ctx.fillText(`DOB: ${iceData.dob || "—"}   |   BLOOD: ${iceData.blood || "?"}`, cardMargin + 45, y);

  // Allergies
  y += 95;
  ctx.fillStyle = "#fca5a5";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText("⚠️ ALLERGIES / АЛЕРГИИ:", cardMargin + 45, y);
  y += 52;
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 40px sans-serif";
  ctx.fillText((iceData.allergies || "None").slice(0, 36), cardMargin + 45, y);

  // Medications
  y += 95;
  ctx.fillStyle = "#93c5fd";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText("💊 MEDICAL / МЕДИКАМЕНТИ:", cardMargin + 45, y);
  y += 52;
  ctx.fillStyle = "#f8fafc";
  ctx.font = "36px sans-serif";
  ctx.fillText((iceData.meds || "None").slice(0, 38), cardMargin + 45, y);

  // Divider
  y += 70;
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cardMargin + 45, y);
  ctx.lineTo(W - cardMargin - 45, y);
  ctx.stroke();

  // Emergency Contacts
  y += 75;
  ctx.fillStyle = "#6ee7b7";
  ctx.font = "bold 36px sans-serif";
  ctx.fillText("📞 ICE CONTACT 1:", cardMargin + 45, y);
  y += 54;
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 44px sans-serif";
  ctx.fillText(`${iceData.c1Name || ""}: ${iceData.c1Phone || ""}`, cardMargin + 45, y);

  if (iceData.c2Phone) {
    y += 85;
    ctx.fillStyle = "#6ee7b7";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText("📞 ICE CONTACT 2:", cardMargin + 45, y);
    y += 54;
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 44px sans-serif";
    ctx.fillText(`${iceData.c2Name || ""}: ${iceData.c2Phone || ""}`, cardMargin + 45, y);
  }

  const dataUrl = canvas.toDataURL("image/png");
  document.getElementById("lockscreenImg").src = dataUrl;
  document.getElementById("downloadLockscreen").href = dataUrl;
  document.getElementById("lockscreenOutput").classList.remove("hidden");
}

function renderChecklist() {
  const checked = JSON.parse(localStorage.getItem("survival_checked")) || {};
  const container = document.getElementById("checklistContainer");
  container.innerHTML = "";

  let total = 0;
  let done = 0;

  CHECKLIST_DATA.forEach(group => {
    const div = document.createElement("div");
    div.className = "check-group";
    const h4 = document.createElement("h4");
    h4.textContent = group.group[currentLang] || group.group.bg;
    div.appendChild(h4);

    group.items.forEach(item => {
      total++;
      const isDone = !!checked[item.id];
      if (isDone) done++;

      const label = document.createElement("label");
      label.className = "check-item" + (isDone ? " done" : "");

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = isDone;
      cb.addEventListener("change", () => {
        checked[item.id] = cb.checked;
        localStorage.setItem("survival_checked", JSON.stringify(checked));
        renderChecklist();
      });

      const span = document.createElement("span");
      span.textContent = item[currentLang] || item.bg;

      label.appendChild(cb);
      label.appendChild(span);
      div.appendChild(label);
    });

    container.appendChild(div);
  });

  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("kitPercent").textContent = `${pct}%`;
  document.getElementById("kitProgressFill").style.width = `${pct}%`;
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("survival_lang", lang);
  document.querySelectorAll(".lang-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[lang] && I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });
  renderChecklist();
}

// Tabs
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`panel-${btn.dataset.tab}`).classList.add("active");
  });
});

// Language switch
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

// ICE Form toggle & save
document.getElementById("btnToggleEditIce").addEventListener("click", () => {
  document.getElementById("iceForm").classList.toggle("hidden");
});

document.getElementById("iceForm").addEventListener("submit", e => {
  e.preventDefault();
  iceData = {
    name: document.getElementById("inpName").value.trim(),
    dob: document.getElementById("inpDob").value,
    blood: document.getElementById("inpBlood").value,
    allergies: document.getElementById("inpAllergies").value.trim(),
    meds: document.getElementById("inpMeds").value.trim(),
    c1Name: document.getElementById("inpC1Name").value.trim(),
    c1Phone: document.getElementById("inpC1Phone").value.trim(),
    c2Name: document.getElementById("inpC2Name").value.trim(),
    c2Phone: document.getElementById("inpC2Phone").value.trim()
  };
  localStorage.setItem("survival_ice", JSON.stringify(iceData));
  renderIce();
  document.getElementById("iceForm").classList.add("hidden");
  if (!document.getElementById("lockscreenOutput").classList.contains("hidden")) {
    generateLockScreenPNG();
  }
});

document.getElementById("btnGenerateLockscreen").addEventListener("click", generateLockScreenPNG);

// 72h Countdown Timer
let timerInterval = null;
function updateTimerDisplay() {
  const startTs = Number(localStorage.getItem("survival_timer_start"));
  const totalSec = 72 * 3600;
  let remaining = totalSec;
  if (startTs) {
    const elapsed = Math.floor((Date.now() - startTs) / 1000);
    remaining = Math.max(0, totalSec - elapsed);
  }
  const hrs = String(Math.floor(remaining / 3600)).padStart(2, "0");
  const mins = String(Math.floor((remaining % 3600) / 60)).padStart(2, "0");
  const secs = String(remaining % 60).padStart(2, "0");
  document.getElementById("timerDisplay").textContent = `${hrs}:${mins}:${secs}`;
}

document.getElementById("btnStartTimer").addEventListener("click", () => {
  if (!localStorage.getItem("survival_timer_start")) {
    localStorage.setItem("survival_timer_start", String(Date.now()));
  }
  if (!timerInterval) {
    timerInterval = setInterval(updateTimerDisplay, 1000);
  }
  updateTimerDisplay();
});

document.getElementById("btnResetTimer").addEventListener("click", () => {
  localStorage.removeItem("survival_timer_start");
  clearInterval(timerInterval);
  timerInterval = null;
  updateTimerDisplay();
});

if (localStorage.getItem("survival_timer_start")) {
  timerInterval = setInterval(updateTimerDisplay, 1000);
}

// Service Worker registration for 100% offline use
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// Init
renderIce();
applyLanguage(currentLang);
updateTimerDisplay();
