$(function () {

    const GROUP = "registerGroup"; // shared validation group

    // ---------------- USERNAME ----------------
    $("#username").dxTextBox({
        placeholder: "Enter Username",
    }).dxValidator({

        validationGroup: GROUP, // groups this validator

        validationRules: [

            {
                type: "required", // field must not be empty
                message: "Username is required"
            },

            {
                type: "stringLength", // length constraint
                min: 4,
                max: 10,
                message: "Username must be 4-10 characters"
            },

            {
                type: "pattern", // regex validation
                pattern: "^[a-zA-Z0-9]+$",
                message: "Only alphanumeric allowed"
            },

            {
                type: "async", // async validation (server check)
                message: "Username already exists",
                validationCallback: function (e) {

                    // returns Promise
                    return $.ajax({
                        url: "https://localhost:44351/api/validation/check-username",
                        method: "GET",
                        data: { username: e.value }
                    });
                }
            }

        ],

        // fires after validation completes
        onValidated: function (e) {
            console.log("Username validated:", e.isValid);
        }
    });

    // ---------------- EMAIL ----------------
    $("#email").dxTextBox({
        placeholder: "Enter Email"
    }).dxValidator({

        validationGroup: GROUP,

        validationRules: [

            {
                type: "required",
                message: "Email is required"
            },

            {
                type: "email", // built-in email validation
                message: "Invalid email format"
            }
        ]
    });

    // ---------------- PASSWORD ----------------
    $("#password").dxTextBox({
        mode: "password",
        placeholder: "Enter Password"
    }).dxValidator({

        validationGroup: GROUP,

        validationRules: [

            {
                type: "required",
                message: "Password is required"
            },

            {
                type: "stringLength",
                min: 6,
                message: "Minimum 6 characters"
            }
        ]
    });

    // ---------------- CONFIRM PASSWORD ----------------
    $("#confirmPassword").dxTextBox({
        mode: "password",
        placeholder: "Confirm Password"
    }).dxValidator({

        validationGroup: GROUP,

        validationRules: [

            {
                type: "required",
                message: "Confirm your password"
            },

            {
                type: "compare", // compares with another field
                comparisonTarget: function () {
                    return $("#password").dxTextBox("instance").option("value");
                },
                message: "Passwords do not match"
            }
        ]
    });

    // ---------------- AGE ----------------
    $("#age").dxNumberBox({
        placeholder: "Enter Age"
    }).dxValidator({

        validationGroup: GROUP,

        validationRules: [

            {
                type: "required",
                message: "Age is required"
            },

            {
                type: "range", // numeric range
                min: 18,
                max: 60,
                message: "Age must be between 18 and 60"
            },

            {
                type: "custom", // custom validation logic
                message: "Age must be even number",
                validationCallback: function (e) {
                    return e.value % 2 === 0;
                }
            }
        ]
    });

    // ---------------- VALIDATION SUMMARY ----------------
    $("#summary").dxValidationSummary({

        validationGroup: GROUP, // collects errors of this group

        itemTemplate: function (itemData) {
            // customize error display
            return $("<div>").text("• " + itemData.text);
        }
    });

    // ---------------- BUTTON ----------------
    $("#submitBtn").dxButton({

        text: "Register",

        type: "success",

        validationGroup: GROUP, // critical: binds button to group

        onClick: function (e) {

            // validate entire group
            let result = e.validationGroup.validate();

            if (result.status === "pending") {
                console.log("Waiting for async validation...");
            }

            if (result.isValid) {
                alert("Form Submitted Successfully");
            }
        }
    });

});