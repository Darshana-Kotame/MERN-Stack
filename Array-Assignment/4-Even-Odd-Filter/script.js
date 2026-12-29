const numbers = [];
const input = document.getElementById("numberInput");
const original = document.getElementById("original");
const even = document.getElementById("even");
const odd = document.getElementById("odd");
const error = document.getElementById("error");

document.getElementById("form").onsubmit = (event) => {
  event.preventDefault();
  const number = Number(input.value);
  if (input.value === "" || !Number.isInteger(number)) {
    error.textContent = "Please enter a valid whole number.";
    return;
  }
  error.textContent = "";
  numbers.push(number);
  original.textContent = numbers.join(", ");
  even.textContent = "";
  odd.textContent = "";
  input.value = "";
};

document.getElementById("showEven").onclick = () => {
  even.textContent = numbers.filter((n) => n % 2 === 0).join(", ") || "No even numbers";
};

document.getElementById("showOdd").onclick = () => {
  odd.textContent = numbers.filter((n) => n % 2 !== 0).join(", ") || "No odd numbers";
};

document.getElementById("clear").onclick = () => {
  numbers.length = 0;
  input.value = "";
  original.textContent = "None";
  even.textContent = "";
  odd.textContent = "";
  error.textContent = "";
};
