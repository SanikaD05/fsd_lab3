function validateForm() {

let valid = true;

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value;
let mobile = document.getElementById("mobile").value.trim();

document.getElementById("nameError").innerText = "";
document.getElementById("emailError").innerText = "";
document.getElementById("passwordError").innerText = "";
document.getElementById("mobileError").innerText = "";

if (name === "") {
document.getElementById("nameError").innerText =
"Name cannot be empty";
valid = false;
}

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailPattern.test(email)) {
document.getElementById("emailError").innerText =
"Enter valid email";
valid = false;
}

if (password.length < 6) {
document.getElementById("passwordError").innerText =
"Password must be at least 6 characters";
valid = false;
}

if (!/^\d{10}$/.test(mobile)) {
document.getElementById("mobileError").innerText =
"Enter valid 10-digit number";
valid = false;
}

if (valid) {
alert("Form submitted successfully!");
}

return valid;
}
    