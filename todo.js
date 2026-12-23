const taskInput = document.querySelector("#taskInput");
const addButton = document.querySelector("#addButton");
const taskList = document.querySelector("#taskList");
const totalText = document.querySelector("#totalCount");
const doneText = document.querySelector("#doneCount");
const percentText = document.querySelector("#percent");
const progressBar = document.querySelector("#progressBar");
const emptyText = document.querySelector("#emptyText");

let tasks = [];
const savedTasks = localStorage.getItem("tasks");

if (savedTasks !== null) {
  tasks = JSON.parse(savedTasks);
} else {
  // Առաջին այցելության ժամանակ for ցիկլով ավելացնում ենք 3 առաջադրանք
  for (let i = 1; i <= 3; i++) {
    tasks.push({ text: `Առաջադրանք ${i}`, done: false });
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
  let count = 0; // կատարված առաջադրանքների հաշվիչ

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].done) {
      count++;
    }
  }

  let percent = 0;
  if (tasks.length > 0) {
    percent = Math.round((count / tasks.length) * 100);
  }

  totalText.textContent = tasks.length;
  doneText.textContent = count;
  percentText.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;

  if (tasks.length === 0) {
    emptyText.style.display = "block";
  } else {
    emptyText.style.display = "none";
  }
}

function createTaskElement(task) {
  const item = document.createElement("li");
  const checkbox = document.createElement("input");
  const text = document.createElement("span");
  const deleteButton = document.createElement("button");

  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", "Կատարված է");
  text.textContent = task.text;
  deleteButton.textContent = "Delete";
  deleteButton.className = "delete";

  if (task.done) {
    item.classList.add("done");
  }

  checkbox.addEventListener("change", function () {
    task.done = checkbox.checked;
    item.classList.toggle("done", task.done);
    saveTasks();
    updateStats();
  });

  deleteButton.addEventListener("click", function () {
    tasks.splice(tasks.indexOf(task), 1);
    item.remove();
    saveTasks();
    updateStats();
  });

  item.append(checkbox, text, deleteButton);
  taskList.append(item);
  return item;
}

function addTask() {
  const value = taskInput.value.trim();

  if (value === "") {
    taskInput.placeholder = "Նախ գրիր առաջադրանքը";
    taskInput.focus();
    return;
  }

  const task = { text: value, done: false };
  tasks.push(task);
  createTaskElement(task).classList.add("new");
  taskInput.value = "";
  taskInput.focus();
  saveTasks();
  updateStats();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter" && !event.isComposing) {
    addTask();
  }
});

for (let i = 0; i < tasks.length; i++) {
  createTaskElement(tasks[i]);
}
saveTasks();
updateStats();
