// Create Project
function createProject() {
    let projectName = document.getElementById("projectInput").value;

    if (projectName === "") {
        alert("Enter Project Name");
        return;
    }

    document.getElementById("projectTitle").innerText = projectName;
    document.getElementById("projectInput").value = "";
}

// Add Task
function addTask() {
    let task = document.getElementById("taskInput").value;
    let assigned = document.getElementById("assignedTo").value;
    let due = document.getElementById("dueDate").value;

    if (task === "") {
        alert("Enter Task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <b>${task}</b><br>
        Assigned To: ${assigned}<br>
        Due Date: ${due}<br><br>

        <button onclick="completeTask(this)">✔ Complete</button>
        <button onclick="deleteTask(this)">❌ Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
    document.getElementById("assignedTo").value = "";
    document.getElementById("dueDate").value = "";
}

// Complete Task
function completeTask(button) {
    let task = button.parentElement;
    task.style.textDecoration = "line-through";
    task.style.color = "green";
}

// Delete Task
function deleteTask(button) {
    button.parentElement.remove();
}