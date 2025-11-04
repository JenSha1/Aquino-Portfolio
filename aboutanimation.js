document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");

  // Animate sections when they appear in viewport
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate");
          obs.unobserve(entry.target); // Animate once
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach((section) => observer.observe(section));

  /* === Extra Animations per Section === */
  const skills = document.querySelectorAll(".skill");
  const hobbies = document.querySelectorAll(".hobby");

  // Skills bounce animation
  const animateSkills = () => {
    skills.forEach((skill, i) => {
      setTimeout(() => {
        skill.style.transform = "scale(1.1)";
        setTimeout(() => (skill.style.transform = "scale(1)"), 300);
      }, i * 150);
    });
  };

  // Hobbies fade-up effect
  const animateHobbies = () => {
    hobbies.forEach((hobby, i) => {
      hobby.style.opacity = "0";
      hobby.style.transform = "translateY(20px)";
      setTimeout(() => {
        hobby.style.transition = "0.6s ease";
        hobby.style.opacity = "1";
        hobby.style.transform = "translateY(0)";
      }, i * 150);
    });
  };

  // Observe and trigger skill & hobby animations
  const skillSection = document.querySelector(".skills-section");
  const hobbySection = document.querySelector(".hobbies-section");

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) animateSkills();
      });
    },
    { threshold: 0.5 }
  );

  const hobbyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) animateHobbies();
      });
    },
    { threshold: 0.5 }
  );

  skillObserver.observe(skillSection);
  hobbyObserver.observe(hobbySection);

});
