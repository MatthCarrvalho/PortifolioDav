// ========== Smooth Navigation =========
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      updateActiveNav();
    }
  });
});

// ========== Active Navigation Link =========
function updateActiveNav() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

updateActiveNav();

// ========== 3D Card Interaction =========
const cards = document.querySelectorAll(".projeto-card");

cards.forEach((card) => {
  const cardContainer = card.querySelector(".card-3d-container");

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) * 0.1;
    const rotateY = (centerX - x) * 0.1;

    cardContainer.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    cardContainer.style.transform = "rotateX(0) rotateY(0)";
  });
});

// ========== Parallax Effect =========
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const shapes = document.querySelectorAll(".shape");

  shapes.forEach((shape, index) => {
    const speed = 0.5 + index * 0.1;
    shape.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ========== Intersection Observer para Animações =========
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = `fadeInUp 0.6s ease-out forwards`;
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(".skill-item, .info-item").forEach((el) => {
  observer.observe(el);
});

// ========== Contact Form =========
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputs = contactForm.querySelectorAll("input, textarea");
    const formData = {};

    inputs.forEach((input) => {
      formData[input.placeholder] = input.value;
    });

    console.log("Mensagem enviada:", formData);

    // Limpar formulário
    contactForm.reset();

    // Mostrar feedback
    const btn = contactForm.querySelector(".btn-primary");
    const originalText = btn.textContent;
    btn.textContent = "✓ Mensagem enviada!";
    btn.style.background = "#4CAF50";

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = "var(--primary)";
    }, 3000);
  });
}

// ========== Botão Hero =========
const heroBtns = document.querySelectorAll(".btn-primary");

heroBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    // Ripple effect
    const ripple = document.createElement("span");
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.classList.add("ripple");

    btn.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);

    // Navegar para projetos se for o botão do hero
    if (btn.textContent.includes("Explore")) {
      setTimeout(() => {
        document
          .querySelector("#projetos")
          .scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  });
});

// ========== Efeito Mouse Glow =========
document.addEventListener("mousemove", (e) => {
  const cursor = document.createElement("div");

  // Glow effect no background (opcional - comentado por performance)
  // cursor.style.left = e.clientX + 'px';
  // cursor.style.top = e.clientY + 'px';
});

// ========== Inicializar animações de números =========
function animateNumbers() {
  const skillProgresses = document.querySelectorAll(".skill-progress");

  skillProgresses.forEach((progress) => {
    const width = progress.style.width;
    progress.style.width = "0";

    setTimeout(() => {
      progress.style.width = width;
    }, 100);
  });
}

// Animar números quando a seção de habilidades ficar visível
const skillsSection = document.querySelector(".habilidades");
if (skillsSection) {
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateNumbers();
          skillsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  skillsObserver.observe(skillsSection);
}

// ========== Adicionar Ripple CSS dinamicamente =========
const style = document.createElement("style");
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-100%);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(style);

// ========== Detectar preferência de modo escuro =========
if (
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches
) {
  document.body.classList.add("dark-mode");
}

// ========== Efeito de digitação no título =========
const heroTitle = document.querySelector(".hero-title");
if (heroTitle) {
  const text = heroTitle.textContent;
  heroTitle.textContent = "";

  let index = 0;
  const typeEffect = setInterval(() => {
    if (index < text.length) {
      heroTitle.textContent += text[index];
      index++;
    } else {
      clearInterval(typeEffect);
    }
  }, 50);
}

// ========== Performance optimization =========
let ticking = false;

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  },
  { passive: true },
);

console.log("🎬 Portfolio 3D Netflix Style - Carregado com sucesso!");
console.log("✨ Explore o portfólio e divirta-se com os efeitos 3D!");
