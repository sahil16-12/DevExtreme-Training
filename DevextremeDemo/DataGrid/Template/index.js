$(function () {

    const data = [
        { id: 1, name: "Sahil", age: 25, city: "Surat", salary: 30000 },
        { id: 2, name: "Dakshil", age: 30, city: "Mumbai", salary: 50000 },
        { id: 3, name: "Dharmik", age: 28, city: "Delhi", salary: 45000 },
        { id: 4, name: "Manish", age: 22, city: "Surat", salary: 25000 }
    ];

    $("#gridContainer").dxDataGrid({

        dataSource: data,
        keyExpr: "id",

        showBorders: true,
        editing: {
            mode: "row",
            allowUpdating: true,
            allowAdding: true
        },

        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true
        },

        groupPanel: {
            visible: true
        },

        // COLUMN TEMPLATES
        columns: [

            // headerCellTemplate → customize column header UI
            {
                dataField: "name",
                headerCellTemplate: function (container) {
                    container.addClass("custom-header").text("Employee Name");
                },
                // groupCellTemplate → customize group row text
                groupCellTemplate: function (container, options) {
                    container.text("Grouped by: " + options.value);
                },
            },

            {
                dataField: "age"
            },

            {
                dataField: "city"
            },

            // cellTemplate → customize how cell content is rendered
            {
                dataField: "salary",
                cellTemplate: function (container, options) {
                    if (options.value > 40000) {
                        container.addClass("highlight-cell");
                    }
                    container.text("₹ " + options.value);
                },

                // editCellTemplate → customize editor UI in edit mode
                editCellTemplate: function (container, options) {
                    $("<input>")
                        .val(options.value)
                        .on("input", function () {
                            options.setValue(Number(this.value));
                        })
                        .appendTo(container);
                }
            }
        ],



        // // dataRowTemplate → fully customize row rendering
        // dataRowTemplate: function (container, options) {

        //     const row = $("<tr>").addClass("custom-row");

        //     row.append($("<td>").text(options.data.name));
        //     row.append($("<td>").text(options.data.age));
        //     row.append($("<td>").text(options.data.city));
        //     row.append($("<td>").text("₹ " + options.data.salary));

        //     container.append(row);
        // },

        // CELL CUSTOMIZATION
        // onCellPrepared → modify cell after it is rendered
        onCellPrepared: function (e) {
            if (e.rowType === "data" && e.column.dataField === "age") {
                if (e.value < 25) {
                    e.cellElement.css("color", "red");
                }
            }
        },

        // ROW CUSTOMIZATION
        // onRowPrepared → modify entire row after render
        onRowPrepared: function (e) {
            if (e.rowType === "data" && e.data.salary > 45000) {
                e.rowElement.css("background-color", "#d4edda");
            }
        },

        // TOOLBAR CUSTOMIZATION
        toolbar: {
            items: [

                // Built-in button → Add Row
                "addRowButton",

                // Custom button
                {
                    widget: "dxButton",
                    location: "after",
                    options: {
                        text: "Custom Action",
                        onClick: function () {
                            alert("Custom toolbar button clicked");
                        }
                    }
                }
            ]
        },


    });

});