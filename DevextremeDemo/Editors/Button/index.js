$(function () {

    function log(message) {
        $("#log").append("<div>" + message + "</div>");
    }


    // BUTTON 1: FULL FEATURE BUTTON
    const button1 = $("#button1").dxButton({
        text: "Primary Action",
        type: "success",          // success, default, danger, normal
        stylingMode: "contained", // contained, outlined, text
        icon: "check",
        hint: "Click to perform action",
        width: 200,
        height: 50,
        rtlEnabled: false,
        disabled: false,
        visible: true,
        elementAttr: {
            id: "mainButton"
        },
        focusStateEnabled: true,
        hoverStateEnabled: true,
        activeStateEnabled: true,
        accessKey: "A",
        tabIndex: 1,

        // EVENTS 
        onInitialized: function (e) {
            log("Button1 initialized");

        },

        onContentReady: function (e) {
            log("Button1 content ready");
        },

        onClick: function (e) {
            log("Button1 clicked");

            // Toggle disabled state dynamically
            const current = e.component.option("disabled");
            e.component.option("disabled", !current);
            log("Button1 disabled toggled: " + !current);
        },

        onOptionChanged: function (e) {
            log("Option changed: " + e.name + " → " + e.value);
        },

        onDisposing: function () {
            log("Button1 disposed");
        }

    }).dxButton("instance");


    // BUTTON 2: VALIDATION BUTTON
    const button2 = $("#button2").dxButton({
        text: "Validate Form",
        type: "default",
        stylingMode: "outlined",
        icon: "save",
        validationGroup: "group1",
        /*Specifies whether the button submits an HTML form.
        If this property is set to true, users can click the button to validate the validation group and submit the HTML form. If the group contains async rules, the form is not submitted until they are checked.
        
        If the onClick event handler is specified, it is executed before validation and form submission.
        
        */
        useSubmitBehavior: false,

        onClick: function (e) {
            log("Validation button clicked");

            if (e.validationGroup) {
                const result = e.validationGroup.validate();
                log("Validation result: " + result.isValid);
            }
        }
    }).dxButton("instance");


    // BUTTON 3: RUNTIME CONTROL BUTTON
    const button3 = $("#button3").dxButton({
        text: "Change Button1 Text",
        type: "danger",
        stylingMode: "text",
        icon: "coffee",

        onClick: function () {
            button1.option("text", "Updated Text!");
            log("Button1 text updated dynamically");
        }

    }).dxButton("instance");


    // USING METHODS (on/off)
    button1.on("click", function () {
        log("Extra handler attached using .on()");
    });

    // Remove handler after 5 seconds
    setTimeout(() => {
        button1.off("click");
        log("Removed extra click handler using .off()");
    }, 5000);
});