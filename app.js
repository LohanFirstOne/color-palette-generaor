const $btn = document.querySelector("#generate-btn");
const $box = document.querySelectorAll(".color");
const $hexVal = document.querySelectorAll(".hex-value");

function getRandomColor() {
	let letters = "0123456789ABCDEF";
	let colors = "#";

	for (let i = 0; i < 6; i++) {
		colors += letters[Math.floor(Math.random() * 16)];
	}

	return colors;
}

$btn.addEventListener("click", () => {
	for (let i = 0; i < $box.length; i++) {
		const color = getRandomColor();
		const box = $box[i];

		box.style.backgroundColor = color;
		const val = $hexVal[i];

		$hexVal[i].textContent = color;
	}
});
