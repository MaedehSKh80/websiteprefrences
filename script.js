// آدرس Web App منتشرشده از Google Apps Script را اینجا قرار بده.
const ENDPOINT =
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
const faDigits = (s) =>
  String(s)
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
const toFa = (s) => String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
let currentStep = 0,
  selectedColors = [];
let pendingSubmission = null;
const steps = [...document.querySelectorAll(".step")];

function buildCategories() {
  $(
  "categories"
  ).innerHTML = `
    <details class="choice-accordion category-accordion">
      <summary class="choice-accordion-head"><span>مشاهده دسته‌بندی‌ها</span><small>برای باز کردن فهرست کلیک کن</small></summary>
      <div class="category-options">
        ${categoriesList.map(c => `<label class="category"><input type="checkbox" value="${c}"><span>${c}</span></label>`).join("")}
      </div>
    </details>`;

  $("categories").addEventListener("change", (e) => {
    if (!e.target.matches('input[type="checkbox"]')) return;
    if ($("categoriesDesignerChoice").checked) { e.target.checked = false; return; }
    const checked = [...$("categories").querySelectorAll('.category-options input:checked')];
    if (checked.length > 4) {
      e.target.checked = false;
      showError("حداکثر چهار دسته‌بندی می‌توانی انتخاب کنی.");
    }
    $("categoryCount").textContent = toFa(
      $("categories").querySelectorAll('.category-options input:checked').length,
    );
  });

  $("categoriesDesignerChoice").addEventListener("change", (e) => {
    const controls = $("categories").querySelectorAll("input[type=checkbox]");
    controls.forEach((input) => {
      input.checked = false;
      input.disabled = e.target.checked;
    });
    $("categoryCount").textContent = e.target.checked ? "انتخاب طراح" : "۰";
    if (e.target.checked) $("categories").querySelector("details")?.removeAttribute("open");
    $("categoryManual").hidden = e.target.checked;
    $("categoryManual").inert = e.target.checked;
    showError("");
  });
}
function buildPalettes() {
  $("paletteGroups").innerHTML = Object.entries(palettes)
    .map(
      ([group, items]) =>
        `<details class="palette-group">
          <summary class="palette-head"><span>${group}</span><small>${items.length} رنگ</small></summary>
          <div class="swatches">${items
            .map((item) => {
              const [name, hex] = item.split("|");
              return `<label class="swatch"><input type="checkbox" data-name="${name}" value="${hex}"><span class="chip" style="background:${hex}"></span><span>${name}<br><b dir="ltr">${hex}</b></span></label>`;
            })
            .join("")}</div>
        </details>`,
    )
    .join("");

  $("paletteGroups").addEventListener("change", (e) => {
    if (!e.target.matches('input[type="checkbox"]')) return;
    if ($("colorsDesignerChoice").checked) { e.target.checked = false; return; }
    const hex = e.target.value;
    if (e.target.checked) {
      if (selectedColors.some(c => c.hex === hex)) { e.target.checked = false; return; }
      if (selectedColors.length >= 2) { e.target.checked = false; showError("حداکثر دو رنگ می‌توانی انتخاب کنی."); return; }
      selectedColors.push({name: e.target.dataset.name, hex});
    } else { selectedColors = selectedColors.filter(c => c.hex !== hex); }
    renderSelected();
    showError("");
  });

  // Keep the color list compact: only one spectrum open at a time.
  $("paletteGroups").querySelectorAll("details").forEach(d => {
    d.open = false;
    d.addEventListener("toggle", () => {
      if (d.open) $("paletteGroups").querySelectorAll("details[open]").forEach(other => { if (other !== d) other.open = false; });
    });
  });

  $("colorsDesignerChoice").addEventListener("change", (e) => {
    const disabled = e.target.checked;
    $("paletteGroups").querySelectorAll("input[type=checkbox]").forEach((input) => {
      input.checked = false;
      input.disabled = disabled;
    });
    $("colorManual").hidden = disabled;
    $("colorManual").inert = disabled;
    $("customHex").value = "";
    $("customHex").disabled = disabled;
    $("addCustomColor").disabled = disabled;
    selectedColors = disabled ? [{ name: "به سلیقه طراح انتخاب شود", hex: "", designerChoice: true }] : [];
    if (disabled) $("paletteGroups").querySelectorAll("details[open]").forEach((d) => d.removeAttribute("open"));
    renderSelected();
    showError("");
  });
}
function renderSelected() {
  $("selectedColors").innerHTML = selectedColors
    .map((c) => c.hex
      ? `<span class="selected-pill"><i class="chip" style="display:inline-block;vertical-align:middle;background:${c.hex}"></i> ${c.name} (${c.hex})</span>`
      : `<span class="selected-pill designer-selected-pill">${c.name}</span>`
    )
    .join("");
}
function showError(msg) {
  $("formError").textContent = msg;
}
function digits(id) {
  $(id).value = faDigits($(id).value).replace(/\D/g, "");
  return $(id).value;
}
function validNationalCode(code) {
  if (!/^\d{10}$/.test(code) || /^(\d)\1{9}$/.test(code)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Number(code[i]) * (10 - i);
  const r = sum % 11;
  return (r < 2 ? r : Number(11 - r)) === Number(code[9]);
}
function validCard(card) {
  if (!/^\d{16}$/.test(card) || /^(\d)\1{15}$/.test(card)) return false;
  let sum = 0;
  for (let i = 0; i < 16; i++) {
    let n = Number(card[i]);
    if (i % 2 === 0) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
  }
  return sum % 10 === 0;
}
function isLeapJalali(jy) {
  return [1, 5, 9, 13, 17, 22, 26, 30].includes(
    ((((jy - 474) % 2820) + 2820) % 2820) % 33,
  );
}
function validBirth() {
  const y = Number(digits("birthYear")),
    m = Number($("birthMonth").value),
    d = Number(digits("birthDay"));
  if (y < 1300 || y > 1500 || m < 1 || m > 12 || d < 1) return false;
  const max = m <= 6 ? 31 : m <= 11 ? 30 : isLeapJalali(y) ? 30 : 29;
  return d <= max;
}
function validateStep() {
  showError("");
  if (currentStep === 0) {
    const mobile = digits("mobile"),
      nid = digits("nationalId"),
      card = digits("cardNumber").replace(/\s/g, "");
    $("cardNumber").value = card;
    if ($("fullName").value.trim().split(/\s+/).length < 2)
      return (showError("نام و نام خانوادگی را کامل وارد کن."), false);
    if ($("city").value.trim().length < 2)
      return (showError("نام شهر را وارد کن."), false);
    if (!/^09\d{9}$/.test(mobile))
      return (showError("شماره موبایل باید ۱۱ رقم و با 09 شروع شود."), false);
    if (!validNationalCode(nid))
      return (showError("کد ملی معتبر نیست."), false);
    if (!validBirth()) return (showError("تاریخ تولد شمسی معتبر نیست."), false);
    if (!validCard(card))
      return (showError("شماره کارت باید ۱۶ رقم معتبر باشد."), false);
    if (!$("cardOwnership").checked)
      return (showError("تأیید مالکیت کارت الزامی است."), false);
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
    $("categories").querySelectorAll(".category-options input:checked").length < 1
  )
    return (showError("حداقل یک دسته‌بندی انتخاب کن یا انتخاب را به طراح بسپار."), false);
  if (currentStep === 3 && selectedColors.length < 1)
    return (showError("حداقل یک رنگ انتخاب کن یا انتخاب را به طراح بسپار."), false);
  return true;
}
function renderReview() {
  const cats = $("categoriesDesignerChoice").checked
    ? ["به سلیقه طراح انتخاب شود"]
    : [...$("categories").querySelectorAll(".category-options input:checked")].map((x) => x.value);
  const colorSummary = $("colorsDesignerChoice").checked
    ? "به سلیقه طراح انتخاب شود"
    : selectedColors.map((c) => c.name + (c.hex ? " " + c.hex : "")).join("، ");
  $("review").innerHTML =
    `<b>نام:</b> ${escapeHtml($("fullName").value)}<br><b>شهر:</b> ${escapeHtml($("city").value)}<br><b>موبایل:</b> ${escapeHtml(digits("mobile"))}<br><b>تاریخ تولد:</b> ${digits("birthYear")}/${$("birthMonth").value}/${digits("birthDay")}<br><b>نام فروشگاه:</b> ${escapeHtml($("storeFa").value)} / ${escapeHtml($("storeEn").value)}<br><b>دسته‌بندی:</b> ${cats.join("، ")}<br><b>رنگ‌ها:</b> ${escapeHtml(colorSummary)}<br><b>شماره کارت:</b> ${escapeHtml(digits("cardNumber"))}`;
}
function escapeHtml(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function updateView() {
  steps.forEach((s, i) => s.classList.toggle("active", i === currentStep));
  $("progressBar").style.width = ((currentStep + 1) / steps.length) * 100 + "%";
  $("stepCaption").textContent =
    `مرحله ${toFa(currentStep + 1)} از ${toFa(steps.length)}`;
  $("backBtn").disabled = currentStep === 0;
  $("nextBtn").hidden = currentStep === steps.length - 1;
  $("submitBtn").hidden = currentStep !== steps.length - 1;
  if (currentStep === steps.length - 1) renderReview();
}
$("nextBtn").addEventListener("click", () => {
  if (validateStep()) {
    currentStep++;
    updateView();
  }
});
$("backBtn").addEventListener("click", () => {
  currentStep = Math.max(0, currentStep - 1);
  updateView();
});
$("storeFa").addEventListener("input", () => {
  const map = {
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
    گ: "g",
    ل: "l",
    م: "m",
    ن: "n",
    و: "v",
    ه: "h",
    ی: "i",
    ئ: "y",
    ء: "a",
  };
  let v = $("storeFa")
    .value.trim()
    .split(/\s+/)
    .map((w) => [...w].map((ch) => map[ch] || "").join(""))
    .join("")
    .replace(/[^a-z]/gi, "");
  if (v && !$("storeEn").dataset.edited)
    $("storeEn").value = v[0].toUpperCase() + v.slice(1);
  $("domainPreview").textContent =
    ($("storeEn").value || "yourstore").toLowerCase() + ".ir";
});
$("storeEn").addEventListener("input", () => {
  $("storeEn").dataset.edited = "1";
  $("domainPreview").textContent =
    ($("storeEn").value || "yourstore").toLowerCase() + ".ir";
});
$("addCustomColor").addEventListener("click", () => {
  if ($("colorsDesignerChoice").checked) return;
  const hex = $("customHex").value.trim().toUpperCase();
  if (!/^#[0-9A-F]{6}$/.test(hex))
    return showError("کد رنگ باید مانند #172B4D باشد.");
  if (selectedColors.length >= 2)
    return showError("حداکثر دو رنگ می‌توانی انتخاب کنی.");
  if (selectedColors.some((c) => c.hex === hex))
    return showError("این رنگ قبلاً انتخاب شده است.");
  selectedColors.push({ name: "رنگ دلخواه", hex });
  renderSelected();
  $("customHex").value = "";
  showError("");
});
function submitThroughFrame(data) {
  const requestId = data.payload.clientToken;
  let completed = false;
  let timerId = null;

  const finish = (result) => {
    if (completed) return;
    completed = true;
    window.removeEventListener("message", onMessage);
    if (timerId) window.clearTimeout(timerId);

    if (!result || !result.ok) {
      showError(
        (result && result.message) || "ثبت انجام نشد. لطفاً دوباره تلاش کن.",
      );
      if (!result || result.retryable !== true) pendingSubmission = null;
      $("submitBtn").disabled = false;
      $("submitBtn").textContent = "ثبت نهایی اطلاعات";
      return;
    }

    pendingSubmission = null;
    $("customerForm").hidden = true;
    $("result").hidden = false;

    if (result.alreadySubmitted) {
      $("result").innerHTML = `<h2>اطلاعات قبلاً ثبت شده است</h2>
         <p>درخواست شما قبلاً با موفقیت دریافت شده و ثبت مجدد انجام نشد.</p>
         <p>شناسه پیگیری:</p><h2 dir="ltr">${escapeHtml(result.orderId || "")}</h2>
         <p>این شناسه را برای پیگیری نزد خود نگه دارید.</p>`;
    } else if (result.duplicate) {
      $("result").innerHTML = `<h2>اطلاعات شما دریافت شد</h2>
         <p>این شماره موبایل یا کد ملی قبلاً در سامانه ثبت شده است.</p>
         <p>درخواست شما در بخش «ثبت تکراری» برای بررسی پشتیبانی ذخیره شد.</p>
         <p>شناسه پیگیری:</p><h2 dir="ltr">${escapeHtml(result.orderId || "")}</h2>
         <p>پشتیبانی برای بررسی سوابق با شما هماهنگ خواهد کرد.</p>`;
    } else {
      $("result").innerHTML = `<h2>ثبت اطلاعات با موفقیت انجام شد</h2>
         <p>اطلاعات شما در سامانه ثبت و برای تیم اجرایی ارسال شد.</p>
         <p>شناسه پیگیری شما:</p><h2 dir="ltr">${escapeHtml(result.orderId || "")}</h2>
         <p>این شناسه را تا پایان فرایند راه‌اندازی فروشگاه نگه دارید.</p>`;
    }
  };

  // Listener must be registered BEFORE submitting the form.
  // Google Apps Script may redirect the iframe internally, so correlate
  // the response with a one-time requestId rather than checking event.source.
  const onMessage = (event) => {
    const message = event.data;
    if (!message || message.type !== "SHOP_FORM_RESULT") return;
    if (message.requestId !== requestId) return;
    finish(message.result);
  };

  window.addEventListener("message", onMessage);

  timerId = window.setTimeout(() => {
    finish({
      ok: false,
      retryable: true,
      message:
        "پاسخی از سرور دریافت نشد. اطلاعات احتمالاً به سرور رسیده است؛ دوباره روی ثبت بزنید تا همان درخواست با همان شناسه پیگیری شود. اگر مشکل ادامه داشت، انتشار Web App و بخش Executions را بررسی کنید.",
    });
  }, 45000);

  const form = document.createElement("form");
  form.method = "POST";
  form.action = ENDPOINT;
  form.target = "submitFrame";
  form.style.display = "none";

  const input = document.createElement("input");
  input.type = "hidden";
  input.name = "payload";
  input.value = JSON.stringify(data);
  form.appendChild(input);

  document.body.appendChild(form);
  form.submit();
  form.remove();
}

$("customerForm").addEventListener("submit", (e) => {
  e.preventDefault();

  if (!validateStep()) return;
  if (!$("finalConfirm").checked) {
    showError("تأیید نهایی را فعال کن.");
    return;
  }

  if (
    !ENDPOINT.startsWith("https://script.google.com/macros/s/") ||
    !ENDPOINT.endsWith("/exec")
  ) {
    showError("آدرس Web App در script.js تنظیم نشده است.");
    return;
  }

  const makeRequestId = () =>
    window.crypto && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;

  const payloadWithoutToken = {
    fullName: $("fullName").value.trim(),
    city: $("city").value.trim(),
    mobile: digits("mobile"),
    nationalId: digits("nationalId"),
    birthYear: digits("birthYear"),
    birthMonth: Number($("birthMonth").value),
    birthDay: digits("birthDay"),
    cardNumber: digits("cardNumber"),
    cardOwnership: $("cardOwnership").checked,
    storeFa: $("storeFa").value.trim(),
    storeEn: $("storeEn").value.trim(),
    categories: $("categoriesDesignerChoice").checked
      ? ["به سلیقه طراح انتخاب شود"]
      : [...$("categories").querySelectorAll("input:checked")].map(x => x.value),
    colors: $("colorsDesignerChoice").checked
      ? [{name: "به سلیقه طراح انتخاب شود", hex: "", designerChoice: true}]
      : selectedColors,
    confirmed: true,
  };

  // If a response timed out, retry the identical payload with the same token.
  // If the user changes any field, issue a fresh token for the changed request.
  const fingerprint = JSON.stringify(payloadWithoutToken);
  if (!pendingSubmission || pendingSubmission.fingerprint !== fingerprint) {
    pendingSubmission = {
      fingerprint,
      payload: { ...payloadWithoutToken, clientToken: makeRequestId() },
    };
  }

  $("submitBtn").disabled = true;
  $("submitBtn").textContent = "در حال ثبت...";
  showError("");

  submitThroughFrame({
    action: "submitCustomer",
    payload: pendingSubmission.payload,
  });
});

buildCategories();
buildPalettes();
for (const id of ["categoriesDesignerChoice", "colorsDesignerChoice"]) {
  if ($(id).checked) $(id).dispatchEvent(new Event("change"));
}
updateView();
