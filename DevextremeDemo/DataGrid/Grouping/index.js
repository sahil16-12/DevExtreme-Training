$(function () {

    // SAMPLE DATA (Record Grouping)
    const employees = [
        { id: 1, department: "IT", role: "Developer", name: "Dharmik", city: "Surat", salary: 50000 },
        { id: 2, department: "IT", role: "Developer", name: "Sahil", city: "Ahmedabad", salary: 5500000 },
        { id: 3, department: "IT", role: "Manager", name: "Dakshil", city: "Surat", salary: 80000 },
        { id: 4, department: "HR", role: "Recruiter", name: "Manish", city: "Vadodara", salary: 40000 },
        { id: 5, department: "HR", role: "Manager", name: "Hemangg", city: "Surat", salary: 75000 },
        { id: 6, department: "Sales", role: "Executive", name: "Heer", city: "Rajkot", salary: 45000 },
        { id: 7, department: "Sales", role: "Manager", name: "Meet", city: "Ahmedabad", salary: 70000 }
    ];

    // GRID INITIALIZATION
    const grid = $("#gridContainer").dxDataGrid({

        dataSource: employees,
        keyExpr: "id",
        showBorders: true,


        // GROUPING CONFIGURATION

        grouping: {

            // Allows user to collapse/expand grouped rows
            allowCollapsing: true,

            // If false → groups are collapsed initially
            autoExpandAll: false,

            // Enables right-click menu for grouping/ungrouping
            contextMenuEnabled: true,

            // Group expands when clicking entire row (not just arrow)
            expandMode: "rowClick",

            // Customizes grouping-related UI text
            texts: {
                groupByThisColumn: "Group using this column",
                ungroup: "Remove grouping",
                ungroupAll: "Clear all grouping",
                groupContinuedMessage: "Continued...",
                groupContinuesMessage: "Continues..."
            }
        },


        // GROUP PANEL CONFIG

        groupPanel: {

            // Shows the group panel UI
            visible: true,

            // Allows dragging columns to group panel
            allowColumnDragging: true,

            // Placeholder text
            emptyPanelText: "Drag columns here to group"
        },


        // COLUMNS CONFIG

        columns: [

            // First level grouping
            {
                dataField: "department", groupIndex: 0,
                groupCellTemplate: function (container, options) {
                    container.text("Deptt → " + options.value);
                }
            },

            // Second level grouping
            { dataField: "role", groupIndex: 1 },

            // This column cannot be grouped
            { dataField: "name", allowGrouping: false },

            { dataField: "city" },

            { dataField: "salary", dataType: "number" }
        ],


        // EVENTS (GROUPING RELATED)


        onRowExpanding: function (e) {
            // Fires BEFORE a group row expands
            console.log("Before Expand:", e.key);

            // Example: prevent expanding HR group
            if (Array.isArray(e.key) && e.key[0] === "HR") {
                console.log("Blocked HR expansion");
                // e.cancel = true; // Uncomment to block
            }
        },

        onRowExpanded: function (e) {
            // Fires AFTER a group row expands
            console.log("Expanded:", e.key);
        },

        onRowCollapsing: function (e) {
            // Fires BEFORE a group row collapses
            console.log("Before Collapse:", e.key);
        },

        onRowCollapsed: function (e) {
            // Fires AFTER a group row collapses
            console.log("Collapsed:", e.key);
        },

        onOptionChanged: function (e) {
            // Fires when grouping changes dynamically
            if (e.fullName.includes("groupIndex")) {
                console.log("Grouping changed:", e);
            }
        }

    }).dxDataGrid("instance");

    // METHODS (GROUPING ACTIONS)

    $("#expandAll").click(function () {
        // Expands ALL groups
        grid.expandAll();
    });

    $("#collapseAll").click(function () {
        // Collapses ALL groups
        grid.collapseAll();
    });

    $("#expandFirst").click(function () {
        // Expands first group manually
        const firstKey = ["HR"];
        // Group key is array → [Department]

        grid.expandRow(firstKey);
    });

    $("#collapseFirst").click(function () {
        // Collapses first group manually
        const firstKey = ["HR"];

        grid.collapseRow(firstKey);
    });

});