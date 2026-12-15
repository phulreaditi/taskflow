
// =============================================
// 1. STORE ALL TASKS IN AN ARRAY
// =============================================

let tasks = [

    {
        id: 1,
        title: "Finish Week 1 task",
        priority: "medium",
        status: "todo"
    },

    {
        id: 2,
        title: "Plan sprint goals",
        priority: "high",
        status: "todo"
    },

    {
        id: 3,
        title: "Pick a colour palette",
        priority: "low",
        status: "todo"
    },

    {
        id: 4,
        title: "Build the board layout",
        priority: "high",
        status: "doing"
    },

    {
        id: 5,
        title: "Style priority labels",
        priority: "medium",
        status: "doing"
    },

    {
        id: 6,
        title: "Set up Git repository",
        priority: "low",
        status: "done"
    }

];


// =============================================
// 2. DEFINE TASK STATUSES
// =============================================

const statuses = ["todo", "doing", "done"];


// =============================================
// 3. RENDER FUNCTION
// =============================================

function render() {

    // Select all three columns
    const columns = document.querySelectorAll(".column");

    // Loop through each column
    columns.forEach(column => {

        // Get the column status
        const status = column.dataset.status;

        // Select the task list
        const taskList = column.querySelector(".task-list");

        // Select the count element
        const count = column.querySelector(".count");

        // Remove previously generated cards
        taskList.innerHTML = "";

        // Filter tasks according to their status
        const columnTasks = tasks.filter(
            task => task.status === status
        );

        // Update the task count
        count.textContent = columnTasks.length;


        // Generate a card for every task
        columnTasks.forEach(task => {

            // Create task card
            const card = document.createElement("li");
            card.className = "task-card";

            // Create task title
            const title = document.createElement("h3");
            title.className = "task-title";
            title.textContent = task.title;


            // Create task metadata
            const meta = document.createElement("div");
            meta.className = "task-meta";


            // Create priority label
            const priority = document.createElement("span");

            priority.className = `priority priority-${task.priority}`;

            priority.textContent =
                task.priority.charAt(0).toUpperCase() +
                task.priority.slice(1);


            // Create action buttons container
            const actions = document.createElement("div");
            actions.className = "task-actions";


            // ---------------------------------
            // MOVE LEFT BUTTON
            // ---------------------------------

            const moveLeft = document.createElement("button");

            moveLeft.type = "button";
            moveLeft.textContent = "←";

            moveLeft.dataset.action = "move-left";
            moveLeft.dataset.id = task.id;

            // Disable if task is already in To Do
            moveLeft.disabled = task.status === "todo";


            // ---------------------------------
            // MOVE RIGHT BUTTON
            // ---------------------------------

            const moveRight = document.createElement("button");

            moveRight.type = "button";
            moveRight.textContent = "→";

            moveRight.dataset.action = "move-right";
            moveRight.dataset.id = task.id;

            // Disable if task is already Done
            moveRight.disabled = task.status === "done";


            // ---------------------------------
            // DELETE BUTTON
            // ---------------------------------

            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.textContent = "Delete";

            deleteButton.dataset.action = "delete";
            deleteButton.dataset.id = task.id;


            // Add buttons to actions container
            actions.appendChild(moveLeft);
            actions.appendChild(moveRight);
            actions.appendChild(deleteButton);


            // Add elements to card
            meta.appendChild(priority);

            card.appendChild(title);
            card.appendChild(meta);
            card.appendChild(actions);


            // Add card to the task list
            taskList.appendChild(card);

        });

    });

}


// =============================================
// 4. DISPLAY INITIAL TASKS
// =============================================

render();


// =============================================
// 5. EVENT DELEGATION - MOVE AND DELETE TASKS
// =============================================

const board = document.querySelector(".board");

board.addEventListener("click", function(event) {

    // Find the clicked action button
    const button = event.target.closest("button[data-action]");

    // Ignore clicks outside action buttons
    if (!button || !board.contains(button)) {
        return;
    }

    // Get task ID
    const id = Number(button.dataset.id);

    // Get action type
    const action = button.dataset.action;

    // Find the selected task
    const task = tasks.find(
        task => task.id === id
    );

    // Stop if task does not exist
    if (!task) {
        return;
    }

    // Get current task status position
    const currentIndex = statuses.indexOf(task.status);


    // ---------------------------------
    // MOVE TASK LEFT
    // ---------------------------------

    if (action === "move-left" && currentIndex > 0) {

        task.status = statuses[currentIndex - 1];

    }


    // ---------------------------------
    // MOVE TASK RIGHT
    // ---------------------------------

    else if (
        action === "move-right" &&
        currentIndex < statuses.length - 1
    ) {

        task.status = statuses[currentIndex + 1];

    }


    // ---------------------------------
    // DELETE TASK
    // ---------------------------------

    else if (action === "delete") {

        const confirmed = confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) {
            return;
        }

        // Remove task from array
        tasks = tasks.filter(
            task => task.id !== id
        );

    }

    // Refresh the board
    render();

});


// =============================================
// 6. ADD NEW TASK
// =============================================

const form = document.querySelector("#task-form");

const taskInput = document.querySelector("#task-title");

const priorityInput = document.querySelector("#task-priority");


form.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    // Get task title and remove extra spaces
    const title = taskInput.value.trim();

    // Reject empty task titles
    if (title === "") {

        taskInput.focus();

        return;
    }


    // Create new task object
    const newTask = {

        id: Date.now(),

        title: title,

        priority: priorityInput.value,

        status: "todo"

    };


    // Add new task to array
    tasks.push(newTask);


    // Clear input field
    taskInput.value = "";


    // Reset priority selection
    priorityInput.value = "medium";


    // Update the board
    render();

});
