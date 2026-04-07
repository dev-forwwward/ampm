document.addEventListener("DOMContentLoaded", function () {
    const cycleAccordion = document.querySelector('.cycle_accordion');
    const accordionButtons = document.querySelectorAll('button.accordion__item-header-2');
    const timelineDuration = 4;

    // check if accordion elements exist
    if (accordionButtons.length > 0 && window.innerWidth > 991 && cycleAccordion) {
        let currentIndex = 0;

        // Function to handle the current accordion item
        function cycleAccordion() {
            // Get the current button
            const currentButton = accordionButtons[currentIndex];

            // Simulate click on the current button
            currentButton.click();

            // get current button line
            const faqLine = currentButton.parentElement.querySelector('.accordion_overline_load');

            // if (faqLine) {
            //     // gsap.set(faqLine, { width: '0%'});
            //     gsap.fromTo(faqLine,
            //         {
            //             width: '0%'
            //         },
            //         {
            //             width: '100%',
            //             duration: timelineDuration,
            //             ease: 'none'
            //         }
            //     );
            // }

            // index checker
            currentIndex++;
            if (currentIndex >= accordionButtons.length) {
                currentIndex = 0;
            }
        }

        // first init cycle on page load
        setTimeout(() => {
            cycleAccordion();


            // add cycle do looping interval
            let totalDuration = timelineDuration * 1000 + 800;
            const accordionInterval = setInterval(cycleAccordion, totalDuration);

            // store the interval ID globally so it can be cleared
            window.accordionCycleInterval = accordionInterval;

            // stop auto-cycling when manually clicked
            accordionButtons.forEach((button, index) => {
                button.addEventListener('click', function (e) {

                    // only stop auto-cycling for actual user clicks, ignore simulated clicks
                    if (!e.isTrusted) {
                        return;
                    }

                    

                    // stop the auto-cycling when user intentionally clicks accordion buttons
                    clearInterval(accordionInterval);
                    clearInterval(window.accordionCycleInterval);
                    window.accordionCycleInterval = null;


                    // check if any accordion is active after a short delay (to allow for state changes)
                    setTimeout(() => {
                        const hasActiveAccordion = Array.from(accordionButtons).some(btn =>
                            btn.parentElement.classList.contains('is-active-accordion')
                        );

                        if (!hasActiveAccordion) {
                            // resume accoridon cycling
                            currentIndex = 0;
                            cycleAccordion();

                            // restart the interval
                            window.accordionCycleInterval = setInterval(cycleAccordion, timelineDuration * 1000);
                        }
                    }, 1500); // small delay to allow DOM updates - wait 1.5s before resuming cycle animation 
                });
            });
        }, 2000); // wait 2s before init
    }
});