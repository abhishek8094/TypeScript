// var who:string ="Abhishek";

// who = "teacher";

enum whoType{
    student  = "student",
    teacher = "teacher",
    admin = "admin",
    labstaff = "labstaff"
}

var who:whoType = whoType.student;
who = "hello"; // error because we can only assign the value of enum to the variable of enum type


enum Roles {
    admin,
    user,
    manager,
    qa,
    developer
}

var userRole:Roles = Roles.user;

console.log(userRole); // output: 1