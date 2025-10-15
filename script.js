// Efek mengetik otomatis
const textArray = ["Designer", "Developer", "Freelancer"];
let typingElement = document.getElementById("typing");
let textIndex = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  currentText = textArray[textIndex];
  typingElement.textContent = currentText.substring(0, charIndex);

  if (!isDeleting && charIndex < currentText.length) {
    charIndex++;
    setTimeout(typeEffect, 120);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 60);
  } else {
    if (!isDeleting) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
    } else {
      isDeleting = false;
      textIndex = (textIndex + 1) % textArray.length;
      setTimeout(typeEffect, 500);
    }
  }
}

typeEffect();

// Animasi progress bar saat halaman di-load
document.addEventListener("DOMContentLoaded", () => {
  const progressBars = document.querySelectorAll(".progress");

  progressBars.forEach(bar => {
    const percentage = bar.getAttribute("data-skill");
    bar.style.width = percentage;
    setTimeout(() => {
      bar.classList.add("active");
    }, 1000);
  });
});
// Animasi progress bar saat muncul di layar
document.addEventListener("DOMContentLoaded", () => {
  const progressBars = document.querySelectorAll(".progress");

  function showProgress() {
    progressBars.forEach((bar) => {
      const value = bar.getAttribute("data-skill");
      const barTop = bar.getBoundingClientRect().top;
      const screenHeight = window.innerHeight;

      if (barTop < screenHeight - 100) {
        bar.style.width = value;
      }
    });
  }

  // Jalankan saat discroll dan saat pertama kali dimuat
  window.addEventListener("scroll", showProgress);
  showProgress();
});

