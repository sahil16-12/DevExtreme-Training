
// Sample dataset
const data = [
    { id: 1, name: "Sahil", age: 25, city: "Mumbai", salary: 40000, active: true, role: "dev" },
    { id: 2, name: "Dharmik", age: 30, city: "Delhi", salary: 55000, active: true, role: "qa" },
    { id: 3, name: "Dakshil", age: 22, city: "Pune", salary: 30000, active: false, role: "dev" },
    { id: 4, name: "Manish", age: 35, city: "Ahmedabad", salary: 70000, active: true, role: "lead" },
    { id: 5, name: "Hemang", age: 28, city: "Surat", salary: 48000, active: false, role: "qa" },
    { id: 6, name: "Heer", age: 40, city: "Delhi", salary: 90000, active: true, role: "manager" },
    { id: 7, name: "Miracle", age: 27, city: "Mumbai", salary: 52000, active: true, role: "dev" }
];

// Helper to print results consistently
function log(title, result) {
    console.log(`\n=== ${title} ===`);
    console.table(result);
}


// 1) BASIC FILTERS(Binary conditions)


// age > 25
let r1 = DevExpress.data.query(data)
    .filter(["age", ">", 25])
    .toArray();
log("age > 25", r1);

// salary <= 50000
let r2 = DevExpress.data.query(data)
    .filter(["salary", "<=", 50000])
    .toArray();
log("salary <= 50000", r2);

// city == "Delhi"
let r3 = DevExpress.data.query(data)
    .filter(["city", "=", "Delhi"])
    .toArray();
log("city == Delhi", r3);



// 2) STRING OPERATORS


// name contains 'a'
let r4 = DevExpress.data.query(data)
    .filter(["name", "contains", "a"])
    .toArray();
log("name contains 'a'", r4);

// name starts with 'A'
let r5 = DevExpress.data.query(data)
    .filter(["name", "startswith", "A"])
    .toArray();
log("name startswith 'A'", r5);

// city ends with 'i'
let r6 = DevExpress.data.query(data)
    .filter(["city", "endswith", "i"])
    .toArray();
log("city endswith 'i'", r6);



// 3) BOOLEAN FILTER


// active users
let r7 = DevExpress.data.query(data)
    .filter(["active", "=", true])
    .toArray();
log("active == true", r7);



// 4) AND CONDITIONS


// age > 25 AND salary > 50000
let r8 = DevExpress.data.query(data)
    .filter([
        ["age", ">", 25],
        "and",
        ["salary", ">", 50000]
    ])
    .toArray();
log("age > 25 AND salary > 50000", r8);



// 5) OR CONDITIONS


// city = Mumbai OR city = Delhi
let r9 = DevExpress.data.query(data)
    .filter([
        ["city", "=", "Mumbai"],
        "or",
        ["city", "=", "Delhi"]
    ])
    .toArray();
log("city = Mumbai OR Delhi", r9);



// 6) COMPLEX NESTED CONDITIONS


// (age > 25 AND salary > 50000) OR role = 'manager'
let r10 = DevExpress.data.query(data)
    .filter([
        [
            ["age", ">", 25],
            "and",
            ["salary", ">", 50000]
        ],
        "or",
        ["role", "=", "manager"]
    ])
    .toArray();
log("Complex nested condition", r10);



// 7) FUNCTION - BASED FILTER(Custom logic)


// custom: age between 25–35 and active
let r11 = DevExpress.data.query(data)
    .filter(function (item) {
        return item.age >= 25 && item.age <= 35 && item.active;
    })
    .toArray();
log("Custom function filter", r11);



// 8) MULTI - STEP FILTER CHAINING


// filter twice (equivalent to AND)
let r12 = DevExpress.data.query(data)
    .filter(["age", ">", 25])
    .filter(["city", "=", "Delhi"])
    .toArray();
log("Chained filters (AND effect)", r12);



// 9) FILTER + SORT COMBINATION


let r13 = DevExpress.data.query(data)
    .filter(["age", ">", 25])
    .sortBy("salary", true) // descending
    .toArray();
log("Filter + Sort", r13);



// 10) FILTER + SELECT(Projection)


let r14 = DevExpress.data.query(data)
    .filter(["active", "=", true])
    .select(["name", "city"])
    .toArray();
log("Filter + Select", r14);



// 11) FILTER + GROUPING


let r15 = DevExpress.data.query(data)
    .filter(["age", ">", 25])
    .groupBy("city")
    .toArray();

console.log("\n=== Filter + GroupBy (age > 25) ===");
console.log(r15);



// 12) EDGE CASE: EMPTY RESULT


let r16 = DevExpress.data.query(data)
    .filter(["age", ">", 100])
    .toArray();
log("No results (age > 100)", r16);
