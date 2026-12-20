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
    // Nasconde il cursore iniziale e mostra le sezioni
    introCursor.style.display = "none";
    document.getElementById("fastfetch-section").classList.add("visible");
    setTimeout(() => {
      document.getElementById("tree-section").classList.add("visible");
    }, 250);
    setTimeout(() => {
      document.getElementById("terminal-section").classList.add("visible");
    }, 450);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  typeIntro();
  initNowPlaying();
});

// ===== 2. NOW PLAYING (finto player dinamico personalizzabile) =====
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

// ===== 3. BARRA COMANDI CON EASTER EGG =====
const input = document.getElementById("terminal-input");
const output = document.getElementById("terminal-output");

function printLine(text, className = "") {
  const div = document.createElement("div");
  div.className = `term-line ${className}`;
  div.innerHTML = text;
  output.appendChild(div);
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

const commands = {
  help: () =>
    printLine(
      `Comandi disponibili:\n  <span class="command">whoami</span>   - chi sono\n  <span class="command">ls</span>       - elenca le cartelle\n  <span class="command">date</span>     - data e ora attuale\n  <span class="command">music</span>    - cosa sto ascoltando\n  <span class="command">matrix</span>   - attiva/disattiva tema Matrix\n  <span class="command">clear</span>    - pulisce il terminale\n  <span class="command">???</span>      - prova a trovare gli easter egg 👀`
    ),
  whoami: () => printLine("fabio — studente ITPS, builder e smanettone.", "ok"),
  ls: () => printLine("github/   progetti/   contatti/   .secret", "ok"),
  date: () => printLine(new Date().toLocaleString("it-IT")),
  music: () => printLine(`In riproduzione: ${playlist[currentSong].track}`, "ok"),
  matrix: () => {
    document.body.classList.toggle("theme-matrix");
    const active = document.body.classList.contains("theme-matrix");
    printLine(active ? "Wake up, Neo..." : "Tornato alla realtà.", "ok");
  },
  clear: () => {
    output.innerHTML = "";
  },
  // Easter egg nascosti
  secret: () => printLine("🎉 Hai trovato il segreto! Prova anche: sudo rm -rf /", "ok"),
  "sudo rm -rf /": () => printLine("Bel tentativo 😄 Non ti lascio cancellare il mio sito.", "err"),
  sudo: () => printLine("fabio is not in the sudoers file. This incident will be reported.", "err"),
  hello: () => printLine("Ciao! Benvenuto nel mio terminale.", "ok"),
  ciao: () => printLine("Ehilà! Scrivi 'help' se vuoi esplorare.", "ok")
};

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const raw = input.value.trim();
    const cmd = raw.toLowerCase();
    input.value = "";

    if (!raw) return;

    printLine(`<span class="user-host">fabio@fabio2110-it</span>:~$ ${raw}`);

    if (commands[cmd]) {
      commands[cmd]();
    } else {
      printLine(`comando non trovato: ${raw}. Digita 'help'.`, "err");
    }
  }
});