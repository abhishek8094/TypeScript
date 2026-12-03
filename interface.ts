interface Info {
    name: string;
    age: number;
    college: string;
}

interface TeacherType extends Info {
    subject: string;
}

const studentObj: Info = {
    name: "Abhi",
    age: 30,
    college: "Iet Ayodhya"
};

const teacherObj: TeacherType = {
    name: "Abhi",
    age: 30,
    college: "Iet Ayodhya",
    subject: "TypeScript"
};

const managementObj: Info = {
    name: "Abhi",
    age: 30,
    college: "Iet Ayodhya"
};