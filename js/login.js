const email = document.getElementById("mail");
const password = document.getElementById("pass");

const emailErr = document.getElementById("mailError");
const passErr = document.getElementById("passError");

// regex
const mailRegex = RegExp("^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$");

// flag
let mail_flag = false;
let pass_flag = false;

email.addEventListener("keyup", emailvalidator);

function emailvalidator() {
    let data = email.value ;
    // console.log("email", data);
    if(data===""){
        emailErr.innerText = "* Required Field"
        mail_flag = true;
    }
    else if(!mailRegex.test(data)){
        emailErr.innerText = "* please enter a valid email address"
        mail_flag = true;
    }
    else{
        emailErr.innerText = "";
        mail_flag = false;
    }
    
}

password.addEventListener("keyup", passwordvalidator);

function passwordvalidator() {
    let data = password.value ;
    // console.log("pass", data);
    if(data===""){
       passErr.innerText = "* Required Field"
       pass_flag = true;
    }
    else if(data!="Abc123@"){
        passErr.innerText = "* Wrong passord  Hints:Abc123@"
        pass_flag = true;
    }
    else{
        passErr.innerText = "";
        pass_flag = false;
    }
}

document.getElementById('loginForm').addEventListener('submit', submitHandler);

function submitHandler(e) {

    emailvalidator();
    passwordvalidator();

    if(mail_flag==true || pass_flag==true){
        alert("error to submit")
        // return false
        e.preventDefault();
    }else{
        return true
    }

}