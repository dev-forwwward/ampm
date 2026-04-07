document.addEventListener("DOMContentLoaded", function () {

    // ---------------------------------------
    // NAV MENU
    const trigger = document.querySelector('#menu-trigger');
    const menuNavBar = document.querySelector(".mobile-dropdown-menu");
    const navLinks = document.querySelectorAll('.menu-link-container:not(.menu-nav-integration)');
    const html = document.documentElement;
    const body = document.body;

    // mobile dropdown container position init
    gsap.set('.mobile-dropdown-menu', { display: 'none' });

    trigger.addEventListener("click", function (event) {
        event.stopPropagation();

        const isOpen = menuNavBar.classList.contains("w--open");

        if (isOpen) {
            body.classList.remove("navbar-menu-open");
            html.classList.remove("lock-viewport"); // ✅ remove scroll lock

            gsap.timeline({ defaults: { overwrite: true } })
                .to('.mobile-dropdown-menu', {
                    opacity: 0,
                    duration: 0.3,
                    onComplete: () => {
                        setTimeout(() => {
                            menuNavBar.classList.remove("w--open");
                            gsap.set('.mobile-dropdown-menu', { display: 'none' });
                        }, 150);

                        requestAnimationFrame(() => {
                            lenis.start(); // ✅ Re-enable scroll
                        });
                    }
                })
                .to('.nav_menu_bg_gradient', {
                    opacity: 0,
                    duration: 0.5,
                    ease: 'power3.out'
                }, "<");

        } else {
            body.classList.add("navbar-menu-open");

            gsap.timeline({ defaults: { overwrite: true } })
                .fromTo('.mobile-dropdown-menu', { opacity: 0 }, {
                    opacity: 1,
                    duration: 0.5,
                    ease: 'power2.out',
                    onStart: () => {
                        menuNavBar.classList.add("w--open");
                        gsap.set('.mobile-dropdown-menu', { display: 'flex' });
                        html.classList.add("lock-viewport"); // ✅ lock scroll

                        requestAnimationFrame(() => {
                            lenis.stop(); // ✅ Disable scroll
                        });
                    }
                })
                .fromTo('.nav_menu_bg_gradient', { opacity: 0 }, {
                    opacity: .9,
                    duration: 0.5,
                    ease: 'power3.out'
                }, "<")
                .fromTo('.menu-link-container, .mobile-dropdown-menu .button, .text-size-medium', {
                    opacity: 0,
                    yPercent: 10
                }, {
                    opacity: 1,
                    yPercent: 0,
                    stagger: 0.1,
                    duration: 1,
                    ease: 'power2.out'
                }, "<");
        }
    });

    window.addEventListener('resize', () => {
        // check if window was resized to dektop size while mobile menu is open
        // simulate click on menu (to close it) if true
        // this makes it so the mobile menu is not visible in desktop while also updating the DOM class states
        setTimeout(() => {
            if (window.innerWidth >= 992 && document.querySelector('body.navbar-menu-open')) {
                trigger.click();
            }
        }, 200);
    });



    /* Menu HIDE/REVEAL w/ Scroll */
    let lastScrollTop = 0;
    const navComponent = document.querySelector(".navbar_component");

    if (!navComponent) {
        console.warn("navComponent not found.");
        return;
    }

    const handleScroll = () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const isOpen = menuNavBar.classList.contains("w--open");

        // if (!isOpen) {
        //     if (scrollTop > lastScrollTop && scrollTop > 0) {
        //         let navHeight = navComponent.offsetHeight;
        //         navComponent.style.top = `-${navHeight}px`;
        //         body.classList.remove("showing-navbar");
        //     } else {
        //         navComponent.style.top = "0";
        //         body.classList.add("showing-navbar");
        //     }
        // }

        if (scrollTop > 125 && !isOpen) {
            navComponent.classList.add("scrolled");
        } else {
            navComponent.classList.remove("scrolled");
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    };

    // Run scroll logic on load in case page is opened mid-scroll
    handleScroll();

    window.addEventListener("scroll", handleScroll);

});