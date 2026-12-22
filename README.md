# TaskFlow

A Kanban board that runs in your browser and remembers your tasks. Built with plain HTML, CSS and JavaScript (no libraries) for the SkillMe web development internship.

![TaskFlow board](screenshot.png)

## What it does

- Three columns: **To Do**, **In Progress** and **Done**, each with a live task count
- **Add tasks** with a title and a priority (Low, Medium or High). Empty titles are rejected
- **Move tasks** left or right with the arrow buttons
- **Delete tasks** with a confirmation prompt
- **Saves automatically** with `localStorage`, so your board survives a refresh
- **Import sample tasks** from the [JSONPlaceholder](https://jsonplaceholder.typicode.com) API, with an "Importing..." state and a friendly error message if the request fails
- **Live search** that filters cards by title as you type, without changing your saved data
- **Responsive layout**: the columns stack on screens narrower than 700px

## How to run it

1. Download or clone this repository:
   ```
   git clone https://github.com/phulreaditi/taskflow.git
   ```
2. Open the `taskflow` folder.
3. Double-click `index.html` to open it in your browser.

There is nothing to install and no build step. You need an internet connection for the Google Fonts and for the import button.

## Project structure

```
taskflow/
├── index.html   # page structure: header form, toolbar, three columns
├── style.css    # layout, task cards, priority colours (CSS variables)
├── script.js    # tasks array, render(), save/load, import, search
└── README.md
```

## How it works

- All tasks live in one `tasks` array of objects: `{ id, title, priority, status }`
- `render()` rebuilds the board from that array, so the data is the single source of truth
- One click listener on the board handles every move and delete button (event delegation)
- `saveTasks()` runs after every change, and `loadTasks()` reads the saved data on page load, falling back to an empty board if storage is empty or corrupted

## Tech

HTML5, CSS Grid, CSS variables, vanilla JavaScript (DOM events, `fetch`, `async`/`await`, `try`/`catch`), `localStorage`.

## Roadmap

- [x] Week 1: board layout with HTML and CSS
- [x] Week 2: add, move and delete tasks with JavaScript
- [x] Week 3: saving, API import and live search
- [ ] Week 4: drag-and-drop, polish and deploy