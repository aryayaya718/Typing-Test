let data;
let index = 0;
document.addEventListener("DOMContentLoaded", async () => {
  const res = await fetch("./data.json");
  data = await res.json();
  displayText("easy");
});
function displayText(difficulty) {
  index = 0;
  const text = data[difficulty][Math.floor(Math.random() * 10)].text;
  const output = document.getElementById("text");
  output.innerHTML = "";
  text.split("").forEach((char) => {
    const span = document.createElement("span");
    span.innerText = char;
    span.classList.add("gray");
    output.appendChild(span);
  });
}
const radioButton = document.querySelectorAll('input[name="Difficulty"]');
radioButton.forEach((r) => {
  r.addEventListener("change", (event) => {
    displayText(event.target.value);
  });
});
document.addEventListener("keydown", (event) => {
  const spanArray = document.querySelectorAll(".gray");
  console.log(event.key);
  if (event.key === "Backspace") {
    if (index > 0) {
      spanArray[index].classList.remove("cursor");
      index--;
      spanArray[index].classList.remove("red", "green");
      spanArray[index].classList.add("cursor");
    } else return;
  }
  if (event.key.length > 1) {
    return;
  }
  if (event.key === spanArray[index].innerText) {
    spanArray[index].classList.add("green");
  } else {
    spanArray[index].classList.add("red");
  }
  spanArray[index].classList.remove("cursor");
  index++;
  spanArray[index].classList.add("cursor");
});
