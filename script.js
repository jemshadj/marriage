(() => {
  const data = window.WEDDING || {};
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element && value !== undefined && value !== null) element.textContent = value;
  };
  const couple = [data.partnerOne || "Your Name", data.partnerTwo || "Your Partner"];

  // Cover and invitation text
  setText("cover-arabic", data.coverArabic);
  setText("cover-transliteration", data.coverTransliteration);
  setText("cover-label", data.coverLabel);
  setText("cover-partner-one", couple[0]);
  setText("cover-partner-two", couple[1]);
  setText("cover-ampersand", data.coverConnector || "&");
  setText("cover-date", data.dateLabel);
  setText("cover-bottom-note", data.coverBottomNote);
  setText("open-caption", data.openCaption);
  setText("brand-label", couple.join(" & "));
  setText("hero-kicker", data.heroKicker);
  setText("hero-arabic", data.coverArabic);
  setText("hero-partner-one", couple[0]);
  setText("hero-partner-two", couple[1]);
  setText("hero-date", data.dateLabel);
  setText("intro-arabic", data.introArabic);
  setText("intro-translation", data.introTranslation);
  setText("invitation-message", data.invitationMessage);
  setText("event-date", data.dateLabel);
  setText("event-time", data.time ? formatTime(data.time) : "Time to be announced");
  setText("venue-name", data.venueName || "Your wedding venue");
  setText("venue-address", data.venueAddress || "Your venue address");
  setText("groom-name", data.groomName || "Groom's name");
  setText("groom-parents", data.groomParents || "");
  setText("groom-address", data.groomAddress || "");
  setText("bride-name", data.brideName || "Bride's name");
  setText("bride-parents", data.brideParents || "");
  setText("bride-address", data.brideAddress || "");
  setText("dua-arabic", data.duaArabic);
  setText("dua-text", data.dua);
  setText("dua-source", data.duaSource);
  setText("rsvp-message", data.rsvpMessage);
  setText("footer-names", couple.join(" & "));
  setText("footer-blessing", data.footerBlessing);
  setText("footer-year", "© " + new Date().getFullYear());

  const mapLink = document.getElementById("map-link");
  if (mapLink) { const destination = data.venueAddress || data.venueName || "wedding venue"; mapLink.href = data.mapsUrl || "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(destination); }
  const rsvpLink = document.getElementById("rsvp-link");
  if (rsvpLink && data.rsvpUrl) rsvpLink.href = data.rsvpUrl;

  function formatTime(value) {
    const parts = value.split(":");
    if (parts.length !== 2) return value;
    const date = new Date();
    date.setHours(Number(parts[0]), Number(parts[1]));
    return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }

  // Reveal the full invitation only after the cover is opened.
  const cover = document.getElementById("invitation-cover");
  const openButton = document.getElementById("open-invitation");
  const site = document.getElementById("invitation-site");
  let opened = false;
  function openInvitation() {
    if (opened) return;
    opened = true;
    cover.classList.add("is-opening");
    document.body.classList.remove("cover-active");
    site.classList.add("is-visible");
    site.setAttribute("aria-hidden", "false");
    if (data.musicUrl) document.getElementById("music-control").hidden = false;
    window.setTimeout(() => {
      cover.hidden = true;
      document.getElementById("home").scrollIntoView({ behavior: "smooth" });
    }, 1050);
  }
  cover?.addEventListener("click", openInvitation);

  // Countdown uses the visitor's local time. Set date in YYYY-MM-DD and time in HH:MM.
  function updateCountdown() {
    if (!data.date) return;
    const [year, month, day] = data.date.split("-").map(Number);
    const [hour, minute] = (data.time || "00:00").split(":").map(Number);
    const target = new Date(year, month - 1, day, hour, minute, 0).getTime();
    const remaining = target - Date.now();
    if (remaining <= 0) {
      setText("countdown-title", data.countdownPassedMessage || "The day has arrived — or what a beautiful memory it made");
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

  // Scroll-in transitions, activated after opening the cover.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-revealed"));
  }

  const audio = document.getElementById("background-music");
  const musicControl = document.getElementById("music-control");
  const musicToggle = document.getElementById("music-toggle");
  const musicIcon = document.getElementById("music-icon");
  const musicLabel = document.getElementById("music-label");
  const volume = document.getElementById("music-volume");
  if (audio && data.musicUrl) {
    audio.src = data.musicUrl; audio.volume = Number(data.musicVolume ?? 0.22); volume.value = String(audio.volume);
    musicToggle.addEventListener("click", async () => {
      if (audio.paused) { try { await audio.play(); musicIcon.textContent = "Ⅱ"; musicLabel.textContent = "PAUSE MUSIC"; musicToggle.setAttribute("aria-pressed", "true"); } catch (error) { musicLabel.textContent = "CHECK MUSIC FILE"; } }
      else { audio.pause(); musicIcon.textContent = "♫"; musicLabel.textContent = "PLAY MUSIC"; musicToggle.setAttribute("aria-pressed", "false"); }
    });
    volume.addEventListener("input", () => { audio.volume = Number(volume.value); });
    audio.addEventListener("error", () => { musicLabel.textContent = "CHECK MUSIC FILE"; });
  } else { musicControl.hidden = true; }

  document.getElementById("calendar-button")?.addEventListener("click", () => {
    if (!data.date) return;
    const p = data.date.split("-").map(Number); const t = (data.time || "00:00").split(":").map(Number);
    const start = new Date(p[0], p[1]-1, p[2], t[0], t[1]); const end = new Date(start.getTime()+7200000);
    const stamp = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Wedding Invitation//EN","BEGIN:VEVENT","UID:wedding-invitation@example.com","DTSTAMP:"+stamp(new Date()),"DTSTART:"+stamp(start),"DTEND:"+stamp(end),"SUMMARY:"+couple.join(" & ")+" - Wedding","LOCATION:"+(data.venueName||"")+" "+(data.venueAddress||""),"END:VEVENT","END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], {type:"text/calendar"})); const a = document.createElement("a"); a.href=url; a.download="wedding-invitation.ics"; a.click(); URL.revokeObjectURL(url);
  });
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