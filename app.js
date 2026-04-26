// Select elements
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Function to render tasks
function renderTasks() {
    taskList.innerHTML = ""; // Clear list

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        // Set text
        li.textContent = task.text;

        // Mark complete
        if (task.completed) {
            li.classList.add("completed");
        }

        // Toggle complete on click
        li.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        // Delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.classList.add("delete-btn");

        // Prevent toggle when deleting
        delBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

// Add task
addBtn.addEventListener("click", () => {
    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({ text: text, completed: false });

    input.value = "";
    saveTasks();
    renderTasks();
});

// Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load on start
renderTasks();