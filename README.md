# How Corrupt Governments Operate

### The Meridian Archive — An Interactive Archive of the Republic of Meridia, 1912–1919

An interactive, browser-based lesson in how democracies are hollowed out from the inside. You play a junior archivist at the National Archive of the Republic of Meridia, piecing together how a young republic became a corrupt and authoritarian state — not through a single coup, but through favors, fear, money, and lies.

## What's inside

- **Front page** (`index.html`) — the archive's reader and entry point.
- **Case Files index** (`chapters.html`) — all seven case files plus the epilogue at a glance.
- **Case Files 01–07** (`chapter-1.html` … `chapter-7.html`) — each file contains sub-lessons, primary-source documents, a playable simulation, and a debrief naming the real-world political-science concepts:
  1. **A Favor Remembered** — favors, reciprocity, and the beginning of a network
  2. **The Ballot Box** — elections, machine politics, and turnout
  3. **The Balance of Books** — procurement, kickbacks, and the budget
  4. **The Loyalty Register** — surveillance, informants, and the secret police
  5. **The Headline Press** — propaganda, censorship, and manufactured consent
  6. **The Enemy Factory** — scapegoating, emergency powers, and the security state
  7. **The Reformers' Gambit** — courts, opposition, and the guardrails that hold — or fail
- **Case File 08** (`chapter-8.html`) — *The Next Morning*, a cinematic epilogue set in 1918–1919. One continuous reading: no simulation and no examination. It follows the "good" ending of Case File 07 and shows what it takes to keep a republic alive.
- **`Chapters.md`** — full outline: sub-lessons, cast, mechanics, and learning map.

## Running it

No build step and no dependencies. Open `index.html` in a browser, or serve the folder:

```sh
python -m http.server 8000
# then visit http://localhost:8000
```

The site works straight from `file://` as well. Display fonts load from Google Fonts; offline, it falls back to system serif and sans-serif faces.

## Project structure

```
index.html          Front page
chapters.html       Case Files index
chapter-1.html … chapter-8.html
Chapters.md         Full story outline and learning map
assets/
  css/style.css     All styling, including the epilogue's cinematic layout and print rules
  img/seal.svg      Archive seal (also the favicon)
  js/               One script per simulation, plus shared navigation and epilogue scripts
```

All scripts are vanilla JavaScript with no frameworks, no bundler, and no external data. Progress within a case file lives in the page session; nothing is stored or sent anywhere.

## A note on the history

Meridia, Veyra, and every person in the archive are fictional. The mechanisms are not: each case file maps its story to real concepts — clientelism, rent-seeking, regulatory capture, machine politics, surveillance, media capture, emergency powers, and institutional resilience — so the story can be read as a model for how real republics erode.
