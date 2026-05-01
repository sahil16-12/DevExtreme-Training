$(function () {

    const employees = [
        { id: 1, name: "Sahil", age: 25, salary: 40000, deptId: 1 },
        { id: 2, name: "Dharmik", age: 30, salary: 60000, deptId: 2 },
        { id: 3, name: "Dakshil", age: 28, salary: 50000, deptId: 1 },
        { id: 4, name: "Manish", age: 35, salary: 80000, deptId: 3 }
    ];

    const departments = [
        { id: 1, name: "IT" },
        { id: 2, name: "HR" },
        { id: 3, name: "Finance" }
    ];

    const grid = $("#grid").dxDataGrid({

        dataSource: employees,
        keyExpr: "id",

        // Enables editing functionality
        editing: {
            mode: "row",
            allowUpdating: true,
            allowAdding: true,
            allowDeleting: true
        },

        // Enables filtering row
        filterRow: { visible: true },

        // Enables search panel
        searchPanel: { visible: true },

        // Enables grouping
        groupPanel: { visible: true },

        columns: [

            // BASIC COLUMN
            {
                dataField: "name", // binds column to field
                caption: "Employee Name", // column header text
                alignment: "left", // text alignment
                allowSorting: true, // enable sorting
                allowFiltering: true, // enable filtering
                cssClass: "name-column", // custom CSS class

                // Customize displayed text (UI only)
                customizeText: function (e) {
                    return "Emp " + e.value;
                }
            },

            // NUMBER COLUMN
            {
                dataField: "age",
                dataType: "number",
                alignment: "center",
                width: 100,

                // Validation rule
                validationRules: [
                    { type: "required" },
                    { type: "range", min: 18, max: 60 }
                ]
            },

            // LOOKUP COLUMN
            {
                dataField: "deptId",

                groupIndex: 0,

                // Lookup maps id → display text
                lookup: {
                    dataSource: departments,
                    valueExpr: "id",
                    displayExpr: "name"
                },

                caption: "Department"
            },

            // CALCULATED COLUMN
            {
                caption: "Salary (₹)",

                // Calculate value dynamically
                calculateCellValue: function (rowData) {
                    return rowData.salary;
                },

                // Format display
                format: {
                    type: "currency",
                    currency: "INR"
                }
            },

            // CUSTOM LOGIC COLUMN
            {
                caption: "Category",

                // Custom derived column
                calculateCellValue: function (rowData) {
                    return rowData.salary > 60000 ? "High" : "Normal";
                }
            },

            // COMMAND COLUMN
            {
                type: "buttons",

                // Buttons inside column
                buttons: [
                    "edit",
                    "delete",
                    {
                        text: "Log",
                        onClick: function (e) {
                            console.log("Row Data:", e.row.data);
                        }
                    }
                ]
            }
        ],

        // COLUMN-RELATED EVENT (GRID LEVEL)
        onEditorPreparing: function (e) {
            // Modify editor behavior dynamically
            if (e.dataField === "age") {
                e.editorOptions.placeholder = "Enter age";
            }
        }

    }).dxDataGrid("instance");


    // METHODS (columnOption)

    // Hide column dynamically
    $("#hideAge").click(function () {
        grid.columnOption("age", "visible", false);
    });

    // Show column dynamically
    $("#showAge").click(function () {
        grid.columnOption("age", "visible", true);
    });

    // Change column caption dynamically
    $("#changeCaption").click(function () {
        grid.columnOption("name", "caption", "Full Name");
    });

});