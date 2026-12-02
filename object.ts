// var userData = {
//     name:"anil",
//     age:20,
//     city:"noida"
// }

// var userData: { name: string; age: number; city: string } = {
//   name: "anil",
//   age: 20,
//   city: "noida",
// };

// userData.name ="Sam";

// var userData: { name: string; age: number; city: string | undefined } = {
//   name: "anil",
//   age: 20,
//   city: undefined,
// };

// userData.city ="delhi";
// console.log(userData);

// var userData: { 
//     [key:string]:string|number|undefined
// } = {
//   name: "anil",
//   age: 20,
//   city: undefined,
// };

// userData.city ="delhi";
// console.log(userData);

//Nested Object
var userData: {
     name: string; age: number; city: string | undefined,
      Address:{
    village:string,
    houseNo:number
  } } = {
  name: "anil",
  age: 20,
  city: undefined,
  Address:{
    village:"goa",
    houseNo:25
  }
};

userData.city ="delhi";
console.log(userData);
