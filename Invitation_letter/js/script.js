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

// Pasang link ke tombol #gcal-btn setelah halaman selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  const gcalBtn = document.getElementById("gcal-btn");

  if (gcalBtn) {
    gcalBtn.href = buildGoogleCalendarUrl(dateEvent);
  }
});
