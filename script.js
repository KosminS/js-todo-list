const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const errorMessage = document.getElementById("errorMessage");
const emptyMessage = document.getElementById("emptyMessage");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const uncompletedCount = document.getElementById("uncompletedCount");

function updateStatus() {
  const allTasks = taskList.querySelectorAll("li");
  const doneTasks = taskList.querySelectorAll("li.completed");

  totalCount.textContent = allTasks.length;
  completedCount.textContent = doneTasks.length;
  uncompletedCount.textContent = allTasks.length - doneTasks.length;

  if (allTasks.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }
}

addBtn.addEventListener("click", function () {
  const text = taskInput.value.trim();

  if (text === "") {
    errorMessage.textContent = "Помилка: введіть текст завдання!";
    return;
  }

  errorMessage.textContent = "";

  const li = document.createElement("li");

  const leftBlock = document.createElement("div");
  leftBlock.classList.add("task-left");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");
  span.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Видалити";

  checkbox.addEventListener("click", function () {
    li.classList.toggle("completed");
    updateStatus();
  });

  deleteBtn.addEventListener("click", function () {
    li.remove();
    updateStatus();
  });

  leftBlock.appendChild(checkbox);
  leftBlock.appendChild(span);
  li.appendChild(leftBlock);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = "";
  updateStatus();
});

clearAllBtn.addEventListener("click", function () {
  taskList.innerHTML = "";
  errorMessage.textContent = "";
  updateStatus();
});
