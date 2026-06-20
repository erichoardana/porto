/* ==================================
   ERICHO RIZAL ARDANA PORTFOLIO
   Smooth Fade-In Animation
================================== */


/* Select all elements with fade effect */

const fadeElements = document.querySelectorAll(".fade");


/* Create Intersection Observer */

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry, index) => {

            if (entry.isIntersecting) {

                /* Delay animation for smooth stagger effect */
                setTimeout(() => {

                    entry.target.classList.add("show");

                }, index * 150);


                /* Stop observing after animation appears */
                observer.unobserve(entry.target);
            }

        });

    },

    {
        threshold: 0.15
    }

);


/* Start observing every fade element */

fadeElements.forEach((element) => {
    observer.observe(element);
});


/* ==================================
   Smooth Scroll Enhancement
================================== */


/* Smooth scrolling for internal links */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (event) {

        event.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* ==================================
   Small Page Load Animation
================================== */


/* Make hero section feel more alive */

window.addEventListener("load", () => {

    const hero = document.querySelector(".hero .fade");

    if (hero) {

        setTimeout(() => {

            hero.classList.add("show");

        }, 200);

    }

});