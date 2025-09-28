let count = 0;
let countEl = document.getElementById("count-el");
let prev = document.getElementById("prev");
console.log(countEl);

function increment() {
  count = count + 1;
  countEl.innerText = count;
}

function save() {
  console.log(count);
  prev.textContent += " " + count + ", ";
  count = 0;
  countEl.textContent = 0;
}
