# Gyan Chaupar · ज्ञान चौपड़ (Moksha Patam)

<p align="center">
  <img src="assets/hero.png" alt="Gyan Chaupar Frontispiece Artwork" width="680" style="border-radius: 8px;">
</p>

<p align="center">
  <strong>The ancient 72-square Indian board game of karma, virtue, and spiritual liberation.</strong><br>
  <em>Conceived, directed, and brought to life as an Android game by <strong>Gauransh Bansal</strong>.</em>
</p>

<p align="center">
  <a href="https://github.com/gauranshbansal/gyan-chaupar-game/raw/main/assets/Gyan-Chaupar.apk"><img src="https://img.shields.io/badge/Download-APK%20(23.20%20MB)-gold.svg?style=flat-square" alt="Download APK"></a>
  <img src="https://img.shields.io/badge/Platform-Android%208.0%2B-green.svg?style=flat-square" alt="Android Platform">
  <img src="https://img.shields.io/badge/Website-v1.8.2-blue.svg?style=flat-square" alt="Website v1.8.2">
  <img src="https://img.shields.io/badge/APK-v1.5-blue.svg?style=flat-square" alt="APK v1.5">
  <img src="https://img.shields.io/badge/Local%20Play-Offline-purple.svg?style=flat-square" alt="Local play works offline">
  <img src="https://img.shields.io/badge/License-MIT-amber.svg?style=flat-square" alt="MIT License">
</p>

<p align="center">
  <a href="https://gauranshbansal.github.io/gyan-chaupar-game/"><strong>🌐 Official Download Page</strong></a> &nbsp;•&nbsp;
  <a href="https://github.com/gauranshbansal/gyan-chaupar-game/raw/main/assets/Gyan-Chaupar.apk"><strong>⬇ Direct APK Download</strong></a> &nbsp;•&nbsp;
  <a href="https://www.linkedin.com/in/gauransh-bansal-a71223239/"><strong>LinkedIn</strong></a> &nbsp;•&nbsp;
  <a href="https://github.com/gauranshbansal"><strong>GitHub</strong></a>
</p>

---

## 🌿 How This Was Built (The Honest Story)

Website version **1.8** adds the golden monkey-bar animation with mirrored return crossings, the interactive four-guardian explorer with compact icon controls and richer materials, and the recessed Sarpa Dansha stage. Website version **1.8.2** brings the Sarpa Dansha palette, fluted brass and a warm backdrop to the opening animation. The downloadable Android APK is release **1.5**.

The spark was simple: I was scrolling Instagram and stumbled across [this reel](https://www.instagram.com/reel/Dey_O80MbTK/?rpxt=aWE1OXh1eWFpcG1r) explaining how *Snakes and Ladders* was originally a deeply philosophical 72-square Vedic/Jain game called **Gyan Chaupar (Moksha Patam)**. The history fascinated me, and my immediate reaction was: *let's actually make this real*.

I’ve been building small personal apps for a while—like `monyp`, a tool I made to motivate my own savings habits—and I’ve spent years working in storytelling, visuals, and video design. Naturally, I thought: *"I know how to design and tell a story, this should be a cakewalk."*

**Bro, it was not.**

I am not a software engineer by degree. I didn't write the engine lines by hand or manually connect backend pipes. I had **Google AI Studio** handle the heavy coding.

Anyone who has tried taking an AI prompt and turning it into an actual, polished, working mobile game knows that generating code is only part of the journey:
- **The creative vision and lore were mine:** Deciding to revive the authentic 72 squares rather than the colonial 100, designing the carved 3D aesthetic, shaping the Yaksha archetypes, and keeping the Sanskrit roots intact.
- **The persistence and iteration:** Prompting, testing, breaking, re-prompting, fixing bugs, fine-tuning board rules, adjusting the cowrie dice feel, and pushing through hours of trial and error in AI Studio until it worked cleanly.
- **The execution:** Turning raw prototypes into an Android APK with offline local play and online multiplayer rooms.

I build things out of sheer passion and curiosity—when an idea grabs me, I will leverage whatever tools exist to bring it to life. I don't pretend to be a hardcore developer, but I saw a game that deserved to exist, put in the time to see it through, and here we are. The product will speak for itself.

---

## 📜 The Core Concept

Centuries before it was commercialized into *Snakes & Ladders* in 1892, **Gyan Chaupar** was a contemplative map of existence:
- **72 Cosmic Squares** tracing the soul's journey through worldly existence (*Samsara*) toward liberation (*Vaikuntha / Moksha*).
- **Ladders of Virtue (*Dharma Soapan*)**: Virtues like *Daya* (Compassion), *Tapa* (Ascetic discipline), and *Bhakti* (Devotion) propel the player upward.
- **Serpents of Karma (*Sarpa Dansha*)**: Vices like *Krodha* (Wrath), *Lobha* (Greed), and *Irshya* (Envy) swallow the player back to lower planes.
- **Four Yaksha Guardians**: Choose your patron guardian—*Kubera*, *Śaṅkha*, *Padma*, or *Guhyaka*.
- **Three Play Modes**: *Classic Patam*, *Yama's Vacation*, and *Shakti Mode*.

---

## 📲 Android APK Installation

### Specifications
- **Direct Download:** [`assets/Gyan-Chaupar.apk`](assets/Gyan-Chaupar.apk)
- **Release version:** `v1.5` (Android package version `1.0`)
- **File Size:** `23.20 MB` (23,199,065 bytes)
- **Target OS:** Android 8.0 (Oreo) through Android 15+
- **Architecture:** Universal (ARM64, ARMv7, x86_64)
- **Connectivity:** Local play works offline. Online rooms require an internet connection.

### Step-by-Step Sideload
1. Download [`Gyan-Chaupar.apk`](assets/Gyan-Chaupar.apk) to your Android device.
2. Tap the downloaded file in your browser or File Manager.
3. If prompted with *"For your security, your phone is not allowed to install unknown apps"*:
   - Tap **Settings** → toggle **Allow from this source**.
4. Tap **Install** and launch the game.

---

## 🛡️ Cryptographic Integrity (SHA-256)

The v1.5 download of `Gyan-Chaupar.apk` has this SHA-256 checksum:

```text
88E3BC17FDACC12EDBE5D5FA1CBF4DD3211518C777298EA3274AFD6A4E841ED2
```

Verify it locally in terminal:
```bash
# Windows PowerShell
Get-FileHash -Path assets/Gyan-Chaupar.apk -Algorithm SHA256

# Linux / macOS
sha256sum assets/Gyan-Chaupar.apk
```

---

## 🏛️ The Four Yaksha Guardians

| Glyph | Guardian | Epithet | Mechanical Trait |
|:---:|---|---|---|
| **कु** | **Kubera** | Lord of True Wealth | Resilience across squares of greed (*Lobha*) and temporal attachment. |
| **शं** | **Śaṅkha** | The Sacred Resonance | Divine conch sound; dispels serpentine delusions in lower planes. |
| **प** | **Padma** | Lotus Purity | Untainted ascension; bonus progress across virtue ladders. |
| **गु** | **Guhyaka** | Master of Hidden Ways | Mystic knowledge of karmic shortcuts and cowrie dice manipulation. |

---

## 📂 Repository Structure

```text
gyan-chaupar-game/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml      # Automated GitHub Pages CI/CD
├── assets/
│   ├── Gyan-Chaupar.apk          # Official signed Android APK (v1.5, 23.2 MB)
│   ├── SHA256SUMS                # Checksum verification file
│   ├── hero.png                  # Frontispiece cover artwork
│   ├── board.png                 # In-game 72-square board screenshot
│   ├── welcome.png               # Welcome portal screenshot
│   ├── setup.png                 # Player setup and Yaksha selector
│   └── campaign.png              # 10-panel lore tapestry artwork
├── index.html                    # Official APK download landing page
├── CONTRIBUTING.md               # Contribution guidelines
├── LICENSE                       # MIT License
├── README.md                     # Project documentation
└── SECURITY.md                   # Security and integrity policy
```

---

## 👨‍💻 Creator

**Gauransh Bansal**  
*Curious builder, visual storyteller, and creative technologist.*

- **LinkedIn:** [linkedin.com/in/gauransh-bansal-a71223239](https://www.linkedin.com/in/gauransh-bansal-a71223239/)
- **GitHub:** [@gauranshbansal](https://github.com/gauranshbansal)
- **Email:** [gauranshbansal2205@gmail.com](mailto:gauranshbansal2205@gmail.com)

---

## 📄 License

This software is released under the **[MIT License](LICENSE)**. © 2026 Gauransh Bansal.
