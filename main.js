const circle = document.querySelector(".circle-container");
const body = document.body;
let reversed = false;
let moved = false;

// Thumbs Swiper
const swiper2 = new Swiper(".mySwiperThumbs", {
  effect: "fade",
  loop: true,
  fadeEffect: { crossFade: true },
});

// Main Swiper
const swiper = new Swiper(".mySwiper", {
  effect: "fade",
  loop: true,
  fadeEffect: { crossFade: true },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  thumbs: {
    swiper: swiper2,
  },
});

// Animation logic
swiper.on("slideChange", () => {
  reversed = !reversed;
  moved = !moved;

  body.classList.toggle("reverse", reversed);
  circle.classList.toggle("move", moved);
});
