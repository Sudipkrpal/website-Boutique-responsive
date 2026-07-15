// navbar toggler
let toggler = document.getElementById('toggler')
toggler.addEventListener('click', toggling)

function toggling() {
    // alert("clicked")
    document.querySelector('.item_1').classList.toggle('showItems')
    document.querySelector('.item_2').classList.toggle('showItems')
}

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