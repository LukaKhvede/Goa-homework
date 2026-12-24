
// 2
const rectangle = {
    width: 10,
    height: 5,
    getArea: function() {
        return this.width * this.height;
    }
};

console.log(rectangle.getArea());


// 3
const movies = [
    { title: "Inception", rating: 9 },
    { title: "Avatar", rating: 7.5 },
    { title: "Joker", rating: 8.2 },
    { title: "Tenet", rating: 6.9 }
];

movies.sort(function(a, b) {
    return b.rating - a.rating;
});

console.log(movies);


// 4
const phones = [
    { model: "iPhone 15", price: 1200 },
    { model: "Samsung Galaxy S24", price: 950 },
    { model: "Xiaomi Redmi 13", price: 250 },
    { model: "Pixel 8", price: 800 }
];

const cheapest = phones.reduce(function(a, b) {
    if (a.price < b.price) {
        return a;
    } else {
        return b;
    }
});

console.log(cheapest.model);


// 5
const books = [
    { title: "Harry Potter", pages: 500 },
    { title: "The Little Prince", pages: 120 },
    { title: "Lord of the Rings", pages: 700 },
    { title: "Animal Farm", pages: 250 }
];

const result = books.filter(function(book) {
    return book.pages > 300;
});

console.log(result);


// 6
const phones2 = [
    { model: "iPhone 15", price: 1200 },
    { model: "Samsung Galaxy S24", price: 950 },
    { model: "Xiaomi Redmi 13", price: 250 },
    { model: "Pixel 8", price: 800 }
];

phones2.sort(function(a, b) {
    return a.price - b.price;
});

const total = phones2.reduce(function(sum, phone) {
    return sum + phone.price;
}, 0);

console.log(phones2);
console.log(total);


// 7
const books2 = [
    { author: "J.K. Rowling", title: "Harry Potter", pages: 500, year: 1997 },
    { author: "George Orwell", title: "Animal Farm", pages: 120, year: 1945 },
    { author: "Antoine de Saint-Exupery", title: "The Little Prince", pages: 150, year: 1943 },
    { author: "J.R.R. Tolkien", title: "Lord of the Rings", pages: 700, year: 1954 },
    { author: "Mark Twain", title: "Adventures of Tom Sawyer", pages: 250, year: 1876 }
];

books2.forEach(function(book) {
    console.log(book.title);
});

const shortBooks = books2.filter(function(book) {
    return book.pages <= 200;
}).map(function(book) {
    return book.title;
});

console.log(shortBooks);

books2.sort(function(a, b) {
    return a.year - b.year;
});

console.log(books2);

const aBooks = books2.filter(function(book) {
    return book.title.startsWith("A");
});

console.log(aBooks);


// 8
let products = [
    { name: "Mouse", price: 15 },
    { name: "Keyboard", price: 45 },
    { name: "USB Cable", price: 7 },
    { name: "Headphones", price: 29.9 },
    { name: "Webcam", price: 52 }
];

const grouped = products.reduce(function(acc, product) {
    if (product.price > 20) {
        acc.expensive.push(product);
    } else {
        acc.cheap.push(product);
    }

    return acc;
}, {
    expensive: [],
    cheap: []
});

console.log(grouped);