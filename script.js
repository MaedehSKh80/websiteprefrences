/* BehzadEcom customer frontend
 * Customer form + one-time 24h correction + domain consent + tracking redirect.
 * Backend actions and response contract are documented in API-CONTRACT.md.
 */
const API_ENDPOINT =
  "https://script.google.com/macros/s/AKfycby2HRch6_WtVEy0LDVbtwAGKxdGC93vr4Fd4u5X3jLMY1v785giNthpiUmg1XxO_ZOh/exec";

const categoriesList = [
  "گجت خانه و آشپزخانه",
  "گجت ورزش و سلامتی",
  "گجت آرایشی و بهداشتی",
  "گجت انرژی",
  "گجت هوشمند",
  "گجت دیجیتال",
  "گجت فصلی",
  "گجت کودک و نوزاد",
  "ابزار و تجهیزات",
  "لوازم جانبی موبایل",
  "لوازم جانبی خودرو",
  "کمپینگ و سفر",
  "گجت کاربردی",
  "گجت اضطراری",
  "اسباب‌بازی و سرگرمی",
  "گجت پت",
  "گجت دکوراسیون",
  "ماساژور",
  "گجت نوشیدنی",
];

const palettes = {
  قرمز: [
    "قرمز پاستلی|#FFB3B3",
    "قرمز روشن|#FF6B6B",
    "قرمز کلاسیک|#E53935",
    "قرمز گیلاسی|#C21833",
    "قرمز تیره|#B71C1C",
    "زرشکی|#800020",
  ],
  نارنجی: [
    "نارنجی پاستلی|#FFD8B1",
    "هلویی|#FFB899",
    "نارنجی روشن|#FFAA4C",
    "نارنجی کلاسیک|#F28C28",
    "نارنجی تیره|#E65100",
    "نارنجی آجری|#B7410E",
  ],
  "زرد و طلایی": [
    "زرد پاستلی|#FFF4B0",
    "زرد لیمویی|#FFF44F",
    "زرد روشن|#FFE066",
    "زرد کلاسیک|#F4C542",
    "طلایی|#D4AF37",
    "خردلی|#C49A00",
  ],
  سبز: [
    "سبز پاستلی|#D4EDDA",
    "سبز نعنایی|#98FF98",
    "سبز پسته‌ای|#B2D580",
    "سبز روشن|#66BB6A",
    "سبز زیتونی|#808000",
    "سبز کلاسیک|#39865A",
    "سبز زمردی|#008F5D",
    "سبز یشمی|#087F72",
    "سبز جنگلی|#1B5E20",
    "سبز تیره|#123524",
  ],
  فیروزه‌ای: [
    "فیروزه‌ای پاستلی|#C2F0ED",
    "فیروزه‌ای روشن|#7DE2D1",
    "فیروزه‌ای کلاسیک|#40E0D0",
    "فیروزه‌ای متوسط|#20B2AA",
    "سبزآبی|#008080",
    "آبی نفتی|#006D77",
  ],
  آبی: [
    "آبی پاستلی|#D6EAF8",
    "آبی یخی|#B5E2FA",
    "آبی آسمانی|#87CEEB",
    "آبی روشن|#64B5F6",
    "آبی کلاسیک|#2878C8",
    "آبی کاربنی|#0047AB",
    "آبی سلطنتی|#2447A8",
    "آبی تیره|#0D47A1",
    "سرمه‌ای|#172B4D",
    "سرمه‌ای تیره|#0B192C",
  ],
  بنفش: [
    "بنفش پاستلی|#E6D9F2",
    "اسطوخودوسی|#D8BFE8",
    "یاسی|#B9A2D8",
    "بنفش روشن|#AB78D1",
    "بنفش کلاسیک|#8755B5",
    "بنفش سلطنتی|#6A0DAD",
    "بنفش تیره|#4A148C",
    "بادمجانی|#32174D",
  ],
  صورتی: [
    "صورتی پاستلی|#FCE4EC",
    "صورتی ملایم|#F8C8DC",
    "صورتی روشن|#F4A6C1",
    "گلبهی|#F4A896",
    "صورتی کلاسیک|#E98AAE",
    "صورتی پررنگ|#EC407A",
    "سرخابی|#C2185B",
    "صورتی چرک|#B76E79",
  ],
  قهوه‌ای: [
    "قهوه‌ای بسیار روشن|#E0C3A3",
    "قهوه‌ای شنی|#C9A98D",
    "کاراملی|#C68E57",
    "قهوه‌ای عسلی|#B8864B",
    "قهوه‌ای کلاسیک|#795548",
    "قهوه‌ای نسکافه‌ای|#6F4E37",
    "شکلاتی|#4E342E",
    "قهوه‌ای سوخته|#3E2723",
  ],
  "کرم و بژ": [
    "سفید استخوانی|#FFFFF0",
    "شیری|#FFF8E7",
    "کرم روشن|#F5EAD7",
    "کرم کلاسیک|#E9DCC5",
    "بژ روشن|#E5D3B3",
    "بژ کلاسیک|#DCC7A1",
    "خاکی|#C3B091",
    "بژ تیره|#A68A64",
  ],
  "سفید، طوسی و مشکی": [
    "سفید خالص|#FFFFFF",
    "سفید صدفی|#F5F5F5",
    "طوسی بسیار روشن|#E8E8E8",
    "طوسی روشن|#D3D3D3",
    "نقره‌ای|#C0C0C0",
    "طوسی کلاسیک|#929292",
    "طوسی تیره|#707070",
    "دودی|#555555",
    "زغالی|#36454F",
    "مشکی ملایم|#222222",
    "مشکی خالص|#000000",
  ],
  شرابی: [
    "شرابی روشن|#C97B84",
    "شرابی ملایم|#A64D63",
    "شرابی کلاسیک|#722F37",
    "شرابی تیره|#5C1827",
    "شرابی بسیار تیره|#420D1B",
  ],
};

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const isEditMode = params.get("mode") === "edit";
const currentOrderId = params.get("orderId") || params.get("id") || "";
const steps = [...document.querySelectorAll(".step")];
const faDigits = (value) =>
  String(value)
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
const toFa = (value) => String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

let currentStep = 0;
let selectedColors = [];
let domainConsentAccepted = false;
let domainConsentAcceptedAt = "";
let editPolicyAcceptedAt = "";
let finalConfirmationAt = "";
let pendingSubmission = null;
let editRecord = null;
let busy = false;

const EDIT_POLICY_TEXT =
  "با تکمیل و ثبت این فرم، فقط یک مرتبه و حداکثر تا ۲۴ ساعت پس از ثبت اولیه، امکان اصلاح اطلاعات خود را خواهید داشت.";
const DOMAIN_CONSENT_TEXT =
  "در صورتی که دامنه انتخابی شما در دسترس نبود و امکان تهیه آن وجود نداشت، پشتیبان شما مجاز است یک حرف یا عدد به دامنه پیشنهادی شما اضافه کند.";

function showError(message) {
  $("formError").textContent = message || "";
}
function formatJalaliDateTime(value) {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
function makeToken() {
  return (
    window.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`
  );
}
function normalizeInputDigits(id) {
  const el = $(id);
  if (!el) return "";
  el.value = faDigits(el.value).replace(/\D/g, "");
  return el.value;
}
["mobile", "nationalId", "cardNumber", "birthYear", "birthDay"].forEach(
  (id) => {
    $(id)?.addEventListener("input", () => normalizeInputDigits(id));
  },
);

function buildCategories() {
  $("categories").innerHTML = `
    <details class="choice-accordion category-accordion">
      <summary class="choice-accordion-head"><span>مشاهده دسته‌بندی‌ها</span><small>برای باز کردن فهرست کلیک کن</small></summary>
      <div class="category-options">
        ${categoriesList.map((name) => `<label class="category"><input type="checkbox" value="${escapeHtml(name)}"><span>${escapeHtml(name)}</span></label>`).join("")}
      </div>
    </details>`;

  $("categories").addEventListener("change", (event) => {
    if (!event.target.matches('input[type="checkbox"]')) return;
    if ($("categoriesDesignerChoice").checked) {
      event.target.checked = false;
      return;
    }
    const checked = [
      ...$("categories").querySelectorAll(".category-options input:checked"),
    ];
    if (checked.length > 4) {
      event.target.checked = false;
      showError("حداکثر چهار دسته‌بندی می‌توانی انتخاب کنی.");
    } else showError("");
    $("categoryCount").textContent = toFa(
      $("categories").querySelectorAll(".category-options input:checked")
        .length,
    );
  });

  $("categories")
    .querySelectorAll("details")
    .forEach((details) => {
      details.open = false;
    });
  $("categoriesDesignerChoice").addEventListener("change", (event) => {
    const selectedByDesigner = event.target.checked;
    $("categories")
      .querySelectorAll('input[type="checkbox"]')
      .forEach((input) => {
        input.checked = false;
        input.disabled = selectedByDesigner;
      });
    $("categoryManual").hidden = selectedByDesigner;
    $("categoryManual").inert = selectedByDesigner;
    $("categoryCount").textContent = selectedByDesigner ? "انتخاب طراح" : "۰";
    if (selectedByDesigner)
      $("categories").querySelector("details")?.removeAttribute("open");
    showError("");
  });
}

function renderSelectedColors() {
  $("selectedColors").innerHTML = selectedColors
    .map((color) =>
      color.hex
        ? `<span class="selected-pill"><i class="chip" style="display:inline-block;vertical-align:middle;background:${escapeHtml(color.hex)}"></i> ${escapeHtml(color.name)} (${escapeHtml(color.hex)})</span>`
        : `<span class="selected-pill designer-selected-pill">${escapeHtml(color.name)}</span>`,
    )
    .join("");
}

function buildPalettes() {
  $("paletteGroups").innerHTML = Object.entries(palettes)
    .map(
      ([group, items]) => `
    <details class="palette-group">
      <summary class="palette-head"><span>${escapeHtml(group)}</span><small>${toFa(items.length)} رنگ</small></summary>
      <div class="swatches">${items
        .map((item) => {
          const [name, hex] = item.split("|");
          return `<label class="swatch"><input type="checkbox" data-name="${escapeHtml(name)}" value="${hex}"><span class="chip" style="background:${hex}"></span><span>${escapeHtml(name)}<br><b dir="ltr">${hex}</b></span></label>`;
        })
        .join("")}</div>
    </details>`,
    )
    .join("");

  $("paletteGroups").addEventListener("change", (event) => {
    if (!event.target.matches('input[type="checkbox"]')) return;
    if ($("colorsDesignerChoice").checked) {
      event.target.checked = false;
      return;
    }
    const hex = event.target.value;
    if (event.target.checked) {
      if (selectedColors.length >= 2) {
        event.target.checked = false;
        showError("حداکثر دو رنگ می‌توانی انتخاب کنی.");
        return;
      }
      selectedColors.push({ name: event.target.dataset.name, hex });
    } else selectedColors = selectedColors.filter((color) => color.hex !== hex);
    renderSelectedColors();
    showError("");
  });

  // All accordion groups start closed; opening one closes the others.
  $("paletteGroups")
    .querySelectorAll("details")
    .forEach((details) => {
      details.open = false;
      details.addEventListener("toggle", () => {
        if (details.open)
          $("paletteGroups")
            .querySelectorAll("details[open]")
            .forEach((other) => {
              if (other !== details) other.open = false;
            });
      });
    });

  $("colorsDesignerChoice").addEventListener("change", (event) => {
    const selectedByDesigner = event.target.checked;
    $("paletteGroups")
      .querySelectorAll('input[type="checkbox"]')
      .forEach((input) => {
        input.checked = false;
        input.disabled = selectedByDesigner;
      });
    $("colorManual").hidden = selectedByDesigner;
    $("colorManual").inert = selectedByDesigner;
    $("customHex").value = "";
    $("customHex").disabled = selectedByDesigner;
    $("addCustomColor").disabled = selectedByDesigner;
    selectedColors = selectedByDesigner
      ? [{ name: "به سلیقه طراح انتخاب شود", hex: "", designerChoice: true }]
      : [];
    if (selectedByDesigner)
      $("paletteGroups")
        .querySelectorAll("details[open]")
        .forEach((details) => details.removeAttribute("open"));
    renderSelectedColors();
    showError("");
  });
}

function addCustomColor() {
  if ($("colorsDesignerChoice").checked) return;
  const hex = $("customHex").value.trim().toUpperCase();
  if (!/^#[0-9A-F]{6}$/.test(hex))
    return showError("کد رنگ باید مانند #172B4D باشد.");
  if (selectedColors.length >= 2)
    return showError("حداکثر دو رنگ می‌توانی انتخاب کنی.");
  if (selectedColors.some((color) => color.hex === hex))
    return showError("این رنگ قبلاً انتخاب شده است.");
  selectedColors.push({ name: "رنگ دلخواه", hex });
  renderSelectedColors();
  $("customHex").value = "";
  showError("");
}

const transliteration = {
  ا: "a",
  آ: "a",
  ب: "b",
  پ: "p",
  ت: "t",
  ث: "s",
  ج: "j",
  چ: "ch",
  ح: "h",
  خ: "kh",
  د: "d",
  ذ: "z",
  ر: "r",
  ز: "z",
  ژ: "zh",
  س: "s",
  ش: "sh",
  ص: "s",
  ض: "z",
  ط: "t",
  ظ: "z",
  ع: "a",
  غ: "gh",
  ف: "f",
  ق: "gh",
  ک: "k",
  ك: "k",
  گ: "g",
  ل: "l",
  م: "m",
  ن: "n",
  و: "v",
  ه: "h",
  ی: "i",
  ي: "i",
  ئ: "y",
  ء: "a",
};
function updateDomainPreview() {
  $("domainPreview").textContent =
    `${($("storeEn").value.trim() || "yourstore").toLowerCase()}.ir`;
}
$("storeFa").addEventListener("input", () => {
  const generated = [...$("storeFa").value.trim()]
    .map(
      (char) =>
        transliteration[char] ||
        (/[a-z]/i.test(char) ? char.toLowerCase() : ""),
    )
    .join("")
    .replace(/[^a-z0-9]/gi, "")
    .slice(0, 40);
  if (generated && !$("storeEn").dataset.edited)
    $("storeEn").value = generated[0].toUpperCase() + generated.slice(1);
  updateDomainPreview();
});
$("storeEn").addEventListener("input", () => {
  $("storeEn").dataset.edited = "1";
  $("storeEn").value = $("storeEn")
    .value.replace(/[^A-Za-z0-9]/g, "")
    .slice(0, 40);
  updateDomainPreview();
});
$("addCustomColor").addEventListener("click", addCustomColor);

function validNationalCode(code) {
  if (!/^\d{10}$/.test(code) || /^(\d)\1{9}$/.test(code)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Number(code[i]) * (10 - i);
  const remainder = sum % 11;
  return (remainder < 2 ? remainder : 11 - remainder) === Number(code[9]);
}
function validCard(card) {
  if (!/^\d{16}$/.test(card) || /^(\d)\1{15}$/.test(card)) return false;
  let sum = 0;
  for (let i = 0; i < 16; i++) {
    let digit = Number(card[i]);
    if (i % 2 === 0) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}
function isJalaliLeap(year) {
  const breaks = [
    -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097,
    2192, 2262, 2324, 2394, 2456, 3178,
  ];
  let jp = breaks[0],
    jump = 0,
    leapJ = -14;
  for (let i = 1; i < breaks.length; i++) {
    const jm = breaks[i];
    jump = jm - jp;
    if (year < jm) break;
    leapJ += Math.floor(jump / 33) * 8 + Math.floor((jump % 33) / 4);
    jp = jm;
  }
  const n = year - jp;
  leapJ += Math.floor(n / 33) * 8 + Math.floor(((n % 33) + 3) / 4);
  if (jump % 33 === 4 && jump - n === 4) leapJ++;
  return (leapJ + 1) % 4 === 0;
}
function validBirth() {
  const year = Number(normalizeInputDigits("birthYear"));
  const month = Number($("birthMonth").value);
  const day = Number(normalizeInputDigits("birthDay"));
  if (
    !Number.isInteger(year) ||
    year < 1300 ||
    year > 1500 ||
    month < 1 ||
    month > 12 ||
    day < 1
  )
    return false;
  const maxDay =
    month <= 6 ? 31 : month <= 11 ? 30 : isJalaliLeap(year) ? 30 : 29;
  return day <= maxDay;
}

function selectedCategories() {
  if ($("categoriesDesignerChoice").checked)
    return ["به سلیقه طراح انتخاب شود"];
  return [
    ...$("categories").querySelectorAll(".category-options input:checked"),
  ].map((input) => input.value);
}
function validateStep() {
  showError("");
  if (currentStep === 0) {
    if (!isEditMode && !$("editPolicyAccepted").checked)
      return (
        showError("برای ادامه، شرایط مهلت اصلاح اطلاعات را تأیید کن."),
        false
      );
    if ($("fullName").value.trim().split(/\s+/).filter(Boolean).length < 2)
      return (showError("نام و نام خانوادگی را کامل وارد کن."), false);
    if ($("city").value.trim().length < 2)
      return (showError("نام شهر را وارد کن."), false);
    if (!/^09\d{9}$/.test(normalizeInputDigits("mobile")))
      return (showError("شماره موبایل باید ۱۱ رقم و با 09 شروع شود."), false);
    if (!validNationalCode(normalizeInputDigits("nationalId")))
      return (showError("کد ملی معتبر نیست."), false);
    if (!validBirth()) return (showError("تاریخ تولد شمسی معتبر نیست."), false);
    const card = normalizeInputDigits("cardNumber");
    if (!isEditMode || card) {
      if (!validCard(card))
        return (showError("شماره کارت باید ۱۶ رقم معتبر باشد."), false);
      if (!$("cardOwnership").checked)
        return (showError("تأیید مالکیت کارت الزامی است."), false);
    }
  }
  if (currentStep === 1) {
    if ($("storeFa").value.trim().length < 2)
      return (showError("نام فارسی فروشگاه را وارد کن."), false);
    if (!/^[A-Za-z][A-Za-z0-9]{1,39}$/.test($("storeEn").value.trim()))
      return (
        showError(
          "نام انگلیسی باید با حرف شروع شود و فقط شامل حروف انگلیسی و عدد باشد.",
        ),
        false
      );
  }
  if (
    currentStep === 2 &&
    !$("categoriesDesignerChoice").checked &&
    selectedCategories().length < 1
  )
    return (
      showError("حداقل یک دسته‌بندی انتخاب کن یا انتخاب را به طراح بسپار."),
      false
    );
  if (
    currentStep === 3 &&
    !$("colorsDesignerChoice").checked &&
    selectedColors.length < 1
  )
    return (
      showError("حداقل یک رنگ انتخاب کن یا انتخاب را به طراح بسپار."),
      false
    );
  return true;
}

function renderReview() {
  const categories = selectedCategories().join("، ");
  const colorText = $("colorsDesignerChoice").checked
    ? "به سلیقه طراح انتخاب شود"
    : selectedColors
        .map((color) => `${color.name}${color.hex ? ` ${color.hex}` : ""}`)
        .join("، ");
  const cardText =
    isEditMode && !$("cardNumber").value.trim()
      ? "شماره کارت قبلی حفظ می‌شود"
      : normalizeInputDigits("cardNumber");
  $("review").innerHTML = `
    <b>نام:</b> ${escapeHtml($("fullName").value)}<br>
    <b>شهر:</b> ${escapeHtml($("city").value)}<br>
    <b>موبایل:</b> ${escapeHtml(normalizeInputDigits("mobile"))}<br>
    <b>تاریخ تولد:</b> ${escapeHtml(normalizeInputDigits("birthYear"))}/${escapeHtml($("birthMonth").value)}/${escapeHtml(normalizeInputDigits("birthDay"))}<br>
    <b>نام فروشگاه:</b> ${escapeHtml($("storeFa").value)} / ${escapeHtml($("storeEn").value)}<br>
    <b>دامنه پیشنهادی:</b> ${escapeHtml($("storeEn").value.toLowerCase())}.ir<br>
    <b>دسته‌بندی:</b> ${escapeHtml(categories)}<br>
    <b>رنگ‌ها:</b> ${escapeHtml(colorText)}<br>
    <b>شماره کارت:</b> ${escapeHtml(cardText)}<br>
    <b>مجوز تغییر احتمالی دامنه:</b> ${domainConsentAccepted ? "تأیید شده" : "تأیید نشده"}`;
}

function updateView() {
  steps.forEach((section, index) =>
    section.classList.toggle("active", index === currentStep),
  );
  $("progressBar").style.width = `${((currentStep + 1) / steps.length) * 100}%`;
  $("stepCaption").textContent =
    `مرحله ${toFa(currentStep + 1)} از ${toFa(steps.length)}`;
  $("backBtn").disabled = currentStep === 0 || busy;
  $("nextBtn").hidden = currentStep === steps.length - 1;
  $("submitBtn").hidden = currentStep !== steps.length - 1;
  if (currentStep === steps.length - 1) renderReview();
}

function showDialog(dialog) {
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "open");
}
function closeDialog(dialog) {
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}
function showEditBlocked(message) {
  $("editBlockedMessage").textContent =
    message ||
    "مهلت ۲۴ ساعته به پایان رسیده یا از فرصت یک‌باره اصلاح استفاده کرده‌اید.";
  showDialog($("editBlockedDialog"));
}
$("domainConsentAccept").addEventListener("click", () => {
  domainConsentAccepted = true;
  domainConsentAcceptedAt = new Date().toISOString();
  $("domainConsentStatus").hidden = false;
  closeDialog($("domainConsentDialog"));
  if (window._continueAfterDomainConsent) {
    window._continueAfterDomainConsent = false;
    currentStep++;
    updateView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});
$("domainConsentCancel").addEventListener("click", () => {
  window._continueAfterDomainConsent = false;
  closeDialog($("domainConsentDialog"));
});
$("editBlockedClose").addEventListener("click", () =>
  closeDialog($("editBlockedDialog")),
);

$("nextBtn").addEventListener("click", () => {
  if (busy || !validateStep()) return;
  if (currentStep === 1 && !domainConsentAccepted) {
    window._continueAfterDomainConsent = true;
    showDialog($("domainConsentDialog"));
    return;
  }
  if (currentStep < steps.length - 1) {
    currentStep++;
    updateView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});
$("backBtn").addEventListener("click", () => {
  if (busy) return;
  currentStep = Math.max(0, currentStep - 1);
  updateView();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
$("customerForm").addEventListener("submit", (event) => event.preventDefault());

function jsonp(action, query = {}, timeout = 15000) {
  return new Promise((resolve, reject) => {
    const callbackName = `__behzadJsonp_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement("script");
    const url = new URL(API_ENDPOINT);
    url.searchParams.set("action", action);
    url.searchParams.set("callback", callbackName);
    Object.entries(query).forEach(([key, value]) =>
      url.searchParams.set(key, String(value)),
    );
    const timer = setTimeout(
      () =>
        finish(
          new Error("پاسخی از سامانه دریافت نشد. اتصال API را بررسی کنید."),
        ),
      timeout,
    );
    function finish(error, data) {
      clearTimeout(timer);
      delete window[callbackName];
      script.remove();
      if (error) reject(error);
      else resolve(data);
    }
    window[callbackName] = (data) => finish(null, data);
    script.onerror = () =>
      finish(
        new Error(
          "ارتباط با سامانه برقرار نشد. آدرس API یا دسترسی آن را بررسی کنید.",
        ),
      );
    script.src = url.toString();
    document.head.appendChild(script);
  });
}

function postThroughFrame(action, payload) {
  return new Promise((resolve, reject) => {
    const requestId = payload.clientToken || makeToken();
    let completed = false;
    const frame = $("submitFrame");
    const form = document.createElement("form");
    form.method = "POST";
    form.action = API_ENDPOINT;
    form.target = "submitFrame";
    form.style.display = "none";
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = "payload";
    input.value = JSON.stringify({
      action,
      payload: { ...payload, clientToken: requestId },
    });
    form.appendChild(input);

    const cleanup = () => {
      window.removeEventListener("message", onMessage);
      clearTimeout(timer);
      form.remove();
    };
    const finish = (error, result) => {
      if (completed) return;
      completed = true;
      cleanup();
      if (error) reject(error);
      else resolve(result);
    };
    const onMessage = (event) => {
      const message = event.data;
      if (
        !message ||
        !["SHOP_FORM_RESULT", "BEHZADECOM_API_RESULT"].includes(message.type)
      )
        return;
      if (message.requestId !== requestId) return;
      finish(null, message.result);
    };
    window.addEventListener("message", onMessage);
    const timer = setTimeout(
      () =>
        finish(
          new Error(
            "پس از ۴۵ ثانیه پاسخی از سرور نرسید. اطلاعات را دوباره ارسال نکنید؛ ابتدا وضعیت سفارش را با شناسه بررسی کنید.",
          ),
        ),
      45000,
    );
    document.body.appendChild(form);
    form.submit();
    form.remove();
  });
}

function createPayload() {
  const card = normalizeInputDigits("cardNumber");
  const payload = {
    fullName: $("fullName").value.trim(),
    city: $("city").value.trim(),
    mobile: normalizeInputDigits("mobile"),
    nationalId: normalizeInputDigits("nationalId"),
    birthYear: normalizeInputDigits("birthYear"),
    birthMonth: Number($("birthMonth").value),
    birthDay: normalizeInputDigits("birthDay"),
    cardNumber: card,
    cardOwnership: $("cardOwnership").checked,
    keepExistingCard: isEditMode && !card,
    storeFa: $("storeFa").value.trim(),
    storeEn: $("storeEn").value.trim(),
    categories: selectedCategories(),
    colors: $("colorsDesignerChoice").checked
      ? [{ name: "به سلیقه طراح انتخاب شود", hex: "", designerChoice: true }]
      : selectedColors,
    confirmed: $("finalConfirm").checked,
    finalConfirmationAt: finalConfirmationAt || new Date().toISOString(),
    editPolicyAccepted: isEditMode ? true : $("editPolicyAccepted").checked,
    editPolicyAcceptedAt: editPolicyAcceptedAt,
    editPolicyText: EDIT_POLICY_TEXT,
    editPolicyVersion: "2026-12-14",
    domainModificationConsent: domainConsentAccepted,
    domainModificationConsentAt: domainConsentAcceptedAt,
    domainModificationConsentText: DOMAIN_CONSENT_TEXT,
  };
  if (isEditMode) payload.orderId = currentOrderId;
  return payload;
}

function redirectToTracking(orderId, mode) {
  const target = new URL("tracking.html", location.href);
  target.searchParams.set("orderId", orderId);
  target.searchParams.set("from", mode);
  location.assign(target.toString());
}

async function submitCustomerForm() {
  if (busy || !validateStep()) return;
  if (!$("finalConfirm").checked)
    return showError("تأیید نهایی اطلاعات الزامی است.");
  if (!domainConsentAccepted)
    return showError("ابتدا مجوز تغییر احتمالی دامنه را تأیید کن.");
  if (!isEditMode && !$("editPolicyAccepted").checked)
    return showError("پذیرش شرایط اصلاح اطلاعات الزامی است.");

  const payloadWithoutToken = createPayload();
  const fingerprint = JSON.stringify(payloadWithoutToken);
  if (!pendingSubmission || pendingSubmission.fingerprint !== fingerprint) {
    pendingSubmission = {
      fingerprint,
      payload: { ...payloadWithoutToken, clientToken: makeToken() },
    };
  }

  busy = true;
  $("submitBtn").disabled = true;
  $("backBtn").disabled = true;
  $("submitBtn").textContent = isEditMode
    ? "در حال ثبت اصلاحات..."
    : "در حال ثبت...";
  showError("");
  try {
    const response = await postThroughFrame(
      isEditMode ? "editCustomer" : "submitCustomer",
      pendingSubmission.payload,
    );
    if (!response || response.ok !== true) {
      const errorCode = response?.code || "";
      if (
        isEditMode &&
        [
          "EDIT_WINDOW_EXPIRED",
          "EDIT_ALREADY_USED",
          "EDIT_NOT_ALLOWED",
        ].includes(errorCode)
      ) {
        pendingSubmission = null;
        showEditBlocked(response.message);
      } else {
        throw new Error(
          response?.message || "ثبت اطلاعات انجام نشد. دوباره تلاش کن.",
        );
      }
      return;
    }
    pendingSubmission = null;
    const returnedId = response.orderId || currentOrderId;
    if (!returnedId)
      throw new Error(
        "ثبت انجام شد، اما شناسه سفارش از سرور دریافت نشد. با پشتیبانی تماس بگیر.",
      );
    $("customerForm").hidden = true;
    $("result").hidden = false;
    $("result").innerHTML = `
      <div class="success-mark" aria-hidden="true">✓</div>
      <h2>${isEditMode ? "اصلاحات با موفقیت ثبت شد" : "اطلاعات با موفقیت ثبت شد"}</h2>
      <p>شناسه سفارش شما:</p>
      <strong class="result-order-id" dir="ltr">${escapeHtml(returnedId)}</strong>
      <p>برای پیگیری مراحل، همین حالا وارد صفحه پیگیری سفارش می‌شوید.</p>
      <p class="tracking-reminder">صفحه پیگیری را نبندید و شناسه سفارش را نزد خود نگه دارید.</p>
      <button type="button" id="openTrackingNow">ورود به صفحه پیگیری</button>`;
    $("openTrackingNow").addEventListener("click", () =>
      redirectToTracking(returnedId, isEditMode ? "edited" : "submitted"),
    );
    setTimeout(
      () => redirectToTracking(returnedId, isEditMode ? "edited" : "submitted"),
      1800,
    );
  } catch (error) {
    showError(error.message || "خطای نامشخص هنگام ثبت اطلاعات.");
    $("submitBtn").disabled = false;
    $("backBtn").disabled = false;
    $("submitBtn").textContent = isEditMode
      ? "ثبت اصلاحات"
      : "ثبت نهایی اطلاعات";
  } finally {
    busy = false;
  }
}
$("submitBtn").addEventListener("click", submitCustomerForm);

function normalizeEditRecord(data) {
  const record = data.order || data.customer || data.data || data;
  const birth = String(record.birth || record.birthDate || "").split(/[\/\-]/);
  return {
    ...record,
    orderId: record.orderId || record.id || currentOrderId,
    birthYear: record.birthYear || birth[0] || "",
    birthMonth: record.birthMonth || birth[1] || "",
    birthDay: record.birthDay || birth[2] || "",
    categories: Array.isArray(record.categories)
      ? record.categories
      : String(record.categories || "")
          .split(/[،,]/)
          .map((x) => x.trim())
          .filter(Boolean),
    colors: Array.isArray(record.colors)
      ? record.colors
      : [record.color1, record.color2]
          .filter(Boolean)
          .map((hex) => ({ name: "رنگ انتخاب‌شده", hex })),
  };
}
function fillEditForm(raw) {
  const record = normalizeEditRecord(raw);
  editRecord = record;
  const fields = {
    fullName: record.fullName || record.name,
    city: record.city,
    mobile: record.mobile,
    nationalId: record.nationalId,
    birthYear: record.birthYear,
    birthMonth: record.birthMonth,
    birthDay: record.birthDay,
    storeFa: record.storeFa,
    storeEn: record.storeEn,
  };
  Object.entries(fields).forEach(([id, value]) => {
    if (value !== undefined && $(id)) $(id).value = value;
  });
  $("cardNumber").value = "";
  $("cardNumber").placeholder = "برای حفظ شماره کارت قبلی خالی بگذارید";
  $("cardOwnership").checked = false;
  $("cardOwnership").addEventListener("change", () => {}, { once: true });
  $("editPolicyNotice").hidden = true;
  $("editModeNotice").hidden = false;
  const deadlineLabel =
    record.editDeadlineJalali ||
    formatJalaliDateTime(record.editDeadline) ||
    "۲۴ ساعت پس از ثبت اولیه";
  $("editModeNotice").querySelector("p").textContent =
    `این تنها فرصت اصلاح اطلاعات شماست. مهلت اصلاح تا ${deadlineLabel} اعتبار دارد.`;
  $("domainConsentStatus").hidden = false;
  domainConsentAccepted =
    record.domainModificationConsent === true ||
    record.domainConsentAccepted === true;
  domainConsentAcceptedAt = record.domainModificationConsentAt || "";
  if (!domainConsentAccepted) $("domainConsentStatus").hidden = true;
  $("editPolicyAccepted").checked = true;
  editPolicyAcceptedAt = record.editPolicyAcceptedAt || "";
  finalConfirmationAt = "";

  const categories = record.categories;
  const designerCategories = categories.some((value) =>
    String(value).includes("به سلیقه طراح"),
  );
  if (designerCategories) $("categoriesDesignerChoice").checked = true;
  else {
    $("categories")
      .querySelectorAll(".category-options input")
      .forEach((input) => {
        input.checked = categories.includes(input.value);
      });
    $("categoryCount").textContent = toFa(categories.length);
  }
  $("categoriesDesignerChoice").dispatchEvent(new Event("change"));
  if (!designerCategories) {
    $("categories")
      .querySelectorAll(".category-options input")
      .forEach((input) => {
        input.checked = categories.includes(input.value);
      });
    $("categoryCount").textContent = toFa(categories.length);
  }

  const colors = record.colors || [];
  const designerColors = colors.some(
    (color) =>
      typeof color === "object" &&
      (color.designerChoice ||
        String(color.name || "").includes("به سلیقه طراح")),
  );
  if (designerColors) $("colorsDesignerChoice").checked = true;
  $("colorsDesignerChoice").dispatchEvent(new Event("change"));
  if (!designerColors) {
    selectedColors = colors
      .map((color) =>
        typeof color === "string"
          ? { name: "رنگ انتخاب‌شده", hex: color }
          : color,
      )
      .filter((color) => color.hex);
    $("paletteGroups")
      .querySelectorAll('input[type="checkbox"]')
      .forEach((input) => {
        input.checked = selectedColors.some(
          (color) => color.hex.toUpperCase() === input.value.toUpperCase(),
        );
      });
    renderSelectedColors();
  }
  updateDomainPreview();
}

async function loadEditMode() {
  if (!currentOrderId) {
    showError("شناسه سفارش برای اصلاح اطلاعات دریافت نشد.");
    return;
  }
  busy = true;
  $("submitBtn").disabled = true;
  $("submitBtn").textContent = "در حال دریافت اطلاعات سفارش...";
  try {
    const result = await jsonp("getCustomerForEdit", {
      orderId: currentOrderId,
    });
    if (!result || result.ok !== true) {
      if (
        [
          "EDIT_WINDOW_EXPIRED",
          "EDIT_ALREADY_USED",
          "EDIT_NOT_ALLOWED",
        ].includes(result?.code)
      )
        showEditBlocked(result.message);
      else showError(result?.message || "اطلاعات سفارش برای اصلاح دریافت نشد.");
      $("customerForm").hidden = true;
      return;
    }
    const record = normalizeEditRecord(result);
    const canEdit = result.canEdit === true || record.canEdit === true;
    const editCount = Number(result.editCount ?? record.editCount ?? 0);
    if (!canEdit || editCount >= 1) {
      $("customerForm").hidden = true;
      showEditBlocked(result.message);
      return;
    }
    fillEditForm(result);
    $("submitBtn").disabled = false;
    $("submitBtn").textContent = "ثبت اصلاحات";
  } catch (error) {
    showError(
      error.message || "ارتباط با سامانه برای دریافت اطلاعات برقرار نشد.",
    );
  } finally {
    busy = false;
  }
}

function initialize() {
  buildCategories();
  buildPalettes();
  updateView();
  updateDomainPreview();
  if (isEditMode) {
    $("editPolicyNotice").hidden = true;
    $("editModeNotice").hidden = false;
    loadEditMode();
  } else {
    editPolicyAcceptedAt = "";
    $("editPolicyAccepted").addEventListener("change", (event) => {
      editPolicyAcceptedAt = event.target.checked
        ? new Date().toISOString()
        : "";
    });
    $("finalConfirm").addEventListener("change", (event) => {
      finalConfirmationAt = event.target.checked
        ? new Date().toISOString()
        : "";
    });
  }
}
initialize();
