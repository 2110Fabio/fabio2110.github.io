<div align="center">

```text
__/\\\\\\\\\\\\\\\_____/\\\\\\\\\_____/\\\\\\\\\\\\\____/\\\\\\\\\\\_______/\\\\\_________/\\\\\\\\\__________/\\\______/\\\_____/\\\\\\\____
 _\/\\\///////////____/\\\\\\\\\\\\\__\/\\\/////////\\\_\/////\\\///______/\\\///\\\_____/\\\///////\\\____/\\\\\\\__/\\\\\\\___/\\\/////\\\__
  _\/\\\______________/\\\/////////\\\_\/\\\_______\/\\\_____\/\\\_______/\\\/__\///\\\__\///______\//\\\__\/////\\\_\/////\\\__/\\\____\//\\\_
   _\/\\\\\\\\\\\_____\/\\\_______\/\\\_\/\\\\\\\\\\\\\\______\/\\\______/\\\______\//\\\___________/\\\/_______\/\\\_____\/\\\_\/\\\_____\/\\\_
    _\/\\\///////______\/\\\\\\\\\\\\\\\_\/\\\/////////\\\_____\/\\\_____\/\\\_______\/\\\________/\\\//_________\/\\\_____\/\\\_\/\\\_____\/\\\_
     _\/\\\_____________\/\\\/////////\\\_\/\\\_______\/\\\_____\/\\\_____\//\\\______/\\\______/\\\//____________\/\\\_____\/\\\_\/\\\_____\/\\\_
      _\/\\\_____________\/\\\_______\/\\\_\/\\\_______\/\\\_____\/\\\______\///\\\__/\\\______/\\\/_______________\/\\\_____\/\\\_\//\\\____/\\\__
       _\/\\\_____________\/\\\_______\/\\\_\/\\\\\\\\\\\\\/___/\\\\\\\\\\\____\///\\\\\/______/\\\\\\\\\\\\\\\_____\/\\\_____\/\\\__\///\\\\\\\/___
        _\///______________\///________\///__\/////////////____\///////////_______\/////_______\///////////////______\///______\///_____\///////_____
```

### `fabio@fabio2110-it:~$` _Sito personale in stile terminale Linux_

![HTML5](https://img.shields.io/badge/HTML5-16181d?style=for-the-badge&logo=html5&logoColor=61afef)
![CSS3](https://img.shields.io/badge/CSS3-16181d?style=for-the-badge&logo=css3&logoColor=61afef)
![JavaScript](https://img.shields.io/badge/JavaScript-16181d?style=for-the-badge&logo=javascript&logoColor=98c379)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-16181d?style=for-the-badge&logo=github&logoColor=e6efff)

</div>

---

## `$ fastfetch` — Cosa include

- **Intro animata** con effetto typing sul comando `fastfetch` e cursore lampeggiante.
- **Tema One Dark** (blu/celeste su sfondo `#16181d`) con font monospace e layout responsive.
- **Griglia a 3 colonne**: `System Info`, `My PC` e `My Devices`.
- **Uptime dinamico** calcolato in automatico in tempo reale (`anni / mesi / giorni`).
- **Widget `Now Playing`** collegato a **Spotify** via **Lanyard API** (Discord) con barra di avanzamento sincronizzata al secondo.
- **Navigazione `tree` statica** con collegamenti a profili, media, social e pagine dedicate alle collezioni.
- **Pagine collezioni indipendenti** (`manga`, `lego`, `funko`), ognuna con il proprio `index.html` e `style.css`.

---

## `$ tree` — Struttura del progetto

```text
.
├── index.html               # Home page (fastfetch + tree)
├── style.css                # Stile One Dark della home
├── script.js                # Typing animation, uptime dinamico e Lanyard API
├── .gitignore               # Ignora file di sistema (es. .DS_Store)
├── README.md                # Questa documentazione
└── collezioni/
    ├── manga/
    │   ├── index.html       # Elenco serie, barre di avanzamento e volumi
    │   └── style.css        # Stile dedicato alla collezione manga
    ├── lego/
    │   ├── index.html       # Elenco set LEGO suddivisi per categoria
    │   └── style.css        # Stile dedicato alla collezione LEGO
    └── funko/
        ├── index.html       # (In arrivo)
        └── style.css        # (In arrivo)
```

---

## `$ nano` — Come aggiornare contenuti

| Cosa modificare | File |
| :--- | :--- |
| Hardware PC, dispositivi, link del `tree` | `index.html` |
| Data di nascita / ID Discord per Lanyard | `script.js` |
| Serie manga, volumi totali e posseduti | `collezioni/manga/index.html` (`const manga = [...]`) |
| Categorie e set LEGO | `collezioni/lego/index.html` (`const lego = [...]`) |
| Colori e spaziature | `style.css` nella cartella corrispondente |

---

## `$ git push` — Pubblicazione

Il sito è pubblicato automaticamente tramite **GitHub Pages** dal branch `main`.

```bash
git add .
git commit -m "Aggiornato sito"
git push
```

<div align="center">

<sub>Made with `&lt;code/&gt;` &amp; caffeine — **fabio@fabio2110-it**</sub>

</div>