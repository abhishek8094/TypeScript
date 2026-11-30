"use strict";
//9
var sym = Symbol();
var sym2 = Symbol();
var sym3 = Symbol('foo');
var sym4 = Symbol('foo');
console.log(sym === sym2); // false
console.log(sym3 === sym4); // false
