$(function () {


    // COMMON DATA(Simulating large dataset)

    // Generate large dataset 
    function generateData(count) {
        const data = [];
        for (let i = 1; i <= count; i++) {
            data.push({
                id: i,
                name: "User " + i,
                age: 20 + (i % 50)
            });
        }
        return data;
    }

    const largeData = generateData(1000);



    // 4.2.1 RECORD PAGING(STANDARD)

    let pendingDirection = null;
    const pagingGrid = $("#gridPaging").dxDataGrid({

        // Binds full dataset (paging will slice it)
        dataSource: largeData,

        // Unique key field (important for paging stability)
        keyExpr: "id",

        // Defines columns
        columns: ["id", "name", "age"],

        showBorders: true,
        //allowColumnReordering: true,

        paging: {
            enabled: true,          // Enables record paging
            pageSize: 10,           // Number of records per page
            pageIndex: 0            // Current page (0-based)
        },

        pager: {
            visible: true,          // Shows pager UI
            showPageSizeSelector: true,  // Allows user to change page size
            allowedPageSizes: [5, 10, 20, 50], // Options for page size
            showInfo: true,         // Shows "Page X of Y"
            showNavigationButtons: true // Next/Prev buttons
        },
        keyboardNavigation: {
            enabled: true
        },

        focusedRowEnabled: true,

        // Fires when any option changes (paging, sorting, etc.)
        onOptionChanged: function (e) {
            if (e.fullName === "paging.pageIndex") {
                console.log("Paging Grid Page Changed:", e.value);
            }

            if (e.fullName === "paging.pageSize") {
                console.log("Paging Grid Page Size Changed:", e.value);

                // Reset to first page when page size changes
                e.component.pageIndex(0);
            }
        },

        onKeyDown: function (e) {

            const grid = e.component;

            // Get visible rows of current page
            const visibleRows = grid.getVisibleRows();

            // Get currently focused row index (within page)
            const rowIndex = grid.option("focusedRowIndex");

            const pageIndex = grid.pageIndex();
            const totalPages = Math.ceil(grid.totalCount() / grid.pageSize());


            // DOWN ARROW → NEXT PAGE
            if (e.event.key === "ArrowDown") {
                if (rowIndex === visibleRows.length - 1) {
                    if (pageIndex < totalPages - 1) {
                        e.event.preventDefault();

                        pendingDirection = "d";
                        grid.pageIndex(pageIndex + 1);
                    }
                }
            }

            // DOWN ARROW → PREVIOUS PAGE
            if (e.event.key === "ArrowUp") {
                if (rowIndex === 0) {
                    if (pageIndex > 0) {
                        e.event.preventDefault();

                        pendingDirection = "u";
                        grid.pageIndex(pageIndex - 1);
                    }
                }
            }
        },

        // Fires after each render (page change triggers it)
        onContentReady: function (e) {
            if (!pendingDirection) return;

            const grid = e.component;
            const rows = grid.getVisibleRows();

            if (!rows.length) return;

            if (pendingDirection === "d") {
                grid.option("focusedRowIndex", 0);
            }

            if (pendingDirection === "u") {
                grid.option("focusedRowIndex", rows.length - 1);
            }

            pendingDirection = null;

            grid.focus();
        }

    }).dxDataGrid("instance");



    // 4.2.2 VIRTUAL SCROLLING

    const virtualGrid = $("#gridVirtual").dxDataGrid({

        dataSource: largeData,

        keyExpr: "id",

        columns: ["id", "name", "age"],

        showBorders: true,

        height: 300, // Required for scrolling to work properly

        scrolling: {
            mode: "virtual",           // Enables virtual scrolling
            rowRenderingMode: "virtual", // Renders only visible rows
            preloadEnabled: true,      // Preloads adjacent rows
            //useNative: true            // Uses browser scrolling
        },

        paging: {
            pageSize: 50 // Internal chunk size (not visible)
        },
        focusedRowEnabled: true,


        // Detect scroll behavior
        onContentReady: function (e) {
            console.log("Virtual Grid Rendered");

            // Access scrollable instance
            const scrollable = e.component.getScrollable();

            // Attach scroll event (fires frequently)
            scrollable.on("scroll", function () {
                console.log("Virtual scrolling...");
            });
        }

    }).dxDataGrid("instance");



    // 4.2.3 INFINITE SCROLLING

    const infiniteGrid = $("#gridInfinite").dxDataGrid({

        dataSource: largeData,

        keyExpr: "id",

        columns: ["id", "name", "age"],

        showBorders: true,

        height: 300,

        paging: {
            pageSize: 20 // Defines chunk size to load each time
        },

        scrolling: {
            mode: "infinite",   // Enables infinite scrolling
            useNative: true
        },

        pager: {
            visible: false // IMPORTANT: Hide pager in infinite mode
        },

        // Detect loading of new chunks
        onContentReady: function () {
            console.log("Infinite Grid Updated");
        },

        // Track option changes
        onOptionChanged: function (e) {
            if (e.fullName === "paging.pageIndex") {
                console.log("Infinite Grid Loaded Next Chunk:", e.value);
            }
        }

    }).dxDataGrid("instance");



    // METHODS DEMO

    window.reloadAll = function () {

        // Reload all grids (useful in remote scenarios)
        pagingGrid.getDataSource().reload();
        virtualGrid.getDataSource().reload();
        infiniteGrid.getDataSource().reload();

        // Scroll virtual grid to top
        virtualGrid.getScrollable().scrollTo({ top: 0 });

        // Infinite grid edge case:
        // Reload resets accumulated data
        infiniteGrid.getDataSource().reload();

        console.log("All grids reloaded");
    };

});