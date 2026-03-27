// Smooth scroll (basic JS requirement)
document.querySelectorAll("a").forEach(anchor => {
anchor.addEventListener("click", function(e) {
if(this.getAttribute("href").startsWith("#")) {
e.preventDefault();
document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior: "smooth"
});
}
});
});

// Animation effect
const cards = document.querySelectorAll(".project-card");
cards.forEach(card => {
card.addEventListener("mouseover", () => {
card.style.transform = "scale(1.07)";
});
card.addEventListener("mouseout", () => {
card.style.transform = "scale(1)";
});
});
