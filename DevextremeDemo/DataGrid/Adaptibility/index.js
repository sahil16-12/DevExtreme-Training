$(function () {

    // Sample data
    var employees = [
        { id: 1, name: "Sahil", email: "sahil@mail.com", phone: "9999999991", city: "Surat", address: "Adajan Area", status: "Active" },
        { id: 2, name: "Dharmik", email: "dharmik@mail.com", phone: "9999999992", city: "Mumbai", address: "Andheri West", status: "Inactive" },
        { id: 3, name: "Dakshil", email: "dakshil@mail.com", phone: "9999999993", city: "Ahmedabad", address: "Navrangpura", status: "Active" },
        { id: 4, name: "Manish", email: "manish@mail.com", phone: "9999999994", city: "Delhi", address: "Karol Bagh", status: "Active" }
    ];

    var gridInstance = $("#gridContainer").dxDataGrid({

        dataSource: employees,

        keyExpr: "id",

        showBorders: true,

        /*
        Enables column hiding based on available width.
        Core feature of adaptability.
        */
        columnHidingEnabled: true,

        /*
        Automatically adjusts column widths.
        Helps delay hiding by optimizing space usage.
        */
        columnAutoWidth: true,

        /*
        Minimum width allowed per column.
        Prevents excessive shrinking before hiding starts.
        */
        columnMinWidth: 100,

        /*
        Wraps long text instead of expanding width.
        Useful for delaying column hiding.
        */
        wordWrapEnabled: true, // Works only if hyphen, or space is there in the word, that will be the wrapping part

        /*
        Defines columns with explicit hiding priorities.
        Lower value = less important (hidden first)
        Higher value = more important (hidden later)
        */
        columns: [
            { dataField: "id", caption: "ID", hidingPriority: 6 },
            { dataField: "name", caption: "Name", hidingPriority: 5 },
            { dataField: "status", caption: "Status", hidingPriority: 4 },
            { dataField: "email", caption: "Email", hidingPriority: 3 },
            { dataField: "phone", caption: "Phone", hidingPriority: 2 },
            { dataField: "city", caption: "City", hidingPriority: 1 },
            { dataField: "address", caption: "Address", hidingPriority: 0 }
        ],

        // NOTE: If same hiding priority is given to another column also, then that other column will become unhideable.

        /*
        Event triggered when adaptive detail row is prepared.
        Used to customize layout of hidden fields.
        */
        onAdaptiveDetailRowPreparing: function (e) {

            console.log("Adaptive row preparing")
            console.log(e)

            e.formOptions = {

                items: [
                    { dataField: "email", visible: false },
                    { dataField: "phone" },
                    { dataField: "city" },
                    { dataField: "address" }
                ]
            };
        },

        /*
        Triggered after grid content is rendered.
        Useful to inspect layout or trigger adjustments.
        */
        onContentReady: function (e) {
            console.log("Grid content ready. Adaptability applied.");
        },

        /*
        Fires whenever an option changes.
        Useful for detecting size or layout changes.
        */
        onOptionChanged: function (e) {
            if (e.name === "width") {
                console.log("Grid width changed");
            }
        },

        /*
        Scrolling configuration.
        Standard mode works well with adaptability.
        */
        scrolling: {
            mode: "standard"
        }

    }).dxDataGrid("instance");

    /*
    Button: Shrink container width
    This forces grid to hide columns
    */
    $("#shrink").click(function () {
        $("#gridWrapper").addClass("shrink");

        /*
        Method: updateDimensions()
        Forces recalculation of layout and triggers adaptability
        */
        gridInstance.updateDimensions();
    });

    /*
    Button: Expand container width
    This restores hidden columns
    */
    $("#expand").click(function () {
        $("#gridWrapper").removeClass("shrink");

        /*
        Recalculate layout after expansion
        */
        gridInstance.updateDimensions();
    });

    /*
    Button: Repaint grid manually
    Useful when UI glitches occur
    */
    $("#repaint").click(function () {

        /*
        Method: repaint()
        Forces full UI redraw
        */
        gridInstance.repaint();
    });

});