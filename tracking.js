/* BehzadEcom customer tracking page. See API-CONTRACT.md for backend contract. */
const API_ENDPOINT =
  "https://script.google.com/macros/s/AKfycby2HRch6_WtVEy0LDVbtwAGKxdGC93vr4Fd4u5X3jLMY1v785giNthpiUmg1XxO_ZOh/exec";
const $ = id => document.getElementById(id);
const faDigits = value => String(value).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
const toFa = value => String(value).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
const stages = [
  "ثبت اطلاعات",
  "تأیید پشتیبان",
  "در صف طراحی",
  "در حال طراحی",
  "بررسی مدیر طراحی",
  "کنترل کیفیت",
  "تأیید نهایی",
  "آماده تحویل",
  "تحویل‌شده"
];
let currentOrder = null;
let trackingBusy = false;

function showTrackingError(message) { $("trackingError").textContent = message || ""; }
function normalizeStatus(value) {
  return String(value || "").trim().toLowerCase().replace(/[ي]/g, "ی").replace(/[ك]/g, "ک").replace(/\s+/g, " ");
}
function stageIndex(order) {
  const explicitStageIndex = order.stageIndex;
  if (explicitStageIndex !== null && explicitStageIndex !== undefined && explicitStageIndex !== "" && Number.isInteger(Number(explicitStageIndex))) {
    return Math.max(0, Math.min(8, Number(explicitStageIndex)));
  }
  const raw = normalizeStatus(order.stageKey || order.statusKey || order.stage || order.status || order.currentStatus || order.statusLabel || order.stageLabel);
  if (raw.includes("نیازمند اصلاح") || raw.includes("revision") || raw.includes("اصلاح")) {
    const revisionIndex = Number(order.revisionStageIndex ?? order.previousStageIndex ?? 5);
    return Math.max(0, Math.min(8, Number.isFinite(revisionIndex) ? revisionIndex : 5));
  }
  const aliases = [
    ["ثبت اطلاعات", "جدید", "ثبت اولیه", "ثبت شده", "ثبت‌شده", "submitted"],
    ["تأیید پشتیبان", "تایید پشتیبان", "support_approved", "support approval"],
    ["در صف طراحی", "در انتظار طراحی", "waiting_design", "design_queue"],
    ["در حال طراحی", "طراحی", "designing", "in_design"],
    ["بررسی مدیر طراحی", "design_manager_review", "manager_review"],
    ["کنترل کیفیت", "در انتظار بررسی", "quality_control", "qc"],
    ["تأیید نهایی", "تایید نهایی", "final_approved", "approved"],
    ["آماده تحویل", "ready_for_delivery", "ready"],
    ["تحویل‌شده", "تحویل شده", "تحویل", "delivered", "completed"]
  ];
  for (let i = 0; i < aliases.length; i++) if (aliases[i].some(alias => raw === normalizeStatus(alias))) return i;
  return 0;
}
function isRevisionStatus(order) {
  const raw = normalizeStatus(order.stageKey || order.statusKey || order.stage || order.status || order.currentStatus || order.statusLabel || order.stageLabel);
  return raw.includes("نیازمند اصلاح") || raw.includes("revision") || raw.includes("اصلاح");
}
function jsonp(action, query = {}, timeout = 15000) {
  return new Promise((resolve, reject) => {
    const callbackName = `__behzadTrack_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement("script");
    const url = new URL(API_ENDPOINT);
    url.searchParams.set("action", action);
    url.searchParams.set("callback", callbackName);
    Object.entries(query).forEach(([key, value]) => url.searchParams.set(key, String(value)));
    const timer = setTimeout(() => finish(new Error("پاسخی از سامانه دریافت نشد. لطفاً اتصال API را بررسی کنید.")), timeout);
    function finish(error, data) {
      clearTimeout(timer);
      delete window[callbackName];
      script.remove();
      if (error) reject(error); else resolve(data);
    }
    window[callbackName] = data => finish(null, data);
    script.onerror = () => finish(new Error("ارتباط با سامانه برقرار نشد. آدرس API یا دسترسی آن را بررسی کنید."));
    script.src = url.toString();
    document.head.appendChild(script);
  });
}
function showBlocked(message) {
  $("editBlockedMessage").textContent = message || "مهلت ۲۴ ساعته به پایان رسیده یا از فرصت یک‌باره اصلاح استفاده کرده‌اید.";
  const dialog = $("editBlockedDialog");
  if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "open");
}
function getOrderObject(response) { return response.order || response.customer || response.data || response; }
function safeExternalUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch { return ""; }
}
function formatJalaliDate(value) {
  if (!value) return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit"
  }).format(date);
}
function renderTimeline(order) {
  const activeIndex = stageIndex(order);
  const revision = isRevisionStatus(order);
  $("statusTimeline").innerHTML = stages.map((label, index) => {
    let state = index < activeIndex ? "is-done" : index === activeIndex ? "is-current" : "is-future";
    if (revision && index === activeIndex) state = "is-current";
    const detail = index === activeIndex ? "مرحله فعلی سفارش" : index < activeIndex ? "تکمیل شده" : "در انتظار";
    return `<li class="${state}"><div><strong>${label}</strong><small>${detail}</small></div></li>`;
  }).join("");
  $("revisionNotice").hidden = !revision;
  if (revision) $("revisionNotice").textContent = order.customerMessage || order.publicNote || "برای ادامه فرایند، اصلاحات موردنیاز در حال پیگیری است.";
}
function renderOrder(order) {
  currentOrder = order;
  const orderId = order.orderId || order.id || $("orderIdInput").value.trim();
  const statusLabel = order.statusLabel || order.stageLabel || order.stage || order.status || order.statusKey || order.currentStatus || "در حال بررسی";
  $("trackingResult").hidden = false;
  $("customerGreeting").textContent = order.fullName || order.name ? `سلام ${order.fullName || order.name}` : "وضعیت سفارش شما";
  $("statusBadge").textContent = statusLabel;
  $("statusBadge").classList.toggle("is-success", stageIndex(order) >= 6 && !isRevisionStatus(order));
  $("statusBadge").classList.toggle("is-warning", isRevisionStatus(order));
  $("orderIdDisplay").textContent = orderId;
  $("orderIdInput").value = orderId;
  $("storeNameDisplay").textContent = order.storeFa || order.storeName || order.storeEn || "—";
  $("createdDisplay").textContent = order.createdAtJalali || formatJalaliDate(order.createdAt || order.created);
  $("updatedDisplay").textContent = order.updatedAtJalali || formatJalaliDate(order.updatedAt || order.lastUpdated);
  renderTimeline(order);

  const siteUrl = safeExternalUrl(order.siteUrl || order.websiteUrl || "");
  const delivered = stageIndex(order) >= 8;
  $("siteDeliveryCard").hidden = !(siteUrl && delivered);
  if (siteUrl && delivered) $("siteUrlLink").href = siteUrl;
}
async function loadOrder(orderId, options = {}) {
  const id = String(orderId || "").trim();
  if (!id) return showTrackingError("شناسه سفارش را وارد کنید.");
  if (trackingBusy) return;
  trackingBusy = true;
  showTrackingError("");
  if (!options.silent) {
    $("lookupButton").disabled = true;
    $("lookupButton").textContent = "در حال دریافت...";
    $("trackingResult").hidden = true;
  }
  if (options.silent && $("refreshStatusButton")) $("refreshStatusButton").disabled = true;
  try {
    const response = await jsonp("trackCustomer", { orderId: id });
    if (!response || response.ok !== true) throw new Error(response?.message || "سفارشی با این شناسه پیدا نشد.");
    renderOrder(getOrderObject(response));
  } catch (error) {
    showTrackingError(error.message || "دریافت وضعیت سفارش با خطا مواجه شد.");
  } finally {
    if (!options.silent) {
      $("lookupButton").disabled = false;
      $("lookupButton").textContent = "پیگیری سفارش";
    }
    if ($("refreshStatusButton")) $("refreshStatusButton").disabled = false;
    trackingBusy = false;
  }
}

$("trackingLookupForm").addEventListener("submit", event => {
  event.preventDefault();
  loadOrder(faDigits($("orderIdInput").value).trim());
});
$("refreshStatusButton").addEventListener("click", () => { if (currentOrder) loadOrder(currentOrder.orderId || currentOrder.id, { silent: true }); });
$("copyOrderId").addEventListener("click", async () => {
  const value = $("orderIdDisplay").textContent;
  try {
    await navigator.clipboard.writeText(value);
    $("copyOrderId").textContent = "کپی شد";
  } catch {
    $("copyOrderId").textContent = "شناسه را انتخاب کنید";
  }
  setTimeout(() => { $("copyOrderId").textContent = "کپی شناسه"; }, 1800);
});
$("requestEditButton").addEventListener("click", async () => {
  if (!currentOrder) return;
  $("requestEditButton").disabled = true;
  $("requestEditButton").textContent = "در حال بررسی مهلت...";
  try {
    // Always re-check on the server; browser-side time is not authoritative.
    const response = await jsonp("trackCustomer", { orderId: currentOrder.orderId || currentOrder.id });
    if (!response || response.ok !== true) {
      if (["EDIT_WINDOW_EXPIRED", "EDIT_ALREADY_USED", "EDIT_NOT_ALLOWED"].includes(response?.code)) {
        showBlocked(response.message);
        return;
      }
      throw new Error(response?.message || "وضعیت امکان اصلاح دریافت نشد.");
    }
    const order = getOrderObject(response);
    const editCount = Number(order.editCount ?? response.editCount ?? 0);
    const canEdit = (order.canEdit === true || response.canEdit === true) && editCount < 1;
    if (!canEdit) {
      showBlocked(order.editBlockedMessage || response.message);
      return;
    }
    const id = order.orderId || order.id || currentOrder.orderId || currentOrder.id;
    const target = new URL("index.html", location.href);
    target.searchParams.set("mode", "edit");
    target.searchParams.set("orderId", id);
    location.assign(target.toString());
  } catch (error) {
    showTrackingError(error.message || "امکان بررسی درخواست اصلاح وجود ندارد.");
  } finally {
    $("requestEditButton").disabled = false;
    $("requestEditButton").textContent = "درخواست اصلاح اطلاعات";
  }
});
$("editBlockedClose").addEventListener("click", () => {
  const dialog = $("editBlockedDialog");
  if (typeof dialog.close === "function") dialog.close(); else dialog.removeAttribute("open");
});

const query = new URLSearchParams(location.search);
const initialId = query.get("orderId") || query.get("id") || "";
if (initialId) {
  $("orderIdInput").value = initialId;
  loadOrder(initialId);
}

// Refresh status automatically every 60 seconds while the tracking page is open.
setInterval(() => {
  if (currentOrder && !document.hidden) loadOrder(currentOrder.orderId || currentOrder.id, { silent: true });
}, 60000);
