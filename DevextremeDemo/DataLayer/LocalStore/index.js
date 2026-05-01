$(function () {


    // LOCAL STORE(PERSISTENT STORAGE)

    const store = new DevExpress.data.LocalStore({

        name: "myLocalUsers", // stored in browser localStorage

        key: "id", // unique key

        immediate: true, // save instantly

        /******** EVENTS ********/

        onLoading: function () {
            console.log("Loading from localStorage...");
        },

        onLoaded: function (result) {
            console.log("Loaded data:", result);
        },

        onInserting: function (values) {
            console.log("Before insert:", values);
        },

        onInserted: function (values, key) {
            console.log("Inserted:", values);
        },

        onUpdating: function (key, values) {
            console.log("Updating:", key, values);
        },

        onUpdated: function (key, values) {
            console.log("Updated:", key);
        },

        onRemoving: function (key) {
            console.log("Removing:", key);
        },

        onRemoved: function (key) {
            console.log("Removed:", key);
        },

        onModified: function () {
            console.log("Store modified");
        },

        onPush: function (changes) {
            console.log("Push called:", changes);
        }

    });


    // DATASOURCE USING LOCALSTORE

    const dataSource = new DevExpress.data.DataSource({

        store: store,

        paginate: true,
        pageSize: 3,

        reshapeOnPush: true,

        onChanged: function () {
            console.log("DataSource changed");
        }

    });


    // BIND TO dxList(simple UI)

    $("#list").dxList({
        dataSource: dataSource,
        displayExpr: "name",
        height: 300
    });


    // ADD DATA

    $("#addBtn").click(function () {

        const name = $("#nameInput").val();

        if (!name) return;

        store.insert({
            id: Date.now(), // simple unique id
            name: name
        }).done(() => {
            dataSource.load(); // refresh UI
        });

    });


    // RELOAD DATA

    $("#reloadBtn").click(function () {
        dataSource.reload();
    });


    // INITIAL LOAD

    dataSource.load();

});