$(function () {

    window.nameInstance = $("#nameBox").dxTextBox({

        placeholder: "Enter Name",

        // Validation state (default valid)
        isValid: true,

        // Validation status
        validationStatus: "valid",

        // Fires on typing
        onValueChanged: function (e) {
            validateName(e.value);
        }

    }).dxTextBox("instance");


    window.emailInstance = $("#emailBox").dxTextBox({
        placeholder: "Enter Email",
        isValid: true,
        validationStatus: "valid",

        onValueChanged: function (e) {
            validateEmail(e.value);
        }

    }).dxTextBox("instance");


    window.passwordInstance = $("#passwordBox").dxTextBox({
        placeholder: "Enter Password",
        mode: "password",

        isValid: true,
        validationStatus: "valid",

        onValueChanged: function (e) {
            validatePassword(e.value);
        }

    }).dxTextBox("instance");

});


// ==========================
// VALIDATION LOGIC
// ==========================

// Required + Length
function validateName(value) {

    if (!value) {
        nameInstance.option({
            isValid: false,
            validationError: { message: "Name is required" }
        });
    }
    else if (value.length < 3) {
        nameInstance.option({
            isValid: false,
            validationError: { message: "Minimum 3 characters required" }
        });
    }
    else {
        nameInstance.option({
            isValid: true,
            validationError: null
        });
    }
}


// Email pattern validation
function validateEmail(value) {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(value)) {
        emailInstance.option({
            isValid: false,
            validationError: { message: "Invalid email format" }
        });
    } else {
        emailInstance.option({
            isValid: true,
            validationError: null
        });
    }
}


// Complex validation (multiple errors)
function validatePassword(value) {

    let errors = [];

    if (value.length < 6) {
        errors.push({ message: "Minimum 6 characters" });
    }

    if (!/[A-Z]/.test(value)) {
        errors.push({ message: "Must contain uppercase letter" });
    }

    if (!/[0-9]/.test(value)) {
        errors.push({ message: "Must contain number" });
    }

    if (errors.length > 0) {
        passwordInstance.option({
            isValid: false,
            validationErrors: errors
        });
    } else {
        passwordInstance.option({
            isValid: true,
            validationErrors: null
        });
    }
}


// ==========================
// VALIDATE ALL BUTTON
// ==========================

function validateAll() {
    validateName(nameInstance.option("value"));
    validateEmail(emailInstance.option("value"));
    validatePassword(passwordInstance.option("value"));
}