# WeekEase — Make Your Week Easier

Built for the **GeeksforGeeks × OpenAI “Build with Codex”** workshop challenge:
*“Build a project that makes your own week easier.”*

## What it does

My recurring weekly annoyance: re-deciding every morning what today should contain.
WeekEase fixes that with one repeated action — **drop each task onto its day, then tick it off**.

- Clear main screen: the whole week (Mon–Sun) as day cards, with total / done / “week eased %” stats and a progress bar.
- One main action: add a task (title + day + category), then check it off.
- **Data persists** in `localStorage`, so tasks survive a refresh.
- **Empty states**: a clear day shows a friendly “Clear day” placeholder instead of a blank box.
- **Wrong-input handling**: empty or too-short titles show a helpful inline error instead of silently failing; storage failures are reported too.
- **Today is highlighted** (and new tasks default to today), so the morning glance lands in the right place.
- **Copy week as Markdown**: one click turns the week into a checklist you can paste into notes, issues, or chat.
- Extras: “Load sample week” to see it populated instantly, “Clear done” to tidy up, per-task delete.

## How to run

No build step, no dependencies.

1. Clone/download this repo.
2. Open `index.html` in any modern browser — that's it.
   (Optional: serve it with `python3 -m http.server 8000` and visit `http://localhost:8000`.)

Try it: click **Load sample week**, tick a task, refresh the page — your progress is still there. Then **Copy week as Markdown** and paste it anywhere.

## Tests

The pure helpers (`todayName`, `weekToMarkdown`) are covered by a dependency-free Node test that extracts them from `index.html`:

```bash
node tests/weekease.test.mjs
```

## One design choice

I chose **localStorage over a backend**: the challenge is a personal weekly annoyance, so zero sign-up and instant loading matter more than sync. Keeping it a single self-contained HTML file also means anyone can open, read, and remix the whole product in one sitting — which fits the “finish it today, but make it feel like a real product” brief.

## Built with

Plain HTML/CSS/JavaScript, planned and built following the workshop Starter Kit workflow (plan → build → test → push to GitHub).
