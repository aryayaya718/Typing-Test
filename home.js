let data;
let index = 0;
let time = 60;
let mode = "Timed";
let timed;
let difficulty = "easy";
let keypress = 0;
let mistakes = 0;
let wpm = 0;
document.addEventListener("DOMContentLoaded", async () => {
	const res = await fetch("./data.json");
	data = await res.json();
	displayText("easy");
	document.getElementById("time").innerText = time;
	document.getElementById("accuracy").innerText = 100;
	document.getElementById("wpm").innerText = wpm;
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
		difficulty = event.target.value;
		displayText(event.target.value);
		if (mode === "Timed") {
			time = 60;
		} else {
			time = 0;
		}
		clearInterval(timed);
		wpm = 0;
		document.getElementById("time").innerText = time;
		document.getElementById("accuracy").innerText = 100;
		document.getElementById("wpm").innerText = wpm;
	});
});
document.addEventListener("keydown", (event) => {
	const spanArray = document.querySelectorAll(".gray");
	if (index === 0) {
		setTimer(mode);
	}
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
	keypress++;
	if (event.key === spanArray[index].innerText) {
		spanArray[index].classList.add("green");
	} else {
		mistakes++;
		spanArray[index].classList.add("red");
	}
	spanArray[index].classList.remove("cursor");
	index++;
	spanArray[index].classList.add("cursor");
	const accuracy = ((keypress - mistakes) / keypress) * 100;
	document.getElementById("accuracy").innerText = Math.round(accuracy);
});
function setTimer(Mode) {
	if (Mode === "Timed") {
		timed = setInterval(() => {
			time--;
			if (time <= 0) {
				clearInterval(timed);
			}
			document.getElementById("time").innerText = time;
			wpm = keypress / 5 / ((60 - time) / 60);
			document.getElementById("wpm").innerText = Math.round(wpm);
		}, 1000);
	} else {
		timed = setInterval(() => {
			time++;
			document.getElementById("time").innerText = time;
			wpm = keypress / 5 / (time / 60);
			document.getElementById("wpm").innerText = Math.round(wpm);
		}, 1000);
	}
}
const modeButtons = document.querySelectorAll('input[name="Mode"]');
modeButtons.forEach((m) => {
	m.addEventListener("change", (event) => {
		mode = event.target.value;
		clearInterval(timed);
		if (mode === "Timed") {
			time = 60;
			document.getElementById("time").innerText = time;
		} else {
			time = 0;
			document.getElementById("time").innerText = time;
		}
		displayText(difficulty);
	});
});
