# Lumen — QML & Qt 6 Build-as-You-Learn Roadmap

An interactive, matte-dark roadmap tailored for building **Lumen** (*"Light upon the unseen"*), an offline automotive diagnostic and fuel-cost app built with **Qt 6**, **QML**, and **C++**.

## Aesthetic & Craft
- **Canvas & Surfaces:** `#000000` canvas, `#0A0A0A` primary surfaces, `#111111` nested cards
- **Borders:** Hairline `1px solid #222222` — zero drop shadows, zero blurry gradients, zero glow
- **Accents:** Signal Green `#22C55E` (active states, progress, OK states) and `#EF4444` (Over Budget / `P9999` error states)
- **Typography:** `Inter` (UI copy) + `JetBrains Mono` (timestamps, hex codes, `.qml` filenames, OBD codes)
- **Motion:** Subtle Framer Motion transitions (`layoutId` tab underline, animated progress rings/bars, accordion notes drawer, screen switcher transitions)

## Project Structure
```
src/
├── data/
│   └── roadmapData.js          # Phases, YouTube video IDs, timestamps, Lumen screen mappings & tasks
├── components/
│   ├── TopBar.jsx              # Sticky Lumen header, live progress ring/bar, Reset Progress
│   ├── TimelineOverview.jsx    # 3-phase flow showing exact parallel overlap with Screens 2–5
│   ├── PhaseView.jsx           # Phase workspace: VideoCards, filter/hide-done checklist, notes drawer
│   ├── VideoCard.jsx           # Split 16:9 YouTube thumbnail card, clickable &t=Xs pills, callouts
│   ├── LumenPreviewWidget.jsx  # Interactive 5-screen mini-preview (Home, Trip OK/Over, OBD Found/Error)
│   ├── RichText.jsx            # Renders backtick tokens (`.qml`, `#hex`, `P0300`, `P9999`) in mono
│   └── Toast.jsx               # Subtle green feedback toast on milestone updates
├── App.jsx                     # Tabs, localStorage persistence, responsive split workspace
├── main.jsx
└── index.css
```

## Run Locally
```bash
npm install
npm run dev
```

To build for production:
```bash
npm run build
npm run preview
```

## Persistence
All checked milestones and per-phase study notes are saved automatically in `localStorage` under:
- `lumen_qml_roadmap_completed_v1`
- `lumen_qml_roadmap_notes_v1`

