var swiper1 = new Swiper(".mySwiper1", {
    loop: true,
    autoplay: {
        delay: 3000, 
        disableOnInteraction: false,
    },
});

var swiper2 = new Swiper(".mySwiper2", {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination2",
        clickable: true,
    },
});


 