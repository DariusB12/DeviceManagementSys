db = connect('mongodb://localhost/deviceManagementDB');

//delete all the data before inserting dummy data
db.users.deleteMany({})
db.devices.deleteMany({})

//inserting 4 users
const usersResult = db.users.insertMany([
    {
        Name: "Alin Sandu",
        Role: "Admin",
        Location: "Bucharest"
    },
    {
        Name: "Selena Gomez",
        Role: "User",
        Location: "Cluj"
    },
    {
        Name: "Darius Bordeanu",
        Role: "User",
        Location: "Cluj"
    },
    {
        Name: "Nicusor Dan",
        Role: "User",
        Location: "Baia Mare"
    }
]);
//get the ids of the first 3 users to assign devices
const alinId = usersResult.insertedIds[0];
const selenaId = usersResult.insertedIds[1];
const dariusId = usersResult.insertedIds[2];

//insert 6 devices
//4 devices will have users assigned
//a user will have 2 devices assigned (selenaId)
db.devices.insertMany([
    {
        Name: "iPhone 15 Pro",
        Manufacturer: "Apple",
        Type: "phone",
        OS: "iOS",
        OSVersion: "17",
        Processor: "A17 Pro",
        RamAmount: "8GB",
        Description: "Corporate phone",
        StorageRoom: "Bucharest Warehouse",
        CurrentLocation: "Bucharest",
        UserId: alinId
    },
    {
        Name: "MacBook M3 Pro",
        Manufacturer: "Apple",
        Type: "laptop",
        OS: "macOS",
        OSVersion: "Sonoma",
        Processor: "M3 Pro",
        RamAmount: "18GB",
        Description: "Development machine",
        StorageRoom: "Bucharest Warehouse",
        CurrentLocation: "Cluj",
        UserId: selenaId
    },
    {
        Name: "Google Pixel 8 Pro",
        Manufacturer: "Google",
        Type: "phone",
        OS: "Android",
        OSVersion: "14",
        Processor: "Tensor G3",
        RamAmount: "12GB",
        Description: "QA Testing device for Android latest features.",
        StorageRoom: "Cluj Warehouse",
        CurrentLocation: "Cluj",
        UserId: selenaId
    },
    {
        Name: "iPad Pro 12.9",
        Manufacturer: "Apple",
        Type: "tablet",
        OS: "iPadOS",
        OSVersion: "17.2",
        Processor: "M2",
        RamAmount: "16GB",
        Description: "Design and sketching tablet for UI/UX team.",
        StorageRoom: "Timisoara Warehouse",
        CurrentLocation: "Cluj",
        UserId: dariusId
    },
    {
        Name: "Microsoft Surface Pro 9",
        Manufacturer: "Microsoft",
        Type: "tablet",
        OS: "Windows",
        OSVersion: "11",
        Processor: "Intel i7-1255U",
        RamAmount: "16GB",
        Description: "Portable workstation for management meetings.",
        StorageRoom: "Bucharest Warehouse",
        CurrentLocation: "Bucharest Warehouse",
        UserId: null
    },
    {
        Name: "Samsung Galaxy S24 Ultra",
        Manufacturer: "Samsung",
        Type: "phone",
        OS: "Android",
        OSVersion: "14",
        Processor: "Snapdragon 8 Gen 3",
        RamAmount: "12GB",
        Description: "High-performance smartphone for field operations.",
        StorageRoom: "Cluj Warehouse",
        CurrentLocation: "Cluj Warehouse",
        UserId: null
    }

])
