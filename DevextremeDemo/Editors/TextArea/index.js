$(function () {

    // Initialize dxTextArea
    var textAreaInstance = $("#textArea").dxTextArea({

        // ============================
        // BASIC OPTIONS
        // ============================

        // Initial value of textarea
        value: "Initial Text",

        // To enable spell check in the text area   
        spellcheck: true,

        // Placeholder text when empty
        placeholder: "Enter your text here...",

        // Height (Number in px OR string like '100%' or '50vh')
        height: 100,

        // Width of textarea
        width: 300,

        // Makes textarea read-only
        readOnly: false,

        // Enables/Disables component
        disabled: false,

        // Hint shown on hover
        hint: "This is a DevExtreme TextArea",

        // Enables hover effect
        hoverStateEnabled: true,

        // Enables focus state styling
        focusStateEnabled: true,

        // Enables active state styling
        activeStateEnabled: true,

        // Auto resize height based on content
        autoResizeEnabled: true,

        // Max height when auto resize is enabled
        maxHeight: 200,

        // Min height
        minHeight: 50,

        // Styling mode: 'outlined' | 'underlined' | 'filled'
        stylingMode: "outlined",

        // Text mode: 'text' | 'password' | etc.
        mode: "text",

        // Max length of input
        maxLength: 100,

        // Value change event trigger: 'change' | 'keyup' | 'input' | 'blur'
        valueChangeEvent: "keyup",

        // Add custom attributes to input element
        inputAttr: {
            id: "myTextAreaInput"
        },

        // Add attributes to container element
        elementAttr: {
            class: "custom-textarea"
        },

        // ============================
        // Events
        // ============================

        // Triggered when value changes
        onValueChanged: function (e) {
            console.log("Event object ");
            console.log(e);
            console.log("Value Changed:", e.value);
            e.event.stopPropagation();
        },

        // Triggered on input (every keystroke)
        onInput: function (e) {
            console.log("Typing:", e.event.target.value);

            if (e.event.key === "Enter") {

                e.event.preventDefault();
            }
        },

        // Triggered when component is ready
        onContentReady: function (e) {
            console.log("TextArea Ready");
        },

        // Triggered when initialized
        onInitialized: function (e) {
            console.log("Initialized");
        },

        // Triggered when focus enters
        onFocusIn: function () {
            console.log("Focus In");
        },

        // Triggered when focus leaves
        onFocusOut: function () {
            console.log("Focus Out");
        },

        // Key down event
        onKeyDown: function (e) {
            console.log(e)
            console.log("Key Down:", e.event.key);

            if (e.event.key === "Enter") {
                //e.event.preventDefault();
                e.event.stopImmediatePropagation();
                //document.querySelector("button").focus();
            }
        },

        // Key up event
        onKeyUp: function (e) {
            console.log("Key Up:", e.event.key);
        },

        // Enter key pressed
        onEnterKey: function () {
            console.log("Enter Pressed");
        },

        // Copy event
        onCopy: function () {
            console.log("Copied");
        },

        // Cut event
        onCut: function () {
            console.log("Cut");
        },

        // Option changed dynamically
        onOptionChanged: function (e) {
            console.log("Option Changed:", e.name, e.value);
        },

        // Triggered when disposed
        onDisposing: function () {
            console.log("Disposed");
        },

        //Events

        KeyDown: function (e) {
            console.log("KEY DOWN EVENT")
            console.log(e);
        },

        KeyUp: function (e) {
            console.log("KEY UP EVENT")
            console.log(e);
        }

    }).dxTextArea("instance");




    // ============================
    // METHODS USAGE
    // ============================

    // Focus method → sets focus on textarea
    window.focusTextArea = function () {
        textAreaInstance.focus();
    };

    // Blur method → removes focus
    window.blurTextArea = function () {
        textAreaInstance.blur();
    };

    // Clear method → resets value
    window.clearTextArea = function () {
        textAreaInstance.option("value", "");
    };

    // option() method → change value dynamically
    window.changeOption = function () {
        textAreaInstance.option("value", "Changed via option()");
    };

    // beginUpdate / endUpdate → batch updates (performance optimization)
    textAreaInstance.beginUpdate();
    textAreaInstance.option("height", 120);
    textAreaInstance.option("width", 350);
    textAreaInstance.endUpdate();

    // Get all options
    console.log("All Options:", textAreaInstance.option());

});