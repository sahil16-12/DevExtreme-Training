let textBoxInstance;
let temp;
$(function () {

    $("#textBox").dxTextBox({

        // =========================
        // OPTIONS
        // =========================
        value: "Initial Value",
        placeholder: "Enter text here...",
        mode: "text",
        width: 300,
        height: 40,
        disabled: false,
        readOnly: false,
        visible: true,
        hint: "Hover hint text",
        accessKey: "T",
        tabIndex: 1,
        stylingMode: "outlined",
        rtlEnabled: false,
        showClearButton: true,
        valueChangeEvent: "keyup",
        spellcheck: true,
        name: "myTextBox",

        elementAttr: {
            class: "custom-textbox"
        },

        inputAttr: {
            id: "input-id",
            class: "input-class"
        },

        buttons: [{
            name: "myCustomBtn",

            location: "after",
            options: {
                text: "Click",
                onClick: function () {
                    log("Custom Button Clicked");
                }
            }
        }],


        // =========================
        // MASK CONFIGURATION
        // =========================
        mask: "+91 00000 00000",   // Default: Phone number
        maskChar: "_",
        maskInvalidMessage: "Input does not match required format",

        maskRules: {
            // Custom rule: only uppercase letters
            "X": /[A-Z]/,

            // Custom rule: only lowercase letters
            "x": /[a-z]/,

            // Custom rule: only digits (same as 0, but custom example)
            "D": /[0-9]/,

            // Custom rule: alphanumeric
            "Z": /[A-Za-z0-9]/
        },

        // =========================
        // EVENTS
        // =========================

        onInitialized: function (e) {

            console.log(e);
            textBoxInstance = e.component;
            log("Initialized");
        },

        onContentReady: function (e) {
            e.cancel = true;
            log("Content Ready");
        },

        onChange: function () {
            log("Change Event");
        },

        onInput: function () {
            log("Input Event");
        },

        onValueChanged: function (e) {
            temp = e.component;
            log("Value Changed: " + e.value);
        },

        onFocusIn: function () {
            log("Focus In");
        },

        onFocusOut: function () {
            log("Focus Out");
        },

        onEnterKey: function () {
            log("Enter Key Pressed");
        },

        onKeyDown: function (e) {
            log("Key Down: " + e.event.key);
        },

        onKeyUp: function (e) {
            log("Key Up: " + e.event.key);
        },

        onCopy: function () {
            log("Copied");
        },

        onCut: function () {
            log("Cut");
        },

        onPaste: function () {
            log("Pasted");
        },

        onOptionChanged: function (e) {
            log("Option Changed: " + e.name);

        },

        onDisposing: function (e) {
            log("Disposing");
        }

    });

});



// =========================
// MASK SWITCHING METHODS
// =========================

// Remove mask
function removeMask() {
    textBoxInstance.option({
        mask: "",
        maskChar: "",
        maskRules: {},
        value: ""
    });
    log("Mask removed → Normal TextBox");
}

// Phone Number
function setPhoneMask() {
    textBoxInstance.option({
        mask: "+91 00000 00000",
        maskChar: "_",
        maskInvalidMessage: "Enter valid phone number"
    });
    log("Switched to Phone Mask");
}

// Date
function setDateMask() {
    textBoxInstance.option({
        mask: "00/00/0000",
        maskChar: "_",
        maskInvalidMessage: "Enter valid date (DD/MM/YYYY)"
    });
    log("Switched to Date Mask");
}

// PAN Card
function setPanMask() {
    textBoxInstance.option({
        mask: "XXXXX0000X",
        maskChar: "_",
        maskInvalidMessage: "Enter valid PAN (ABCDE1234F)"
    });
    log("Switched to PAN Mask");
}

// Time (Custom Rules)
function setTimeMask() {
    textBoxInstance.option({
        mask: "Hh:Mm",
        maskChar: "_",
        maskInvalidMessage: "Enter valid time (HH:MM)",
        maskRules: {
            "H": /[0-2]/,
            "h": /[0-9]/,
            "M": /[0-5]/,
            "m": /[0-9]/
        }
    });
    log("Switched to Time Mask");
}

// =========================
// METHODS
// =========================

function focusTextBox() {
    textBoxInstance.focus();
}

function blurTextBox() {
    textBoxInstance.blur();
}

function clearTextBox() {
    textBoxInstance.option("value", "");
}

function setValue() {
    textBoxInstance.option("value", "New Value Set!");
}

function getValue() {
    alert(textBoxInstance.option("value"));
}

function resetTextBox() {
    textBoxInstance.reset();
}

function disableTextBox() {
    textBoxInstance.option("disabled", true);
}

function enableTextBox() {
    textBoxInstance.option("disabled", false);
}

function changeOption() {
    textBoxInstance.option("placeholder", "Changed Placeholder");
}

function repaint() {
    console.log("Before repainting")
    console.log(textBoxInstance)
    textBoxInstance.repaint();
}

function dispose() {
    textBoxInstance.option("value", "before disposed")



    textBoxInstance.dispose();
    textBoxInstance.option("value", "after disposed")
    console.log("After disposing")

    console.log(textBoxInstance);
    console.log("After manually clearing the instance")
    //textBoxInstance = null;
    console.log(textBoxInstance);
}


// =========================
// LOG FUNCTION
// =========================

function log(message) {
    $("#log").prepend("<div>" + message + "</div>");
}