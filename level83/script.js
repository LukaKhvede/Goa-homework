let userProfile = {
    username: "Luka",
    email: "luka@gmail.com",
    isVerified: true,
    hobbies: ["Programming", "Gym", "Gaming"]
};

console.log(userProfile.username);
console.log(userProfile.email);
console.log(userProfile.isVerified);
console.log(userProfile.hobbies);

userProfile.hobbies.push("Reading");

console.log(userProfile.hobbies);

//4
let book = {
    title: "Harry Potter",
    author: "J.K. Rowling",
    pages: 350
};

console.log(book.title);
console.log(book.author);
console.log(book.pages);

book.isRead = false;
book.isRead = true;

delete book.pages;

console.log(book);
//5
let phone = {
    brand: "Apple",
    model: "iPhone 15",
    storageGB: 128
};

phone.model = "iPhone 17";
phone.storageGB = 256;

phone.color = "Black";

delete phone.brand;

console.log(phone);
//6
let movie = {
    name: "Interstellar",
    releaseYear: 2014,
    rating: 8.7,
    genres: ["Sci-Fi", "Drama"]
};

console.log(movie.name);
console.log(movie.rating);

movie.director = "Christopher Nolan";

movie.rating = 9.0;

delete movie.releaseYear;

console.log(movie);
//7
let bankAccount = {
    owner: "Luka",
    balance: 1000,
    currency: "GEL"
};

console.log(bankAccount.owner);
console.log(bankAccount.balance);
console.log(bankAccount.currency);

bankAccount.balance += 500;

bankAccount.isActive = true;

delete bankAccount.currency;

console.log(bankAccount);