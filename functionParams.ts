// function totalPrice (item:number) {
//     var price = 100;
//     console.log(price*item);
// }

// totalPrice(40);

// totalPrice(80);

// totalPrice(90);

// totalPrice("heelloo") it will give type issues

// make dynamic to price with params

function totalPrice(item: number, price: number, text?: string) {
  if (text) {
    console.log(text*price*item);
  } else {
    console.log(price * item);
  }
}

// | = pipe 

totalPrice(50, 100, "total amount is ");
totalPrice(50, 10);


//3. 

function simple(data:string | number | boolean){
    console.log(data)
}

simple(true);
