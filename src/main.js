import "./styles.css";
import { renderSite } from "./components/site.js";
import { gallery, hotelFacilities, moments, rooms, testimonials } from "./data/hotel.js";
import { localeTag, supportedLanguages, translate, translateEnglishText } from "./data/translations.js";
import { initHotelScene } from "./components/hotelScene.js";

const app = document.querySelector("#app");
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const descriptionMeta = $('meta[name="description"]') || $('meta[content="SOLÉRA — Where the city meets the sea."]');

app.innerHTML = renderSite();

let currentLanguage = "en";
try {
  const savedLanguage = localStorage.getItem("solera-language");
  if (supportedLanguages.includes(savedLanguage)) currentLanguage = savedLanguage;
} catch (error) {
  console.warn("SOLÉRA could not read the saved language preference.", error);
}
let selectedRoomId = rooms[0].id;
let selectedMomentId = moments[0].id;
let bookingCategory = rooms[0].category;
let journeyRoomId = rooms[0].id;
let bookingConfirmation = null;
let roomPhotoIndex = 0;
const originalTextNodes = new WeakMap();
const originalAltAttributes = new WeakMap();
const t = key => translate(currentLanguage, key);
const formatNumber = value => new Intl.NumberFormat(localeTag(currentLanguage)).format(value);
const formatCurrency = value => new Intl.NumberFormat(localeTag(currentLanguage), {
  style: "currency",
  currency: "EUR"
}).format(value);
const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);
const paddedNumber = (value, width = 2) => {
  const formatted = formatNumber(value);
  return `${formatNumber(0).repeat(Math.max(0, width - formatted.length))}${formatted}`;
};
const amenityKeys = {
  deluxe: ["rainShower", "cityGardenView", "breakfast"],
  executive: ["separateLounge", "workDesk", "clubBreakfast"],
  ocean: ["livingRoom", "soakingTub", "airportTransfer"],
  family: ["twoBedrooms", "familyLounge", "kidsKit"],
  presidential: ["privateTerrace", "diningRoom", "butlerService"],
  villa: ["privatePool", "gardenTerrace", "villaHost"]
};
function setLocalizedText(element, value) {
  const textNode = [...element.childNodes].find(node => node.nodeType === Node.TEXT_NODE);
  if (!textNode) {
    element.textContent = value;
    return;
  }
  const original = textNode.nodeValue;
  textNode.nodeValue = `${original.match(/^\s*/)[0]}${value}${original.match(/\s*$/)[0]}`;
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.title = t("meta.title");
  if (descriptionMeta) descriptionMeta.content = t("meta.description");

  const walker = document.createTreeWalker(app, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    let original = originalTextNodes.get(node);
    if (original === undefined) {
      original = node.nodeValue;
      originalTextNodes.set(node, original);
    }
    const translated = translateEnglishText(currentLanguage, original);
    if (translated === undefined) continue;
    const leading = original.match(/^\s*/)[0];
    const trailing = original.match(/\s*$/)[0];
    node.nodeValue = `${leading}${translated}${trailing}`;
  }

  $$("[data-i18n-aria-key]").forEach(element => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaKey));
  });
  $$("[data-i18n-html]").forEach(element => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  $$("[data-i18n]").forEach(element => {
    const value = t(element.dataset.i18n);
    if (value !== element.dataset.i18n) setLocalizedText(element, value);
  });
  $$("[data-i18n-placeholder]").forEach(element => {
    const value = t(element.dataset.i18nPlaceholder);
    if (value !== element.dataset.i18nPlaceholder) element.placeholder = value;
  });
  $$("img").forEach(imageElement => {
    let originalAlt = originalAltAttributes.get(imageElement);
    if (originalAlt === undefined) {
      originalAlt = imageElement.alt;
      originalAltAttributes.set(imageElement, originalAlt);
    }
    const translatedAlt = translateEnglishText(currentLanguage, originalAlt);
    if (translatedAlt !== undefined) imageElement.alt = translatedAlt;
  });
  $$("[data-language-select]").forEach(select => {
    select.value = currentLanguage;
    const labels = { en: "English", fr: "Français", ar: "العربية" };
    const label = select.closest(".language-control")?.querySelector("[data-selected-language]");
    if (label) label.textContent = labels[currentLanguage];
  });
  $$('select[name="adults"], select[name="children"], select[name="rooms"]').forEach(select => {
    [...select.options].forEach(option => {
      option.textContent = formatNumber(Number(option.value));
    });
  });
  const roomTotal = $("#room-total");
  if (roomTotal) roomTotal.textContent = `/ ${paddedNumber(rooms.length)}`;
  $$(".room-tab-number").forEach((number, index) => {
    number.textContent = paddedNumber(index + 1);
  });
  $$(".time-option").forEach(option => {
    $("small", option).textContent = t(`moment.${option.dataset.moment}.time`).split(" — ")[0];
  });
  $$(".gallery-item").forEach((button, index) => {
    button.setAttribute("aria-label", `${t("gallery.open")}: ${t(`gallery.${index}.label`)}`);
  });
  const rtl = currentLanguage === "ar";
  $("#quote-prev").textContent = rtl ? "→" : "←";
  $("#quote-next").textContent = rtl ? "←" : "→";
  $(".lightbox-prev").textContent = rtl ? "→" : "←";
  $(".lightbox-next").textContent = rtl ? "←" : "→";
  $('[data-room-photo="previous"]').textContent = rtl ? "→" : "←";
  $('[data-room-photo="next"]').textContent = rtl ? "←" : "→";
  $$(".faq-item.is-open .faq-answer").forEach(answer => {
    answer.style.maxHeight = `${answer.scrollHeight}px`;
  });
}

applyStaticTranslations();
$("#current-year").textContent = new Intl.NumberFormat(localeTag(currentLanguage), { useGrouping: false }).format(new Date().getFullYear());

const menuToggle = $(".menu-toggle");
const menuOverlay = $(".menu-overlay");
const menuClose = $(".menu-close");
function setMenu(open, restoreFocus = true) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
  menuOverlay.classList.toggle("is-open", open);
  menuOverlay.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("menu-open", open);
  if (open) menuClose.focus();
  else if (restoreFocus) menuToggle.focus({ preventScroll: true });
}
function keepFocusInside(event, container) {
  if (event.key !== "Tab") return;
  const focusable = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled])', container)
    .filter(element => element.getClientRects().length);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
function enableTabArrowKeys(tabs) {
  tabs.forEach((tab, index) => tab.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const rtlFactor = document.documentElement.dir === "rtl" ? -1 : 1;
    const movement = event.key === "ArrowRight" ? rtlFactor : -rtlFactor;
    const next = tabs[(index + movement + tabs.length) % tabs.length];
    next.focus();
    next.click();
  }));
}
menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
menuClose.addEventListener("click", () => setMenu(false));
$$(".menu-overlay a").forEach(link => link.addEventListener("click", () => {
  const target = link.hash ? document.getElementById(link.hash.slice(1)) : null;
  setMenu(false, false);
  if (target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
}));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuOverlay.classList.contains("is-open")) setMenu(false);
  if (menuOverlay.classList.contains("is-open")) keepFocusInside(event, menuOverlay);
});

$$("img").forEach(img => {
  img.addEventListener("error", () => img.classList.add("image-unavailable"), { once: true });
});

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12 })
  : null;
$$(".reveal").forEach(element => revealObserver ? revealObserver.observe(element) : element.classList.add("is-visible"));

let roomTransition;
function renderRoom(roomId = selectedRoomId, animate = false) {
  const room = rooms.find(item => item.id === roomId);
  if (!room) return;
  if (selectedRoomId !== room.id) roomPhotoIndex = 0;
  selectedRoomId = room.id;
  journeyRoomId = room.id;
  bookingCategory = room.category;
  window.dispatchEvent(new CustomEvent("solera:selected-room", { detail: { roomId: room.id } }));
  const imageWrap = $("#room-image");
  const update = () => {
    const tr = (key, fallback) => {
      const value = t(key);
      return value === key ? fallback : value;
    };
    const roomPhoto = room.photos?.[roomPhotoIndex] || room.image;
    let roomImage = $("img", imageWrap);
    if (!roomImage || roomImage.src !== roomPhoto) {
      imageWrap.innerHTML = `<img src="${roomPhoto}" alt="${tr(`room.${room.id}.alt`, room.name)}" loading="lazy" decoding="async">`;
      roomImage = $("img", imageWrap);
      roomImage.addEventListener("error", () => roomImage.classList.add("image-unavailable"), { once: true });
    } else {
      roomImage.alt = tr(`room.${room.id}.alt`, room.name);
    }
    $("#room-eyebrow").textContent = tr(`room.${room.id}.eyebrow`, room.eyebrow);
    $("#room-name").textContent = tr(`room.${room.id}.name`, room.name);
    $("#room-description").textContent = tr(`room.${room.id}.description`, room.description);
    $("#room-size").textContent = `${formatNumber(Number.parseInt(room.size, 10))} m²`;
    $("#room-bed").textContent = tr(`room.${room.id}.bed`, room.bed);
    $("#room-view").textContent = tr(`room.${room.id}.view`, room.view);
    $("#room-capacity").textContent = t("booking.maxGuests").replace("{count}", formatNumber(room.capacity));
    $("#room-amenities").textContent = (amenityKeys[room.id] || []).map(key => t(`room.amenity.${key}`)).join(" · ");
    $("#room-price").textContent = `€${formatNumber(room.price)}`;
    $("#room-current").textContent = paddedNumber(rooms.indexOf(room) + 1);
    $("#room-photo-count").textContent = `${paddedNumber(roomPhotoIndex + 1)} / ${paddedNumber(room.photos?.length || 1)}`;
    imageWrap.classList.remove("is-changing");
    roomTabs.forEach(button => {
      const selected = button.dataset.room === room.id;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
  };
  window.clearTimeout(roomTransition);
  if (animate) {
    imageWrap.classList.add("is-changing");
    roomTransition = window.setTimeout(update, 180);
  } else {
    update();
  }
}

const roomTabs = $$(".room-tab");
enableTabArrowKeys(roomTabs);
roomTabs.forEach(tab => tab.addEventListener("click", () => {
  renderRoom(tab.dataset.room, true);
  $$(".category-card").forEach(card => card.classList.toggle("active", card.dataset.category === bookingCategory));
  renderBookingRooms();
}));
renderRoom(selectedRoomId);

$$("[data-room-photo]").forEach(button => button.addEventListener("click", () => {
  const room = rooms.find(item => item.id === selectedRoomId);
  if (!room?.photos?.length) return;
  const direction = button.dataset.roomPhoto === "next" ? 1 : -1;
  roomPhotoIndex = (roomPhotoIndex + direction + room.photos.length) % room.photos.length;
  renderRoom(room.id, true);
}));

$("[data-room-explore]")?.addEventListener("click", () => {
  const room = rooms.find(item => item.id === selectedRoomId) || rooms[0];
  journeyRoomId = room.id;
  document.querySelector("#hotel-3d")?.scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => window.dispatchEvent(new CustomEvent("solera:open-room", { detail: { roomId: room.id } })), 350);
});

const comparison = $("#room-comparison");
function renderComparison() {
  $("#comparison-grid").innerHTML = rooms.map(room => `
    <article class="comparison-card ${room.id === selectedRoomId ? "selected" : ""}">
      <img src="${room.image}" alt="${t(`room.${room.id}.alt`, room.name)}">
      <p class="eyebrow">${t(`booking.category.${room.category}`)}</p><h3>${t(`room.${room.id}.name`)}</h3>
      <dl><div><dt>${t("comparison.capacity")}</dt><dd>${formatNumber(room.capacity)} ${t("booking.guests")}</dd></div><div><dt>${t("comparison.area")}</dt><dd>${room.size}</dd></div><div><dt>${t("comparison.view")}</dt><dd>${t(`room.${room.id}.view`)}</dd></div><div><dt>${t("comparison.price")}</dt><dd>${formatCurrency(room.price)} ${t("booking.perNight")}</dd></div></dl>
      <button type="button" data-compare-select="${room.id}" ${room.id === selectedRoomId ? 'aria-current="true"' : ""}>${room.id === selectedRoomId ? t("comparison.selected") : t("comparison.select")}</button>
    </article>`).join("");
}
function openComparison() {
  renderComparison();
  comparison.classList.add("is-open");
  comparison.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  $(".comparison-close").focus();
}
$("[data-open-comparison]")?.addEventListener("click", openComparison);
$("[data-comparison-close]")?.addEventListener("click", () => {
  comparison.classList.remove("is-open");
  comparison.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
});
comparison.addEventListener("click", event => {
  const select = event.target.closest("[data-compare-select]");
  if (select) {
    selectedRoomId = select.dataset.compareSelect;
    journeyRoomId = selectedRoomId;
    bookingCategory = rooms.find(item => item.id === journeyRoomId)?.category || bookingCategory;
    renderRoom(selectedRoomId, true);
    $$(".category-card").forEach(card => card.classList.toggle("active", card.dataset.category === bookingCategory));
    renderBookingRooms();
    openComparison();
  }
});

let momentTransition;
function renderMoment(momentId = selectedMomentId, animate = false) {
  const moment = moments.find(item => item.id === momentId);
  if (!moment) return;
  selectedMomentId = moment.id;
  const panel = $(".moment-panel");
  const update = () => {
    const imageWrap = $("#moment-image");
    let momentImage = $("img", imageWrap);
    if (!momentImage || momentImage.src !== moment.image) {
      imageWrap.innerHTML = `<img src="${moment.image}" alt="${t(`moment.${moment.id}.alt`)}" loading="lazy" decoding="async">`;
      momentImage = $("img", imageWrap);
      momentImage.addEventListener("error", () => momentImage.classList.add("image-unavailable"), { once: true });
    } else {
      momentImage.alt = t(`moment.${moment.id}.alt`);
    }
    $("#moment-time").textContent = t(`moment.${moment.id}.time`);
    $("#moment-title").textContent = t(`moment.${moment.id}.title`);
    $("#moment-text").textContent = t(`moment.${moment.id}.text`);
    $("#moment-activity").textContent = t(`moment.${moment.id}.activity`);
    panel.dataset.tone = moment.tone;
    $(".hero-image").dataset.tone = moment.tone;
    panel.classList.remove("is-changing");
    $$(".time-option").forEach(option => {
      const selected = option.dataset.moment === moment.id;
      option.classList.toggle("active", selected);
      option.setAttribute("aria-selected", String(selected));
    });
    window.dispatchEvent(new CustomEvent("solera:moment", { detail: { moment: moment.id } }));
  };
  window.clearTimeout(momentTransition);
  if (animate) {
    panel.classList.add("is-changing");
    momentTransition = window.setTimeout(update, 170);
  } else {
    update();
  }
}

const timeOptions = $$(".time-option");
enableTabArrowKeys(timeOptions);
timeOptions.forEach(button => button.addEventListener("click", () => renderMoment(button.dataset.moment, true)));
renderMoment(selectedMomentId);

let autoTimeEnabled = true;
function momentForLocalHour(hour) {
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 21) return "sunset";
  return "night";
}
function applyAutomaticTime() {
  if (!autoTimeEnabled) return;
  renderMoment(momentForLocalHour(new Date().getHours()), true);
}
const timeAuto = $("#time-auto");
timeAuto.addEventListener("click", () => {
  autoTimeEnabled = !autoTimeEnabled;
  timeAuto.setAttribute("aria-pressed", String(autoTimeEnabled));
  if (autoTimeEnabled) applyAutomaticTime();
});
timeOptions.forEach(button => button.addEventListener("click", () => {
  autoTimeEnabled = false;
  timeAuto.setAttribute("aria-pressed", "false");
}));
applyAutomaticTime();

let quoteIndex = 0;
const quoteTrack = $("#quote-track");
function renderQuote() {
  const quote = testimonials[quoteIndex];
  quoteTrack.innerHTML = `<blockquote>“${t(`testimonials.${quoteIndex}.quote`)}”</blockquote><p class="quote-author">${quote.name}</p><p class="quote-detail">${t(`testimonials.${quoteIndex}.detail`)}</p>`;
  $("#quote-count").textContent = `${paddedNumber(quoteIndex + 1)} / ${paddedNumber(testimonials.length)}`;
}
function moveQuote(step) {
  quoteIndex = (quoteIndex + step + testimonials.length) % testimonials.length;
  quoteTrack.classList.add("is-changing");
  window.setTimeout(() => {
    renderQuote();
    quoteTrack.classList.remove("is-changing");
  }, 180);
}
$("#quote-prev").addEventListener("click", () => moveQuote(-1));
$("#quote-next").addEventListener("click", () => moveQuote(1));
renderQuote();

const faqItems = $$(".faq-item");
faqItems.forEach(item => {
  const button = $(".faq-question", item);
  const answer = $(".faq-answer", item);
  const setOpen = open => {
    button.setAttribute("aria-expanded", String(open));
    item.classList.toggle("is-open", open);
    if (open) {
      answer.hidden = false;
      answer.style.maxHeight = "0px";
      answer.style.opacity = "0";
      requestAnimationFrame(() => {
        answer.style.maxHeight = `${answer.scrollHeight}px`;
        answer.style.opacity = "1";
      });
    } else {
      answer.style.maxHeight = `${answer.scrollHeight}px`;
      answer.style.opacity = "1";
      requestAnimationFrame(() => {
        answer.style.maxHeight = "0px";
        answer.style.opacity = "0";
      });
      window.setTimeout(() => {
        if (button.getAttribute("aria-expanded") === "false") answer.hidden = true;
      }, 360);
    }
  };
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    faqItems.forEach(other => {
      if (other !== item && $(".faq-question", other).getAttribute("aria-expanded") === "true") {
        const otherButton = $(".faq-question", other);
        const otherAnswer = $(".faq-answer", other);
        otherButton.setAttribute("aria-expanded", "false");
        other.classList.remove("is-open");
        otherAnswer.style.maxHeight = `${otherAnswer.scrollHeight}px`;
        otherAnswer.style.opacity = "1";
        requestAnimationFrame(() => {
          otherAnswer.style.maxHeight = "0px";
          otherAnswer.style.opacity = "0";
        });
        window.setTimeout(() => {
          if (otherButton.getAttribute("aria-expanded") === "false") otherAnswer.hidden = true;
        }, 360);
      }
    });
    setOpen(!open);
  });
});

const galleryDialog = $("#lightbox");
let galleryIndex = 0;
let galleryReturnFocus = null;
function showGalleryImage() {
  const item = gallery[galleryIndex];
  $("#lightbox-image").src = item.image;
  $("#lightbox-image").alt = t(`gallery.${galleryIndex}.alt`);
  $("#lightbox-caption").textContent = t(`gallery.${galleryIndex}.label`);
  $("#lightbox-count").textContent = `${paddedNumber(galleryIndex + 1)} / ${paddedNumber(gallery.length)}`;
}
function openGallery(index, trigger) {
  galleryIndex = index;
  galleryReturnFocus = trigger;
  showGalleryImage();
  galleryDialog.classList.add("is-open");
  galleryDialog.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  $(".lightbox-close").focus();
}
function closeGallery() {
  galleryDialog.classList.remove("is-open");
  galleryDialog.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  galleryReturnFocus?.focus();
}
function stepGallery(step) {
  galleryIndex = (galleryIndex + step + gallery.length) % gallery.length;
  showGalleryImage();
}
$$(".gallery-item").forEach(button => button.addEventListener("click", () => openGallery(Number(button.dataset.gallery), button)));
$(".lightbox-close").addEventListener("click", closeGallery);
$(".lightbox-prev").addEventListener("click", () => stepGallery(-1));
$(".lightbox-next").addEventListener("click", () => stepGallery(1));
galleryDialog.addEventListener("click", event => {
  if (event.target === galleryDialog) closeGallery();
});
document.addEventListener("keydown", event => {
  if (!galleryDialog.classList.contains("is-open")) return;
  if (event.key === "Escape") closeGallery();
  const rtl = document.documentElement.dir === "rtl";
  if (event.key === (rtl ? "ArrowRight" : "ArrowLeft")) stepGallery(-1);
  if (event.key === (rtl ? "ArrowLeft" : "ArrowRight")) stepGallery(1);
  keepFocusInside(event, galleryDialog);
});
let touchStartX = 0;
galleryDialog.addEventListener("touchstart", event => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
galleryDialog.addEventListener("touchend", event => {
  const delta = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 50) {
    const forward = document.documentElement.dir === "rtl" ? delta > 0 : delta < 0;
    stepGallery(forward ? 1 : -1);
  }
}, { passive: true });

document.addEventListener("click", event => {
  const button = event.target.closest("[data-facility-open]");
  if (!button) return;
  const facility = button.dataset.facilityOpen;
  document.querySelector("#hotel-3d")?.scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => {
    $(`[data-scene-point="${facility}"]`)?.click();
  }, 350);
});

const checkin = $("#check-in");
const checkout = $("#check-out");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
checkin.min = localToday;
checkout.min = localToday;
checkin.addEventListener("change", () => {
  const dayAfterCheckin = checkin.value ? new Date(`${checkin.value}T12:00:00`) : null;
  if (dayAfterCheckin) dayAfterCheckin.setDate(dayAfterCheckin.getDate() + 1);
  const nextAvailableDate = dayAfterCheckin
    ? new Date(dayAfterCheckin.getTime() - dayAfterCheckin.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
    : localToday;
  checkout.min = nextAvailableDate;
  if (checkout.value && checkout.value < nextAvailableDate) checkout.value = "";
  $("#booking-feedback").textContent = "";
  $("#booking-feedback").classList.remove("is-error");
});
const guestSelects = $$('select[name="adults"], select[name="children"], select[name="rooms"]');
guestSelects.forEach(select => {
  const stepper = select.closest(".guest-stepper");
  const updateButtons = () => {
    $$("[data-guest-adjust]", stepper).forEach(button => {
      button.disabled = Number(button.dataset.guestDelta) < 0
        ? select.selectedIndex === 0
        : select.selectedIndex === select.options.length - 1;
    });
  };
  select.addEventListener("change", () => {
    updateButtons();
    select.classList.remove("is-changing");
    void select.offsetWidth;
    select.classList.add("is-changing");
    window.setTimeout(() => select.classList.remove("is-changing"), 240);
  });
  updateButtons();
});
$$("[data-guest-adjust]").forEach(button => button.addEventListener("click", () => {
  const select = $(`#${button.dataset.guestAdjust}-count`);
  const nextIndex = select.selectedIndex + Number(button.dataset.guestDelta);
  if (nextIndex < 0 || nextIndex >= select.options.length) return;
  select.selectedIndex = nextIndex;
  select.dispatchEvent(new Event("change", { bubbles: true }));
}));
const bookingForm = $("#booking-form");
bookingForm.addEventListener("submit", event => event.preventDefault());

function setBookingStep(step) {
  $$(".booking-step").forEach(panel => panel.classList.toggle("active", Number(panel.dataset.bookingStep) === step));
  $$(".booking-progress li").forEach(marker => {
    const markerStep = Number(marker.dataset.stepMarker);
    marker.classList.toggle("active", markerStep === step);
    marker.classList.toggle("complete", markerStep < step);
  });
  $(".booking-shell").scrollIntoView({ behavior: "smooth", block: "start" });
}

function validateSearch() {
  const feedback = $("#booking-feedback");
  const adults = Number(bookingForm.elements.adults.value);
  const children = Number(bookingForm.elements.children.value);
  const roomCount = Number(bookingForm.elements.rooms.value);
  if (!checkin.value || !checkout.value || checkin.value < localToday || checkout.value <= checkin.value ||
      !Number.isInteger(adults) || adults < 1 || adults > 4 ||
      !Number.isInteger(children) || children < 0 || children > 2 ||
      !Number.isInteger(roomCount) || roomCount < 1 || roomCount > 3) {
    feedback.textContent = t("booking.invalid");
    feedback.classList.add("is-error");
    (!checkin.value || checkin.value < localToday ? checkin : checkout).focus();
    return false;
  }
  feedback.textContent = "";
  feedback.classList.remove("is-error");
  return true;
}

function renderBookingRooms() {
  const grid = $("#booking-room-grid");
  const matches = rooms.filter(room => room.category === bookingCategory);
  const fallback = matches.length ? matches : [rooms[0]];
  grid.innerHTML = fallback.map(room => `
    <button class="booking-room-card ${room.id === journeyRoomId ? "active" : ""}" type="button" aria-pressed="${room.id === journeyRoomId}" data-booking-room="${room.id}">
      <img src="${room.image}" alt="${t(`room.${room.id}.alt`)}" loading="lazy">
      <div><h4>${t(`room.${room.id}.name`)}</h4><p>${formatNumber(Number.parseInt(room.size, 10))} m² · ${t(`room.${room.id}.bed`)}<br>${t(`room.${room.id}.view`)}<br>${t("booking.maxGuests").replace("{count}", formatNumber(room.capacity))}</p><strong>€${formatNumber(room.price)}</strong></div>
    </button>`).join("");
  $$(".booking-room-card", grid).forEach(card => card.addEventListener("click", () => {
    journeyRoomId = card.dataset.bookingRoom;
    selectedRoomId = journeyRoomId;
    renderRoom(journeyRoomId);
    $$(".booking-room-card", grid).forEach(item => {
      item.classList.toggle("active", item === card);
      item.setAttribute("aria-pressed", String(item === card));
    });
  }));
  if (!fallback.some(room => room.id === journeyRoomId) && fallback[0]) journeyRoomId = fallback[0].id;
  $$(".booking-room-card", grid).forEach(card => {
    const selected = card.dataset.bookingRoom === journeyRoomId;
    card.classList.toggle("active", selected);
    card.setAttribute("aria-pressed", String(selected));
  });
}

$$("[data-category]").forEach(card => card.addEventListener("click", () => {
  bookingCategory = card.dataset.category;
  if (!rooms.some(room => room.id === journeyRoomId && room.category === bookingCategory)) {
    journeyRoomId = rooms.find(room => room.category === bookingCategory)?.id || rooms[0].id;
    selectedRoomId = journeyRoomId;
    renderRoom(journeyRoomId);
  }
  $$(".category-card").forEach(item => item.classList.toggle("active", item === card));
  renderBookingRooms();
}));
$$("[data-category]").forEach(card => {
  if (card.dataset.category === bookingCategory) card.classList.add("active");
});
renderBookingRooms();

$$("[data-next]").forEach(button => button.addEventListener("click", () => {
  const next = Number(button.dataset.next);
  if (next === 2 && !validateSearch()) return;
  if (next === 3) renderBookingRooms();
  if (next === 4) {
    const room = rooms.find(item => item.id === journeyRoomId);
    const guestCount = Number(bookingForm.elements.adults.value) + Number(bookingForm.elements.children.value);
    const roomCount = Number(bookingForm.elements.rooms.value);
    const capacity = room ? room.capacity * roomCount : 0;
    if (!room || guestCount > capacity) {
      $("#room-feedback").textContent = t("booking.capacity").replace("{capacity}", formatNumber(capacity));
      $("#room-feedback").classList.add("is-error");
      $(`[data-booking-room="${journeyRoomId}"]`)?.focus();
      return;
    }
    $("#room-feedback").textContent = "";
    $("#room-feedback").classList.remove("is-error");
  }
  if (next === 5) {
    const fullName = bookingForm.elements.fullname;
    const email = bookingForm.elements.email;
    const phone = bookingForm.elements.phone;
    if (!fullName.value.trim() || !email.validity.valid || !phone.value.trim()) {
      $("#guest-feedback").textContent = t("booking.invalidGuest");
      $("#guest-feedback").classList.add("is-error");
      (!fullName.value.trim() ? fullName : !email.validity.valid ? email : phone).focus();
      return;
    }
    $("#guest-feedback").textContent = "";
    $("#guest-feedback").classList.remove("is-error");
    renderBookingSummary();
  }
  setBookingStep(next);
}));
$$("[data-back]").forEach(button => button.addEventListener("click", () => setBookingStep(Number(button.dataset.back))));

function nightsBetween() {
  if (!checkin.value || !checkout.value) return 0;
  return Math.round((new Date(`${checkout.value}T12:00:00`) - new Date(`${checkin.value}T12:00:00`)) / 86400000);
}
function formatBookingDate(value) {
  return new Date(`${value}T12:00:00`).toLocaleDateString(localeTag(currentLanguage), { day: "numeric", month: "short", year: "numeric" });
}
function renderBookingSummary() {
  const room = rooms.find(item => item.id === journeyRoomId) || rooms[0];
  const nights = nightsBetween();
  const roomCount = Number(bookingForm.elements.rooms.value);
  const guestCount = Number(bookingForm.elements.adults.value) + Number(bookingForm.elements.children.value);
  const subtotal = room.price * nights * roomCount;
  $("#booking-summary").innerHTML = `
    <p>${t("booking.summaryGuest")}<strong>${escapeHTML(bookingForm.elements.fullname.value)}</strong></p>
    <p>${t("booking.summaryRoom")}<strong>${room.name}</strong></p>
    <p>${t("booking.summaryCheckin")}<strong>${formatBookingDate(checkin.value)}</strong></p>
    <p>${t("booking.summaryCheckout")}<strong>${formatBookingDate(checkout.value)}</strong></p>
    <p>${t("booking.summaryNightsGuests")}<strong>${formatNumber(nights)} · ${formatNumber(guestCount)} ${t("booking.guests")}</strong></p>
    <p>${t("booking.summaryPrice")}<strong>€${formatNumber(room.price)} ${t("booking.perNight")}</strong></p>
    <p>${t("booking.summaryRooms")}<strong>${formatNumber(roomCount)}</strong></p>
    <p>${t("booking.summaryTotal")}<strong>€${formatNumber(subtotal)}</strong></p>`;
  return subtotal;
}

function renderBookingTicket() {
  if (!bookingConfirmation) return;
  const record = bookingConfirmation;
  const guests = record.adults + record.children;
  const roomName = t(`room.${record.room.id}.name`);
  const ticket = $("#booking-ticket");
  ticket.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  ticket.innerHTML = `
    <div class="ticket-brand"><strong>SOLÉRA</strong><span>${t("confirmation.demoHeading")}</span></div>
    <div class="ticket-grid">
      <p>${t("confirmation.reference")}<strong>${escapeHTML(record.reference)}</strong></p>
      <p>${t("booking.summaryGuest")}<strong>${escapeHTML(record.guestName)}</strong></p>
      <p>${t("booking.summaryRoom")}<strong>${escapeHTML(roomName)}</strong></p>
      <p>${t("confirmation.roomNumber")}<strong>${escapeHTML(record.roomNumber)}</strong></p>
      <p>${t("confirmation.stay")}<strong>${formatBookingDate(record.checkin)} — ${formatBookingDate(record.checkout)}</strong></p>
      <p>${t("confirmation.guests")}<strong>${formatNumber(guests)} (${formatNumber(record.adults)} ${t("confirmation.adults")}, ${formatNumber(record.children)} ${t("confirmation.children")})</strong></p>
      <p>${t("confirmation.rooms")}<strong>${formatNumber(record.rooms)}</strong></p>
      <p>${t("confirmation.pricePerNight")}<strong>${formatCurrency(record.room.price)}</strong></p>
      <p>${t("confirmation.nights")}<strong>${formatNumber(record.nights)}</strong></p>
      <p>${t("confirmation.priceBreakdown")}<strong>${formatCurrency(record.room.price)} × ${formatNumber(record.nights)} × ${formatNumber(record.rooms)}</strong></p>
      <p>${t("confirmation.total")}<strong>${formatCurrency(record.subtotal)}</strong></p>
      <p>${t("confirmation.paymentMethod")}<strong>${escapeHTML(record.payment)}</strong></p>
      <p>${t("confirmation.paymentStatus")}<strong>${t("confirmation.paymentNotProcessed")}</strong></p>
    </div>
    <p class="ticket-notice">${t("confirmation.hotelInfo")}</p>`;
}

function renderPersonalWelcome() {
  if (!bookingConfirmation) return;
  const record = bookingConfirmation;
  const welcome = $("#personal-welcome");
  welcome.hidden = false;
  welcome.innerHTML = `
    <p class="eyebrow">${t("welcome.kicker")}</p>
    <h3>${t("welcome.title").replace("{name}", escapeHTML(record.guestName))}</h3>
    <p>${escapeHTML(t(`room.${record.room.id}.name`))} · ${t("confirmation.roomNumber")} ${escapeHTML(record.roomNumber)}</p>
    <p>${formatBookingDate(record.checkin)} — ${formatBookingDate(record.checkout)}</p>
    <div><button type="button" data-welcome-explore>${t("welcome.exploreRoom")}</button><button type="button" data-facility-open="spa">${t("welcome.spa")}</button><button type="button" data-facility-open="pool">${t("welcome.pool")}</button></div>`;
  welcome.querySelector("[data-welcome-explore]").addEventListener("click", () => {
    selectedRoomId = record.room.id;
    renderRoom(record.room.id);
    $("[data-room-explore]")?.click();
  });
}

$$('input[name="payment"]').forEach(option => option.addEventListener("change", () => {
  const mobile = ["Airtel Money", "Moov Money"].includes(option.value) && option.checked;
  $("#mobile-payment-phone").hidden = !mobile;
}));

$("#confirm-payment").addEventListener("click", () => {
  const subtotal = renderBookingSummary();
  const room = rooms.find(item => item.id === journeyRoomId) || rooms[0];
  const payment = new FormData(bookingForm).get("payment");
  if (["Airtel Money", "Moov Money"].includes(payment)) {
    const phone = bookingForm.elements.paymentPhone;
    if (!phone.value.trim()) {
      phone.focus();
      $("#payment-feedback").textContent = t("payment.phoneRequired");
      $("#payment-feedback").classList.add("is-error");
      return;
    }
  }
  $("#payment-feedback").textContent = "";
  $("#payment-feedback").classList.remove("is-error");
  const randomToken = crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const reference = `SLR-DEMO-${new Date().getFullYear()}-${randomToken.slice(0, 8).toUpperCase()}`;
  const roomPrefix = { premium: "P", luxury: "S", deluxe: "D", family: "F" }[room.category] || "D";
  const roomNumber = `${roomPrefix}-${String(100 + Math.floor(Math.random() * 800)).padStart(3, "0")}`;
  bookingConfirmation = {
    reference,
    room,
    roomNumber,
    guestName: bookingForm.elements.fullname.value,
    checkin: checkin.value,
    checkout: checkout.value,
    adults: Number(bookingForm.elements.adults.value),
    children: Number(bookingForm.elements.children.value),
    rooms: Number(bookingForm.elements.rooms.value),
    subtotal,
    nights: nightsBetween(),
    payment,
    paymentStatus: "Not processed — demo only"
  };
  renderBookingTicket();
  renderPersonalWelcome();
  setBookingStep(7);
});
$("#print-ticket").addEventListener("click", () => window.print());
$("#download-ticket").addEventListener("click", async () => {
  const ticket = $("#booking-ticket");
  if (!ticket?.textContent.trim()) return;
  await document.fonts.ready;
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "pt", format: "a4" });
  pdf.setProperties({ title: "SOLÉRA demonstration confirmation", subject: "No real reservation was created" });
  await pdf.html(ticket, {
    callback: document => document.save(`Solera-Demo-${new Date().toISOString().slice(0, 10)}.pdf`),
    x: 35,
    y: 35,
    width: 525,
    windowWidth: 800
  });
});
$("#booking-reset").addEventListener("click", () => {
  bookingForm.reset();
  checkin.value = "";
  checkout.value = "";
  bookingConfirmation = null;
  $("#personal-welcome").hidden = true;
  $("#personal-welcome").innerHTML = "";
  setBookingStep(1);
  $("#top").scrollIntoView({ behavior: "smooth" });
});

function setLanguage(language) {
  if (!supportedLanguages.includes(language) || language === currentLanguage) return;
  currentLanguage = language;
  try {
    localStorage.setItem("solera-language", language);
  } catch (error) {
    console.warn("SOLÉRA could not save the language preference.", error);
  }
  applyStaticTranslations();
  window.dispatchEvent(new CustomEvent("solera:language", { detail: { language } }));
  $("#current-year").textContent = new Intl.NumberFormat(localeTag(currentLanguage), { useGrouping: false }).format(new Date().getFullYear());
  renderRoom(selectedRoomId);
  renderMoment(selectedMomentId);
  renderQuote();
  renderBookingRooms();
  if (checkin.value && checkout.value && bookingForm.elements.fullname.value) renderBookingSummary();
  renderBookingTicket();
  renderPersonalWelcome();
  if (comparison.classList.contains("is-open")) renderComparison();
  if (galleryDialog.classList.contains("is-open")) showGalleryImage();
  const conciergeMessages = $("#concierge-messages");
  conciergeMessages.replaceChildren();
  const welcome = document.createElement("p");
  welcome.className = "assistant-message";
  welcome.textContent = t("concierge.welcome");
  conciergeMessages.append(welcome);
}

$$("[data-language-select]").forEach(select => {
  select.addEventListener("change", () => setLanguage(select.value));
});

const conciergeToggle = $("#concierge-toggle");
const conciergePanel = $("#concierge-panel");
function setConcierge(open) {
  conciergePanel.hidden = !open;
  conciergeToggle.setAttribute("aria-expanded", String(open));
  if (open) $("#concierge-close").focus();
}
conciergeToggle.addEventListener("click", () => setConcierge(conciergePanel.hidden));
$("#concierge-close").addEventListener("click", () => setConcierge(false));
$$("[data-concierge]").forEach(button => button.addEventListener("click", () => {
  const messages = $("#concierge-messages");
  const label = button.textContent.trim();
  const prompt = document.createElement("p");
  prompt.className = "user-message";
  prompt.textContent = label;
  messages.append(prompt);
  const answer = document.createElement("p");
  answer.className = "assistant-message";
  const topic = button.dataset.concierge;
  answer.textContent = t(`concierge.answer.${topic === "facilities" ? "facilities" : topic}`);
  messages.append(answer);
  const action = document.createElement("button");
  action.type = "button";
  action.className = "assistant-action";
  action.dataset.action = topic === "booking" ? "booking" : topic === "rooms" ? "stay" : topic === "dining" ? "dining" : "experiences";
  action.textContent = t(topic === "booking" ? "concierge.action.booking" : "concierge.action.explore");
  messages.append(action);
  messages.scrollTop = messages.scrollHeight;
}));

$("#concierge-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#concierge-input");
  const message = input.value.trim();
  if (!message) return;
  const messages = $("#concierge-messages");
  const prompt = document.createElement("p");
  prompt.className = "user-message";
  prompt.textContent = message;
  messages.append(prompt);
  const normalized = message.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const has = pattern => pattern.test(normalized);
  const activityKeys = {
    "Swimming": "activity.swimming",
    "Poolside relaxation": "activity.poolside",
    "Wellness treatments": "activity.wellness",
    "Fitness": "activity.fitness",
    "Coastal walk": "activity.coastalWalk",
    "Breakfast": "activity.breakfast",
    "Mediterranean dining": "activity.dining",
    "Aperitivo": "activity.aperitivo",
    "Evening views": "activity.eveningViews",
    "Arrival assistance": "activity.arrival",
    "Wayfinding": "activity.wayfinding",
    "Access to guest rooms": "activity.guestRooms"
  };
  const translateActivities = item => item.activities.map(activity => t(activityKeys[activity], activity)).join(", ");
  const labels = item => `${t(`facility.${item.id}`, item.name)} — ${t(`facility.location.${item.id}`, item.location)} · ${item.hours}`;
  const scheduledNow = item => {
    const range = item.hours.match(/^(\d{2}):(\d{2})[–-](\d{2}):(\d{2})$/);
    if (!range) return true;
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const startMinutes = Number(range[1]) * 60 + Number(range[2]);
    const endMinutes = Number(range[3]) * 60 + Number(range[4]);
    return currentMinutes >= startMinutes && currentMinutes < endMinutes;
  };
  let answerKey = "concierge.answer.unknown";
  let answerValues = {};
  let sceneTarget = null;
  let sceneLabel = "";
  let actionTarget = null;

  if (has(/how.*(reach|get|way)|route|from reception|comment.*(aller|rejoindre)|chemin|كيف.*(أصل|اذهب)|من الاستقبال/)) {
    const reception = hotelFacilities.find(item => item.id === "reception");
    const pool = hotelFacilities.find(item => item.id === "pool");
    answerKey = "concierge.data.route";
    answerValues = {
      from: t("facility.location.reception", reception.location),
      to: t("facility.location.pool", pool.location)
    };
    sceneTarget = "pool";
    sceneLabel = t("facility.pool", pool.name);
  } else if (has(/spa|wellness|bien.?etre|منتجع صحي|سبا/)) {
    const spa = hotelFacilities.find(item => item.id === "spa");
    answerKey = "concierge.data.spa";
    answerValues = {
      location: t("facility.location.spa", spa.location),
      hours: spa.hours
    };
    sceneTarget = spa.scene;
    sceneLabel = t("facility.spa", spa.name);
  } else if (has(/family|families|children|child|famille|enfant|عائل|أطفال/)) {
    const family = hotelFacilities.filter(item => item.family);
    answerKey = has(/room|suite|chambre|غرفة|best|meilleur|أفضل/) ? "concierge.data.roomFamily" : "concierge.data.family";
    if (answerKey === "concierge.data.family") {
      answerValues.places = family.map(item => `${labels(item)} (${translateActivities(item)})`).join("; ");
      sceneTarget = "pool";
      sceneLabel = t("facility.pool", family.find(item => item.id === "pool").name);
    } else {
      sceneTarget = "room-family";
      sceneLabel = t("room.family.name");
      actionTarget = "booking";
    }
  } else if (has(/lively|evening|animation|soir|anime|نشط|مساء/)) {
    const lively = hotelFacilities.filter(item => item.atmosphere.includes("lively"));
    answerKey = "concierge.data.lively";
    answerValues.places = lively.map(item => labels(item)).join("; ");
    sceneTarget = lively[0]?.scene || null;
    sceneLabel = lively[0] ? t(`facility.${lively[0].id}`, lively[0].name) : "";
  } else if (has(/afternoon|activity|activities|activite|activites|نشاط|بعد الظهر/)) {
    const afternoon = hotelFacilities.filter(item => item.suggestedTime.toLowerCase().includes("afternoon"));
    answerKey = "concierge.data.afternoon";
    answerValues.places = afternoon.map(item => `${t(`facility.${item.id}`, item.name)} — ${translateActivities(item)}`).join("; ");
    sceneTarget = afternoon[0]?.scene || null;
    sceneLabel = afternoon[0] ? t(`facility.${afternoon[0].id}`, afternoon[0].name) : "";
  } else if (has(/quiet|calm|relax|calme|هادئ|هدوء/)) {
    const quiet = hotelFacilities.filter(item => item.atmosphere.includes("quiet") && scheduledNow(item));
    answerKey = "concierge.data.quiet";
    answerValues.places = quiet.map(item => labels(item)).join("; ");
    sceneTarget = quiet[0]?.scene || null;
    sceneLabel = quiet[0] ? t(`facility.${quiet[0].id}`, quiet[0].name) : "";
  } else if (has(/pool|piscine|swim|مسبح|سباحة/)) {
    answerKey = "concierge.answer.facilities";
    sceneTarget = "pool";
    sceneLabel = t("facility.pool");
  } else if (has(/restaurant|dinner|dining|table|مطعم|diner|mare/)) {
    answerKey = "concierge.answer.dining";
    sceneTarget = "dining";
    sceneLabel = t("facility.restaurant");
  } else if (has(/room|suite|chambre|غرفة/)) {
    answerKey = "concierge.answer.rooms";
    actionTarget = "stay";
  } else if (has(/book|reserve|check|reserv|حجز/)) {
    answerKey = "concierge.answer.booking";
    actionTarget = "booking";
  } else if (has(/pay|payment|paiement|دفع/)) {
    answerKey = "concierge.answer.payment";
  } else if (has(/hour|check-in|checkout|heure|وقت/)) {
    answerKey = "concierge.answer.hours";
  }
  const answer = document.createElement("p");
  answer.className = "assistant-message";
  answer.textContent = t(answerKey).replace(/\{(\w+)\}/g, (_, key) => answerValues[key] || "");
  messages.append(answer);
  if (sceneTarget) {
    const explore = document.createElement("button");
    explore.type = "button";
    explore.className = "assistant-action";
    explore.dataset.conciergeScene = sceneTarget;
    explore.textContent = t("concierge.action.scene").replace("{place}", sceneLabel);
    messages.append(explore);
  }
  if (actionTarget) {
    const action = document.createElement("a");
    action.className = "assistant-action";
    action.href = `#${actionTarget}`;
    action.textContent = actionTarget === "booking" ? t("concierge.action.booking") : t("concierge.action.explore");
    messages.append(action);
  }
  input.value = "";
  messages.scrollTop = messages.scrollHeight;
});

$("#concierge-messages").addEventListener("click", event => {
  const button = event.target.closest("[data-concierge-scene]");
  if (!button) return;
  const target = button.dataset.conciergeScene;
  setConcierge(false);
  $("#hotel-3d").scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => window.dispatchEvent(new CustomEvent("solera:open-scene", { detail: { scene: target } })), 350);
});

$("#concierge-messages").addEventListener("click", event => {
  const action = event.target.closest("[data-action]");
  if (!action) return;
  const targetId = action.dataset.action;
  setConcierge(false);
  document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
});

const hero = $(".hero");
const heroImage = $(".hero-image");
if (window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
  hero.addEventListener("pointermove", event => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    heroImage.style.transform = `scale(1.045) translate(${x * -9}px, ${y * -7}px)`;
  });
  hero.addEventListener("pointerleave", () => { heroImage.style.transform = ""; });
}

initHotelScene($("#hotel-canvas"));
