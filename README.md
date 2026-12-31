# TaskFlow

A Kanban board that runs in your browser and remembers your tasks. Built with plain HTML, CSS and JavaScript (no libraries) for the SkillMe web development internship.

**Live demo:** https://phulreaditi.github.io/taskflow/

![TaskFlow board](screenshot.png)

## Features

- Three columns: **To Do**, **In Progress** and **Done**, each with a live task count
- **Add tasks** with a title and a priority (Low, Medium or High). Empty titles are rejected
- **Drag and drop** cards between columns. The column you are dragging over is highlighted
- **Move with buttons**: the ← and → buttons work with a keyboard and on phones
- **Delete tasks** with a confirmation prompt
- **Saves automatically** with `localStorage`, so your board survives a refresh
- **Import sample tasks** from the [JSONPlaceholder](https://jsonplaceholder.typicode.com) API, with an "Importing..." state and a friendly error message if the request fails
- **Live search** that filters cards by title as you type, without changing your saved data
- **Responsive**: the columns stack on screens narrower than 700px
- **Accessible**: visible focus outlines, labelled buttons, and status messages for screen readers

## How to run it locally

1. Clone this repository:
   ```
   git clone https://github.com/phulreaditi/taskflow.git
   ```
2. Open the `taskflow` folder.
3. Double-click `index.html` to open it in your browser.

There is nothing to install and no build step. You need an internet connection for the Google Fonts and for the import button.

## Project structure

```
taskflow/
├── index.html      # page structure: header form, toolbar, three columns
├── style.css       # layout, cards, priority colours, drag highlight, responsive rules
├── script.js       # tasks array, render(), save/load, drag and drop, import, search
├── screenshot.png  # screenshot used in this README
└── README.md
```

## How it works

- All tasks live in one `tasks` array of objects: `{ id, title, priority, status }`
- `render()` rebuilds the board from that array, so the data is the single source of truth
- Move and delete buttons share one click listener on the board (event delegation)
- Drag and drop uses the native HTML Drag and Drop API: cards store their id on `dragstart`, columns allow drops with `preventDefault()` in `dragover`, and `drop` updates the task status, saves and re-renders
- Native drag and drop does not work on most phones, so the move buttons stay as a second way to move cards
- `saveTasks()` runs after every change, and `loadTasks()` reads the saved data on page load, falling back to an empty board if storage is empty or corrupted

## Tech

HTML5, CSS Grid, CSS variables, vanilla JavaScript (DOM events, Drag and Drop API, `fetch`, `async`/`await`, `try`/`catch`), `localStorage`, GitHub Pages.

## Roadmap

- [x] Week 1: board layout with HTML and CSS
- [x] Week 2: add, move and delete tasks with JavaScript
- [x] Week 3: saving, API import and live search
- [x] Week 4: drag-and-drop, polish and deploy


## Internship

This project was built during the remote [web development internship](https://www.skill-me-intern.in/internships/full-stack-web-development?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe web development internship](https://img.shields.io/static/v1?label=SkillMe&message=web%20development%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=2125)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=2125