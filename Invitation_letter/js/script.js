// =========================================
// KONFIGURASI DETAIL ACARA
// =========================================
const dateEvent = {
  title: "Our Little Date 💜",
  // Format waktu lokal WIB (UTC+7): YYYY-MM-DDTHH:mm:ss+07:00
  startDate: "2026-12-26T16:00:00+07:00",
  endDate: "2026-12-26T20:00:00+07:00",
  location: "A surprise location! ✨",
  details: [
    "You've been cordially invited to a special day out!",
    "",
    "Outfit Theme: Casual & Cozy",
    "Dress Code Palette: Lavender, Denim Blue, Soft Cream, White",
    "",
    "Can't wait to see you! 💜",
  ].join("\n"),
};

// Ubah Date ke format Google Calendar (UTC): YYYYMMDDTHHmmssZ
function formatToGoogleCalendarUTC(dateString) {
  const date = new Date(dateString);
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

// Bangun URL Google Calendar
function buildGoogleCalendarUrl(event) {
  const baseUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE";
  const startUTC = formatToGoogleCalendarUTC(event.startDate);
  const endUTC = formatToGoogleCalendarUTC(event.endDate);

  const params = new URLSearchParams({
    text: event.title,
    dates: `${startUTC}/${endUTC}`,
    details: event.details,
    location: event.location,
  });

  return `${baseUrl}&${params.toString()}`;
}

// =========================================
// HOVER & TAP TYPEWRITER POPOVER (FLOWERS & OUTFIT)
// =========================================
const tooltipMessages = {
  flowerLeft:
    "Why this theme? Because purple feels warm, calm, and a little magical—just like spending time with you. ✨",
  flowerRight:
    "Three gerberas mean happiness, gentle affection, and 'I'm glad you're here.' 🌸",
  outfitInspo:
    "Mix a cozy knit or layered piece with relaxed bottoms and comfy shoes—warm, effortless, and easy to move around in. ✨",
};

function setupHoverTapTypewriter(selector, message) {
  const container = document.querySelector(selector);
  if (!container) return;

  const textEl = container.querySelector(".typewriter-text");
  let typingTimer = null;
  let charIndex = 0;
  let isOpen = false;

  function startTyping() {
    clearInterval(typingTimer);
    charIndex = 0;
    if (textEl) textEl.textContent = "";

    typingTimer = setInterval(() => {
      if (!textEl) return;
      if (charIndex < message.length) {
        textEl.textContent += message.charAt(charIndex);
        charIndex++;
      } else {
        clearInterval(typingTimer);
      }
    }, 30);
  }

  function stopTyping() {
    clearInterval(typingTimer);
    charIndex = 0;
    if (textEl) textEl.textContent = "";
  }

  function openPopover() {
    isOpen = true;
    container.classList.add("is-active");
    startTyping();
  }

  function closePopover() {
    isOpen = false;
    container.classList.remove("is-active");
    stopTyping();
  }

  // Desktop: hover
  container.addEventListener("mouseenter", openPopover);
  container.addEventListener("mouseleave", closePopover);

  // Mobile / Tablet: tap / click
  container.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isOpen) {
      closePopover();
    } else {
      closeAllPopovers(container);
      openPopover();
    }
  });

  container.addEventListener("force-close", closePopover);

  container.addEventListener("focus", () => {
    if (!isOpen) openPopover();
  });

  container.addEventListener("blur", closePopover);
}

function closeAllPopovers(exceptEl = null) {
  document
    .querySelectorAll(
      ".flower-interactive.is-active, .outfit-interactive.is-active",
    )
    .forEach((el) => {
      if (el !== exceptEl) {
        el.dispatchEvent(new Event("force-close"));
      }
    });
}

// =========================================
// INISIALISASI SAAT HALAMAN SIAP
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  const gcalBtn = document.getElementById("gcal-btn");
  if (gcalBtn) {
    gcalBtn.href = buildGoogleCalendarUrl(dateEvent);
  }

  setupHoverTapTypewriter(
    ".flower-left .flower-interactive",
    tooltipMessages.flowerLeft,
  );
  setupHoverTapTypewriter(
    ".flower-right .flower-interactive",
    tooltipMessages.flowerRight,
  );
  setupHoverTapTypewriter(".outfit-interactive", tooltipMessages.outfitInspo);
});

document.addEventListener("click", () => {
  closeAllPopovers();
});
