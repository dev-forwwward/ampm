// Remove animate-out class when navigating back/forward
window.addEventListener('pageshow', function (event) {
    const body = document.querySelector('body');

    // If page was loaded from cache (back/forward navigation)
    if (event.persisted) {
        body.classList.remove('animate-out');
    }
});

const desktopBreakpoint = 767;

document.addEventListener("DOMContentLoaded", function () {

    const body = document.querySelector('body');

    body.classList.remove('content-loading');
    body.classList.remove('animate-out'); // Also remove on fresh page load

    // Page Transition Animation
    function pageTransition(targetUrl) {
        // Your GSAP transition animation here
        const tl = gsap.timeline({
            onComplete: () => {
                // Navigate to the new page after animation completes
                window.location.href = targetUrl;
            }
        });

        tl.to({}, {
            onStart: () => {
                body.classList.add('animate-out');
            },
            duration: 1.1
        });

        return tl;
    }

    // HP Hero Content Reveal
    // let split = SplitText.create(".split", { type: "lines, words" });
    const fadeInEls = document.querySelectorAll(".fade-in");
    const splitEls = document.querySelectorAll(".split");
    const cdNavSplitEls = document.querySelectorAll(".cd_item_split");

    // .1s delay to allow for font-load
    if (splitEls.length > 0) {
        document.fonts.ready.then(() => {

            let split = SplitText.create(".split", {
                type: "lines",
                mask: "lines",
                linesClass: "line",
                tag: "span",
                autoSplit: true,  // Helps with resize handling
                onSplit(self) {
                    return gsap.from(self.lines, {
                        duration: 0.55,
                        yPercent: 100,
                        stagger: 0.25,
                        delay: revealDelay
                    });
                }
            });

            if (cdNavSplitEls.length > 0) {
                let cdSplit = SplitText.create(".cd_item_split", {
                    type: "lines",
                    mask: "lines",
                    linesClass: "line",
                    onSplit(self) {
                        return gsap.from(self.lines, {
                            duration: 0.25,
                            yPercent: 100,
                            stagger: 0.1,
                            delay: (revealDelay + .25)
                        });
                    }
                });
            }

        });
    }

    let revealDelay = 1.28;

    // Fade-in elements reveal on page load
    if (fadeInEls.length > 0) {
        gsap.from(fadeInEls, {
            opacity: 0,
            duration: 1,
            ease: 'power2.out',
            delay: (index, target) => {
                let delayVal = (revealDelay + .15)

                if (target.classList.contains('cd_main_content') || target.classList.contains('header149_image-wrapper')) {
                    delayVal = (revealDelay + 1)
                }
                return delayVal
            }
        });
    }

    // Fade-in Waterfall reveal
    const fadeinWtf = document.querySelectorAll('.fade-in-waterfall');

    if (fadeinWtf.length > 0) {
        fadeinWtf.forEach(() => {
            gsap.timeline()
                .from('.fade-in-waterfall > div', {
                    opacity: 0,
                    yPercent: 25,
                    duration: .5,
                    stagger: .15,
                    ease: 'power2.out',
                    delay: (revealDelay + .25)
                })
                .from('.fade-in-waterfall > div > div', {
                    opacity: 0,
                    duration: .5,
                    stagger: .15,
                    delay: 1.5,
                    ease: 'power2.inOut',
                }, "<");
        });
    }


    // Navbar reveal on page load
    const navbar = document.querySelector('.navbar-wrapper.is-fixed');
    if (navbar) {
        gsap.from(navbar, {
            opacity: 0,
            yPercent: -100,
            duration: 1,
            ease: 'power2.out',
            delay: () => {
                let navDelay = (revealDelay - .45);
                if (document.querySelector('.section_hp_hero')) {
                    navDelay = (revealDelay + .5);
                }
                return navDelay
            }
        });
    }

    // Hero Accordion Reveal
    const accordionEl = document.querySelector('.hero_accordion');
    if (accordionEl) {
        gsap.timeline().from('.accordion_underline', {
            width: '0%',
            duration: 1,
            stagger: .25,
            ease: 'power2.out',
            delay: (revealDelay + .15)
        })
            // .fromTo('.accordion_overline_load', {
            //     opacity: 0,
            // }, {
            //     opacity: 1,
            //     duration: 1,
            //     stagger: .25,
            //     ease: 'power2.out',
            // }, "<")
            .from('.faq3_question-2_inner > div', {
                yPercent: 108,
                duration: .45,
                stagger: .1,
                ease: 'power2.out',
                delay: .1
            }, "<")
            .from('.accordion__text-2', {
                yPercent: 108,
                opacity: 0,
                duration: .8,
                stagger: .1,
                ease: 'power2.out',
            }, "<")
            .from('.faq3_icon-wrapper', {
                opacity: 0,
                duration: .45,
                stagger: .1,
                ease: 'power2.out',
                delay: .25
            }, "<")
            ;
    }


    // Intercept all internal link clicks
    document.addEventListener('click', function (e) {
        const link = e.target.closest('a');

        // Check if it's an internal link
        if (link && link.href && !link.target && link.origin === window.location.origin) {
            e.preventDefault(); // Stop default navigation

            const targetUrl = link.href;
            pageTransition(targetUrl); // Play animation, then navigate
        }
    });

    // LENIS
    window.lenis = new Lenis(); // globally available

    // Sync Lenis scrolling with ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
    // This ensures Lenis's smooth scroll animation updates on each GSAP tick
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    // Disable lag smoothing in GSAP to prevent any delay in scroll animations
    gsap.ticker.lagSmoothing(0);


    let preloader = document.querySelector('.preloader');

    if (preloader) {
        window.scrollTo(0, 0);
        // window.lenis.stop();
        gsap.to(preloader, {
            opacity: 0,
            delay: .5,
            duration: .75,
            ease: "power2.out",
            onComplete: () => {
                if (preloader) {
                    preloader.remove();
                }
                // window.lenis.start();
            }
        });
    }


    // Get Current Time in Bern
    const timeOutput = document.querySelector('.currenttime');

    function updateBernTime() {
        const now = new Date();
        const bernTime = now.toLocaleTimeString('en-US', {
            timeZone: 'Europe/Zurich',
            hour12: true,
            hour: 'numeric',
            minute: '2-digit'
        });
        timeOutput.textContent = bernTime;
    }

    // Update time on load
    updateBernTime();

    // Update time every 30s
    const timeInterval = setInterval(updateBernTime, 30000);


    const hpContentWrapperSection = document.querySelector('.hp_content_wrapper_inner');

    // CODING & COMMUNICATION PAGE
    const cdContentWrapperSection = document.querySelector('.section_cd_content');
    const cdPageHero = document.querySelector('.section_cd_hero');
    const cdContentNav = document.querySelector('.cd_content_nav');

    if (cdContentWrapperSection) {

        if (cdPageHero) {
            gsap.timeline({
                scrollTrigger: {
                    trigger: cdPageHero,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                    onLeave: () => {
                        cdContentNav.classList.remove('collapsed');
                    },
                    onEnterBack: () => {
                        cdContentNav.classList.add('collapsed');
                    }
                }
            })
                .to('.cd_content_nav_container', {
                    top: '6rem'
                })
                .to('.bg_graphics_container_black_overlay', {
                    opacity: 0,
                }, "<");
        }

        class NavigationController {
            constructor() {
                this.navItems = document.querySelectorAll('.cd_nav_item');
                this.navItemsMobile = document.querySelectorAll('.mobile_nav_display_item');
                this.sections = document.querySelectorAll('.cd_main_content_inner section');
                this.currentSection = 0;
                this.totalSections = this.sections.length;
                this.isAnimating = false;
                this.scrollTriggerInstance = null;
                this.codingTimeline = null;
                this.currentNavItem = this.navItems[0]; // default active nav link
                if (window.innerWidth <= desktopBreakpoint) {
                    this.currentNavItem = this.navItemsMobile[0];
                }

                this.init();
            }

            init() {
                this.setupClickListeners();
                this.setupScrollTrigger();
            }

            setupClickListeners() {
                if (window.innerWidth > desktopBreakpoint) {
                    this.navItems.forEach((item, index) => {
                        item.addEventListener('click', () => {
                            if (this.isAnimating) return;
                            this.navigateToSection(index);
                        });
                    });
                } else {
                    this.navItemsMobile.forEach((item, index) => {
                        item.addEventListener('click', () => {
                            if (this.isAnimating) return;

                            if (document.querySelector('.mobile_nav_display_item.active')) {
                                document.querySelector('.mobile_nav_display_item.active').classList.remove('active');
                            }

                            this.navItemsMobile[index].classList.add('active');

                            // Scroll to section nav btn in mobile nav row
                            const itmOffsetLeft = this.navItemsMobile[index].offsetLeft - 24;
                            gsap.to('.section_cd_content_mobile_nav_display', {
                                scrollTo: { x: itmOffsetLeft },
                                duration: .5
                            });

                            this.navigateToSection(index);
                        });
                    });
                }
            }

            navigateToSection(targetSection) {
                if (targetSection === this.currentSection || this.isAnimating) return;

                this.isAnimating = true;
                this.currentSection = targetSection;

                // Update navigation
                this.updateActiveNavItem(targetSection);

                // Calculate the target scroll position for the target section
                let targetScrollPosition = 0;

                // Add up the heights of all sections before the target
                for (let i = 0; i < targetSection; i++) {
                    targetScrollPosition += this.sections[i].offsetHeight;
                }

                // Get the trigger element's top position
                const triggerElement = document.querySelector('.section_cd_content');
                const triggerTop = triggerElement.offsetTop;


                // Final scroll position
                const finalPosition = triggerTop + targetScrollPosition;

                // Animate to the calculated position
                gsap.to(window, {
                    scrollTo: {
                        y: finalPosition,
                        autoKill: false
                    },
                    duration: 0.5,
                    ease: "power3.out",
                    onComplete: () => {
                        this.isAnimating = false;
                    }
                });

            }

            updateActiveNavItem(sectionIndex) {
                if (window.innerWidth > desktopBreakpoint) {
                    this.navItems.forEach(item => item.classList.remove('active'));
                    this.navItems[sectionIndex].classList.add('active');
                } else {
                    this.navItemsMobile.forEach(item => item.classList.remove('active'));
                    this.navItemsMobile[sectionIndex].classList.add('active');
                }
            }

            updateNavItem(item) {
                if (this.currentNavItem !== item) {
                    this.currentNavItem.classList.remove('active');

                    this.currentNavItem = item;
                    this.currentNavItem.classList.add('active');

                    // Scroll to section nav btn in mobile nav row
                    const itmOffsetLeft = this.currentNavItem.offsetLeft - 24;
                    gsap.to('.section_cd_content_mobile_nav_display', {
                        scrollTo: { x: itmOffsetLeft },
                        duration: .5
                    });
                }
            }

            setupScrollTrigger() {
                const cdContentWrapperSection = document.querySelector('.section_cd_content');
                const cdMainContent = document.querySelector('.cd_main_content');
                const cdContentInner = document.querySelector('.cd_main_content_inner');

                if (cdContentWrapperSection) {

                    let newSectionHeight = cdContentWrapperSection.offsetHeight + cdContentInner.offsetHeight + 129;
                    gsap.set(cdContentWrapperSection, {
                        height: newSectionHeight,
                    });

                    ScrollTrigger.refresh();

                    // ScrollTrigger for hiding/revealing fixed text beneath navbar logo 
                    ScrollTrigger.create({
                        trigger: cdPageHero,
                        start: 'bottom+=50px 8%',
                        end: '+=100%',
                        onEnter: () => {
                            if (window.innerWidth <= desktopBreakpoint) {
                                gsap.to('.nav_tiny_text_container', {
                                    opacity: 0,
                                    duration: .25,
                                    ease: 'power2.out'
                                });
                            }
                        },
                        onLeaveBack: () => {
                            if (window.innerWidth <= desktopBreakpoint) {
                                gsap.to('.nav_tiny_text_container', {
                                    opacity: 1,
                                    duration: .5,
                                    ease: 'power2.out'
                                });
                            }
                        }
                    });

                    // Create the main scroll trigger for pinning container
                    this.codingTimeline = gsap.timeline({
                        scrollTrigger: {
                            trigger: cdContentWrapperSection,
                            start: 'top top',
                            // end: () => `+=${window.innerHeight * (this.totalSections - 1)}`,
                            end: () => {
                                let endVal = 'bottom bottom+=129px'
                                if (window.innerWidth <= desktopBreakpoint) {
                                    endVal = 'bottom bottom';
                                }
                                return endVal
                            },
                            pin: cdMainContent,
                            anticipatePin: true,
                            scrub: 1,
                            onLeave: () => {
                                cdContentNav.classList.add('hidden');
                            },
                            onEnterBack: () => {
                                cdContentNav.classList.remove('hidden');
                            },
                            onEnter: () => {
                                this.navItemsMobile[0].classList.add('active');
                            },
                            onLeaveBack: () => {
                                this.navItemsMobile[0].classList.remove('active');
                            }
                        }
                    });

                    ScrollTrigger.refresh();

                    // Mobile-specific: Pin nav container (create ONCE, outside the loop)
                    // NOTE: this is no longer being used, mobile nav is now sticky
                    // if (window.innerWidth <= desktopBreakpoint) {
                    //     ScrollTrigger.create({
                    //         trigger: '.section_cd_content_wrapper',
                    //         start: 'top top',
                    //         end: () => {
                    //             let translateVal = cdPageHero.offsetHeight + cdMainContent.offsetHeight + cdContentInner.offsetHeight - cdMainContent.offsetHeight + 129;
                    //             return translateVal
                    //         },
                    //         pin: '.section_cd_content_mobile_nav_display_container',
                    //         pinSpacing: false
                    //     });

                    //     ScrollTrigger.refresh();
                    // }

                    // Animate each slide card and its content
                    this.sections.forEach((slide, i) => {

                        let slideContentLeft = slide.querySelector('.faq3-2_content-left');
                        let slideContentRight = slide.querySelector('.faq3-2_content-right');

                        let distToSection = 0;

                        for (let index = 0; index < i; index++) {
                            distToSection += this.sections[index].offsetHeight;
                        }

                        let slideTm = gsap.timeline({
                            scrollTrigger: {
                                trigger: cdContentWrapperSection,
                                start: 'top top-=' + distToSection,
                                end: '+=' + slide.offsetHeight,
                                scrub: true,
                                onUpdate: (self) => {
                                    if (self.progress < .5 && !this.isAnimating) {
                                        if (window.innerWidth > desktopBreakpoint) {
                                            this.updateNavItem(this.navItems[i]);
                                        } else {
                                            this.updateNavItem(this.navItemsMobile[i]);
                                        }

                                    } else if (self.progress >= .5 && !this.isAnimating && (i + 1 < this.sections.length - 1)) {
                                        if (window.innerWidth > desktopBreakpoint) {
                                            this.updateNavItem(this.navItems[i + 1]);
                                        } else {
                                            this.updateNavItem(this.navItemsMobile[i + 1]);
                                        }
                                    }
                                }
                            }
                        });


                        // Desktop-specific behavior
                        if (window.innerWidth > desktopBreakpoint) {
                            // Make content in the left side of the container keep up with scroll if there's empty space
                            let movableContent = [slideContentLeft, slide.querySelector('.faq3_content_heading')];

                            let currentSlideLeftContentWrapper = slide.querySelector('.faq3_content_heading_wrapper');
                            let currentSlideHeadingWrapper = slide.querySelector('.faq3_content_heading');
                            let currentEmptyDiv = slide.querySelector('.faq3_content_heading_empty');


                            // Add Sticky to Left Col wrappers that need to remain visible
                            if (slideContentRight.offsetHeight > slideContentLeft.offsetHeight) {

                                // make both LEFT Col HEADING & BODY TEXT containers sticky (relative to parent slide)
                                gsap.set(currentSlideLeftContentWrapper, {
                                    css: {
                                        position: 'sticky'
                                    }
                                });

                                // update LEFT Col wrapper top position
                                gsap.set(currentSlideLeftContentWrapper, {
                                    css: {
                                        top: '7rem',
                                        // bottom: `calc(${currentSlideBody.offsetHeight}px + 1.375rem)`
                                    }
                                });
                            }

                            // add height to empty div on top of Right Col (keeps body content on both cols always aligned)
                            gsap.set(currentEmptyDiv, {
                                height: `${currentSlideHeadingWrapper.offsetHeight}`
                            });

                            // console.log(i, " adding height ", currentSlideHeadingWrapper.offsetHeight, " to empty ", currentEmptyDiv, " in slide ", slide);



                            // OLD LOGIC - Moved left col content along its slide container
                            //           - This caused uneven scroll behavior in
                            // slideTm.to(movableContent, {
                            //     // scrollTrigger: {
                            //     //     trigger: cdContentWrapperSection,
                            //     //     start: 'top top-=' + distToSection,
                            //     //     end: '+=' + slide.offsetHeight,
                            //     //     // scrub: true,
                            //     //     pin: true,
                            //     //     pinSpacing: false,
                            //     //     markers: true,
                            //     // },
                            //     y: () => {
                            //         let translateValue = slideContentRight.offsetHeight - slideContentLeft.offsetHeight;
                            //         let returnVal = 0;
                            //         if (translateValue > 0) {
                            //             returnVal = translateValue;
                            //         }

                            //         return returnVal
                            //     },
                            //     duration: .15,
                            //     ease: "none"
                            // }, "<");

                        }

                        // Finally, scroll up the container an amount equal to the slide's height to show the next one
                        // But ONLY if not on last slide (stays in place, doesn't scroll up)
                        if (i < (this.sections.length - 1)) {
                            slideTm.to(cdContentInner, {
                                css: {
                                    top: `-=${slide.offsetHeight}`,
                                },
                                duration: .6,
                                ease: "none"
                            }, "<");
                        } else if (i >= (this.sections.length - 1) && window.innerWidth <= desktopBreakpoint) {
                            // Special exception for last slide in Mobile (needs to move up to have its bottom match bottom of container)
                            let moveExtra = slide.offsetHeight - cdMainContent.offsetHeight;
                            slideTm.to(cdContentInner, {
                                css: {
                                    top: `-=${moveExtra}`,
                                },
                                duration: .06,
                                ease: "none"
                            }, "<");

                        }
                    });

                    // Refresh ScrollTrigger after setup
                    ScrollTrigger.refresh();
                }
            }
        }

        // Small delay to ensure GSAP is fully loaded
        document.fonts.ready.then(() => {
            setTimeout(() => {
                new NavigationController();
            }, 150);
        });
    }

});