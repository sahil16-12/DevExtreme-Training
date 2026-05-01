$(function () {

    // SAMPLE DATA (MASTER DATA)
    const employees = [
        {
            id: 1,
            name: "Sahil",
            city: "Ahmedabad",
            projects: [
                { title: "Bank App", status: "Completed" },
                { title: "Loan System", status: "In Progress" }
            ]
        },
        {
            id: 2,
            name: "Dharmik",
            city: "Surat",
            projects: [
                { title: "E-commerce", status: "Completed" },
                { title: "Inventory", status: "Pending" }
            ]
        }
    ];

    // INITIALIZE DATAGRID
    const grid = $("#gridContainer").dxDataGrid({

        dataSource: employees,

        // REQUIRED → unique key for master-detail to work properly
        keyExpr: "id",

        columns: [
            { dataField: "name", caption: "Employee Name" },
            { dataField: "city", caption: "City" }
        ],

        // MASTER DETAIL CONFIGURATION
        masterDetail: {

            // Enables master-detail functionality (expand arrow)
            enabled: true,

            // Automatically expands all rows initially
            // NOTE: Works only for local data
            autoExpandAll: false,

            // Template defines what appears inside expanded section
            // container → where UI is rendered
            // options → contains row data (options.data)
            template: function (container, options) {

                const employee = options.data;

                // Custom detail layout
                const detailDiv = $("<div>").addClass("detail-box");

                $("<div>")
                    .addClass("detail-title")
                    .text("Projects of " + employee.name)
                    .appendTo(detailDiv);

                // Nested DataGrid (child grid)
                $("<div>").dxDataGrid({

                    dataSource: employee.projects,

                    columns: [
                        { dataField: "title", caption: "Project" },
                        { dataField: "status", caption: "Status" }
                    ],

                    showBorders: true

                }).appendTo(detailDiv);

                detailDiv.appendTo(container);
            }
        }

    }).dxDataGrid("instance");

    // METHODS DEMO

    // expandRow(key)
    // Expands a specific row using its key
    $("#expandRow").click(function () {
        grid.expandRow(1); // expand employee with id = 1
    });

    // collapseRow(key)
    // Collapses a specific row
    $("#collapseRow").click(function () {
        grid.collapseRow(1);
    });

    // isRowExpanded(key)
    // Checks whether a row is expanded or not
    $("#checkRow").click(function () {
        const isExpanded = grid.isRowExpanded(1);

        alert(isExpanded ? "Row 1 is Expanded" : "Row 1 is Collapsed");
    });

});