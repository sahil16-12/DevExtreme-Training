$(function () {

    // Sample data
    const data = [
        { id: 1, name: "Shahil", age: 23, city: "Surat", salary: 40000 },
        { id: 2, name: "Dharmik", age: 30, city: "Mumbai", salary: 70000 },
        { id: 3, name: "Dakshil", age: 28, city: "Delhi", salary: 60000 },
        { id: 4, name: "Manish", age: 35, city: "Surat", salary: 90000 },
        { id: 5, name: "Hemang", age: 26, city: "Mumbai", salary: 50000 }
    ];

    const grid = $("#gridContainer").dxDataGrid({

        dataSource: data,
        keyExpr: "id",

        // Enables synchronization between filterRow, filterPanel, headerFilter
        filterSyncEnabled: true,

        columns: [
            { dataField: "name", dataType: "string" },
            { dataField: "age", dataType: "number" },
            { dataField: "city", dataType: "string" },
            { dataField: "salary", dataType: "boolean" }
        ],

        // filterValue: ["name", "=", "shahil"],

        // FILTER ROW CONFIGURATION

        filterRow: {

            // Show filter row
            visible: true,

            // Apply filter automatically OR via button
            applyFilter: "onClick", // "auto" | "onClick"

            // Tooltip text for apply button (when applyFilter = onClick)
            applyFilterText: "Apply Filter",

            // Placeholder text for BETWEEN start
            betweenStartText: "Start",

            // Placeholder text for BETWEEN end
            betweenEndText: "End",

            // Text for "clear filter" option in dropdown
            resetOperationText: "Reset",

            // Show operation chooser ( =, >, <, contains etc.)
            showOperationChooser: true,



            // Text for "All" option
            showAllText: "All", // Only visible when editor is a dropdown

            // Customize operation names
            operationDescriptions: {
                equal: "Equals",
                notEqual: "Not Equals",
                lessThan: "Less Than",
                greaterThan: "Greater Than",
                contains: "Contains",
                startsWith: "Starts With",
                endsWith: "Ends With",
                between: "Between"
            }
        },


        // FILTER PANEL CONFIGURATION

        filterPanel: {

            // Show filter panel
            visible: true, // By default false

            // Enable/disable filtering
            filterEnabled: true, // Filter will exist but wont be applied automatically

            // Customize text shown in panel
            customizeText: function (e) {
                return "Active Filter: " + e.text;
            },

            // Panel texts
            texts: {
                clearFilter: "Clear All Filters",
                createFilter: "Create Custom Filter",
                filterEnabledHint: "Toggle Filter On/Off"
            }
        },


        // EVENTS


        // Triggered when any option changes
        onOptionChanged: function (e) {
            if (e.name === "filterValue") {
                console.log("Filter changed:", e.value);
            }
        },

        // Triggered when editors (filter row inputs) are prepared
        onEditorPreparing: function (e) {

            if (e.parentType === "filterRow") {

                // Custom behavior for filter row editors
                const defaultHandler = e.editorOptions.onValueChanged;

                e.editorOptions.onValueChanged = function (args) {

                    console.log("FilterRow value changed:", e.dataField, args.value);

                    if (defaultHandler) {
                        defaultHandler(args);
                    }
                };
            }
        }

    }).dxDataGrid("instance");

    // METHODS DEMO

    // Set filter programmatically
    $("#setFilter").click(function () {

        grid.option("filterValue", [
            ["age", ">", 25],
            "and",
            ["city", "=", "Surat"]
        ]);

    });

    // Clear all filters
    $("#clearFilter").click(function () {
        grid.clearFilter();
    });

});