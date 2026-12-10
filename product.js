"use strict";
class Product {
    name;
    price;
    pId;
    inCart = false;
    isOrdered = false;
    constructor(name, price, pId) {
        this.name = name;
        this.price = price;
        this.pId = pId;
    }
    addToCart() {
        this.inCart = true;
    }
    buyProduct() {
        if (this.inCart) {
            return `product ${this.name} is ordered in ${this.price}`;
        }
        else {
            return `product ${this.name} is not in cart`;
        }
    }
}
var product1 = new Product("Laptop", 1500, 101);
console.log(product1.addToCart());
console.log(product1.buyProduct());
