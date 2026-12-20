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

window.addEventListener("DOMContentLoaded", () => {
  typeIntro();
  initNowPlaying();
});

// ===== 2. NOW PLAYING =====
const playlist = [
  { track: "Macklemore - Can't Hold Us", duration: 258 },
  { track: "The Weeknd - Blinding Lights", duration: 200 },
  { track: "Daft Punk - Harder, Better, Faster, Stronger", duration: 224 }
];
let currentSong = 0;
let elapsed = 42;

function initNowPlaying() {
  const trackEl = document.getElementById("np-track");
  const progressEl = document.getElementById("np-progress");

  function render() {
    const song = playlist[currentSong];
    trackEl.textContent = song.track;
    const pct = Math.min(100, (elapsed / song.duration) * 100);
    progressEl.style.width = `${pct}%`;
  }

  render();
  setInterval(() => {
    elapsed++;
    if (elapsed >= playlist[currentSong].duration) {
      elapsed = 0;
      currentSong = (currentSong + 1) % playlist.length;
    }
    render();
  }, 1000);
}