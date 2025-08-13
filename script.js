// Load tasks from localStorage on page load
window.onload = () => {
  loadTasks();
  checkTheme();
};

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (!taskText) return;

  const taskList = document.getElementById("taskList");

  const li = document.createElement("li");
  li.textContent = taskText;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "🗑️";
  removeBtn.onclick = () => {
    li.remove();
    saveTasks();
  };

  li.onclick = () => {
    li.classList.toggle("completed");
    saveTasks();
  };

  li.appendChild(removeBtn);
  taskList.appendChild(li);

  input.value = "";
  saveTasks();
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.childNodes[0].nodeValue,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (!saved) return;

  const tasks = JSON.parse(saved);
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.completed) li.classList.add("completed");

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "🗑️";
    removeBtn.onclick = () => {
      li.remove();
      saveTasks();
    };

    li.onclick = () => {
      li.classList.toggle("completed");
      saveTasks();
    };

    li.appendChild(removeBtn);
    document.getElementById("taskList").appendChild(li);
  });
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}

function checkTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
}
