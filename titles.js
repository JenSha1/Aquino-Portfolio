document.addEventListener("DOMContentLoaded", () => {
  // Typing animation (your existing code)
  const titles = ["Front-end Developer", "Graphic Artist", "Graphic Designer"];
  const titleElement = document.getElementById("changing-title");
  let currentIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentTitle = titles[currentIndex];
    const displayedText = currentTitle.substring(0, charIndex);
    titleElement.textContent = displayedText;

    if (!isDeleting && charIndex < currentTitle.length) {
      charIndex++;
      setTimeout(typeEffect, 100);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(typeEffect, 50);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) currentIndex = (currentIndex + 1) % titles.length;
      setTimeout(typeEffect, 1000);
    }
  }

  typeEffect();

  // 👇 Hero Section Animation on Load or Scroll
  const heroSection = document.querySelector(".hero");

  // Use Intersection Observer to trigger when in view
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          heroSection.classList.add("animate");
          observer.unobserve(heroSection); // only animate once
        }
      });
    },
    { threshold: 0.3 }
  );

  observer.observe(heroSection);
});
