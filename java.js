var swiper1 = new Swiper(".mySwiper1", {
    loop: true,
    autoplay: {
        delay: 3000, 
        disableOnInteraction: false,
    },
});

var swiper = new Swiper(".mySwiper2", {
    loop: true,
    
    pagination: {
        el: ".swiper-pagination2",
        clickable: true,
    },
    navigation:{
        nextEl:".kanan01",
        prevEl:".kiri01",
    }
});


const thumbSwiper = new Swiper(".thumbSwiper", {
    slidesPerView: 3,
    spaceBetween: 10,
    watchSlidesProgress: true,
    slideToClickedSlide: true
});

const gallerySwiper = new Swiper(".gallerySwiper",{

    loop:true,

    navigation:{
        nextEl:".kanan02",
        prevEl:".kiri02",
    },

    pagination:{
        el:".swiper-pagination3",
        clickable:true,
    },

    thumbs:{
        swiper:thumbSwiper,
    }

});


var swiper = new Swiper(".mySwiper4", {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination4",
        clickable: true,
    },
});

var swiper = new Swiper(".mySwiper5", {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination5",
        clickable: true,
    },
});
