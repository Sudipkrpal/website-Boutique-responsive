// navbar toggler
let toggler = document.getElementById('toggler')
toggler.addEventListener('click', toggling)

function toggling() {
    // alert("clicked")
    document.querySelector('.item_1').classList.toggle('showItems')
    document.querySelector('.item_2').classList.toggle('showItems')
}

// payment form validation

const cardName = document.getElementById("fname");
const cardNumber = document.getElementById("c-num");
const expiryDate = document.getElementById("date");
const cvv = document.getElementById("cvv");

// Error spans
const nameErr = document.getElementById("nameError");
const numberErr = document.getElementById("numberError");
const dateErr = document.getElementById("dateError");
const cvvErr = document.getElementById("cvvError");

// Regex
const nameRegex = /^[A-Za-z ]{3,}$/;
const cardRegex = /^\d{16}$/;
const cvvRegex = /^\d{3,4}$/;

// Flags
let name_flag = false;
let number_flag = false;
let date_flag = false;
let cvv_flag = false;

// Name
cardName.addEventListener("keyup", nameValidator);

function nameValidator() {
  let data = cardName.value.trim();

  if (data === "") {
    nameErr.innerText = "* Required Field";
    name_flag = true;
  } else if (!nameRegex.test(data)) {
    nameErr.innerText = "Enter a valid card holder name";
    name_flag = true;
  } else {
    nameErr.innerText = "";
    name_flag = false;
  }
}

// Card Number
cardNumber.addEventListener("keyup", numberValidator);

function numberValidator() {
  let data = cardNumber.value.trim();

  if (data === "") {
    numberErr.innerText = "* Required Field";
    number_flag = true;
  } else if (!cardRegex.test(data)) {
    numberErr.innerText = "Card number must be 16 digits";
    number_flag = true;
  } else {
    numberErr.innerText = "";
    number_flag = false;
  }
}

// Expiry Date
expiryDate.addEventListener("change", dateValidator);

function dateValidator() {
  let data = expiryDate.value;

  if (data === "") {
    dateErr.innerText = "* Required Field";
    date_flag = true;
  } else {
    dateErr.innerText = "";
    date_flag = false;
  }
}

// CVV
cvv.addEventListener("keyup", cvvValidator);

function cvvValidator() {
  let data = cvv.value.trim();

  if (data === "") {
    cvvErr.innerText = "* Required Field";
    cvv_flag = true;
  } else if (!cvvRegex.test(data)) {
    cvvErr.innerText = "CVV must be 3 or 4 digits";
    cvv_flag = true;
  } else {
    cvvErr.innerText = "";
    cvv_flag = false;
  }
}

// Submit
document.getElementById("paymentForm").addEventListener("submit", submitHandler);

function submitHandler(e) {
  nameValidator();
  numberValidator();
  dateValidator();
  cvvValidator();

  if (
    name_flag ||
    number_flag ||
    date_flag ||
    cvv_flag
  ) {
    e.preventDefault();
  }
}