
document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav-links");

    menuButton?.addEventListener("click", () => {
        if (!nav) return;

        const open = nav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(open));
    });

    nav?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            menuButton?.setAttribute("aria-expanded", "false");
        });
    });


    // SCROLL REVEAL ANIMATION
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        document.querySelectorAll(".reveal").forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        document.querySelectorAll(".reveal").forEach(element => {
            element.classList.add("visible");
        });
    }


    // HERO ROLE ROTATION
    const roles = [
        "digital experiences",
        "useful applications",
        "clean interfaces",
        "AI-powered ideas"
    ];

    const roleElement = document.querySelector(".role-rotator");
    let roleIndex = 0;

    if (roleElement) {
        setInterval(() => {
            const fadeOut = roleElement.animate(
                [
                    { opacity: 1, transform: "translateY(0)" },
                    { opacity: 0, transform: "translateY(-7px)" }
                ],
                {
                    duration: 220,
                    fill: "forwards"
                }
            );

            fadeOut.onfinish = () => {
                roleIndex = (roleIndex + 1) % roles.length;
                roleElement.textContent = roles[roleIndex];

                roleElement.animate(
                    [
                        { opacity: 0, transform: "translateY(7px)" },
                        { opacity: 1, transform: "translateY(0)" }
                    ],
                    {
                        duration: 300,
                        fill: "forwards"
                    }
                );
            };
        }, 2400);
    }


    // PROFILE PHOTO LOADING
    const photo = document.getElementById("profilePhoto");
    const placeholder = document.getElementById("portraitPlaceholder");

    function showProfilePhoto() {
        if (!photo) return;

        photo.classList.add("loaded");

        if (placeholder) {
            placeholder.style.display = "none";
        }
    }

    function showPhotoPlaceholder() {
        if (!photo) return;

        photo.classList.remove("loaded");

        if (placeholder) {
            placeholder.style.display = "flex";
        }

        console.error(
            "Profile image could not be loaded. Check assets/profile.jpg"
        );
    }

    if (photo) {
        photo.addEventListener("load", showProfilePhoto);
        photo.addEventListener("error", showPhotoPlaceholder);

        // Handle images that loaded before the event listeners
        if (photo.complete) {
            if (photo.naturalWidth > 0) {
                showProfilePhoto();
            } else {
                showPhotoPlaceholder();
            }
        }
    }


    // CURSOR GLOW EFFECT
    const glow = document.querySelector(".cursor-glow");

    if (glow && window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("mousemove", event => {
            glow.style.left = `${event.clientX}px`;
            glow.style.top = `${event.clientY}px`;
        }, {
            passive: true
        });
    }


    // AUTOMATIC COPYRIGHT YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
