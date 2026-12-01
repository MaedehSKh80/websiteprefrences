function person(s, max) {
  return (
    typeof s === "string" &&
    s.trim().length >= 2 &&
    s.length <= max &&
    /^[\p{Script=Arabic}\p{L}\p{M}\s\u200c'-]+$/u.test(s) &&
    /\p{Script=Arabic}/u.test(s)
  );
}
function bank(s) {
  return (
    /^\d{16}$/.test(s) &&
    !/^(\d)\1{15}$/.test(s) &&
    [...s].reduce((a, c, i) => {
      let n = +c * (i % 2 === 0 ? 2 : 1);
      return a + (n > 9 ? n - 9 : n);
    }, 0) %
      10 ===
      0
  );
}
function persianParts(d) {
  const p = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(d);
  return ["year", "month", "day"].map((k) => p.find((x) => x.type === k).value);
}
function birth(y, m, d) {
  y = +y;
  m = +m;
  d = +d;
  if (
    !Number.isInteger(y) ||
    !Number.isInteger(m) ||
    !Number.isInteger(d) ||
    y < 1300 ||
    m < 1 ||
    m > 12 ||
    d < 1
  )
    return false;
  const max = m <= 6 ? 31 : m <= 11 ? 30 : isLeapJalali(y) ? 30 : 29;
  if (d > max) return false;
  const now = persianParts(new Date()).map(Number);
  return (
    y < now[0] ||
    (y === now[0] && (m < now[1] || (m === now[1] && d <= now[2])))
  );
}
function isLeapJalali(y) {
  const breaks = [
    -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097,
    2192, 2262, 2324, 2394, 2456, 3178,
  ];
  let jp = breaks[0],
    jump,
    leapJ = -14;
  if (y < jp || y >= breaks[breaks.length - 1]) return false;
  for (let i = 1; i < breaks.length; i++) {
    const jm = breaks[i];
    jump = jm - jp;
    if (y < jm) break;
    leapJ += Math.floor(jump / 33) * 8 + Math.floor((jump % 33) / 4);
    jp = jm;
  }
  let n = y - jp;
  leapJ += Math.floor(n / 33) * 8 + Math.floor(((n % 33) + 3) / 4);
  if (jump % 33 === 4 && jump - n === 4) leapJ++;
  const greg = y + 621;
  const march =
    20 +
    leapJ -
    (Math.floor(greg / 4) -
      Math.floor(((Math.floor(greg / 100) + 1) * 3) / 4) -
      150);
  let leap =
    ((greg + 1) % 4 === 0 && (greg + 1) % 100 !== 0) || (greg + 1) % 400 === 0;
  let nDays = leap ? 366 : 365;
  let ord = (m, d) =>
    m <= 6 ? (m - 1) * 31 + d - 1 : 186 + (m - 7) * 30 + d - 1;
  return ord(12, 30) - ord(1, 1) + 1 === (isLeapJalali._dummy || 0)
    ? false
    : (function () {
        const next = jalaliToJdn(y + 1, 1, 1) - jalaliToJdn(y, 1, 1);
        return next === 366;
      })();
}
function jalaliToJdn(jy, jm, jd) {
  const epbase = jy - (jy >= 0 ? 474 : 473),
    epyear = 474 + (((epbase % 2820) + 2820) % 2820);
  return (
    jd +
    (jm <= 7 ? (jm - 1) * 31 : (jm - 1) * 30 + 6) +
    Math.floor((epyear * 682 - 110) / 2816) +
    (epyear - 1) * 365 +
    Math.floor(epbase / 2820) * 1029983 +
    1948320 -
    1
  );
}

const ENDPOINT = "PASTE_WEB_APP_EXEC_URL";

const $ = (id) => document.getElementById(id),
  cats = [
    "گجت خانه و آشپزخانه",
    "گجت ورزش و سلامتی",
    "گجت آرایشی و بهداشتی",
    "گجت انرژی",
    "گجت هوشمند",
    "گجت دیجیتال",
    "گجت فصلی",
    "اکسسوری و زیورآلات",
    "گجت کودک و نوزاد",
    "ابزار و تجهیزات",
    "لوازم جانبی موبایل",
    "لوازم جانبی خودرو",
    "کمپینگ و سفر",
    "گجت کاربردی",
    "گجت اضطراری",
    "اسباب بازی و سرگرمی",
    "گجت پت",
    "گجت دکوراسیون",
    "ماساژور",
    "گجت نوشیدنی",
  ];
const palettes = {
  قرمز: "پاستلی:FFB3B3,روشن:FF6B6B,کلاسیک:E53935,گیلاسی:C21833,تیره:B71C1C,زرشکی:800020",
  نارنجی:
    "پاستلی:FFD8B1,هلویی:FFB899,روشن:FFAA4C,کلاسیک:F28C28,تیره:E65100,آجری:B7410E",
  "زرد و طلایی":
    "پاستلی:FFF4B0,لیمویی:FFF44F,روشن:FFE066,کلاسیک:F4C542,طلایی:D4AF37,خردلی:C49A00",
  سبز: "پاستلی:D4EDDA,نعنایی:98FF98,پسته‌ای:B2D580,روشن:66BB6A,زیتونی:808000,کلاسیک:39865A,زمردی:008F5D,یشمی:087F72,جنگلی:1B5E20,تیره:123524",
  فیروزه‌ای:
    "پاستلی:C2F0ED,روشن:7DE2D1,کلاسیک:40E0D0,متوسط:20B2AA,سبزآبی:008080,نفتی:006D77",
  آبی: "پاستلی:D6EAF8,یخی:B5E2FA,آسمانی:87CEEB,روشن:64B5F6,کلاسیک:2878C8,کاربنی:0047AB,سلطنتی:2447A8,تیره:0D47A1,سرمه‌ای:172B4D,سرمه‌ای تیره:0B192C",
  بنفش: "پاستلی:E6D9F2,اسطوخودوسی:D8BFE8,یاسی:B9A2D8,روشن:AB78D1,کلاسیک:8755B5,سلطنتی:6A0DAD,تیره:4A148C,بادمجانی:32174D",
  صورتی:
    "پاستلی:FCE4EC,ملایم:F8C8DC,روشن:F4A6C1,گلبهی:F4A896,کلاسیک:E98AAE,پررنگ:EC407A,سرخابی:C2185B,چرک:B76E79",
  قهوه‌ای:
    "بسیار روشن:E0C3A3,شنی:C9A98D,کاراملی:C68E57,عسلی:B8864B,کلاسیک:795548,نسکافه‌ای:6F4E37,شکلاتی:4E342E,سوخته:3E2723",
  "کرم و بژ":
    "استخوانی:FFFFF0,شیری:FFF8E7,کرم روشن:F5EAD7,کلاسیک:E9DCC5,بژ روشن:E5D3B3,بژ کلاسیک:DCC7A1,خاکی:C3B091,بژ تیره:A68A64",
  خنثی: "سفید:FFFFFF,صدفی:F5F5F5,طوسی بسیار روشن:E8E8E8,طوسی روشن:D3D3D3,نقره‌ای:C0C0C0,طوسی کلاسیک:929292,طوسی تیره:707070,دودی:555555,زغالی:36454F,مشکی ملایم:222222,مشکی:000000",
  شرابی: "روشن:C97B84,ملایم:A64D63,کلاسیک:722F37,تیره:5C1827,بسیار تیره:420D1B",
};
let step = 0,
  selected = [],
  colors = [],
  busy = false,
  edited = false;
const token =
  globalThis.crypto?.randomUUID?.() ||
  Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
const panels = [...$("form").querySelectorAll("section")];
const norm = (s) =>
  s
    .replace(/[۰-۹]/g, (c) => "۰۱۲۳۴۵۶۷۸۹".indexOf(c))
    .replace(/[٠-٩]/g, (c) => "٠١٢٣٤٥٦٧٨٩".indexOf(c));
const err = (s) => ($("error").textContent = s);
for (const id of ["mobile", "nid", "card", "birthYear", "birthDay"])
  $(id).addEventListener(
    "input",
    (e) => (e.target.value = norm(e.target.value).replace(/\D/g, "")),
  );
function choice(parent, title, checked, change, code) {
  const l = document.createElement("label");
  l.className = "choice";
  const c = document.createElement("input");
  c.type = "checkbox";
  c.checked = checked;
  c.onchange = () => change(c);
  l.append(c);
  if (code) {
    const s = document.createElement("span");
    s.className = "swatch";
    s.style.background = code;
    l.append(s);
  }
  const t = document.createElement("span");
  t.textContent = title;
  l.append(t);
  parent.append(l);
}
cats.forEach((x) =>
  choice($("cats"), x, false, (c) => {
    if (c.checked && selected.length === 4) {
      c.checked = false;
      err("حداکثر ۴ دسته");
      return;
    }
    selected = c.checked ? [...selected, x] : selected.filter((y) => y !== x);
    $("catCount").textContent = selected.length + " از ۴";
    err("");
  }),
);
Object.keys(palettes).forEach((x) => {
  const o = document.createElement("option");
  o.textContent = x;
  $("palette").append(o);
});
function renderColors() {
  $("colors").replaceChildren();
  const p = $("palette").value;
  palettes[p].split(",").forEach((x) => {
    const [n, c] = x.split(":");
    const code = "#" + c;
    choice(
      $("colors"),
      p + " " + n + " " + code,
      colors.includes(code),
      (el) => toggle(code, el.checked),
      code,
    );
  });
  $("chosen").replaceChildren();
  colors.forEach((c, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "secondary";
    b.style.margin = "4px";
    b.textContent = (i ? "دوم: " : "اصلی: ") + c + " ×";
    b.onclick = () => toggle(c, false);
    $("chosen").append(b);
  });
}
function toggle(c, on) {
  if (on && !colors.includes(c)) {
    if (colors.length === 2) {
      err("حداکثر ۲ رنگ");
      renderColors();
      return;
    }
    colors.push(c);
  } else if (!on) colors = colors.filter((x) => x !== c);
  err("");
  renderColors();
}
$("palette").onchange = renderColors;
$("addColor").onclick = () => toggle($("custom").value.toUpperCase(), true);
renderColors();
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
  ك: "k",
  گ: "g",
  ل: "l",
  م: "m",
  ن: "n",
  و: "v",
  ه: "h",
  ی: "i",
  ي: "i",
};
function domain() {
  $("domain").textContent = $("en").value
    ? $("en").value.toLowerCase() + ".ir"
    : "—";
}
$("fa").oninput = () => {
  if (!edited)
    $("en").value = [...$("fa").value]
      .map((c) => map[c] || (/[a-z]/i.test(c) ? c.toLowerCase() : ""))
      .join("")
      .slice(0, 40);
  domain();
};
$("en").oninput = () => {
  edited = !!$("en").value;
  domain();
};
$("year").oninput = (e) => {
  e.target.value = norm(e.target.value).replace(/[^0-9/]/g, "");
};
function payload() {
  let p = {};
  [
    "name",
    "birthYear",
    "birthMonth",
    "birthDay",
    "city",
    "mobile",
    "nid",
    "card",
    "fa",
    "en",
    "trap",
  ].forEach((k) => (p[k] = $(k).value.trim()));
  p.birth =
    p.birthYear +
    "/" +
    String(p.birthMonth).padStart(2, "0") +
    "/" +
    String(p.birthDay).padStart(2, "0");
  return {
    ...p,
    cats: selected,
    colors,
    agree: $("agree").checked,
    owner: $("owner").checked,
    token,
  };
}
function national(s) {
  if (!/^\d{10}$/.test(s) || /^(\d)\1{9}$/.test(s)) return false;
  let r =
    [...s.slice(0, 9)].reduce((a, c, i) => a + Number(c) * (10 - i), 0) % 11;
  return +s[9] === (r < 2 ? r : 11 - r);
}
function validate() {
  const p = payload();
  if (step === 0) {
    if (!person(p.name, 100) || !person(p.city, 80))
      return "نام کامل و شهر را وارد کنید.";
    if (!birth(p.birthYear, p.birthMonth, p.birthDay))
      return "تاریخ تولد شمسی معتبر وارد کنید.";
    if (!/^09\d{9}$/.test(p.mobile))
      return "شماره موبایل باید ۱۱ رقم و با 09 شروع شود.";
    if (!national(p.nid)) return "کد ملی معتبر نیست.";
    if (!bank(p.card)) return "شماره کارت ۱۶ رقمی معتبر وارد کنید.";
    if (!p.owner) return "تأیید مالکیت و رضایت درج کارت الزامی است.";
  }
  if (step === 1 && (!person(p.fa, 80) || !/^[a-z]{2,40}$/i.test(p.en)))
    return "نام فارسی و نام انگلیسی ۲ تا ۴۰ حرف، بدون عدد و فاصله وارد کنید.";
  if (step === 2 && !selected.length) return "حداقل یک دسته انتخاب کنید.";
  if (step === 3 && !colors.length) return "حداقل یک رنگ انتخاب کنید.";
  if (step === 4 && !p.agree) return "تأیید نهایی الزامی است.";
  return "";
}
function show() {
  panels.forEach((p, i) => p.classList.toggle("active", i === step));
  $("bar").style.width = (step + 1) * 20 + "%";
  document
    .querySelector(".track")
    .setAttribute("aria-valuenow", (step + 1) * 20);
  $("steps").replaceChildren();
  ["مشخصات", "نام فروشگاه", "محصولات", "رنگ‌بندی", "تأیید"].forEach((x, i) => {
    let s = document.createElement("span");
    s.textContent = x;
    if (i === step) s.className = "current";
    $("steps").append(s);
  });
  $("prev").style.visibility = step ? "visible" : "hidden";
  $("next").textContent = step === 4 ? "ثبت نهایی" : "ادامه";
  err("");
  if (step === 4) {
    const p = payload();
    $("summary").replaceChildren();
    Object.entries({
      "نام کامل": p.name,
      "تاریخ تولد شمسی":
        p.birthYear +
        "/" +
        String(p.birthMonth).padStart(2, "0") +
        "/" +
        String(p.birthDay).padStart(2, "0"),
      شهر: p.city,
      موبایل: p.mobile,
      "کد ملی": p.nid,
      "شماره کارت": p.card,
      "نام فارسی": p.fa,
      "دامنه پیشنهادی": p.en.toLowerCase() + ".ir",
      دسته‌ها: p.cats.join("، "),
      "رنگ اصلی": p.colors[0],
      "رنگ دوم": p.colors[1] || "—",
    }).forEach(([k, v]) => {
      let dt = document.createElement("dt"),
        dd = document.createElement("dd");
      dt.textContent = k;
      dd.textContent = v;
      if (/^#[0-9A-F]{6}$/.test(v)) {
        let s = document.createElement("span");
        s.className = "swatch";
        s.style.background = v;
        dd.prepend(s);
      }
      $("summary").append(dt, dd);
    });
  }
  window.scrollTo(0, 0);
}
$("prev").onclick = () => {
  if (!busy && step) {
    step--;
    show();
  }
};
$("form").onsubmit = (e) => e.preventDefault();
$("next").onclick = () => {
  if (busy) return;
  let e = validate();
  if (e) {
    err(e);
    return;
  }
  if (step < 4) {
    step++;
    show();
    return;
  }
  if (
    !/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(ENDPOINT)
  ) {
    err("آدرس اتصال هنوز تنظیم نشده است.");
    return;
  }
  busy = true;
  $("next").disabled = $("prev").disabled = true;
  $("next").textContent = "در حال ثبت…";
  send(payload())
    .then((r) => {
      if (!r.ok) throw Error(r.error);
      $("form").hidden = true;
      $("done").classList.add("active");
      let h = document.createElement("h2"),
        p = document.createElement("p"),
        id = document.createElement("b");
      h.textContent = r.duplicate
        ? "قبلاً ثبت کرده‌اید"
        : "ثبت با موفقیت انجام شد";
      p.textContent = r.duplicate
        ? "درخواست جدید برای پیگیری کارشناس ثبت شد."
        : "شناسه سفارش خود را نگه دارید.";
      id.dir = "ltr";
      id.textContent = r.id;
      $("done").append(h, p, id);
    })
    .catch((e) => {
      busy = false;
      $("next").disabled = $("prev").disabled = false;
      $("next").textContent = "تلاش مجدد";
      err(e.message || "ثبت تأیید نشد؛ دوباره تلاش کنید.");
    });
};
show();

function send(p) {
  return new Promise((resolve, reject) => {
    const frame = document.createElement("iframe");
    frame.name = "submit_" + crypto.randomUUID();
    frame.hidden = true;
    const f = document.createElement("form");
    f.hidden = true;
    f.method = "POST";
    f.action = ENDPOINT;
    f.target = frame.name;
    const field = document.createElement("input");
    field.name = "payload";
    field.value = JSON.stringify(p);
    f.append(field);
    document.body.append(frame, f);
    const finish = () => {
      clearTimeout(timer);
      window.removeEventListener("message", receive);
      frame.remove();
      f.remove();
    };
    const receive = (e) => {
      if (
        !/^https:\/\/([a-z0-9-]+\.)?script\.googleusercontent\.com$/.test(
          e.origin,
        ) &&
        !/^https:\/\/[a-z0-9-]+-script\.googleusercontent\.com$/.test(
          e.origin,
        ) &&
        e.origin !== "https://script.google.com"
      )
        return;
      if (!e.data || e.data.token !== p.token || e.data.kind !== "shop-result")
        return;
      finish();
      resolve(e.data);
    };
    const timer = setTimeout(() => {
      finish();
      reject(Error("پاسخ ثبت دریافت نشد؛ دوباره تلاش کنید."));
    }, 45000);
    window.addEventListener("message", receive);
    f.submit();
    f.remove();
  });
}
