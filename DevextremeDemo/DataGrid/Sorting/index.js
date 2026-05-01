$(function () {

    const data = [
        { id: 1, firstName: "Shahil", lastName: "Vora", age: 25, city: "Surat", priority: "High" },
        { id: 2, firstName: "Dharmik", lastName: "Parmar", age: 30, city: "Mumbai", priority: "Low" },
        { id: 3, firstName: "Dakshil", lastName: "Gorasiya", age: 22, city: "Delhi", priority: "Medium" },
        { id: 4, firstName: "Manish", lastName: "Avadhiya", age: 35, city: "Surat", priority: "High" }
    ];

    const grid = $("#gridContainer").dxDataGrid({

        dataSource: data,
        keyExpr: "id",

        /*
        GRID LEVEL SORTING OPTIONS
        */

        sorting: {
            mode: "multiple", // allow multi-column sorting

            ascendingText: "Sort Ascending",   // context menu text
            descendingText: "Sort Descending",
            clearText: "Clear Sorting",

            showSortIndexes: true // show 1,2,3 for multi-sort priority
        },

        /*
        EVENT: Fires when any option changes
        Useful to track sorting changes
        */
        onOptionChanged: function (e) {
            if (e.fullName.includes("sortOrder") || e.fullName.includes("sortIndex")) {
                console.log("Sorting Changed:", e.fullName, e.value);
            }
        },

        columns: [

            /*
            COLUMN: FULL NAME
            - Uses calculateSortValue
            */
            {
                caption: "Full Name",

                allowSorting: true,


                // Display combined value
                calculateCellValue: function (row) { // Using this will by default make allowSorting false
                    return row.firstName + " " + row.lastName;
                },

                // Sorting will be based only on firstName
                calculateSortValue: function (row) {
                    return row.lastName;
                }
            },

            /*

            COLUMN: AGE
            - Default sorting

            */
            {
                dataField: "age",
                dataType: "number"
            },

            /*

            COLUMN: CITY
            - Disable sorting

            */
            {
                dataField: "city",
                allowSorting: false // change to false to disable
            },

            /*

            COLUMN: PRIORITY
            - Custom sorting using sortingMethod

            */
            {
                dataField: "priority",

                // Custom compare logic
                sortingMethod: function (a, b) {
                    const order = { High: 1, Medium: 2, Low: 3 };
                    return order[a] - order[b];
                }
            }
        ]

    }).dxDataGrid("instance");


    //METHODS DEMO


    // Sort Name ASC using columnOption
    $("#sortNameAsc").click(function () {
        grid.columnOption(0, {
            sortOrder: "asc",  // apply ascending
            sortIndex: 0       // first priority
        });
    });

    // Sort Age DESC
    $("#sortAgeDesc").click(function () {
        grid.columnOption("age", { // First parameter denotes the column index in the columns
            sortOrder: "desc"
        });
    });

    // Multi-column sorting
    $("#multiSort").click(function () {

        // First sort by city
        grid.columnOption("city", {
            sortOrder: "asc",
            sortIndex: 0
        });

        // Then sort by age
        grid.columnOption("age", {
            sortOrder: "desc",
            sortIndex: 1
        });
    });

    // Clear all sorting
    $("#clearSorting").click(function () {
        grid.clearSorting();
    });
});