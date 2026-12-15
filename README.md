# TaskFlow

A simple and responsive Kanban task management board built using HTML, CSS and vanilla JavaScript as part of the SkillMe Web Development Internship.

TaskFlow helps users organize tasks across three stages — To Do, In Progress and Done — with priority-based organization and interactive task management.

## Features

### Week 1: Board Layout and Styling

- Created a Kanban board with three columns:
  - To Do
  - In Progress
  - Done
- Added task counts to each column.
- Designed sample task cards with priority labels.
- Implemented colour-coded priorities using CSS variables.
- Created an add-task form in the header.
- Designed a responsive layout that stacks columns on screens below 700px.
- Used HTML for structure and CSS for styling.

### Week 2: JavaScript Task Management

- Replaced hard-coded task cards with dynamically generated task elements.
- Created an array of task objects containing:
  - Unique ID
  - Task title
  - Priority
  - Current status
- Implemented a `render()` function to dynamically display tasks in the correct columns.
- Added new tasks using form submission without reloading the page.
- Implemented input validation to prevent empty task titles.
- Added functionality to move tasks between To Do, In Progress and Done.
- Implemented task deletion with a confirmation popup.
- Used event delegation to handle task actions through a single board click listener.
- Automatically updated task counts whenever tasks were added, moved or deleted.

## Tech Stack

- **HTML5:** Structure and semantic elements.
- **CSS3:** Styling, layouts, responsive design and priority indicators.
- **JavaScript:** DOM manipulation, arrays of objects, event listeners, event delegation and dynamic rendering.

## Project Structure

```text
TaskFlow/
│
├── index.html       # Board structure and task form
├── style.css       # Styling and responsive layout
├── script.js       # Task management functionality
└── README.md        # Project documentation
```

## How to Run

1. Clone this repository:

   ```bash
   git clone https://github.com/phulreaditi/taskflow.git
   ```

2. Open the project folder.
3. Open `index.html` in your browser.

No build tools or additional setup are required.

## Roadmap

### Week 3: Persistent Storage and Search
- Save tasks using browser localStorage.
- Load tasks when the page is reopened.
- Import sample tasks.
- Implement task search.

### Week 4: Advanced Interactions and Deployment
- Implement drag-and-drop task movement.
- Improve the overall user interface and experience.
- Polish responsiveness and functionality.
- Deploy the completed project.

## Internship

Developed as part of the **SkillMe Web Development Internship**.

**Repository:** https://github.com/phulreaditi/taskflow

---

*TaskFlow is being developed incrementally across four internship weeks. This README will be updated as new features are implemented.*