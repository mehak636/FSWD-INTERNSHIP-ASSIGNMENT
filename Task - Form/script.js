document.getElementById("myForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let valid = true;

    // Clear errors
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passError").textContent = "";

    // Name validation
    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required";
        valid = false;
    }

    // Email validation
    if (!email.includes("@")) {
        document.getElementById("emailError").textContent = "Enter valid email";
        valid = false;
    }

    // Password validation
    if (password.length < 6) {
        document.getElementById("passError").textContent = "Min 6 characters required";
        valid = false;
    }

    // Success
    if (valid) {
        alert("Form Submitted Successfully ✅");
    }
});