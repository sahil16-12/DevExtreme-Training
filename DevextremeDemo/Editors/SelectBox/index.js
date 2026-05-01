$(function () {


    var groupedData = [
        {
            key: "Fruits",
            items: [
                { id: 1, name: "Apple" },
                { id: 2, name: "Mango" }
            ]
        },
        {
            key: "Vegetables",
            items: [
                { id: 3, name: "Carrot" },
                { id: 4, name: "Potato" }
            ]
        }
    ];

    $("#selectBox").dxSelectBox({

        // ---------------- DATA ----------------

        // Main data binding (supports API, array, store, etc.)
        dataSource: groupedData,

        // // Alternative to dataSource (simple arrays)
        // items: data,

        // Field to display in dropdown
        displayExpr: "name",

        // Field used as actual value
        valueExpr: "id",

        // Initially selected value
        value: 2,

        //Allows grouping
        grouped: true,

        //let us modify the group header
        groupTemplate: function (groupData) {
            return $("<div>").css({
                color: "red",
                padding: "5px"
            }).text(groupData.key);
        },

        //If no data is there this will be shown
        noDataText: "Please select a item",




        // ---------------- SEARCH AND EDITING ----------------
        // Enables search inside dropdown
        searchEnabled: true,


        // In most cases, name of a field by whose value data items are searched is passed here.If need to search elements by several field values, assign an array of field names to this property.
        searchExpr: ["name", "key"],


        // contains | startswith
        searchMode: "contains",

        // Delay before search executes
        searchTimeout: 500,

        // Minimum characters before search starts
        minSearchLength: 2,

        // Show all items before typing
        showDataBeforeSearch: true,

        // Allows user to type values not in list
        acceptCustomValue: true,


        // ---------------- DROPDOWN ----------------

        // Controls dropdown open state
        opened: false,

        // Open dropdown on clicking field
        openOnFieldClick: true,

        // Show arrow button
        showDropDownButton: true,

        // Customize dropdown popup
        dropDownOptions: {
            height: 200,
            resizeEnabled: true
        },

        // Custom dropdown button
        dropDownButtonTemplate: function () {
            return $("<div>")
                .css({
                    fontSize: "24px",
                    fontWeight: "bold"
                })
                .text("▼");
        },

        // ---------------- UI ----------------

        placeholder: "Select a fruit",

        label: "Select Fruit",

        labelMode: "static",

        // outlined | filled | underlined
        stylingMode: "outlined",

        height: 50,
        width: 250,

        hint: "Choose an item",

        // ---------------- STATE ----------------

        disabled: false,
        readOnly: false,

        focusStateEnabled: true,
        hoverStateEnabled: true,
        activeStateEnabled: true,

        visible: true,

        rtlEnabled: false,

        // ---------------- VALUE HANDLING ----------------

        // Allow user to type custom value
        acceptCustomValue: true,

        // When value updates
        valueChangeEvent: "change",

        // ---------------- VALIDATION ----------------

        isValid: true,

        validationError: null,

        // auto | always
        validationMessageMode: "auto",

        // valid | invalid | pending
        validationStatus: "valid",

        // ---------------- BUTTONS ----------------

        showClearButton: true,

        buttons: ["clear", "dropDown"],

        // ---------------- ACCESSIBILITY ----------------

        accessKey: "s",

        tabIndex: 1,

        name: "selectInput",

        elementAttr: {
            class: "custom-selectbox"
        },

        inputAttr: {
            placeholder: "Custom placeholder"
        },

        // ---------------- TEMPLATE ----------------

        // Custom rendering of dropdown items
        itemTemplate: function (item) {
            return `<div>${item.name}</div>`;
        },

        // fieldTemplate: function (value, fieldElement) {
        //     const $input = $("<div>").dxTextBox({
        //         value: value ? value.name : ""
        //     });

        //     fieldElement.append($input);
        // },

        // ---------------- EVENTS ----------------

        onValueChanged: function (e) {
            console.log("Value changed:", e.value);
        },

        onSelectionChanged: function (e) {
            console.log("Selection changed:", e.selectedItem);
        },

        onOpened: function () {
            console.log("Dropdown opened");
        },

        onClosed: function () {
            console.log("Dropdown closed");
        },

        onInput: function (e) {
            console.log("Typing:", e.event.target.value);
        },

        onChange: function () {
            console.log("Change event");
        },

        onKeyDown: function (e) {
            console.log("Key down:", e.event.key);
            console.log(e.event.which)
        },

        onKeyUp: function (e) {
            console.log("Key up:", e.event.key);
        },

        onEnterKey: function () {
            console.log("Enter pressed");
        },

        onFocusIn: function () {
            console.log("Focus in");
        },

        onFocusOut: function () {
            console.log("Focus out");
        },

        onCopy: function () {
            console.log("Copied");
        },

        onCut: function () {
            console.log("Cut");
        },

        onPaste: function () {
            console.log("Pasted");
        },

        onInitialized: function (e) {
            console.log("Initialized");
        },

        onContentReady: function () {
            console.log("Rendered");
        },

        onOptionChanged: function (e) {
            console.log("Option changed:", e.name, e.value);
        },

        onDisposing: function () {
            console.log("Destroyed");
        },
        onCustomItemCreating: function (e) {

            // Create new item from typed text
            const newItem = {
                id: Date.now(),
                name: e.text
            };

            groupedData[0].items.push(newItem);
            // Add it to the data source
            e.component.option("dataSource", groupedData);

            // Tell SelectBox: "this is the selected value"
            e.customItem = newItem;
        }

    });

});