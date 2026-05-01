$(function () {


    // LOCAL ARRAY DATA


    // Simple local array (in-memory data)
    // Used directly as dataSource
    const localData = [
        { id: 1, name: "Sahil", age: 28 },
        { id: 2, name: "Dharmik", age: 32 },
        { id: 3, name: "Dakshil", age: 24 }
    ];

    $("#gridLocal").dxDataGrid({

        // Binds grid to local array
        dataSource: localData,

        // Specifies unique key field
        keyExpr: "id",

        // Defines visible columns
        columns: [
            { dataField: "id", caption: "ID" },
            { dataField: "name", caption: "Name" },
            { dataField: "age", caption: "Age" }
        ],

        // Enables borders for better UI
        showBorders: true,

        // Enables paging
        paging: {
            pageSize: 2 // number of rows per page
        },

        // Event triggered when grid is initialized
        onInitialized: function (e) {
            console.log("Local Grid Initialized");
        },

        // Event triggered after content is ready/rendered
        onContentReady: function (e) {
            console.log("Local Grid Content Ready");
        }
    });




    // REMOTE DATA(AJAX)


    // CustomStore allows loading data from remote API
    const remoteStore = new DevExpress.data.CustomStore({

        // Unique key for records
        key: "id",

        // Load function executed when grid needs data
        load: function () {

            // Returns a promise (required by DevExtreme)
            return $.ajax({
                // JSONPlaceholder API
                url: "https://jsonplaceholder.typicode.com/users",

                // Expected data type
                dataType: "json"
            });
        }
    });

    const gridInstance = $("#gridRemote").dxDataGrid({

        // Binds grid to remote data store
        dataSource: remoteStore,

        // Column definitions
        columns: [
            { dataField: "id", caption: "ID", width: 70 },
            { dataField: "name", caption: "Name" },
            { dataField: "email", caption: "Email" },
            { dataField: "phone", caption: "Phone" }
        ],

        // UI improvements
        showBorders: true,

        // Event triggered when data loading starts
        onLoadingChanged: function (isLoading) {
            console.log("Loading:", isLoading);
        },

        // Event triggered when row is clicked
        onRowClick: function (e) {
            console.log("Row clicked:", e.data);
        }

    }).dxDataGrid("instance"); // Get grid instance


});