const rootContainer = document.querySelector('.mwg_effect042_section');
const root = document.querySelector('.mwg_effect042');

if (root && window.innerWidth > 768) {
    const pinHeight = root.querySelector('.pin-height');
    const container = root.querySelector('.container');

    ScrollTrigger.create({
        trigger: pinHeight, // Listen to pin-height
        start: 'top top',
        end: 'bottom bottom',
        pin: container // The pinned section
    });

    ScrollTrigger.create({
        trigger: rootContainer,
        start: 'top top',
        end: 'bottom bottom',
        pin: rootContainer.querySelector('.pattern_bg')
    });

    let gap = 30;
    const medias = root.querySelectorAll('.media');

    //define the space between two cards on the Y and Z axes
    gsap.set(medias, {
        y: gap * (medias.length - 1),
        z: -gap * (medias.length - 1)
    });

    const distPerMedia = (pinHeight.clientHeight - window.innerHeight) / medias.length;
    medias.forEach((media, index) => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: pinHeight, // Listen to pin-height position
                start: 'top top+=' + (distPerMedia * index),
                end: 'bottom bottom+=' + (distPerMedia * index),
                scrub: 0.8 // Progresses with the scroll and takes 0.8s to reach the scrollbar
            }
        });

        // For each media, move it up in the deck one position at a time
        for (let i = 0; i < medias.length - 1; i++) {
            tl.to(media, {
                // Gains one position in the deck queue
                y: "-=" + gap,
                z: "+=" + gap,
                ease: 'back.inOut(3)' // Light bounce at the start and end of the animation
            });
        }

        // Finally, make it disappear upwards with some extra effects
        tl.to(media, {
            yPercent: -80, // Moves up by 80% of its height
            y: '-50vh', // Moves up to half the screen
            scale: 1.2, // The card slightly enlarges as it disappears
            rotation: (Math.random() - 0.5) * 50, // Math.random() gives a number between 0 and 1, so this gives a rotation between -25 and +25 degrees
            ease: 'power4.in' // Starts gradually
        })
    });
}