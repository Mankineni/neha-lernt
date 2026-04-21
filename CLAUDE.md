# CLAUDE.md - Neha's Learning Companion

## Project Overview

**App Name:** Neha Lernt (Neha Learns)
**Purpose:** A daily practice Progressive Web App (PWA) to help Neha, a 4th-grade student in Baden-Württemberg, Germany, strengthen her Mathematics and German language skills through adaptive daily practice.
**Target User:** Neha — 4th standard (Klasse 4) student following the Baden-Württemberg Bildungsplan for the Grundschule.
**Deployment:** Built with Claude Code, hosted on GitHub Pages, accessible via mobile browser URL.

---

## Core Requirements

### 1. Curriculum Alignment
- All content aligns with the **Baden-Württemberg Bildungsplan 2016, Grundschule Klasse 4** for:
  - **Mathematik** (Mathematics)
  - **Deutsch** (German language — grammar and Rechtschreibung, not literature)
- Language of instruction for German questions: German (with short English hints where helpful).
- Language of instruction for Math questions: German terminology, with clear English fallback where it helps comprehension.

### 2. Daily Practice Flow
When Neha opens the app:
1. She sees the **Home screen** with current level, streak, and two big cards: **Mathe** and **Deutsch**.
2. Each session presents:
   - **1 Math question** (from her current Math level)
   - **1 German question** (from her current German level)
3. She selects or types an answer.
4. On **correct answer**: positive feedback + short explanation of why.
5. On **wrong answer**: the app shows the correct answer **with a worked example** explaining the concept step by step, in language a 9–10-year-old understands.
6. Every answered question is saved to history.

### 3. Leveling System (0–10)

| Level | Difficulty | Description |
|-------|-----------|-------------|
| 0 | Einsteiger | Revision from Klasse 3 |
| 1–2 | Leicht | Easy warmup, early Klasse 4 |
| 3–4 | Mittel | Klasse 4 standard |
| 5–6 | Fortgeschritten | Klasse 4 advanced |
| 7–8 | Schwer | Challenge problems |
| 9–10 | Experte | Klasse 5 preview |

- **Each level contains 10 questions per subject.**
- Neha must get **≥7/10 correct** to unlock the next level.
- If she scores <7/10, the level repeats with the questions shuffled.
- She can replay any completed level to improve her score.

### 4. Math Topic Coverage (Klasse 4 Baden-Württemberg)
Questions across the levels cover:
- Zahlenraum bis 1 000 000 — Stellenwerte, Runden, Überschlagen
- Addition und Subtraktion — halbschriftlich und schriftlich
- Multiplikation und Division — kleines Einmaleins sicher, schriftliche Multiplikation (einstellige Faktoren), schriftliche Division (einstellige Divisoren)
- Größen: Längen (mm/cm/m/km), Gewichte (g/kg/t), Zeit (s/min/h), Geld (Cent/Euro), Hohlmaße (ml/l)
- Sachrechnen / Textaufgaben (Alltagsbezug)
- Geometrie: Umfang und Flächeninhalt beim Rechteck/Quadrat, Winkelarten (spitz/rechts/stumpf), Körper (Würfel, Quader)
- Symmetrie, Muster, Zahlenfolgen
- Einführung Brüche: 1/2, 1/4, 3/4, einfache Bruchteile von Mengen
- Einführung Dezimalzahlen — vor allem bei Geldbeträgen
- Kombinatorik und Wahrscheinlichkeit (ganz einfach)

### 5. German Topic Coverage (Klasse 4 Baden-Württemberg)
Grammar focus:
- **Wortarten** — Nomen, Verb, Adjektiv, Artikel (bestimmt/unbestimmt), Pronomen (Grundlagen)
- **Zeitformen** — Präsens, Präteritum, Perfekt (Plusquamperfekt nur am Rande)
- **Satzglieder** — Subjekt, Prädikat, Objekt (Einführung)
- **Die vier Fälle** — Nominativ, Akkusativ, Dativ, Genitiv (Einführung durch Fragen)
- **Rechtschreibung** — Großschreibung, Doppelkonsonanten, Dehnung mit ie / ih / ieh / Dehnungs-h, Schärfung (ck, tz), das/dass (Einführung), s/ss/ß (Grundlagen)
- **Zeichensetzung** — Satzschluss, Kommas in Aufzählungen, wörtliche Rede (Einführung)
- **Wortfamilien und Wortbildung** — zusammengesetzte Wörter, Wortstamm erkennen
- **Starke und schwache Verben** — einführend
- **Wortschatz** — Synonyme, Gegensätze, Oberbegriffe

### 6. Rating / Report System (Schulnoten-Style)
After every **3 levels completed per subject**, Neha receives a **Zeugnis-style report** (German school grading):

| Note | Bezeichnung | Bereich |
|------|-------------|---------|
| 1 | sehr gut      | 90–100% |
| 2 | gut           | 75–89%  |
| 3 | befriedigend  | 60–74%  |
| 4 | ausreichend   | 45–59%  |
| 5 | mangelhaft    | 20–44%  |
| 6 | ungenügend    | 0–19%   |

The report shows:
- Overall Note per subject
- Strengths (topics with high accuracy)
- Areas to improve (topics with low accuracy)
- Motivational message in German + English

### 7. History & Review
- All Q&A stored with: question, her answer, correct answer, explanation, topic, level, subject, timestamp, correct/wrong flag.
- **History tab** shows filterable list (by subject, by level, by correct/wrong).
- Tap any history item to see the full explanation again.
- Option to **review only wrong answers** for targeted practice.

---

## UI / UX Design

### Layout Principles
- **Mobile-first** (designed for phone screen, works on tablet/desktop).
- **Two-tab main navigation** at bottom: **📐 Mathe** and **📖 Deutsch**.
- **Top bar:** App name, streak counter (🔥).
- **Hamburger/menu icon** for: History, Reports (Zeugnis), Settings, About.
- Colors: calm, kid-friendly — soft blue for Math, warm orange for German, green for correct, red (gentle) for wrong.
- Font: large, readable (min 16 px body, 20 px+ for questions).
- Buttons: big tap targets (min 48×48 px).

### Screens
1. **Home / Dashboard** — Level cards for both subjects, streak, per-card "Starten" or "Weitermachen" button.
2. **Quiz screen** — One question at a time, answer input, submit, feedback card, Zurück/Weiter navigation.
3. **History** — Scrollable list, filters, review-wrong entry point.
4. **Zeugnis (Report)** — Generated after 3 levels per subject, shareable / downloadable as PNG.
5. **Settings** — Clear history, export data, about.

---

## Technical Architecture

### Stack
- **Frontend:** Vanilla HTML + CSS + JavaScript (no build step, GitHub-Pages-friendly).
- **Styling:** Plain CSS with CSS variables for theming.
- **Storage:** `localStorage` for everything (questions answered, progress, levels, history). No backend.
- **PWA:** manifest.json + service worker for offline support and "Add to Home Screen".
- **Hosting:** GitHub Pages from `main` branch (root).

### Data Model (localStorage keys)
```
neha.progress.math   = { currentLevel, completedLevels: [{level, score, date}] }
neha.progress.german = { currentLevel, completedLevels: [{level, score, date}] }
neha.history         = [ { id, subject, level, topic, question, options?, userAnswer, correctAnswer, explanation, isCorrect, timestamp } ]
neha.streak          = { count, lastDate }
neha.settings        = { theme, language }
neha.session         = { subject, level, questions[], answers[], drafts, index, startedAt, finalized }
```

### Question Bank Structure
Questions stored as static JSON files:
```
/data/math/level-0.json
/data/math/level-1.json
...
/data/math/level-10.json
/data/german/level-0.json
...
/data/german/level-10.json
```

Each question object:
```json
{
  "id": "math-l3-q5",
  "topic": "Schriftliche Multiplikation",
  "type": "multiple_choice" | "text_input" | "number_input",
  "question": "Wie viel ist 24 · 6?",
  "options": ["124", "144", "148", "164"],
  "correctAnswer": "144",
  "explanation": "…",
  "hints": ["…"]
}
```

### File Structure
```
/
├── index.html
├── manifest.json
├── service-worker.js
├── /css
│   └── styles.css
├── /js
│   ├── app.js          # main logic & routing
│   ├── storage.js      # localStorage wrapper
│   ├── quiz.js         # quiz flow
│   ├── history.js      # history rendering
│   ├── report.js       # Zeugnis generation
│   └── questions.js    # question loader
├── /data
│   ├── /math
│   └── /german
├── /icons
│   ├── icon-192.png
│   └── icon-512.png
├── /scripts
│   ├── gen-icons.js    # dev: regenerates the NL PNGs
│   └── rebrand.js      # dev: one-shot rebrand script used at copy time
└── README.md
```

---

## Development Guidelines

1. **Keep it simple.** No unnecessary dependencies. Must run on GitHub Pages with zero build step.
2. **Mobile-first CSS** — test at 360 px width minimum.
3. **Accessibility** — semantic HTML, proper labels, keyboard navigation, ARIA where useful.
4. **Age-appropriate** — Neha is 9–10 years old. Keep tone encouraging, never condescending. Short sentences, one idea per line in explanations.
5. **German primary; short English hints** in brackets for bilingual support.
6. **No external API calls at runtime.** Everything works offline after first load (html2canvas for Zeugnis export is the only CDN load, and it's lazy + optional).
7. **Question quality matters more than quantity.** Each question must have a clear, pedagogically sound explanation.
8. **Commit often.** Small, focused commits with clear messages.
9. **Test on actual mobile** — Neha will use this on a phone.

---

## Success Criteria

- Neha opens the app daily and completes at least 1 Math + 1 German question.
- After 4 weeks, she has completed at least levels 0–3 in both subjects.
- She can see clear progress through the Zeugnis reports.
- App works offline after first load.
- App loads in <2 seconds on a mid-range Android phone.
