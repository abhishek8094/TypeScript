// for simple variable

var studentData: string | number | [] = "Abhi";

studentData = 99;

studentData = [];

//for function

function fruitsData(): string | string[] {
  var item = 1;

  if (item > 1) {
    return ["apple", "banana"];
  } else {
    return "Anil";
  }
}

console.log(fruitsData());

//for function params
function studentInfo(name: string | number | boolean) {

  // I can do typecheck  through this way 
  if (typeof name === "string") {
    return name;
  }
}

studentInfo("anil sidhu ");

studentInfo(99999);
