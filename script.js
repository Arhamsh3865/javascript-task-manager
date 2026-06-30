let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let showCompletedOnly = false;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Enter task");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    input.value = "";
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function editTask(index) {
    let newTask = prompt("Edit task:", tasks[index].text);

    if (newTask !== null && newTask.trim() !== "") {
        tasks[index].text = newTask;
        saveTasks();
        renderTasks();
    }
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function filterCompleted() {
    showCompletedOnly = true;
    renderTasks();
}

function showAll() {
    showCompletedOnly = false;
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById("taskList");
    const search = document.getElementById("searchInput").value.toLowerCase();

    list.innerHTML = "";

    tasks.forEach((task, index) => {
        if (showCompletedOnly && !task.completed) return;
        if (!task.text.toLowerCase().includes(search)) return;

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            ${task.text}
            <button onclick="toggleComplete(${index})">✓</button>
            <button onclick="editTask(${index})">Edit</button>
            <button onclick="deleteTask(${index})">Delete</button>
        `;

        list.appendChild(li);
    });
}

document.getElementById("darkModeBtn").addEventListener("click", function () {
    document.body.classList.toggle("dark");
});

renderTasks();