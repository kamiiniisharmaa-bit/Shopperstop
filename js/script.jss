/* ======================================
   NovaMart Premium Script
====================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });
    });

    // Newsletter Form
    const newsletterForm = document.querySelector(".newsletter-form");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const emailInput =
                newsletterForm.querySelector("input[type='email']");

            if (!emailInput.value.trim()) {

                alert("Please enter a valid email address.");
                return;

            }

            alert("Thank you for subscribing to NovaMart!");

            newsletterForm.reset();

        });

    }

    // Scroll Animations
    const cards = document.querySelectorAll(
        ".product-card, .category-card, .benefit-card, .testimonial-card"
    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {
        threshold: 0.15
    });

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "all 0.6s ease";

        observer.observe(card);

    });

    // Dynamic Footer Year
    const yearElement = document.getElementById("current-year");

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }

});