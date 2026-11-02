//Lect5

var str:string = "Abhishek";

//Ways to define String
var str1:string = "Abhishek";
var str2:string= `Abhishek`;
var str3:string = 'Abhishek Singh';

var age:number = 25;
var username:string = "Abhishek Singh";
var info:string = `My name is ${username } and my age is ${age}`; //Template String

console.log(info);

// convert to string

var num:number = 100;
var data:string = num.toString();
var data:string = "" + num; //Another way to convert to string  


var boolData = true;
var data:string = boolData.toString();
var data:string = "" + boolData; //Another way to convert to string 


var item:boolean = true;
var other:boolean;
other = item
console.log(other);

var info= "Hello";