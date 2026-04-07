document.addEventListener('DOMContentLoaded', () => {
    if (window.innerWidth <= 767) {

        if (document.querySelector('.homepage_swiper')) {
            var swiperHp = new Swiper(".homepage_swiper", {
                slidesPerView: "1.2",
                centeredSlides: true,
                spaceBetween: 12,
                pagination: {
                    el: ".homepage_swiper_pagination",
                    dynamicBullets: true,
                },
                navigation: {
                    nextEl: '.homepage_swiper .swiper-button-next',
                    prevEl: '.homepage_swiper .swiper-button-prev'
                },
            });
        }
    }

});