$(function () {

    // SAMPLE DATA

    const employees = [
        { id: 1, name: "Sahil", department: "IT", city: "Ahmedabad", age: 25, salary: 50000 },
        { id: 2, name: "Dharmik", department: "IT", city: "Surat", age: 30, salary: 70000 },
        { id: 3, name: "Dakshil", department: "HR", city: "Ahmedabad", age: 28, salary: 40000 },
        { id: 4, name: "Manish", department: "HR", city: "Surat", age: 35, salary: 60000 },
        { id: 5, name: "Hemang", department: "IT", city: "Ahmedabad", age: 22, salary: 30000 }
    ];

    // GRID INITIALIZATION
    const grid = $("#gridContainer").dxDataGrid({

        dataSource: employees,

        showBorders: true,

        grouping: {
            autoExpandAll: true // Expands all groups initially
        },

        groupPanel: {
            visible: true // Allows drag-drop grouping
        },

        columns: [
            "name",
            "department",
            "city",
            {
                dataField: "age",
                dataType: "number"
            },
            {
                dataField: "salary",
                dataType: "number",
                format: {
                    type: "currency",
                    currency: "INR"
                }
            }
        ],

        // SUMMARY CONFIGURATION
        summary: {

            // Recalculate summaries during editing
            recalculateWhileEditing: true,

            // Skip null/undefined values (NOT applicable for count)
            skipEmptyValues: true,

            // Custom text formats for summaries
            texts: {
                sum: "Total: {0}",
                avg: "Avg: {0}",
                count: "Count: {0}"
            },

            // TOTAL SUMMARY (Footer)
            totalItems: [

                {
                    column: "salary",              // Column to summarize
                    summaryType: "sum",            // Built-in sum
                    valueFormat: {
                        type: "currency",
                        currency: "INR"
                    },       // Format value
                    displayFormat: "Sum: {0}",     // Display text
                    cssClass: "highlight-summary", // Custom styling
                    name: "totalSalary"            // Used in methods
                },

                {
                    column: "age",
                    summaryType: "avg",
                    displayFormat: "Avg Age: {0}"
                },

                {
                    column: "name",
                    summaryType: "count", // Counts total rows
                    displayFormat: "Total Employees: {0}"
                }
            ],

            // GROUP SUMMARY
            groupItems: [

                {
                    column: "salary",
                    summaryType: "sum",
                    displayFormat: "Sum: {0}",

                    // Align summary under column instead of group text
                    alignByColumn: true,

                    // Show in group footer instead of header
                    showInGroupFooter: false
                },

                {
                    column: "salary",
                    summaryType: "avg",
                    displayFormat: "Avg: {0}"
                },

                {
                    summaryType: "count",
                    displayFormat: "Count: {0}"
                }
            ],

            // CUSTOM SUMMARY
            calculateCustomSummary: function (options) {

                // Identify which custom summary is running
                if (options.name === "highSalarySum") {

                    if (options.summaryProcess === "start") {
                        options.totalValue = 0; // Initialize
                    }

                    if (options.summaryProcess === "calculate") {

                        // options.value = FULL ROW OBJECT (no column defined)
                        if (options.value.salary > 50000) {
                            options.totalValue += options.value.salary;
                        }
                    }

                    if (options.summaryProcess === "finalize") {
                        // Final result ready
                    }
                }
            }
        },

        // EVENTS

        onContentReady: function () {
            console.log("Grid rendered / refreshed");
        },

        onOptionChanged: function (e) {
            if (e.name === "summary") {
                console.log("Summary config changed");
            }
        }

    }).dxDataGrid("instance");


    // METHODS DEMO

    // Refresh grid (recalculate summaries)
    $("#refreshBtn").click(function () {
        grid.refresh(); // Reloads data + summaries
    });

    // Get total summary value using name
    $("#getTotalSalary").click(function () {
        const value = grid.getTotalSummaryValue("totalSalary");
        alert("Total Salary: " + value);
    });

    // Toggle grouping dynamically
    let grouped = true;
    $("#toggleGrouping").click(function () {

        grouped = !grouped;

        if (grouped) {
            grid.columnOption("department", "groupIndex", 0);
        } else {
            grid.clearGrouping();
        }
    });

});