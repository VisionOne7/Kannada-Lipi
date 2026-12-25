# ಕನ್ನಡ ಲಿಪಿ (K-Lipi)

<div align="center">

<img src="public/images/logo-mark.png" alt="K-Lipi logo" width="120">

### Karnataka's first programming language in Kannada

**ಕಲಿಯೋಕೆ ಕೋಟಿ ಭಾಷೆ, ಆಡೋಕೆ ಒಂದೇ ಭಾಷೆ**

[**Try it at k-lipi.in**](https://www.k-lipi.in) · [Kids' zone](https://www.k-lipi.in/kids) · [Teachers' guide](https://www.k-lipi.in/teachers) · [Learn & reference](https://www.k-lipi.in/learn)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-3.5.0-D71920.svg)](https://www.k-lipi.in/about)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

Free and open source, built by [VisionOne7](https://www.visionone7.in) for Karnataka's schools.

</div>

---

## About

K-Lipi lets you write real programs entirely in Kannada script, with Kannada numerals, keywords and error messages. Children can learn logic in their mother tongue instead of learning English and programming at the same time.

Everything runs in the browser. There are no accounts, no ads and no tracking, and children's progress stays on their own device.

## Features

**For children (Classes 3–8)**
- 🐢 **Turtle drawing:** `ಮುಂದೆ(೧೦೦)`, `ಬಲಕ್ಕೆ(೯೦)`, `ಬಣ್ಣ("ಕೆಂಪು")` and 12 more commands
- 🎯 **ಆಮೆ ಸಾಹಸ:** 28 game levels, from reaching a mango to loops, functions and drawing Gol Gumbaz, the Mysuru Palace and Hampi's stone chariot, with a kids' certificate
- 🧩 **Block coding:** drag Kannada blocks and see the matching K-Lipi code appear live
- 🎨 **Drawing playground** with ready-made pictures to remix and save as PNG

**For learners**
- 📚 A learning hub: 25 interactive lessons (including turtle drawing and Karnataka data), 42 examples and the full function reference, grouped by topic and searchable, with a completion certificate
- 🗺️ **Code with real Karnataka data:** district population, literacy and area (Census 2011) and a bar chart, e.g. `ಬಾರ್_ಚಾರ್ಟ್(ಹೆಸರುಗಳು, ಸಾಕ್ಷರತೆ)`
- 🏛️ **Karnataka encyclopedia:** a page for each of the 31 districts with its entrepreneurs, industries and taluks, an illustrated timeline, and one search across it all
- 🎵 **Music and shapes:** play swaras in a raga with `ಸ್ವರ_ನುಡಿಸು`, and draw squares, triangles and stars in one line
- 🏆 **My learning:** a learning path per topic and badges for what you've mastered
- 🔎 **Ctrl + K search** for pages, lessons and functions from anywhere
- 🐢 Play and learn: 15 tap-only game steps for young children (classes 1–3), no typing needed
- 🔥 A daily challenge with streaks, plus coding games
- 💡 Friendly errors in simple Kannada, with the faulty line underlined, hints and "did you mean…?"
- ✍️ Autocomplete for keywords, functions and your own variables, plus a variables panel
- ⌨️ On-screen Kannada keyboard and offline English-to-Kannada typing (`mudrisu` → `ಮುದ್ರಿಸು`)
- 💾 "My programs" saved in the browser, `.kl` files, share links, or share code as a picture
- 🌐 Kannada or English interface

**For schools**
- 👩‍🏫 Teachers' guide with grade-wise tracks, a 40-minute lesson plan and a printable worksheet
- 🔗 Assignment links: write a task once, share it, and the site checks each student's answer (no server, no login)
- 📋 Class results: paste students' completion messages to see who finished which assignment, with CSV export
- 📴 Installable app that works offline in computer labs
- 🔒 No login and no personal data collected

**Language**
- Variables, arithmetic, conditions, loops, functions and recursion
- Lists, dictionaries (`ನಿಘಂಟು`) and 70+ built-in functions
- `{ }` blocks for multi-line loops, conditions and functions

## Quick start

```
ಮುದ್ರಿಸು("ನಮಸ್ಕಾರ, ಕರ್ನಾಟಕ!")

ಅ = ೧೦
ಆ = ೨೦
ಮುದ್ರಿಸು("ಮೊತ್ತ: " ಅ + ಆ)

# Draw a star
ಬಣ್ಣ("ಹಳದಿ")
ಪುನರಾವರ್ತನೆ ನ ೧ ರಿಂದ ೫ ವರೆಗೆ: ಮುಂದೆ(೧೫೦) ಬಲಕ್ಕೆ(೧೪೪)

# A function with a multi-line block
ಕಾರ್ಯ ಚೌಕ(ಉದ್ದ): {
    ಪುನರಾವರ್ತನೆ ನ ೧ ರಿಂದ ೪ ವರೆಗೆ: ಮುಂದೆ(ಉದ್ದ) ಬಲಕ್ಕೆ(೯೦)
}
ಚೌಕ(೮೦)
```

The full function reference is in the [learning hub](https://www.k-lipi.in/learn?tab=reference).

## Development

Requires Node.js 18 or newer.

```bash
git clone https://github.com/VisionOne7/Kannada-Lipi.git
cd Kannada-Lipi
npm install
npm run dev       # start the dev server
npm run build     # production build in dist/
npm run preview   # serve the production build
```

Offline support (the service worker) only runs in production builds.

### Project structure

```
src/
├── lib/js/interpreter/   # lexer, parser, runtime, turtle, friendly errors
├── lib/js/turtleCheck.js # checks kids' level drawings
├── components/           # editor, turtle canvas, Blockly editor, header, footer
├── pages/                # one file per route (Learn, Kids, Teachers, Privacy…)
└── data/                 # lessons, examples, challenges, turtle levels, Karnataka data
public/                   # icons, manifest, service worker, sitemap
```

The site is deployed on Vercel. Security headers and the content security policy live in `vercel.json`.

## Contributing

Developers, teachers and Kannada enthusiasts are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Lessons, examples and better Kannada wording are as valuable as code.

To report a security issue, see [SECURITY.md](SECURITY.md).

## Support

If K-Lipi helps you or your school, you can support its development with the **Sponsor** button at the top of this repository, or by starring it and sharing it with a teacher.

## License

[MIT](LICENSE) © 2026 Amoghavarsh Patil. Maintained by [VisionOne7](https://www.visionone7.in).

The Karnataka information on the site is for learning only and is not an official government source.
