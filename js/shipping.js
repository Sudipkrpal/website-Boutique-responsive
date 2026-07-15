// navbar toggler
let toggler = document.getElementById('toggler')
toggler.addEventListener('click', toggling)

function toggling() {
    // alert("clicked")
    document.querySelector('.item_1').classList.toggle('showItems')
    document.querySelector('.item_2').classList.toggle('showItems')
}

// shipping form validation
const fname = document.getElementById("fname");
const sname = document.getElementById("sname");
const country = document.getElementById("country");
const address = document.getElementById("ads");
const city = document.getElementById("city");
const state = document.getElementById("state");
const pin = document.getElementById("pin");

// Error Elements
const fnameErr = document.getElementById("fnameError");
const snameErr = document.getElementById("snameError");
const countryErr = document.getElementById("countryError");
const addressErr = document.getElementById("adsError");
const cityErr = document.getElementById("cityError");
const stateErr = document.getElementById("stateError");
const pinErr = document.getElementById("pinError");

// Regex
const nameRegex = /^[A-Za-z]{2,}$/;
const countryRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
const addressRegex = /^[A-Za-z0-9][A-Za-z0-9\s,./#-]{4,}$/;
const cityStateRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
const pinRegex = /^[1-9][0-9]{5}$/;

// Flags
let fname_flag = false;
let sname_flag = false;
let country_flag = false;
let address_flag = false;
let city_flag = false;
let state_flag = false;
let pin_flag = false;

// First Name
fname.addEventListener("keyup", fnameValidator);

function fnameValidator() {
    let data = fname.value;

    if (data === "") {
        fnameErr.innerText = "* Required Field";
        fname_flag = true;
    } else if (!nameRegex.test(data)) {
        fnameErr.innerText = "Enter a valid first name without space";
        fname_flag = true;
    } else {
        fnameErr.innerText = "";
        fname_flag = false;
    }
}

// Second Name
sname.addEventListener("keyup", snameValidator);

function snameValidator() {
    let data = sname.value;
    

    if (data === "") {
        snameErr.innerText = "* Required Field";
        sname_flag = true;
    } else if (!nameRegex.test(data)) {
        snameErr.innerText = "Enter a valid last name without space";
        sname_flag = true;
    } else {
        snameErr.innerText = "";
        sname_flag = false;
    }
}

// Country
country.addEventListener("keyup", countryValidator);

function countryValidator() {
    let data = country.value;

    if (data === "") {
        countryErr.innerText = "* Required Field";
        country_flag = true;
    } else if (!countryRegex.test(data)) {
        countryErr.innerText = "Enter a valid country";
        country_flag = true;
    } else {
        countryErr.innerText = "";
        country_flag = false;
    }
}

// Address
address.addEventListener("keyup", addressValidator);

function addressValidator() {
    let data = address.value;
    

    if (data === "") {
        addressErr.innerText = "* Required Field";
        address_flag = true;
    } else if (!addressRegex.test(data)) {
        addressErr.innerText = "Enter a valid address";
        address_flag = true;
    } else {
        addressErr.innerText = "";
        address_flag = false;
    }
}

// City
city.addEventListener("keyup", cityValidator);

function cityValidator() {
    let data = city.value;

    if (data === "") {
        cityErr.innerText = "* Required Field";
        city_flag = true;
    } else if (!cityStateRegex.test(data)) {
        cityErr.innerText = "Enter a valid city";
        city_flag = true;
    } else {
        cityErr.innerText = "";
        city_flag = false;
    }
}

// State
state.addEventListener("keyup", stateValidator);

function stateValidator() {
    let data = state.value

    if (data === "") {
        stateErr.innerText = "* Required Field";
        state_flag = true;
    } else if (!cityStateRegex.test(data)) {
        stateErr.innerText = "Enter a valid state";
        state_flag = true;
    } else {
        stateErr.innerText = "";
        state_flag = false;
    }
}

// Pincode
pin.addEventListener("keyup", pinValidator);

function pinValidator() {
    let data = pin.value;

    if (data === "") {
        pinErr.innerText = "* Required Field";
        pin_flag = true;
    } else if (!pinRegex.test(data)) {
        pinErr.innerText = "Enter a valid 6-digit pincode";
        pin_flag = true;
    } else {
        pinErr.innerText = "";
        pin_flag = false;
    }
}

// Submit
document.getElementById("bill-form").addEventListener("submit", submitHandler);

function submitHandler(event) {

    fnameValidator();
    snameValidator();
    countryValidator();
    addressValidator();
    cityValidator();
    stateValidator();
    pinValidator();

    if (
        fname_flag ||
        sname_flag ||
        country_flag ||
        address_flag ||
        city_flag ||
        state_flag ||
        pin_flag
    ) {
        event.preventDefault();
    }

}