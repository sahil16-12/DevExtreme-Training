$(function () {

    const data = [
        { id: 1, role: "Admin" },
        { id: 2, role: "User" },
        { id: 3, role: "Guest" }
    ];

    let layoutType = "vertical";

    const radioGroup = $("#radioGroup").dxRadioGroup({

        // BASIC CONFIGURATION

        // Array of items to display
        items: data,

        // Field to display in UI
        displayExpr: "role",

        // Field used as actual value
        valueExpr: "id",

        // Default selected value
        value: 2,

        // Layout of radio buttons (vertical / horizontal)
        layout: layoutType,

        // Component height
        height: 150,

        // Name attribute for underlying HTML input
        name: "userRole",

        // Adds tooltip on hover
        hint: "Select your role",

        // Access key for accessing the selected radio button
        accessKey: "a",

        // Enables keyboard navigation focus
        focusStateEnabled: true,

        // Enables hover effect
        hoverStateEnabled: true,

        // Enables active state styling when clicked
        activeStateEnabled: true,

        // Enables RTL layout
        rtlEnabled: false,

        // Tab order
        tabIndex: 1,

        // Disables the component
        disabled: false,

        // Makes component read-only
        readOnly: false,

        // Custom attributes for container
        elementAttr: {
            class: "custom-radio-group"
        },

        // TEMPLATE

        // Custom rendering of each item
        itemTemplate: function (itemData, itemIndex, itemElement) {
            itemElement.append(`
                <div class="custom-item">
                    <span>${itemData.role}</span>
                    <span>ID: ${itemData.id}</span>
                </div>
            `);
        },

        // VALIDATION-LIKE PROPERTIES

        // Whether value is valid
        isValid: true,

        // Validation error example
        validationError: null,

        // Multiple validation errors
        validationErrors: null,

        // EVENTS

        // Fires when component is initialized (once)
        onInitialized: function (e) {
            log("Initialized");
            window.instance = e.component;
        },

        // Fires when component is rendered or repainted
        onContentReady: function (e) {
            log("Content Ready");
        },

        // Fires when value changes
        onValueChanged: function (e) {
            log("Value Changed: " + e.value);
        },

        // Fires when any option changes
        onOptionChanged: function (e) {
            console.log(e)
            //log("Option Changed: " + e.name);
        },

        // Fires before component is destroyed
        onDisposing: function () {
            log("Disposing");
        }

    }).dxRadioGroup("instance");
    // METHODS DEMO

    window.getValue = function () {
        alert("Selected Value: " + radioGroup.option("value"));
    };

    window.setValue = function () {
        radioGroup.option("value", 1);
    };

    window.disable = function () {
        radioGroup.option("disabled", true);
    };

    window.enable = function () {
        radioGroup.option("disabled", false);
    };

    window.changeLayout = function () {
        layoutType = layoutType === "vertical" ? "horizontal" : "vertical";
        radioGroup.option("layout", layoutType);
    };
    // LOG FUNCTION

    function log(message) {
        $("#log").prepend(`<div>${new Date().toLocaleTimeString()} - ${message}</div>`);
    }

});