function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const time = new Date().toLocaleString();

  const li = document.createElement("li");
  li.innerHTML = `
    <span class="task-text">${taskText}</span>
    <div class="task-time">Added: ${time}</div>
    <button class="btn complete" onclick="completeTask(this)">Complete</button>
    <button class="btn edit" onclick="editTask(this)">Edit</button>
    <button class="btn delete" onclick="deleteTask(this)">Delete</button>
  `;

  document.getElementById("pendingTasks").appendChild(li);
  taskInput.value = "";
}

function completeTask(button) {
  const li = button.parentElement;
  const completedTime = new Date().toLocaleString();

  li.querySelector(".task-time").innerText =
    "Completed: " + completedTime;

  button.remove();
  document.getElementById("completedTasks").appendChild(li);
}

function deleteTask(button) {
  button.parentElement.remove();
}

function editTask(button) {
  const li = button.parentElement;
  const taskText = li.querySelector(".task-text");
  const newTask = prompt("Edit task:", taskText.innerText);

  if (newTask !== null && newTask.trim() !== "") {
    taskText.innerText = newTask;
  }
}
