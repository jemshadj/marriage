(() => {
  const data = window.WEDDING || {};
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element && value !== undefined && value !== null) element.textContent = value;
  };

  const couple = [data.partnerOne || "Your Name", data.partnerTwo || "Your Partner"];
  setText("brand-label", couple.join(" & "));
  setText("partner-one", couple[0]);
  setText("partner-two", couple[1]);
  setText("footer-names", couple.join(" & "));
  setText("hero-kicker", data.heroKicker);
  setText("invitation-message", data.invitationMessage);
  setText("event-date", data.dateLabel || data.date || "Your wedding date");
  setText("hero-date", data.dateLabel || data.date || "YOUR WEDDING DATE");
  setText("event-time", data.time ? formatTime(data.time) : "Time to be announced");
  setText("venue-name", data.venueName || "Your wedding venue");
  setText("venue-address", data.venueAddress || "Your venue address");
  setText("groom-name", data.groomName || "Groom's name");
  setText("groom-parents", data.groomParents || "");
  setText("groom-address", data.groomAddress || "");
  setText("bride-name", data.brideName || "Bride's name");
  setText("bride-parents", data.brideParents || "");
  setText("bride-address", data.brideAddress || "");
  setText("dua-text", data.dua);
  setText("dua-source", data.duaSource);
  setText("rsvp-message", data.rsvpMessage);
  setText("footer-year", "© " + new Date().getFullYear());

  const mapLink = document.getElementById("map-link");
  if (mapLink) {
    if (data.mapsUrl) mapLink.href = data.mapsUrl;
    else {
      mapLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(data.venueAddress || data.venueName || "wedding venue");
    }
  }
  const rsvpLink = document.getElementById("rsvp-link");
  if (rsvpLink && data.rsvpUrl) rsvpLink.href = data.rsvpUrl;

  function formatTime(value) {
    const parts = value.split(":");
    if (parts.length !== 2) return value;
    const date = new Date();
    date.setHours(Number(parts[0]), Number(parts[1]));
    return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }

  function updateCountdown() {
    if (!data.date) return;
    const [year, month, day] = data.date.split("-").map(Number);
    const [hour, minute] = (data.time || "00:00").split(":").map(Number);
    const target = new Date(year, month - 1, day, hour, minute, 0).getTime();
    const now = Date.now();
    const remaining = target - now;
    if (remaining <= 0) {
      setText("countdown-title", "The day has arrived — or what a beautiful memory it made");
      ["days", "hours", "minutes", "seconds"].forEach(id => setText(id, "00"));
      return;
    }
    setText("days", String(Math.floor(remaining / 86400000)).padStart(2, "0"));
    setText("hours", String(Math.floor((remaining % 86400000) / 3600000)).padStart(2, "0"));
    setText("minutes", String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0"));
    setText("seconds", String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0"));
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const menuButton = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      menuButton.textContent = open ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    }));
  }
})();