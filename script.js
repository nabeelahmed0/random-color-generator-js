// script.js
function changeColor() {
  let colors = ["pink", "blue", "brown", "green", "lavender", "peachpuff"];
  let randomColor = Math.floor(Math.random() * colors.length);
  document.body.style.backgroundColor = colors[randomColor];
}
