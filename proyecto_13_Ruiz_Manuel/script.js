const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

const emptyMessage = document.createElement("p");
emptyMessage.textContent = "No tienes tareas pendientes";
emptyMessage.classList.add("message");
listContainer.parentElement.appendChild(emptyMessage);

function addTask() {
  const task = inputBox.value.trim();

  if (!task) {
    alert("Debes escribir algo");
    return;
  }

  const li = document.createElement("li");
  li.textContent = task;
  listContainer.appendChild(li);

  inputBox.value = "";

  let span = document.createElement("span");
  span.textContent = "\u00d7";
  span.classList.add("delete-btn");
  li.appendChild(span);

  showMessage();
  saveData();
}

listContainer.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("checked");
    saveData();
  } else if (event.target.classList.contains("delete-btn")) {
    event.target.parentElement.remove();
    showMessage();
    saveData();
  }
});

function showMessage() {
  emptyMessage.style.display = listContainer.children.length === 0 ? "block" : "none";
}

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
  listContainer.innerHTML = localStorage.getItem("data");
  showMessage();
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

showTask();
