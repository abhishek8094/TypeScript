var users:string[] = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];
var marks:number[] = [85, 92, 78, 90, 88];
var students:Array<string> = ['Frank', 'Grace'];

marks.push(95); // Adding a new mark to the marks array

var collegeNames:ReadonlyArray<string> = ['Harvard', 'MIT', 'Stanford', 'Yale'];

collegeNames.push('Princeton'); // This will cause an error because collegeNames is a ReadonlyArray     

