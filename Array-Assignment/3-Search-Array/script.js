const cars = ["Audi", "BMW", "Honda", "Toyota", "Ford", "Kia"];
const input = document.getElementById("searchInput");
const items = document.getElementById("items");
const message = document.getElementById("message");

function render(match) {
  items.innerHTML = "";
  cars.forEach((car) => {
    const box = document.createElement("div");
    box.className = "item border rounded p-2 text-center " + (car === match ? "bg-warning fw-bold" : "bg-white");
    box.textContent = car;
    items.append(box);
  });
}

document.getElementById("form").onsubmit = (event) => {
  event.preventDefault();
  const value = input.value.trim().toLowerCase();
  const match = cars.find((car) => car.toLowerCase() === value);
  render(match);
  message.textContent = !value ? "Please enter a name." : match ? `Found: ${match}` : "Not Found";
};

render();
