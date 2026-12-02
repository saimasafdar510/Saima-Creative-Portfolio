
// Reveal sections when they enter the screen
const revealElements = document.querySelectorAll(
  '.about, .skills, .projects, .certifications, .contact, .skill-card, .project-card, .certification-card'
);

revealElements.forEach(element => {
  element.style.opacity = '0';
  element.style.transform = 'translateY(25px)';
  element.style.transition = 'opacity 700ms ease, transform 700ms ease';
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(element => observer.observe(element));

// Interactive profile card movement
const visual = document.querySelector('.hero-visual');
const profile = document.querySelector('.profile-card');

if (visual && profile) {
  visual.addEventListener('mousemove', event => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    profile.style.transform =
      `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  });

  visual.addEventListener('mouseleave', () => {
    profile.style.transform =
      'perspective(900px) rotateY(0) rotateX(0)';
  });
}

// Current year in footer
const footerText = document.querySelector('footer p');

if (footerText) {
  footerText.textContent =
    `Designed & built with curiosity. © ${new Date().getFullYear()} Saima Safdar`;
}
