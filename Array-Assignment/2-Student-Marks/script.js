const marks = [];
const input = document.getElementById("markInput");
const list = document.getElementById("marks");
const result = document.getElementById("result");
const error = document.getElementById("error");

document.getElementById("form").onsubmit = (event) => {
  event.preventDefault();
  const mark = Number(input.value);
  if (input.value === "" || mark < 0 || mark > 100) {
    error.textContent = "Please enter a mark from 0 to 100.";
    return;
  }
  error.textContent = "";
  marks.push(mark);
  list.textContent = marks.join(", ");
  result.classList.add("d-none");
  input.value = "";
};

document.getElementById("calculate").onclick = () => {
  if (!marks.length) {
    error.textContent = "Add at least one mark first.";
    return;
  }
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  result.innerHTML = `<p>Total Marks: ${total}</p>
    <p>Average Marks: ${(total / marks.length).toFixed(2)}</p>
    <p>Highest Mark: ${Math.max(...marks)}</p>
    <p>Lowest Mark: ${Math.min(...marks)}</p>`;
  result.classList.remove("d-none");
};

document.getElementById("reset").onclick = () => {
  marks.length = 0;
  input.value = "";
  list.textContent = "None";
  error.textContent = "";
  result.classList.add("d-none");
};
