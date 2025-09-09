// =======================
// Smooth Scroll for nav links
// =======================
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);

    window.scrollTo({
      top: targetSection.offsetTop - 50,
      behavior: "smooth"
    });
  });
});

// =======================
// Active link highlight on scroll
// =======================
const sections = document.querySelectorAll("section");
const options = { threshold: 0.5 };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.getAttribute("id");
    const navItem = document.querySelector(`nav a[href="#${id}"]`);

    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove("active"));
      navItem.classList.add("active");
    }
  });
}, options);

sections.forEach(section => {
  observer.observe(section);
});

// =======================
// Typing Effect in About Section
// =======================
const aboutText = "Hello! I'm a passionate web developer skilled in HTML, CSS, and JavaScript.";
const aboutPara = document.querySelector("#about p");
let index = 0;

function typeEffect() {
  if (index < aboutText.length) {
    aboutPara.textContent += aboutText.charAt(index);
    index++;
    setTimeout(typeEffect, 50);
  }
}

window.addEventListener("load", () => {
  aboutPara.textContent = "";
  typeEffect();
});

// =======================
// Dark / Light Mode Toggle
// =======================
const toggleBtn = document.createElement("button");
toggleBtn.textContent = "🌙 Dark Mode";
toggleBtn.style.position = "fixed";
toggleBtn.style.top = "20px";
toggleBtn.style.right = "20px";
toggleBtn.style.padding = "8px 12px";
toggleBtn.style.borderRadius = "8px";
toggleBtn.style.border = "