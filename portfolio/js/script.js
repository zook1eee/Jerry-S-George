/* ==========================================================================
   JERRY S GEORGE — Portfolio JavaScript
   ========================================================================== */

(function () {
    "use strict";

    // ---------- Custom Cursor ----------
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    document.addEventListener("mousemove", (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // slight delay for the outline cursor
        cursorOutline.animate(
            {
                left: `${posX}px`,
                top: `${posY}px`,
            },
            { duration: 500, fill: "forwards" }
        );
    });

    // ---------- Typing Effect ----------
    const typingElement = document.getElementById("typing");
    const roles = [
        "QA & Software Test Engineer",
        "Manual & Automation Testing",
        "Playwright • Selenium • Cucumber",
        "API Testing • Performance Testing",
        "Java • Python • JavaScript • React",
        "Ensuring Quality at Every Step",
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 60;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typeSpeed = 1500; // pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    // Start typing effect after a short delay
    setTimeout(type, 800);

    // ---------- Navigation Scroll Effect ----------
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Highlight active nav link based on scroll position
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 100) {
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

    // ---------- Mobile Menu ----------
    const hamburger = document.getElementById("hamburger");
    const navLinksMenu = document.getElementById("navLinks");

    hamburger.addEventListener("click", () => {
        navLinksMenu.classList.toggle("active");
        hamburger.classList.toggle("active");
    });

    // Close mobile menu when clicking a link
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navLinksMenu.classList.remove("active");
            hamburger.classList.remove("active");
        });
    });

    // ---------- Scroll Reveal Animations ----------
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // ---------- Contact Form ----------
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = formData.get("name");
        const email = formData.get("email");
        const subject = formData.get("subject");
        const message = formData.get("message");

        // Build mailto link
        const mailtoLink = `mailto:jerrysgeorge2001@gmail.com?subject=${encodeURIComponent(
            `[Portfolio] ${subject}`
        )}&body=${encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        )}`;

        // Show success state
        formMessage.className = "form-message success";
        formMessage.textContent =
            "Thanks! Your message is ready to send. Opening your email app...";
        formMessage.style.display = "block";

        setTimeout(() => {
            window.location.href = mailtoLink;
        }, 1200);

        // Reset form after sending
        setTimeout(() => {
            contactForm.reset();
            formMessage.style.display = "none";
        }, 4000);
    });

    // ---------- Year in footer ----------
    document.getElementById("year").textContent = new Date().getFullYear();

    // ---------- Smooth scroll for anchor links ----------
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });
})();