
/* =====================================
   YOGESH SRIVASTAVA - PORTFOLIO JS
   ===================================== */

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// DARK / LIGHT MODE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  const isLight = document.body.classList.contains("light-mode");
  themeToggle.textContent = isLight ? "☀" : "☾";

  try {
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  } catch (error) {
    console.warn("Theme preference could not be saved.");
  }
});

// LOAD SAVED THEME
try {
  if (localStorage.getItem("portfolio-theme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☀";
  }
} catch (error) {
  console.warn("Theme preference could not be loaded.");
}

// TYPING ANIMATION
const typingText = document.getElementById("typingText");

const words = [
  "Aspiring Developer",
  "C Programmer",
  "Problem Solver",
  "Web Development Learner"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  typingText.textContent = currentWord.substring(0, characterIndex);

  let delay = deleting ? 55 : 100;

  if (!deleting && characterIndex === currentWord.length) {
    deleting = true;
    delay = 1300;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 400;
  }

  setTimeout(typeEffect, delay);
}

typeEffect();

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}

// PROJECT FILTER
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    projectCards.forEach(card => {
      const category = card.dataset.category;
      const shouldShow = filter === "all" || category === filter;

      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

// BACK TO TOP
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// CURRENT YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// GITHUB PROFILE DATA
async function loadGitHubData() {
  const status = document.getElementById("githubStatus");

  try {
    const response = await fetch("https://api.github.com/users/Yogesh-dev02");

    if (!response.ok) {
      throw new Error("GitHub API request failed");
    }

    const data = await response.json();

    document.getElementById("repoCount").textContent =
      data.public_repos ?? 5;

    document.getElementById("followerCount").textContent =
      data.followers ?? "—";

    document.getElementById("followingCount").textContent =
      data.following ?? "—";

    status.textContent = "Profile information loaded from GitHub.";

  } catch (error) {
    status.textContent = "Visit GitHub to explore my latest repositories.";
    console.log("GitHub profile data could not load:", error);
  }
}

loadGitHubData();

// CONTACT FORM - sends voluntary enquiries to the portfolio owner's email
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  const formNote = document.getElementById("formNote");
  const submitButton = contactForm.querySelector('button[type="submit"]');

  if (!contactForm.reportValidity()) return;

  submitButton.disabled = true;
  formNote.textContent = "Sending your message...";

  try {
    const response = await fetch("https://formsubmit.co/ajax/srivastavayogesh424@gmail.com", {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: new FormData(contactForm)
    });

    const result = await response.json();

    if (!response.ok || result.success !== "true") {
      throw new Error(result.message || "The form service could not accept the message.");
    }

    contactForm.reset();
    formNote.textContent = "Thank you! Your message has been sent successfully.";
  } catch (error) {
    formNote.textContent = "Sorry, your message could not be sent. Please email srivastavayogesh424@gmail.com directly.";
    console.error("Contact form submission failed:", error);
  } finally {
    submitButton.disabled = false;
  }
});
