

// var PersonDataA: { name: string } = {
//   name: "Abhihsek",
// };

// var PersonDataB: { age: number } = {
//   age: 25,
// };

// var PersonDataC: {} = {
//   name: "Abhishek",
//   age: 25,
// }; 

//The inntersection is combining two data typs
//Union me two data types me se choose kiya jta hai 

type PersonDataA = {
  name: string;
};

type PersonDataB = {
  age: number;
};

type PersonDataC = PersonDataA & PersonDataB;

var PersonDataC: PersonDataC = {
  name: "Abhishek",
  age: 25,
};
