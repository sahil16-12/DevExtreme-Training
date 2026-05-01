$(function () {

    // MASTER DATA

    const countries = [
        { id: 1, name: "India" },
        { id: 2, name: "USA" }
    ];

    const states = [
        { id: 1, name: "Gujarat", countryId: 1 },
        { id: 2, name: "Maharashtra", countryId: 1 },
        { id: 3, name: "Texas", countryId: 2 },
        { id: 4, name: "California", countryId: 2 }
    ];

    let data = [
        { id: 1, name: "Sahil", age: 22, countryId: 1, stateId: 1 },
        { id: 2, name: "Danish", age: 25, countryId: 2, stateId: 3 }
    ];

    // COMMON COLUMN CONFIG

    function getColumns() {
        return [
            {
                dataField: "id",
                allowEditing: false // Prevent editing ID
            },
            {
                dataField: "name",
                validationRules: [
                    { type: "required" } // Name is required
                ]
            },
            {
                dataField: "age",
                dataType: "number",
                validationRules: [
                    { type: "range", min: 18, max: 60 }
                ],
                editorOptions: {
                    showSpinButtons: true
                },
                alignment: "left" // By default number datatype column will be shown on right and textbox columns will be shown on the left
            },
            {
                dataField: "countryId",
                caption: "Country",
                lookup: {
                    dataSource: countries,
                    valueExpr: "id",
                    displayExpr: "name"
                }
            },
            {
                dataField: "stateId",
                caption: "State",
                lookup: {
                    // Cascading lookup: filter states based on selected country
                    dataSource: function (options) { // options will have data - row data , and key - row key id, at runtime

                        return {
                            store: states,
                            filter: options.data
                                ? ["countryId", "=", options.data.countryId]
                                : null
                        };
                    },
                    valueExpr: "id",
                    displayExpr: "name"
                }
            }
        ];
    }

    // COMMON EVENTS

    function commonEvents() {
        return {

            // Fires when editing starts
            onEditingStart: function (e) {
                console.log("Editing started:", e.key);
            },

            // Fires when new row is created
            onInitNewRow: function (e) {
                e.data.age = 18; // Default value
            },

            // Before update (can cancel)
            onRowUpdating: function (e) {
                console.log("Updating:", e.oldData, e.newData);
            },

            // After update
            onRowUpdated: function (e) {
                console.log("Updated:", e.data);
            },

            // Before insert
            onRowInserting: function (e) {
                console.log("Inserting:", e.data);
            },

            // After insert
            onRowInserted: function (e) {
                console.log("Inserted:", e.data);
            },

            // Before delete
            onRowRemoving: function (e) {
                console.log("Removing:", e.key);
            },

            // After delete
            onRowRemoved: function (e) {
                console.log("Removed:", e.key);
            },

            // Editor customization
            onEditorPreparing: function (e) {

                console.log("Editor options", e)

                // Cascading reset: when country changes → reset state
                if (e.dataField === "countryId") {
                    const defaultHandler = e.editorOptions.onValueChanged;

                    e.editorOptions.onValueChanged = function (args) {
                        if (defaultHandler) defaultHandler(args);

                        e.setValue(args.value);

                        // Reset state
                        e.component.cellValue(e.row.rowIndex, "stateId", null);
                    };
                }
            }
        };
    }

    // GRID FACTORY

    function createGrid(selector, mode) {

        $(selector).dxDataGrid({

            dataSource: data,

            keyExpr: "id",

            columns: getColumns(),

            // EDITING CONFIG
            editing: {
                mode: mode, // cell | row | batch | form | popup

                allowUpdating: true,
                allowAdding: true,
                allowDeleting: true,

                useIcons: true, // show icons instead of text

                selectTextOnEditStart: true,
                startEditAction: "click", // dblClick | click

                // Popup configuration (used only in popup mode)
                popup: {
                    title: "Edit Record",
                    width: 600,
                    height: "auto"
                },

                // Form layout (used in form & popup)
                form: {
                    colCount: 2,
                    items: [
                        "name",
                        "age",
                        "countryId",
                        "stateId"
                    ]
                }
            },

            // EVENTS
            ...commonEvents(),

            // Fires when grid is ready
            onContentReady: function (e) {
                console.log(selector + " ready");
            }
        });
    }

    // ALL 5 GRIDS

    createGrid("#gridCell", "cell");
    createGrid("#gridRow", "row");
    createGrid("#gridBatch", "batch");
    createGrid("#gridForm", "form");
    createGrid("#gridPopup", "popup");

});