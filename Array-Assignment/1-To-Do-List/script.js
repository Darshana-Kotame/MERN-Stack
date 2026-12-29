const tasks = [];
const input = document.getElementById("taskInput");
const list = document.getElementById("list");
const error = document.getElementById("error");

function render() {
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    item.className = "list-group-item d-flex justify-content-between align-items-center gap-2";
    const text = document.createElement("span");
    text.textContent = task;
    const button = document.createElement("button");
    button.className = "btn btn-sm btn-outline-danger delete";
    button.textContent = "Delete";
    button.onclick = () => {
      tasks.splice(index, 1);
      render();
    };
    item.append(text, button);
    list.append(item);
  });
}

document.getElementById("form").onsubmit = (event) => {
  event.preventDefault();
  const value = input.value.trim();
  error.textContent = value ? "" : "Please enter a task.";
  if (!value) return;
  tasks.push(value);
  input.value = "";
  render();
};

document.getElementById("clear").onclick = () => {
  tasks.length = 0;
  error.textContent = "";
  render();
};
