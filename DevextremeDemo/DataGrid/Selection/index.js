$(function () {

    /*
    GENERATE LARGE DATASET
    Required to properly see paging + selection behavior
    */
    const data = [];

    for (let i = 1; i <= 50; i++) {
        data.push({
            id: i,
            name: "User " + i,
            age: 20 + (i % 10),
            city: ["Surat", "Mumbai", "Delhi", "Pune"][i % 4]
        });
    }

    let currentSelectAllMode = "allPages";

    const grid = $("#gridContainer").dxDataGrid({

        dataSource: data,

        keyExpr: "id",

        showBorders: true,

        /*

        PAGING CONFIGURATION

        */
        paging: {
            enabled: true,

            // Number of rows per page
            pageSize: 5
        },

        pager: {
            visible: true,

            // Allows user to change page size
            allowedPageSizes: [5, 10, 20],

            showPageSizeSelector: true,
            showInfo: true,
            showNavigationButtons: true
        },

        /*
        SELECTION CONFIGURATION
        */
        selection: {

            mode: "multiple",

            // Enables header checkbox
            allowSelectAll: true,

            /*
            KEY OPTION:
            "page" → select only current page rows
            "allPages" → select entire dataset (even unseen pages)
            */
            selectAllMode: currentSelectAllMode, // "allPages" | "page"

            showCheckBoxesMode: "always",

            // Try switching this to true to observe behavior change
            deferred: true
        },

        /*
        INITIAL SELECTION
        */
        //selectedRowKeys: [2, 7, 15],

        columns: [
            { dataField: "id" },
            {
                dataField: "name"
            },
            { dataField: "age" },
            { dataField: "city" }
        ],

        /*
        EVENTS
        */

        onSelectionChanged: function (e) {

            const keys = e.selectedRowKeys || [];
            const data = e.selectedRowsData || [];

            $("#output").html(`
                <b>Selection Changed</b><br/>
                Selected Keys Count: ${keys.length} <br/>
                Keys: ${JSON.stringify(keys)}
            `);
        }

    }).dxDataGrid("instance");


    /*
    METHODS
    */

    $("#selectAll").click(function () {

        /*
        Behavior depends on selectAllMode:

        "page" → selects only current page
        "allPages" → selects ALL data (even other pages)
        */
        grid.selectAll();
    });

    $("#clearSelection").click(function () {
        grid.clearSelection();
    });

    $("#selectRows").click(function () {

        /*
        preserve = true → keep previous selection
        */
        grid.selectRows([1, 3], true);
    });

    $("#getSelected").click(function () {

        // const keys = grid.getSelectedRowKeys();

        // $("#output").html(`
        //     <b>Get Selected</b><br/>
        //     Total Selected: ${keys.length} <br/>
        //     Keys: ${JSON.stringify(keys)}
        // `);


        // getSelectedRowKeys returns a Promise in deferred mode
        grid.getSelectedRowKeys().done(function (keys) {

            $("#output").html(`
            <b>Get Selected</b><br/>
            Total Selected: ${keys.length} <br/>
            Keys: ${JSON.stringify(keys)}
        `);
        });
    });

    /*
    TOGGLE selectAllMode
    */
    $("#toggleMode").click(function () {

        currentSelectAllMode =
            currentSelectAllMode === "allPages" ? "page" : "allPages";

        /*
        Dynamically change selectAllMode
        */
        grid.option("selection.selectAllMode", currentSelectAllMode);

        $("#output").html(`
            <b>SelectAllMode Changed</b><br/>
            New Mode: ${currentSelectAllMode}
        `);
    });

});