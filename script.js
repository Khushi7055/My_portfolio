const texts = ["AI Enthusiast", "Web Developer", "Innovator", "Problem Solver"];
let count = 0, index = 0, currentText = '', letter = '';

(function type() {
  if (count === texts.length) count = 0;
  currentText = texts[count];
  letter = currentText.slice(0, ++index);
  document.querySelector(".typing-text").textContent = letter;
  if (letter.length === currentText.length) {
    count++; index = 0; setTimeout(type, 1500);
  } else setTimeout(type, 100);
})();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.2 });

document.querySelectorAll('.section, .content').forEach(el => observer.observe(el));

const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("show", window.scrollY > 300);
});
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
