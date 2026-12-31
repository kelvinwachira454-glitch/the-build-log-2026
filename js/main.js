document.addEventListener("DOMContentLoaded", function () {

    console.log("The Build Log 2026 is running.");

    const copyright = document.querySelector(".copyright");

    if (copyright) {
        copyright.innerHTML =
            `&copy; ${new Date().getFullYear()} Kelvin Wachira. Built with curiosity and determination.`;
    }

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    const observerOptions = {
        root: null,
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0
    };

    const navigationObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const currentId = entry.target.id;

                    navLinks.forEach(function (link) {

                        const linkTarget = link.getAttribute("href");

                        if (linkTarget === `#${currentId}`) {
                            link.classList.add("active");
                        } else {
                            link.classList.remove("active");
                        }

                    });

                }

            });

        },
        observerOptions
    );

    sections.forEach(function (section) {
        navigationObserver.observe(section);
    });

    const revealElements = document.querySelectorAll(
        ".section-heading, .timeline-item, .project-card, .skill-group, .vision-content"
    );

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

    console.log(
        `Welcome to The Build Log. Current year: ${new Date().getFullYear()}`
    );

});

