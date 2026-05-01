$(function () {


    // In-memory data (simulating backend DB)
    let data = [
        { id: 1, name: "Sahil", age: 25 },
        { id: 2, name: "Dharmik", age: 30 }
    ];

    let idCounter = 3;

    // Create CustomStore
    const store = new DevExpress.data.CustomStore({

        key: "id", // Primary key field

        cacheRawData: false, // Disable caching to always fetch fresh data

        loadMode: "raw", // Data is returned as-is (no processing by store)

        useDefaultSearch: true, // Combines search + filter automatically

        // LOAD: Fetch data (like GET API)
        load: function (loadOptions) {
            console.log("LOAD called", loadOptions);

            return new Promise((resolve) => {
                resolve(data); // return full dataset
            });
        },

        // BYKEY: Get single item
        byKey: function (key) {
            console.log("BYKEY called", key);

            return new Promise((resolve, reject) => {
                const item = data.find(x => x.id === key);
                item ? resolve(item) : reject("Not found");
            });
        },

        // INSERT: Add new item
        insert: function (values) {
            console.log("INSERT called", values);

            return new Promise((resolve) => {
                values.id = idCounter++;
                data.push(values);
                resolve(values);
            });
        },

        // UPDATE: Modify item
        update: function (key, values) {
            console.log("UPDATE called", key, values);

            return new Promise((resolve) => {
                let item = data.find(x => x.id === key);
                Object.assign(item, values);
                resolve(item);
            });
        },

        // REMOVE: Delete item
        remove: function (key) {
            console.log("REMOVE called", key);

            return new Promise((resolve) => {
                data = data.filter(x => x.id !== key);
                resolve(key);
            });
        },

        // TOTAL COUNT (for paging scenarios)
        totalCount: function () {
            return new Promise((resolve) => {
                resolve(data.length);
            });
        },

        // Global error handler
        errorHandler: function (error) {
            console.error("STORE ERROR:", error);
        }
    });


    // ---------------- EVENTS ----------------

    // Events are triggered before/after operations 
    store.on("loading", () => console.log("EVENT: loading"));
    store.on("loaded", () => console.log("EVENT: loaded"));

    store.on("inserting", () => console.log("EVENT: inserting"));
    store.on("inserted", () => console.log("EVENT: inserted"));

    store.on("updating", () => console.log("EVENT: updating"));
    store.on("updated", () => console.log("EVENT: updated"));

    store.on("removing", () => console.log("EVENT: removing"));
    store.on("removed", () => console.log("EVENT: removed"));

    store.on("modifying", () => console.log("EVENT: modifying"));
    store.on("modified", () => console.log("EVENT: modified"));

    store.on("push", () => console.log("EVENT: push"));


    // ---------------- DATASOURCE ----------------

    const dataSource = new DevExpress.data.DataSource({
        store: store,
        reshapeOnPush: true
    });


    // ---------------- GRID ----------------

    $("#grid").dxDataGrid({
        dataSource: dataSource,
        keyExpr: "id",
        columns: ["id", "name", "age"],
        showBorders: true
    });


    // ---------------- METHODS DEMO ----------------

    // LOAD method
    store.load().then(data => console.log("Manual load:", data));

    // Button actions

    // INSERT
    $("#add").click(() => {
        store.insert({ name: "New User", age: 20 })
            .then((insertedItem) => {
                store.push([
                    {
                        type: "insert",
                        data: insertedItem
                    }
                ]);
            });
    });

    // UPDATE
    $("#update").click(() => {
        store.update(1, { name: "Updated User" })
            .then(() => {
                store.push([
                    {
                        type: "update",
                        key: 1,
                        data: { name: "Updated User" }
                    }
                ]);
            });
    });

    // REMOVE
    $("#delete").click(() => {
        store.remove(2)
            .then(() => {
                store.push([
                    {
                        type: "remove",
                        key: 2
                    }
                ]);
            });
    });

    // BYKEY
    $("#byKey").click(() => {
        store.byKey(1).then(res => console.log("BYKEY result:", res));
    });

    // PUSH (real-time update simulation)
    $("#push").click(() => {
        store.push([
            {
                type: "update", // change type
                key: 1,
                data: { name: "Pushed Update" }
            }
        ]);
    });


    // ---------------- ON / OFF DEMO ----------------

    // attach handler
    function customHandler() {
        console.log("Custom loading handler");
    }

    store.on("loading", customHandler);

    // detach handler after 5 seconds
    setTimeout(() => {
        store.off("loading", customHandler);
        console.log("Custom handler removed using off()");
    }, 5000);


    // ---------------- OTHER METHODS ----------------

    // key()
    console.log("Key field:", store.key());

    // keyOf()
    console.log("Key of object:", store.keyOf({ id: 10 }));

    // clear cache (works only if cacheRawData = true)
    store.clearRawDataCache();
});
