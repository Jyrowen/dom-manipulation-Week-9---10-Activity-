const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const errorMsg = document.getElementById("errorMsg");
const taskCount = document.getElementById("taskCount");
const emptyMsg = document.getElementById("emptyMsg");


function updateCounter() {
  const count = todoList.querySelectorAll(".task-item").length;
  taskCount.textContent = count + " task(s)";

  emptyMsg.style.display = count === 0 ? "block" : "none";
}


function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    errorMsg.style.display = "block";
    return;
  }

  errorMsg.style.display = "none";

  const li = document.createElement("li");
  li.classList.add("task-item");

  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = text;

  span.addEventListener("click", () => {
    li.classList.toggle("done");
  });

  const delBtn = document.createElement("button");
  delBtn.classList.add("delete-btn");
  delBtn.textContent = "✕";

  delBtn.addEventListener("click", () => {
    todoList.removeChild(li);
    updateCounter();
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  todoList.appendChild(li);

  taskInput.value = "";
  taskInput.focus();

  updateCounter();
}


addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

updateCounter();