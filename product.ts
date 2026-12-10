class Product {
  name: string;
  price: number;
  pId: number;
  inCart = false;
  isOrdered = false;
  constructor(name: string, price: number, pId: number) {
    this.name = name;
    this.price = price;
    this.pId = pId;
  }

  addToCart(): void {
    this.inCart = true;
  }

  buyProduct(): string {
    if (this.inCart) {
      return `product ${this.name} is ordered in ${this.price}`;
    } else {
      return `product ${this.name} is not in cart`;
    }
  }
}

var product1 = new Product("Laptop", 1500, 101);

console.log(product1.addToCart());
console.log(product1.buyProduct());

 
