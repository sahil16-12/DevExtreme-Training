$(function () {

    $("#checkbox").dxCheckBox({

        // Text displayed next to the checkbox
        text: "Accept Terms",

        // Initial value (true = checked, false = unchecked, null = indeterminate if enabled)
        value: null,

        // Keyboard shortcut (browser controlled: usually Alt + key)
        accessKey: "a",

        // Whether the checkbox shows active (pressed) state when clicked
        activeStateEnabled: false,

        // Whether the checkbox is disabled (user cannot interact)
        disabled: false,

        // Whether the checkbox is read-only (visible but cannot be changed)
        readOnly: false,

        // Custom HTML attributes added to root element
        elementAttr: {
            class: "highlight"
        },

        // Enables 3 states: true / false / null (indeterminate)
        enableThreeStateBehavior: true,

        // Whether the checkbox can receive focus via keyboard (Tab key)
        focusStateEnabled: true,

        // Height of the component
        height: 100,

        // Width of the component
        width: 200,

        // Size of the checkbox icon
        iconSize: 30,

        // Tooltip text (shown on hover pause)
        hint: "Click to accept terms",

        // Enables hover styling effect
        hoverStateEnabled: true,

        // Controls visibility of the checkbox
        visible: true,

        // Right-to-left layout support
        rtlEnabled: false,

        // Tab index for keyboard navigation order
        tabIndex: 1,

        // Name attribute (useful in forms)
        name: "termsCheckbox",

        // Validation state (used in forms)
        isValid: true,

        // Validation error messages (if invalid)
        validationErrors: null,

        // Called when checkbox value changes
        onValueChanged: function (e) {
            console.log("Value changed:", e.value);
        },

        // Called when component is initialized
        onInitialized: function (e) {
            console.log("Checkbox initialized");
        },

        // Called when component is rendered
        onContentReady: function (e) {
            console.log("Checkbox rendered");
        },

        // Called when any option changes
        onOptionChanged: function (e) {
            console.log("Option changed:", e.name, e.value);
        },

        // Called before component is destroyed
        onDisposing: function () {
            console.log("Checkbox is being destroyed");
        }

    });

});