$(function () {

    // Sample Data
    const employees = [
        { id: 1, name: "Sahil", age: 25, city: "Surat", salary: 30000 },
        { id: 2, name: "Dharmik", age: 30, city: "Mumbai", salary: 50000 },
        { id: 3, name: "Dakshil", age: 28, city: "Delhi", salary: 45000 },
        { id: 4, name: "Manish", age: 22, city: "Surat", salary: 25000 },
        { id: 5, name: "Hemang", age: 35, city: "Pune", salary: 60000 }
    ];

    const grid = $("#gridContainer").dxDataGrid({

        dataSource: employees,
        keyExpr: "id",

        showBorders: true,
        filterRow: { visible: true },
        searchPanel: { visible: true },
        paging: { pageSize: 2 },

        columns: [
            { dataField: "name", name: "name" },
            { dataField: "age", dataType: "number", name: "age" },
            { dataField: "city", name: "city" },
            { dataField: "salary", dataType: "number", name: "salary", visible: false }
        ],

        /*
            Appearance realted properties
        */
        showColumnLines: true,
        //showBorders: false,
        showRowLines: true,
        //rowAlternationEnabled: true,
        hoverStateEnabled: true,
        //wordWrapEnabled: true,
        columnAutoWidth: true,
        allowColumnResizing: true,


        // STATE STORING CONFIGURATION

        stateStoring: {

            // Enables state persistence
            enabled: true,

            // Type of storage:
            // "localStorage" | "sessionStorage" | "custom"
            type: "localStorage",

            // Unique key to identify stored state
            storageKey: "demoGridState",

            // Delay (ms) before saving state after any change
            savingTimeout: 1000,

            // // Custom method to SAVE state
            // customSave: function (state) {
            //     console.log("Saving state:", state);

            //     // Simulate backend save (here using localStorage)
            //     localStorage.setItem("demoGridState", JSON.stringify(state));
            // },

            // // Custom method to LOAD state
            // customLoad: function () {
            //     console.log("Loading state...");

            //     const state = localStorage.getItem("demoGridState");

            //     return state ? JSON.parse(state) : null;
            // }
        }

    }).dxDataGrid("instance");


    // METHODS DEMO

    // GET CURRENT STATE
    $("#getState").click(function () {

        // Gets full grid state object
        const state = grid.state();

        console.log("Current State:", state);
        alert("Check console for state JSON");
    });


    // SET STATE MANUALLY
    $("#setState").click(function () {

        // Setting custom state:
        // Example → Hide "salary" column
        grid.columnOption("salary", "visible", true);
    });


    // RESET STATE
    $("#resetState").click(function () {

        // Passing null clears stored state completely
        grid.state(null);

        alert("State reset. Reload page.");
    });

});