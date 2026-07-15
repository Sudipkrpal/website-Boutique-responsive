// navbar toggler
let toggler = document.getElementById('toggler')
toggler.addEventListener('click', toggling)

function toggling() {
    // alert("clicked")
    document.querySelector('.item_1').classList.toggle('showItems')
    document.querySelector('.item_2').classList.toggle('showItems')
}