document.getElementById("form").addEventListener("submit", function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let phone=document.getElementById("phone").value.trim();
let college=document.getElementById("college").value.trim();
let course=document.getElementById("course").value;
let password=document.getElementById("password").value;

let valid=true;

document.getElementById("nameError").textContent="";
document.getElementById("emailError").textContent="";
document.getElementById("phoneError").textContent="";
document.getElementById("collegeError").textContent="";
document.getElementById("courseError").textContent="";
document.getElementById("passwordError").textContent="";
document.getElementById("success").textContent="";

if(name===""){
document.getElementById("nameError").textContent="Enter your name";
valid=false;
}

if(!email.includes("@")){
document.getElementById("emailError").textContent="Enter valid email";
valid=false;
}

if(phone.length!=10){
document.getElementById("phoneError").textContent="Enter 10 digit phone";
valid=false;
}

if(college===""){
document.getElementById("collegeError").textContent="Enter college name";
valid=false;
}

if(course===""){
document.getElementById("courseError").textContent="Select course";
valid=false;
}

if(password.length<6){
document.getElementById("passwordError").textContent="Password must be 6 characters";
valid=false;
}

if(valid){
document.getElementById("success").textContent="Form submitted successfully!";
}

});