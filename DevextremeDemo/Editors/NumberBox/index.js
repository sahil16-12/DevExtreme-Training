$(function () {

    $("#numberBox").dxNumberBox({

        // ---------------- BASIC VALUE CONFIG ----------------

        // value: 10, // Initial numeric value displayed in input

        min: 0, // Minimum allowed value (user cannot go below this)

        max: Infinity, // Maximum allowed value

        step: 1, // Increment/decrement step when using spin buttons

        // Shows up/down arrows for increasing/decreasing value
        showSpinButtons: true,

        // Text shown when input is empty
        placeholder: "Enter number",


        // ---------------- LABEL ----------------
        // Label text shown with input
        label: "Enter Number",


        // static → always visible
        // floating → moves above on focus
        // hidden → no label
        // outside → outside input box
        labelMode: "static",


        // ---------------- INPUT MODE ----------------

        // number → numeric keyboard (mobile)
        // text → behaves like normal input
        mode: "text",



        /*
            
            Format character	Description
            0	                A digit. Displays '0' if the formatted number does not have a digit in that position.
            #                Up to 15 of leading digits, a single digit, or nothing. If this character goes first in the format string, it can match multiple leading digits (before the decimal point). Subsequent characters match a single digit. If the formatted number does not have a digit in the corresponding position, it displays nothing.
                        For example, if you apply format "#0.#" to "123.45", the result is "123.4".
            .	        A decimal separator.
                        Actual character depends on locale.
            ,	        A group separator.
                        Actual character depends on locale.
            %	        The percent sign. Multiplies the input value by 100.
            ;	        Separates positive and negative format patterns.
                        For example, the "#0.##;(#0.##)" format displays a positive number according to the pattern before the semicolon (";"), and a negative number according to the pattern after the semicolon (";").
                        If you do not use this character and the additional pattern, negative numbers display a minus ("-") prefix.
                        Escape characters	You can display the special characters above as literals if you enclose them in single quotation marks.
                        For example, '%'.
                        Other characters	You can add any literal characters to the beginning or end of the format string.
        */

        // fixedPoint | decimal | percent | currency | custom format also we can give
        // Defines how number is displayed (comma formatting etc.)
        format: {
            type: "fixedPoint",
            precision: 2
        },


        // ---------------- STATE / BEHAVIOR ----------------

        // If true → user cannot interact
        disabled: false,


        // If true → value visible but cannot be edited
        readOnly: false,


        // Enables focus styling
        focusStateEnabled: true,


        // Enables hover styling
        hoverStateEnabled: true,


        // Enables active (click) styling

        activeStateEnabled: true,

        // Right-to-left layout (for Arabic/Hebrew)
        rtlEnabled: false,

        // Whether component is visible or hidden
        visible: true,


        // ---------------- BUTTONS ----------------

        // Shows "X" button to clear input
        showClearButton: true,

        // List of buttons inside input (can customize)

        buttons: ["clear", "spins"],

        /*
        For creating a custom button
                {
            name: "myCustomButton",
            location: "after", // before | after
            options: {
                icon: "search",
                stylingMode: "text",
                onClick: function (e) {
                    console.log("Custom button clicked");

                    var instance = e.component;
                    var value = instance.option("value");

                    console.log("Current value:", value);
                }
            }
        }*/

        // ---------------- VALIDATION ----------------

        // Controls validation state manually

        isValid: true,

        // Stores validation error object/message
        validationError: { message: "My error" },


        // ---------------- UI / LAYOUT ----------------

        // Height of component
        height: 50,


        // Width of component
        width: 250,

        // Tooltip shown on hover
        hint: "Enter a numeric value",

        // ---------------- ACCESSIBILITY ----------------

        // Keyboard shortcut (Alt + a)
        accessKey: "a",

        // Tab order for keyboard navigation
        tabIndex: 1,

        // Used in form submission
        name: "numberInput",

        // Adds attributes to container div
        elementAttr: {
            class: "custom-numberbox"
        },

        // Adds attributes to input element
        inputAttr: {
            id: "numberID"
        },

        // ---------------- VALUE CHANGE SETTINGS ----------------

        // Defines when value updates:
        // input → while typing
        // change → on blur
        // keyup → on key release
        valueChangeEvent: "keyup",

        // Makes spin buttons bigger (useful for touch devices)
        useLargeSpinButtons: true,

        // ---------------- EVENTS ----------------

        // Triggered when value changes
        onValueChanged: function (e) {
            console.log("Value changed:", e.value);
        },

        // Fires on every keystroke
        onInput: function (e) {
            console.log("Typing:", e.event.target.value);
        },

        // Fires when input loses focus after change
        onChange: function () {
            console.log("Change event triggered");
        },

        // Fires when key is pressed
        onKeyDown: function (e) {
            console.log("Key down:", e.event.key);
        },

        // Fires when key is released
        onKeyUp: function (e) {
            console.log("Key up:", e.event.key);
        },

        // Fires when Enter key is pressed
        onEnterKey: function () {
            console.log("Enter pressed");
        },

        // When input gets focus
        onFocusIn: function () {
            console.log("Focus in");
        },

        // When input loses focus
        onFocusOut: function () {
            console.log("Focus out");
        },

        // When user copies value
        onCopy: function () {
            console.log("Copied");
        },

        // When user cuts value
        onCut: function () {
            console.log("Cut");
        },

        // When user pastes value
        onPaste: function () {
            console.log("Pasted");
        },

        // When component is created
        onInitialized: function (e) {
            console.log("Initialized");
        },

        // When UI is fully rendered
        onContentReady: function () {
            console.log("Content Ready");
        },

        // Fires whenever any option changes
        onOptionChanged: function (e) {
            console.log("Option changed:", e.name, e.value);
        },

        // When component is destroyed
        onDisposing: function () {
            console.log("Destroyed");
        }

    });

});