$(function () {

    // Sample data for demonstration
    const employees = [
        { id: 1, name: "Sahil", department: "IT", age: 28, salary: 50000 },
        { id: 2, name: "Dharmik", department: "HR", age: 32, salary: 60000 },
        { id: 3, name: "Dakshil", department: "IT", age: 25, salary: 45000 },
        { id: 4, name: "Manish", department: "Finance", age: 35, salary: 70000 },
        { id: 5, name: "Hemang", department: "HR", age: 29, salary: 55000 }
    ];

    $("#gridContainer").dxDataGrid({

        // Bind data to grid
        dataSource: employees,

        // Unique key field
        keyExpr: "id",

        // Show borders for better UI
        showBorders: true,

        // Enable multiple row selection
        selection: {
            mode: "multiple"
        },

        // Enable filtering UI
        filterRow: {
            visible: true
        },

        // Enable grouping panel
        groupPanel: {
            visible: true
        },

        // Enable export feature (shows export button in toolbar)
        export: {

            // Enables export UI
            enabled: true,

            // Allow exporting only selected rows
            allowExportSelectedData: true,

            // Supported formats (Excel only here)
            formats: ["xlsx"],

            // Customize export button text
            texts: {
                exportAll: "Export All Data",
                exportSelectedRows: "Export Selected Rows"
            }
        },

        // Define columns
        columns: [
            {
                dataField: "id",
                caption: "ID"
            },
            {
                dataField: "name",
                caption: "Employee Name"
            },
            {
                dataField: "department",
                caption: "Department",
                groupIndex: 0 // Group data by department
            },
            {
                dataField: "age",
                caption: "Age"
            },
            {
                dataField: "salary",
                caption: "Salary",

                // Format salary as currency
                format: {
                    type: "currency",
                    currency: "INR"
                }
            }
        ],

        // EVENT: Triggered when user clicks export button
        onExporting: function (e) {

            // Create Excel workbook
            const workbook = new ExcelJS.Workbook();

            let fileName = prompt("Enter file name:", "Employees");

            if (!fileName) {
                fileName = "Employees";
            }

            // Add worksheet
            const worksheet = workbook.addWorksheet(fileName);

            // Use DevExtreme Excel exporter
            DevExpress.excelExporter.exportDataGrid({

                // Reference to DataGrid
                component: e.component,

                // Target worksheet
                worksheet: worksheet,

                // Enable auto filter in Excel
                autoFilterEnabled: true,

                // Customize each cell in Excel
                customizeCell: function (options) {

                    const { gridCell, excelCell } = options;

                    // Make header bold
                    if (gridCell.rowType === "header") {
                        excelCell.font = { bold: true };
                        excelCell.alignment = { horizontal: "center" };
                    }

                    // Highlight salary column
                    if (gridCell.column.dataField === "salary") {
                        excelCell.font = { color: { argb: "FF008000" } };
                    }
                }

            }).then(function () {

                // Write workbook to buffer
                workbook.xlsx.writeBuffer().then(function (buffer) {

                    // Save file using FileSaver
                    saveAs(
                        new Blob([buffer], { type: "application/octet-stream" }),
                        "Employees.xlsx" // File name
                    );
                });

            });

            // Cancel default export (IMPORTANT)
            e.cancel = true;
        }

    });

});