// navbar toggler
let toggler = document.getElementById('toggler')
toggler.addEventListener('click', toggling)

function toggling() {
    // alert("clicked")
    document.querySelector('.item_1').classList.toggle('showItems')
    document.querySelector('.item_2').classList.toggle('showItems')
}

// Collection page hide/show
const collection = document.getElementById("collection");
const collectionLink = document.getElementById("nav_collection");
const closeBtn = document.querySelector(".close-btn");

// What's New page hide/show
const w_new = document.getElementById("w-new");
const W_new_link = document.getElementById("nav_w-new");
const closeBtn2 = document.querySelector(".close-btn2");

// Collection button
collectionLink.addEventListener("click", (e) => {
  e.preventDefault();

  // Hide What's New first
  w_new.classList.remove("showW-new");

  // Toggle Collection
  collection.classList.toggle("show");
});

// What's New button
W_new_link.addEventListener("click", (e) => {
  e.preventDefault();

  // Hide Collection first
  collection.classList.remove("show");

  // Toggle What's New
  w_new.classList.toggle("showW-new");
});

// Close buttons
closeBtn.addEventListener("click", () => {
  collection.classList.remove("show");
});

closeBtn2.addEventListener("click", () => {
  w_new.classList.remove("showW-new");
});



// shrink nav
let navbar = document.getElementById('navbar')

window.onscroll = function () {
    // console.log(document.documentElement.scrollTop)

    if(document.documentElement.scrollTop > 80 || document.body.scrollTop > 80){
      navbar.style.backgroundImage = `url("../assets/navtest.png")`;
    }
    else{
      navbar.style.backgroundImage ="none";
    }
}

// slider js with responsive brekpoints
var swiper = new Swiper('.mySwiper', {
        slidesPerView: 1,
        spaceBetween: 15,
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        breakpoints: {
  
          768: {
            slidesPerView: 1,
            spaceBetween: 15,
          },
          992: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1200: {
            slidesPerView: 3,
            spaceBetween: 24,
          },
        },
      });

// swiper2
let swiper2 = new Swiper('.swiper2', {
        slidesPerView: 1,
        spaceBetween: 15,
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        breakpoints: {
  
          // 768: {
          //   slidesPerView: 1,
          //   spaceBetween: 15,
          // },
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1200: {
            slidesPerView: 4,
            spaceBetween: 24,
          },
        },
      });


// swiper3
const swiper3 = new Swiper(".swiper3", {
  effect: "coverflow",
  loop: true, 
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",

  coverflowEffect: {
    rotate: 30,
    stretch: 0,
    depth: 120,
    modifier: 1,
    slideShadows: true,
    scale: 0.9,
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
//   breakpoints: {
//   320: {
//     slidesPerView: 1,
//   },
//   768: {
//     slidesPerView: 2,
//   },
//   1024: {
//     slidesPerView: 4,
//   },
// },
});