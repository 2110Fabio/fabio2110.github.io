// ===== 1. EFFETTO TYPING ALL'APERTURA =====
const cmdText = "fastfetch";
const typedCmd = document.getElementById("typed-cmd");
const introCursor = document.getElementById("intro-cursor");
let charIndex = 0;

function typeIntro() {
  if (charIndex < cmdText.length) {
    typedCmd.textContent += cmdText.charAt(charIndex);
    charIndex++;
    setTimeout(typeIntro, 85);
  } else {
    introCursor.style.display = "none";
    document.getElementById("fastfetch-section").classList.add("visible");
    setTimeout(() => {
      document.getElementById("tree-section").classList.add("visible");
    }, 250);
  }
}

// ===== 2. UPTIME DINAMICO (dal 21/10/2006) =====
function initUptime() {
  const uptimeEl = document.getElementById("uptime");
  if (!uptimeEl) return;

  const birthDate = new Date(2006, 9, 21); // Mese 9 = Ottobre (in JS si parte da 0)
  const now = new Date();

  let years = now.getFullYear() - birthDate.getFullYear();
  let months = now.getMonth() - birthDate.getMonth();
  let days = now.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  uptimeEl.textContent = `${years}y ${months}m ${days}d`;
}

// ===== 3. NOW PLAYING REALE (Lanyard + Discord + Spotify) =====
const DISCORD_USER_ID = "1052912833093980240"; // <-- Incolla qui il tuo ID numerico

let spotifyStart = 0;
let spotifyEnd = 0;
let isListening = false;

async function fetchLanyard() {
  const trackEl = document.getElementById("np-track");
  const progressEl = document.getElementById("np-progress");
  if (!trackEl || !progressEl) return;

  if (!DISCORD_USER_ID || DISCORD_USER_ID === "TUO_ID_DISCORD") {
    trackEl.textContent = "Inserisci il tuo ID Discord in script.js";
    progressEl.style.width = "0%";
    return;
  }

  try {
    const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`);
    const json = await res.json();

    if (json.success && json.data && json.data.listening_to_spotify && json.data.spotify) {
      const sp = json.data.spotify;
      isListening = true;
      spotifyStart = sp.timestamps.start;
      spotifyEnd = sp.timestamps.end;
      trackEl.textContent = `${sp.artist} - ${sp.song}`;
      updateProgressBar();
    } else {
      isListening = false;
      trackEl.textContent = "Nulla in riproduzione";
      progressEl.style.width = "0%";
    }
  } catch (err) {
    isListening = false;
    trackEl.textContent = "Offline / Errore Lanyard";
    progressEl.style.width = "0%";
  }
}

function updateProgressBar() {
  if (!isListening || !spotifyStart || !spotifyEnd) return;
  const now = Date.now();
  const total = spotifyEnd - spotifyStart;
  const current = Math.max(0, Math.min(total, now - spotifyStart));
  const pct = (current / total) * 100;
  const progressEl = document.getElementById("np-progress");
  if (progressEl) {
    progressEl.style.width = `${pct}%`;
  }
}

function initNowPlaying() {
  fetchLanyard();
  setInterval(fetchLanyard, 10000);     // Controlla Lanyard ogni 10 secondi
  setInterval(updateProgressBar, 1000); // Aggiorna la barra ogni secondo
}

// Avvio di tutto
window.addEventListener("DOMContentLoaded", () => {
  typeIntro();
  initUptime();
  initNowPlaying();
});