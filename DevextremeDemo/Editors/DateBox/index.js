$(function () {

    $("#dateBox").dxDateBox({

        // Initial value
        value: 1775543142699,

        // Type: date | time | datetime
        type: "datetime",

        // Placeholder text
        placeholder: "Select date",

        // Label
        label: "Select Date",

        //Specifies the label's display mode.
        // "static" | "floating" | "hidden" | "outside"
        labelMode: "static",

        // Display format
        displayFormat: "yyyy-MM-dd HH:mm",

        // Serialization format
        dateSerializationFormat: "yyyy-MM-ddTHH:mm:ss",

        //to disable specific dates
        disabledDates: function (data) {
            return data.date.getDay() === 0;
        },

        //Dropdown button template
        // dropDownButtonTemplate: function () {
        //     return $("<div>").text("icon");
        // },

        //For controlling dropdown options
        dropDownOptions: {
            // width: 700,
            // height: 600,
            resizeEnabled: true
        },


        // Whether user can interact
        disabled: false,

        // Read only mode
        readOnly: false,

        // Whether dropdown opens on click
        openOnFieldClick: true,

        // Whether dropdown is open
        opened: false,

        // Interval for time picker (minutes)
        interval: 30,

        // Picker type: calendar | rollers | list | native
        pickerType: "calendar",

        // Show analog clock (datetime only)
        showAnalogClock: true,

        // Calendar customization
        calendarOptions: {
            firstDayOfWeek: 0
        },

        //Specifies whether the UI component changes its visual state as a result of user interaction.
        activeStateEnabled: false,

        // Specifies whether or not adaptive UI component rendering is enabled on a small screen.
        adaptivityEnabled: false,

        // Show clear button
        showClearButton: true,

        // Custom buttons
        buttons: ["clear", "dropDown"],

        // Apply button text
        applyButtonText: "OK",

        // Cancel button text
        cancelButtonText: "Cancel",

        // Apply value mode
        //values possible "useButtons" | "instantly"
        applyValueMode: "useButtons",

        // Enables user to enter custom value
        acceptCustomValue: false,

        // Min date
        min: new Date(2000, 0, 1),

        // Max date
        max: new Date(2030, 11, 31),

        // Invalid date message
        invalidDateMessage: "Invalid date",

        // Out of range message
        dateOutOfRangeMessage: "Date out of range",

        // Validation state
        isValid: true,

        // Height & width
        height: 50,
        width: 250,

        // Hint tooltip
        hint: "Pick a date",

        // Hover effect
        hoverStateEnabled: true,

        // Focus enabled
        focusStateEnabled: true,

        // RTL support
        rtlEnabled: false,

        // Visible or not
        visible: true,

        // Keyboard shortcut (Alt + key)
        accessKey: "a",

        // Tab index
        tabIndex: 1,

        // Name for forms
        name: "dateInput",

        // Attributes on container
        elementAttr: {
            class: "custom-datebox"
        },

        // Attributes on input element
        inputAttr: {
            placeholder: "Custom placeholder"
        },

        // Lazy render dropdown
        deferRendering: true,


        // On value change
        onValueChanged: function (e) {
            console.log("Value changed:", e.value);
        },

        // On open
        onOpened: function () {
            console.log("Opened");
        },

        // On close
        onClosed: function () {
            console.log("Closed");
        },

        // On focus
        onFocusIn: function () {
            console.log("Focus in");
        },

        // On blur
        onFocusOut: function () {
            console.log("Focus out");
        },

        // On key press
        onKeyDown: function (e) {
            console.log("Key down:", e.event.key);
        },

        onKeyUp: function (e) {
            console.log("Key up:", e.event.key);
        },

        // On input typing
        onInput: function (e) {
            console.log("Typing:", e.event.target.value);
        },

        // On enter key
        onEnterKey: function () {
            console.log("Enter pressed");
        },

        // On initialized
        onInitialized: function (e) {
            console.log("Initialized");
            window.dateInstance = e.component;
        },

        // On content ready
        onContentReady: function () {
            console.log("Rendered");
        },
        //on input value copied
        onCopy: () => {
            console.log("Value copied")
        },
        //on input value cut
        onCut: () => {
            console.log("Value cut")
        },

        //on input paste
        onPaste: () => {
            console.log("Input pasted")
        },

        //on value change
        onChange: function () {
            console.log("On value changed")
        },

        // On option change
        onOptionChanged: function (e) {
            console.log("Option changed:", e.name, e.value);
        },

        // On dispose
        onDisposing: function () {
            console.log("Destroyed");
        }

    });


});