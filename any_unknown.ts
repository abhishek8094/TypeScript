var value: any = "Abishek";

value = 100;

value = ["anil"];
value = true;
value = {};

var value1: unknown = "Abhishek";

value1 = 10;
value1 = ["hero"];
value1 = {};

// type check after converting to UpperCase 
if (typeof value1 === "string") {
  console.log(value1.toUpperCase());
}
