// var studentObj :(
//      name:string,
//      age:number,
//      college:string
// )=>{
//   name:"Abhi",
//   age:30,
//   college:"Iet Ayodhya"
// }

Interface Info(
     name:string,
     age:number,
     college:string
)

Interface TeacherType extends Info {
    subject:string
}

var studentObj:Info {
  name:"Abhi",
  age:30,
  college:"Iet Ayodhya"
}

var teacherObj:Info {
  name:"Abhi",
  age:30,
  college:"Iet Ayodhya"
}

var managementObj:Info {
  name:"Abhi",
  age:30,
  college:"Iet Ayodhya"
}