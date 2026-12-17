
// 2) book ობიექტი
let book = {
    title: "Harry Potter",
    author: "J.K. Rowling",
    year: 1997
};

console.log(book.author);


// 3) book ობიექტის year-ის შეცვლა
book.year = 2020;

console.log(book);


// 4) user ობიექტი
let user = {
    name: "Luka",
    age: 16
};

user.email = "luka@gmail.com";

console.log(user);


// 5) calculator ობიექტი
let calculator = {
    num1: 10,
    num2: 20,

    add: function() {
        return this.num1 + this.num2;
    }
};

console.log(calculator.add());


// 6) person ობიექტი
let person = {
    firstName: "Luka",
    lastName: "Khvedelidze",

    sayHello: function() {
        console.log("გამარჯობა, მე ვარ " + this.firstName + " " + this.lastName);
    }
};

person.sayHello();


// 7) studentProfile ობიექტი
let studentProfile = {
    fullName: "Luka Khvedelidze",
    level: 18,
    skills: ["Python", "HTML", "CSS"],

    introduce: function() {
        return "მე ვარ " + this.fullName + ", ჩემი დონეა " + this.level + " და ჩემი პირველი უნარია " + this.skills[0];
    }
};

console.log(studentProfile.introduce());


// 8) techStore ობიექტი
let techStore = {
    phone: {
        brand: "Apple",
        price: 1200,
        inStock: true,

        applyDiscount: function(discount) {
            return this.price - (this.price * discount / 100);
        }
    },

    laptop: {
        brand: "Lenovo",
        price: 2000,
        inStock: true,

        specs: {
            ram: "16GB",
            storage: "512GB SSD",
            cpu: "Intel Core i5"
        },

        showSpecs: function() {
            console.log(this.specs.ram);
            console.log(this.specs.storage);
            console.log(this.specs.cpu);
        }
    },

    smartwatch: {
        brand: "Samsung",
        price: 500,
        inStock: true,

        checkBattery: function() {
            console.log("Battery: 85%");
        }
    }
};

// phone
console.log(techStore.phone.brand);
console.log(techStore.phone.price);
console.log(techStore.phone.inStock);
console.log(techStore.phone.applyDiscount(10));

// laptop
console.log(techStore.laptop.brand);
console.log(techStore.laptop.price);
console.log(techStore.laptop.inStock);
techStore.laptop.showSpecs();

// smartwatch
console.log(techStore.smartwatch.brand);
console.log(techStore.smartwatch.price);
console.log(techStore.smartwatch.inStock);
techStore.smartwatch.checkBattery();


// 9) tripPlan ობიექტი
let tripPlan = {
    transport: {
        train: {
            departure: "Tbilisi",
            arrival: "Batumi",
            duration: "5 hours"
        },

        flight: {
            departure: "Tbilisi",
            arrival: "Paris",
            duration: "4 hours"
        },

        getRouteInfo: function() {
            console.log("Train: " + this.train.departure + " - " + this.train.arrival);
            console.log("Train duration: " + this.train.duration);

            console.log("Flight: " + this.flight.departure + " - " + this.flight.arrival);
            console.log("Flight duration: " + this.flight.duration);
        }
    },

    accommodation: {
        city: "Batumi",
        nights: 5,
        pricePerNight: 100,

        totalCost: function() {
            return this.nights * this.pricePerNight;
        }
    }
};

// train
console.log(tripPlan.transport.train.departure);
console.log(tripPlan.transport.train.arrival);
console.log(tripPlan.transport.train.duration);

// flight
console.log(tripPlan.transport.flight.departure);
console.log(tripPlan.transport.flight.arrival);
console.log(tripPlan.transport.flight.duration);

// transport method
tripPlan.transport.getRouteInfo();

// accommodation
console.log(tripPlan.accommodation.city);
console.log(tripPlan.accommodation.nights);
console.log(tripPlan.accommodation.pricePerNight);

// total cost
console.log(tripPlan.accommodation.totalCost());
