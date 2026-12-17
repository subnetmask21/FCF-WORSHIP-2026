const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Event begins at 6:00 PM Philippine time on December 19, 2026.
const eventDate = new Date("2026-12-19T18:00:00+08:00").getTime();
const fields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};
const caption = document.getElementById("countdownCaption");

function updateCountdown() {
  const remaining = eventDate - Date.now();
  if (remaining <= 0) {
    Object.values(fields).forEach(field => field.textContent = "00");
    caption.textContent = "IT'S WORSHIP NIGHT — LET EVERYTHING THAT HAS BREATH PRAISE THE LORD!";
    return;
  }
  fields.days.textContent = String(Math.floor(remaining / 86400000)).padStart(2, "0");
  fields.hours.textContent = String(Math.floor((remaining % 86400000) / 3600000)).padStart(2, "0");
  fields.minutes.textContent = String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0");
  fields.seconds.textContent = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);
