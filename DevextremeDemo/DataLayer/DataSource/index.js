$(function () {


    // SAMPLE DATA

    const rawData = [
        { id: 1, name: "Sahil", age: 25, city: "Vadodara" },
        { id: 2, name: "Dharmik", age: 30, city: "Delhi" },
        { id: 3, name: "Manish", age: 22, city: "Pune" },
        { id: 4, name: "Hemang", age: 35, city: "Ahmedabad" },
        { id: 5, name: "Dakshil", age: 28, city: "Surat" }
    ];


    // DATASOURCE CONFIGURATION

    const dataSource = new DevExpress.data.DataSource({

        // STORE: underlying data source
        store: new DevExpress.data.ArrayStore({
            data: rawData,
            key: "id" // unique identifier
        }),

        // PAGINATION
        paginate: true,          // enables paging
        pageSize: 2,             // items per page

        // FILTERING
        filter: null,            // initial filter

        // SORTING
        sort: null,              // initial sorting

        // SEARCHING
        searchExpr: ["name", "city"],  // fields to search
        searchOperation: "contains",  // search condition
        searchValue: "",              // search value

        // SELECT specific fields
        select: ["id", "name", "age", "city"],

        // REQUIRE TOTAL COUNT
        requireTotalCount: true, // needed for pagination info

        // POST PROCESS (modify data after load)
        postProcess: function (data) {
            console.log("Post processed data");
            return data;
        },

        // MAP (transform each item)
        map: function (item) {
            item.display = `${item.name} (${item.age})`;
            return item;
        },

        // EVENTS
        onChanged: function (e) {
            console.log("Data changed", e);
            renderList();
        },

        onLoadingChanged: function (isLoading) {
            console.log("Loading:", isLoading);
        },

        onLoadError: function (error) {
            console.error("Load Error:", error);
        },

        // PUSH SETTINGS
        reshapeOnPush: true, // reapply filtering/sorting on push
        pushAggregationTimeout: 1000 // batch push updates

    });


    // RENDER FUNCTION

    function renderList() {
        const items = dataSource.items(); // current page data

        let html = "<ul>";
        items.forEach(item => {
            html += `<li>${item.display} - ${item.city}</li>`;
        });
        html += "</ul>";

        $("#list").html(html);
    }


    // BUTTON ACTIONS(METHODS DEMO)


    // LOAD DATA
    $("#loadBtn").click(function () {
        dataSource.load(); // triggers loading
    });

    // FILTER METHOD
    $("#filterBtn").click(function () {
        dataSource.filter(["age", ">", 25]); // set filter
        dataSource.load(); // apply filter
    });

    // SORT METHOD
    $("#sortBtn").click(function () {
        dataSource.sort({ selector: "name", desc: false });
        dataSource.load();
    });

    // PAGINATION METHOD
    $("#pageNextBtn").click(function () {
        let currentPage = dataSource.pageIndex();
        dataSource.pageIndex(currentPage + 1);
        dataSource.load();
    });

    // RELOAD METHOD
    $("#reloadBtn").click(function () {
        dataSource.pageIndex(0);
        dataSource.reload(); // clears and reloads
    });


    // ADVANCED METHODS DEMO


    // Check loading state
    console.log("Is Loading:", dataSource.isLoading());

    // Check if loaded
    console.log("Is Loaded:", dataSource.isLoaded());

    // Get total count (after load)
    dataSource.load().done(function () {
        console.log("Total Count:", dataSource.totalCount());
    });

    // EVENT SUBSCRIPTION USING on()
    dataSource.on("changed", function () {
        console.log("Changed event via on()");
    });

    // EVENT UNSUBSCRIBE EXAMPLE
    const handler = function () {
        console.log("Temporary event");
    };
    dataSource.on("changed", handler);
    dataSource.off("changed", handler);


    // PUSH DEMO(REAL - TIME UPDATE)

    setTimeout(() => {
        console.log("Simulating PUSH update");

        dataSource.store().push([
            {
                type: "insert", // insert/update/remove
                data: { id: 6, name: "Heer", age: 29, city: "Surat" }
            }
        ]);

    }, 3000);

});