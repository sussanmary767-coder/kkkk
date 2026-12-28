console.log("Welcome to Lakeside Bakery!");

let itemName = "Croissant";
let price = 4;
let quantity = 3;

function getTotal(price, quantity) {

    let total = price * quantity;

    if (total > 10) {
        total = total - (total * 0.10);
    }

    return total;
}

let result = getTotal(price, quantity);

console.log(quantity + " x " + itemName + " = $" + result.toFixed(2));