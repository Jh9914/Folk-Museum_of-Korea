document.addEventListener("DOMContentLoaded", () => {
  const heroSwiper = new Swiper(".hero-swiper", {
    loop: true,
    slidesPerView: 1,        
    speed: 800,              
    autoplay: {
      delay: 4000,           
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});
  //fourSec swiper

    var swiper = new Swiper(".FourSwiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      autoplay:{
        delay :1000
      },
      loop: true
    });