let tasks = [];
let idCounter = 1;

const form = document.getElementById("taskForm");
const taskDiv = document.getElementById("taskmanager");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("taskName").value.trim();
  const priority = document.getElementById("priority").value;
  const important = document.getElementById("important").checked;
  const completed = document.getElementById("completed").checked;

  if (name === "") {
    alert("Enter a task name!");
    return;
  }

  const date = new Date().toLocaleDateString();

  const task = {
    id: idCounter,
    name: name,
    priority: priority,
    isImportant: important,
    isCompleted: completed,
    date: date
  };

  tasks.push(task);
  idCounter++;

  console.log(JSON.stringify(tasks));

  form.reset();
  renderTasks();
});

function renderTasks() {
  taskDiv.innerHTML = "";

  tasks.forEach(function (task) {
    let html = `
      <div class="task" id="task-${task.id}">
        <strong>${task.name}</strong><br>
        Priority: ${task.priority}<br>
        Date: ${task.date}<br>
        <button class="complete" onclick="toggleComplete(${task.id})">Toggle Complete</button>
        <button class="delete" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    taskDiv.innerHTML += html;
  });

  applyStyles();
}

function applyStyles() {
  tasks.forEach(function (task) {
    const el = document.getElementById(`task-${task.id}`);

    // Priority color
    if (task.priority === "High") {
      el.style.borderLeft = "5px solid red";
    } else if (task.priority === "Medium") {
      el.style.borderLeft = "5px solid orange";
    } else {
      el.style.borderLeft = "5px solid green";
    }

    // Important = red highlight
    if (task.isImportant) {
      el.style.backgroundColor = "#ffdddd";
    }

    // Completed = strikethrough
    if (task.isCompleted) {
      el.style.textDecoration = "line-through";
    }
  });
}

function toggleComplete(id) {
  tasks.forEach(function (task) {
    if (task.id === id) {
      task.isCompleted = !task.isCompleted;
    }
  });

  console.log(JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });

  console.log(JSON.stringify(tasks));
  renderTasks();
}