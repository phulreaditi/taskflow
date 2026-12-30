// =============================================
// 1. PAGE ELEMENTS AND STATE
// =============================================

const STORAGE_KEY = "taskflow-tasks";
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

const statuses = ["todo", "doing", "done"];

const statusNames = {
    todo: "To Do",
    doing: "In Progress",
    done: "Done"
};

const board = document.querySelector(".board");
const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-title");
const priorityInput = document.querySelector("#task-priority");
const searchInput = document.querySelector("#search-input");
const importButton = document.querySelector("#import-button");
const statusMessage = document.querySelector("#status-message");

// Current search text (lowercase). Must be declared before render() runs.
let searchTerm = "";

// Id of the card being dragged right now
let draggedId = null;


// =============================================
// 2. LOAD AND SAVE TASKS (localStorage)
// =============================================

function loadTasks() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        // Empty or corrupted storage: start with an empty board
        return [];
    }
}

function saveTasks() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        showMessage("Could not save your tasks in this browser.", true);
    }
}

let tasks = loadTasks();


// =============================================
// 3. STATUS MESSAGE HELPER
// =============================================

function showMessage(text, isError = false) {
    statusMessage.textContent = text;
    statusMessage.classList.toggle("error", isError);
}


// =============================================
// 4. RENDER FUNCTION
// =============================================

function render() {

    const columns = document.querySelectorAll(".column");

    columns.forEach(column => {

        const status = column.dataset.status;
        const taskList = column.querySelector(".task-list");
        const count = column.querySelector(".count");

        taskList.innerHTML = "";

        // Tasks in this column whose title matches the search text
        const columnTasks = tasks.filter(task =>
            task.status === status &&
            task.title.toLowerCase().includes(searchTerm)
        );

        count.textContent = columnTasks.length;

        columnTasks.forEach(task => {

            const card = document.createElement("li");
            card.className = "task-card";
            card.draggable = true;
            card.dataset.id = task.id;

            const title = document.createElement("h3");
            title.className = "task-title";
            title.textContent = task.title;

            const meta = document.createElement("div");
            meta.className = "task-meta";

            const priority = document.createElement("span");
            priority.className = `priority priority-${task.priority}`;
            priority.textContent =
                task.priority.charAt(0).toUpperCase() +
                task.priority.slice(1);

            const actions = document.createElement("div");
            actions.className = "task-actions";

            const moveLeft = document.createElement("button");
            moveLeft.type = "button";
            moveLeft.textContent = "←";
            moveLeft.setAttribute("aria-label", `Move ${task.title} left`);
            moveLeft.dataset.action = "move-left";
            moveLeft.dataset.id = task.id;
            moveLeft.disabled = task.status === "todo";

            const moveRight = document.createElement("button");
            moveRight.type = "button";
            moveRight.textContent = "→";
            moveRight.setAttribute("aria-label", `Move ${task.title} right`);
            moveRight.dataset.action = "move-right";
            moveRight.dataset.id = task.id;
            moveRight.disabled = task.status === "done";

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.setAttribute("aria-label", `Delete ${task.title}`);
            deleteButton.dataset.action = "delete";
            deleteButton.dataset.id = task.id;

            actions.appendChild(moveLeft);
            actions.appendChild(moveRight);
            actions.appendChild(deleteButton);

            meta.appendChild(priority);

            card.appendChild(title);
            card.appendChild(meta);
            card.appendChild(actions);

            taskList.appendChild(card);
        });
    });
}

render();


// =============================================
// 5. MOVE AND DELETE TASKS (buttons, keyboard friendly)
// =============================================

function moveTask(task, newStatus) {
    task.status = newStatus;
    saveTasks();
    render();
    showMessage("Moved " + task.title + " to " + statusNames[newStatus] + ".");
}

// Put keyboard focus back on a button after the board is redrawn
function focusButton(id, action) {
    const button = board.querySelector(
        `button[data-id="${id}"][data-action="${action}"]`
    );

    if (button && !button.disabled) {
        button.focus();
        return true;
    }

    return false;
}

board.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button || !board.contains(button)) {
        return;
    }

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return;
    }

    const currentIndex = statuses.indexOf(task.status);

    if (action === "move-left" && currentIndex > 0) {

        moveTask(task, statuses[currentIndex - 1]);

        const opposite = "move-right";
        focusButton(id, action) || focusButton(id, opposite);

    } else if (action === "move-right" && currentIndex < statuses.length - 1) {

        moveTask(task, statuses[currentIndex + 1]);

        const opposite = "move-left";
        focusButton(id, action) || focusButton(id, opposite);

    } else if (action === "delete") {

        const confirmed = confirm("Are you sure you want to delete this task?");

        if (!confirmed) {
            return;
        }

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        render();
        showMessage("Task deleted.");
    }
});


// =============================================
// 6. DRAG AND DROP
// =============================================

function clearHighlights() {
    document.querySelectorAll(".column.drag-over").forEach(column => {
        column.classList.remove("drag-over");
    });
}

// Cards are redrawn often, so listen on the board (event delegation)
board.addEventListener("dragstart", function(event) {

    const card = event.target.closest(".task-card");

    if (!card) {
        return;
    }

    draggedId = Number(card.dataset.id);

    event.dataTransfer.setData("text/plain", card.dataset.id);
    event.dataTransfer.effectAllowed = "move";

    card.classList.add("dragging");
});

board.addEventListener("dragend", function(event) {

    const card = event.target.closest(".task-card");

    if (card) {
        card.classList.remove("dragging");
    }

    draggedId = null;
    clearHighlights();
});

// Columns are never redrawn, so each one gets its own listeners
document.querySelectorAll(".column").forEach(column => {

    column.addEventListener("dragover", function(event) {

        // Without this, the browser will not allow a drop
        event.preventDefault();

        event.dataTransfer.dropEffect = "move";
        column.classList.add("drag-over");
    });

    column.addEventListener("dragleave", function(event) {

        // Ignore moves between the column and its own children
        if (!column.contains(event.relatedTarget)) {
            column.classList.remove("drag-over");
        }
    });

    column.addEventListener("drop", function(event) {

        event.preventDefault();
        column.classList.remove("drag-over");

        const id = Number(event.dataTransfer.getData("text/plain")) || draggedId;
        const task = tasks.find(task => task.id === id);
        const newStatus = column.dataset.status;

        // Ignore unknown tasks and drops into the same column
        if (!task || task.status === newStatus) {
            return;
        }

        moveTask(task, newStatus);
    });
});


// =============================================
// 7. ADD A NEW TASK
// =============================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        taskInput.focus();
        return;
    }

    tasks.push({
        id: Date.now(),
        title: title,
        priority: priorityInput.value,
        status: "todo"
    });

    taskInput.value = "";
    priorityInput.value = "medium";

    // Clear the search so the new task is never hidden
    searchInput.value = "";
    searchTerm = "";

    saveTasks();
    render();
});


// =============================================
// 8. IMPORT SAMPLE TASKS FROM A PUBLIC API
// =============================================

async function importSampleTasks() {

    importButton.disabled = true;
    importButton.textContent = "Importing...";
    showMessage("");

    try {
        const response = await fetch(API_URL, { cache: "no-store" });

        if (!response.ok) {
            throw new Error("Request failed with status " + response.status);
        }

        const items = await response.json();

        // Convert each API item into our task shape
        const imported = items.map((item, index) => ({
            id: Date.now() + index,
            title: item.title,
            priority: "medium",
            status: item.completed ? "done" : "todo"
        }));

        tasks = tasks.concat(imported);

        saveTasks();
        render();
        showMessage("Imported " + imported.length + " sample tasks.");

    } catch (error) {
        showMessage(
            "Sorry, we could not import tasks. Check your internet connection and try again.",
            true
        );

    } finally {
        importButton.disabled = false;
        importButton.textContent = "Import sample tasks";
    }
}

importButton.addEventListener("click", importSampleTasks);


// =============================================
// 9. LIVE SEARCH (does not change saved data)
// =============================================

searchInput.addEventListener("input", function() {
    searchTerm = searchInput.value.trim().toLowerCase();
    render();
});