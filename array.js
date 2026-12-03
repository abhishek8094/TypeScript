"use strict";
var users = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];
var marks = [85, 92, 78, 90, 88];
var students = ['Frank', 'Grace'];
marks.push(95); // Adding a new mark to the marks array
var collegeNames = ['Harvard', 'MIT', 'Stanford', 'Yale'];
collegeNames.push('Princeton'); // This will cause an error because collegeNames is a ReadonlyArray     
