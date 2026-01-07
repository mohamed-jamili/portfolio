      // Mobile menu toggle
      function toggleMenu() {
        const menu = document.getElementById("menu");
        menu.classList.toggle("active");
      }

      // Scramble animation for nav links
      document.querySelectorAll("nav a .nav-text").forEach((link) => {
        const text = link.textContent;
        link.innerHTML = "";

        for (let char of text) {
          const span = document.createElement("span");
          span.className = "letter";
          span.textContent = char;
          link.appendChild(span);
        }
      });

      // Smooth scroll with offset for fixed nav
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute("href"));
          if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
              top: targetPosition,
              behavior: "smooth",
            });
            document.getElementById("menu").classList.remove("active");
          }
        });
      });

      // Add scroll animation to elements
      const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }
        });
      }, observerOptions);

      // Observe project cards and skill categories
      document
        .querySelectorAll(".project-card, .skill-category")
        .forEach((el) => {
          el.style.opacity = "0";
          el.style.transform = "translateY(30px)";
          el.style.transition = "all 0.6s ease";
          observer.observe(el);
        });