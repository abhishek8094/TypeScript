type dataType = {
  name: string;
  email: string;
};

var empData1: dataType = {
  name: "John",
  email: "a@gmail.com",
};

var empData2: dataType = {
  name: "Abhishek",
  email: "c@gmail.com",
};

// we cann't use union with interface  but we can  union  with type
interface a {
  name: string;
}
interface b {
  email: string;
}

interface c = a|b ;

