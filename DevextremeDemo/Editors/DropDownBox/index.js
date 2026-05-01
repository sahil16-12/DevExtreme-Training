$(function () {
    $("#dropDownBox").dxDropDownBox({

        // ---------------- BASIC ----------------

        // Value (selected item key)
        value: 2,


        // Data source (array / store / remote)
        //We can also use "items" in place of dataSource.
        // NOTE: The stores are immutable. You cannot change their configurations at runtime. Instead, create a new store or DataSource and assign it to the dataSource property.
        dataSource: new DevExpress.data.DataSource({
            store: [
                { id: 1, name: "Item 1" },
                { id: 2, name: "Item 2" },
                { id: 3, name: "Item 3" },
                { id: 4, name: "Item 4" },
                { id: 5, name: "Item 5" },
                { id: 6, name: "Item 6" },
                { id: 7, name: "Item 7" },
                { id: 8, name: "Item 8" },
                { id: 9, name: "Item 9" },
                { id: 10, name: "Item 10" },
                { id: 11, name: "Item 11" },
                { id: 12, name: "Item 12" }
            ],
            paginate: true,
            pageSize: 5
        }),

        // Field to display
        displayExpr: "name",


        //To update the value shown by displayExpr
        displayValueFormatter: function (value) {
            return value + " temp";
        },

        // Field used as value
        valueExpr: "id",

        // Placeholder
        placeholder: "Select item",

        // Label
        label: "DropDown",

        // Label mode: static | floating | hidden | outside
        labelMode: "static",

        // ---------------- DROPDOWN ----------------

        // Open dropdown on field click
        openOnFieldClick: true,

        // Dropdown opened state
        opened: false,

        // Dropdown configuration
        dropDownOptions: {
            width: 300,
            height: 250,
            resizeEnabled: true
        },

        // Lazy rendering
        deferRendering: true,

        // ---------------- CONTENT ----------------

        // Custom content inside dropdown
        contentTemplate: function (e) {

            //var list = $("<div>").dxList({
            //    dataSource: e.component.option("dataSource"),
            //    selectionMode: "single",
            //    displayExpr: "name",



            //    onItemClick: function (args) {
            //        e.component.option("value", args.itemData.id);
            //        e.component.close();
            //    }
            //});

            //return list;

            
            //For multiple selection
            
                var selectedItems = [];
            
                var list = $("<div>").dxList({
                    dataSource: e.component.option("dataSource"),
                    selectionMode: "multiple",
                    displayExpr: "name",
                    showSelectionControls: true, // shows checkboxes
            
                    onSelectionChanged: function (args) {
            
                        selectedItems = args.component.option("selectedItems");
            
                        var selectedIds = selectedItems.map(item => item.id);
            
                        e.component.option("value", selectedIds);
                    }
                });
            
                return list;
            
        },

        // ---------------- INPUT BEHAVIOR ----------------

        disabled: false,
        readOnly: false,

        // Allow custom values
        acceptCustomValue: false,

        // Show clear button
        showClearButton: true,

        // Buttons: clear | dropDown
        buttons: ["clear", "dropDown"],
        //Specifies a custom template for the drop-down button.
        // dropDownButtonTemplate: function () {
        //     return $("<div>").dxButton({
        //         icon: "search",
        //     });
        // },

        // ---------------- STYLING ----------------

        // underlined | outlined | filled
        stylingMode: "underlined",


        height: 50,
        width: 250,

        showDropDownButton: true,

        hint: "Select an item",

        visible: true,

        rtlEnabled: false,

        hoverStateEnabled: false,
        focusStateEnabled: true,
        activeStateEnabled: false,

        // ---------------- ATTRIBUTES ----------------

        accessKey: "a",
        tabIndex: 1,
        name: "dropdownInput",

        elementAttr: {
            class: "custom-dropdown"
        },

        inputAttr: {
            placeholder: "Custom input placeholder"
        },

        // ---------------- VALIDATION ----------------

        // isValid: false,
        // validationError: {
        //     message: "invalid"
        // },
        // validationMessageMode: "always",


        // ---------------- EVENTS ----------------

        // Value change
        onValueChanged: function (e) {
            console.log("Value changed:", e.value);
        },

        // Open
        onOpened: function () {
            console.log("Opened");
        },

        // Close
        onClosed: function () {
            console.log("Closed");
        },

        // Focus
        onFocusIn: function () {
            console.log("Focus in");
        },

        onFocusOut: function () {
            console.log("Focus out");
        },

        // Keyboard
        onKeyDown: function (e) {
            console.log("Key down:", e.event.key);
        },

        onKeyUp: function (e) {
            console.log("Key up:", e.event.key);
        },

        // Typing
        onInput: function (e) {
            console.log("Typing:", e.event.target.value);
        },

        onEnterKey: function () {
            console.log("Enter pressed");
        },

        // Clipboard
        onCopy: function () {
            console.log("Copied");
        },

        onCut: function () {
            console.log("Cut");
        },

        onPaste: function () {
            console.log("Pasted");
        },

        // Change (blur-based)
        onChange: function () {
            console.log("Change event");
        },

        // Init
        onInitialized: function (e) {
            console.log("Initialized");
            window.ddInstance = e.component;
        },

        // Rendered
        onContentReady: function () {
            console.log("Rendered");
        },

        // Option changed
        onOptionChanged: function (e) {
            console.log("Option changed:", e.name, e.value);
        },

        // Destroy
        onDisposing: function () {
            console.log("Destroyed");
        }

    });
});