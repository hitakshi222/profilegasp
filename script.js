// Theme toggle
const switchBtn = document.getElementById("theme-switch");

switchBtn.addEventListener("change", () => {
  document.body.classList.toggle("dark", switchBtn.checked);
});
