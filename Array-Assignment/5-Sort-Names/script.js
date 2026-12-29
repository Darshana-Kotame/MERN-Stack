const names = [];
const input = document.getElementById("nameInput");
const list = document.getElementById("list");
const error = document.getElementById("error");

function render() {
  list.innerHTML = "";
  names.forEach((name) => {
    list.insertRow().insertCell().textContent = name;
  });
}

document.getElementById("form").onsubmit = (event) => {
  event.preventDefault();
  const value = input.value.trim();
  error.textContent = value ? "" : "Please enter a name.";
  if (!value) return;
  names.push(value);
  input.value = "";
  render();
};

document.getElementById("sort").onclick = () => {
  names.sort((a, b) => a.localeCompare(b));
  render();
};

document.getElementById("reset").onclick = () => {
  names.length = 0;
  input.value = "";
  error.textContent = "";
  render();
};
