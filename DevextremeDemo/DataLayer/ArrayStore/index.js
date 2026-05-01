$(function () {

    // Utility: Log function
    function log(msg) {
        $("#logs").append("<div>" + msg + "</div>");
    }

    // Initial Data
    let initialData = [
        { id: 1, name: "Sahil", age: 25 },
        { id: 2, name: "Dharmik", age: 30 }
    ];

    // ARRAY STORE CONFIGURATION
    const store = new DevExpress.data.ArrayStore({

        // data → actual array used by store
        data: initialData,

        // key → unique identifier for each record
        key: "id",

        // errorHandler → called when any error occurs
        errorHandler: function (error) {
            log("Error: " + error.message);
        },

        // EVENTS

        // Before insert
        onInserting: function (values) {
            log("onInserting: " + JSON.stringify(values));
        },

        // After insert
        onInserted: function (values, key) {
            log("onInserted: " + JSON.stringify(values));
        },

        // Before update
        onUpdating: function (key, values) {
            log("onUpdating: ID=" + key);
        },

        // After update
        onUpdated: function (key, values) {
            log("onUpdated: ID=" + key);
        },

        // Before delete
        onRemoving: function (key) {
            log("onRemoving: ID=" + key);
        },

        // After delete
        onRemoved: function (key) {
            log("onRemoved: ID=" + key);
        },

        // Before any change (insert/update/delete)
        onModifying: function () {
            log("onModifying triggered");
        },

        // After any change
        onModified: function () {
            log("onModified triggered");
        },

        // Before loading data
        onLoading: function (loadOptions) {
            log("onLoading triggered");
        },

        // After loading data
        onLoaded: function (result) {
            log("onLoaded triggered");
        },

        // Push event (used when external changes applied)
        onPush: function (changes) {
            log("onPush triggered");
        }
    });

    // HELPER: DISPLAY DATA
    function refreshData() {
        store.load().done(function (data) {
            $("#dataContainer").html("<pre>" + JSON.stringify(data, null, 2) + "</pre>");
        });
    }

    refreshData();

    // BUTTON EVENTS

    // INSERT
    $("#addBtn").click(function () {
        let obj = {
            id: Number($("#id").val()),
            name: $("#name").val(),
            age: Number($("#age").val())
        };

        store.push([obj])

        // store.insert(obj)
        //     .done(function () {
        //         log("Insert success");
        //         refreshData();
        //     })
        //     .fail(function (e) {
        //         log("Insert failed");
        //     });
    });

    // UPDATE
    $("#updateBtn").click(function () {
        let id = Number($("#id").val());

        let values = {
            name: $("#name").val(),
            age: Number($("#age").val())
        };

        store.update(id, values)
            .done(function () {
                log("Update success");
                refreshData();
            })
            .fail(function () {
                log("Update failed");
            });
    });

    // DELETE
    $("#deleteBtn").click(function () {
        let id = Number($("#id").val());

        store.remove(id)
            .done(function () {
                log("Delete success");
                refreshData();
            })
            .fail(function () {
                log("Delete failed");
            });
    });

    // LOAD
    $("#loadBtn").click(function () {
        store.load().done(function (data) {
            log("Manual Load: " + JSON.stringify(data));
        });
    });

    // CLEAR
    $("#clearBtn").click(function () {
        store.clear(); // clears all data
        log("Store cleared");
        refreshData();
    });

    // EXTRA METHODS DEMO

    // byKey → get specific item
    store.byKey(1)
        .done(function (data) {
            log("byKey(1): " + JSON.stringify(data));
        });

    // totalCount → count records
    store.totalCount()
        .done(function (count) {
            log("Total Count: " + count);
        });

});