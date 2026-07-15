// navbar toggler
let toggler = document.getElementById("toggler");
toggler.addEventListener("click", toggling);

function toggling() {
  // alert("clicked")
  document.querySelector(".item_1").classList.toggle("showItems");
  document.querySelector(".item_2").classList.toggle("showItems");
}

// swiper1

let swiper1 = new Swiper(".swiper1", {
  direction: "vertical",
  slidesPerView: 4,
  spaceBetween: 24,
  mousewheel: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

// swiper2

let swiper2 = new Swiper(".swiper2", {
  direction: "vertical",
  slidesPerView: 4,
  spaceBetween: 24,
  mousewheel: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});
