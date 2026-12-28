
const cart = {
    items: [],
    currency: "GEL",

    addItem(name, price, qty = 1) {
        let found = this.items.find(item => item.name === name);

        if (found) {
            found.qty += qty;
        } else {
            this.items.push({
                name: name,
                price: price,
                qty: qty
            });
        }
    },

    removeItem(name) {
        this.items = this.items.filter(item => item.name !== name);
    },

    applyDiscount(percent) {
        if (percent < 0 || percent > 100) {
            console.log("Invalid discount");
            return;
        }

        this.items.forEach(item => {
            item.price = item.price - (item.price * percent / 100);
        });
    }
};

cart.addItem("Phone", 1000, 2);
cart.addItem("Laptop", 3000);
cart.addItem("Phone", 1000, 1);

cart.removeItem("Laptop");
cart.applyDiscount(10);

console.log(cart);



const classroom = {
    subject: "JavaScript",

    students: ["Nino", "Luka", "Mariam"],

    printRoster() {
        this.students.forEach(student => {
            console.log(this.subject + ": " + student);
        });
    }
};

classroom.printRoster();



function createBankAccount(owner, initialBalance) {
    let balance = initialBalance;

    return {
        owner: owner,

        deposit(amount) {
            if (amount <= 0) {
                console.log("Invalid amount");
                return;
            }

            balance += amount;
        },

        withdraw(amount) {
            if (amount <= 0 || amount > balance) {
                console.log("Invalid withdrawal");
                return;
            }

            balance -= amount;
        }
    };
}

const account = createBankAccount("Luka", 1000);

account.deposit(500);
account.withdraw(200);

console.log(account.owner);



const rectangle = {
    _width: 10,
    _height: 5,

    get area() {
        return this._width * this._height;
    },

    get perimeter() {
        return 2 * (this._width + this._height);
    }
};

console.log(rectangle.area);
console.log(rectangle.perimeter);
