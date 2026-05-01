$(function () {

    // CUSTOM STORE (CORE)
    const store = new DevExpress.data.CustomStore({
        key: "Id",

        load: function (loadOptions) {
            let params = {};

            [
                "skip", "take",
                "requireTotalCount",
                "sort", "filter",
                "group", "groupSummary",
                "totalSummary"
            ].forEach(function (i) {
                if (i in loadOptions && loadOptions[i] !== undefined) {
                    params[i] = JSON.stringify(loadOptions[i]);
                }
            });

            return $.getJSON("https://localhost:44331/api/employees", params);
        },

        insert: function (values) {
            return $.ajax({
                url: "https://localhost:44331/api/employees",
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify(values)
            });
        },

        update: function (key, values) {
            return $.ajax({
                url: `https://localhost:44331/api/employees/${key}`,
                method: "PUT",
                contentType: "application/json",
                data: JSON.stringify(values)
            });
        },

        remove: function (key) {
            return $.ajax({
                url: `https://localhost:44331/api/employees/${key}`,
                method: "DELETE"
            });
        }
    });

    // DATAGRID
    $("#gridContainer").dxDataGrid({

        dataSource: store,

        remoteOperations: true,

        // PAGING
        paging: {
            pageSize: 10
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [5, 10, 20, 50],
            showInfo: true
        },

        // SCROLLING
        scrolling: {
            mode: "virtual" // "virtual" | "infinite" | For page size "standard"
        },

        // FILTERING
        filterRow: { visible: true },
        headerFilter: { visible: true },
        searchPanel: { visible: true },
        filterPanel: { visible: true },

        // SORTING
        sorting: {
            mode: "multiple"
        },

        // GROUPING
        groupPanel: { visible: true },
        grouping: { autoExpandAll: false },

        // SELECTION
        selection: {
            mode: "multiple",
            showCheckBoxesMode: "always"
        },

        // EDITING
        editing: {
            mode: "popup", // "row", "batch"
            allowAdding: true,
            allowUpdating: true,
            allowDeleting: true,

            popup: {
                title: "Employee Info",
                showTitle: true,
                width: 600,
                height: 400
            },

            form: {
                colCount: 2,
                items: [
                    "Name",
                    "Email",
                    "Department",
                    "Salary",
                    "JoiningDate",
                    "IsActive"
                ]
            }
        },

        // COLUMNS
        columns: [
            { dataField: "Id", allowEditing: false, width: 70 },

            {
                dataField: "Name",
                validationRules: [{ type: "required" }]
            },

            {
                dataField: "Email",
                validationRules: [{ type: "email" }]
            },

            {
                dataField: "Department",
                lookup: {
                    dataSource: ["IT", "HR", "Finance", "Sales", "Admin"]
                }
            },

            {
                dataField: "Salary",
                format: "currency"
            },

            {
                dataField: "JoiningDate",
                dataType: "date"
            },

            {
                dataField: "IsActive",
                dataType: "boolean"
            }
        ],

        // SUMMARIES
        summary: {
            totalItems: [
                {
                    column: "Salary",
                    summaryType: "sum",
                    displayFormat: "Total Salary: {0}"
                },
                {
                    summaryType: "count",
                    displayFormat: "Total Employees: {0}"
                }
            ],

            groupItems: [
                {
                    column: "Salary",
                    summaryType: "sum",
                    displayFormat: "Sum: {0}"
                }
            ]
        },

        // MASTER DETAIL
        masterDetail: {
            enabled: true,
            template: function (container, options) {
                $("<div>")
                    .text("Employee: " + options.data.Name)
                    .appendTo(container);
            }
        },

        // EXPORT
        export: {
            enabled: true,
            formats: ["xlsx"]
        },

        // STATE STORING
        stateStoring: {
            enabled: true,
            type: "localStorage",
            storageKey: "gridState"
        },

        // APPEARANCE
        showBorders: true,
        rowAlternationEnabled: true,
        columnAutoWidth: true,

        // TOOLBAR
        onToolbarPreparing: function (e) {
            e.toolbarOptions.items.unshift({
                location: "before",
                widget: "dxButton",
                options: {
                    text: "Refresh",
                    onClick: function () {
                        e.component.refresh();
                    }
                }
            });
        },

        // EVENTS
        onRowInserted: function () {
            DevExpress.ui.notify("Inserted");
        },

        onRowUpdated: function () {
            DevExpress.ui.notify("Updated");
        },

        onRowRemoved: function () {
            DevExpress.ui.notify("Deleted");
        },

        onSelectionChanged: function (e) {
            console.log("Selected rows:", e.selectedRowsData);
        },

        onExporting: function (e) {

            // Create workbook
            var workbook = new ExcelJS.Workbook();

            // Add worksheet
            var worksheet = workbook.addWorksheet("Employees");

            // Export DataGrid data into worksheet
            DevExpress.excelExporter.exportDataGrid({
                component: e.component,
                worksheet: worksheet,

                // Optional: customize cells
                customizeCell: function (options) {
                    var gridCell = options.gridCell;
                    var excelCell = options.excelCell;

                    // Example: Bold header
                    if (gridCell.rowType === "header") {
                        excelCell.font = { bold: true };
                    }

                    // Example: Currency formatting
                    if (gridCell.column.dataField === "Salary") {
                        excelCell.numFmt = "₹#,##0";
                    }
                }
            }).then(function () {

                // Write file
                workbook.xlsx.writeBuffer().then(function (buffer) {

                    saveAs(
                        new Blob([buffer], { type: "application/octet-stream" }),
                        "Employees.xlsx"
                    );

                });

            });

            // Prevent default export (important)
            e.cancel = true;
        }
    });

});