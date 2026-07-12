class Student {
    constructor(id, name, age) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
}

const students = [
    new Student(1, "Isha", 22),
    new Student(2, "Zeel", 21),
    new Student(3, "Aabha", 20),
    new Student(4, "Vansh", 23),
    new Student(5, "Rohit", 22)
];

const [student1, student2, student3, student4, student5] = students;

console.log("Student Details Using Destructuring:");

console.log(student1);
console.log(student2);
console.log(student3);
console.log(student4);
console.log(student5);

const printStudentNames = () => {
    console.log("\nStudent Names:");

    students.forEach((student) => {
        console.log(student.name);
    });
};

printStudentNames();

const loadStudentData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(students);
        }, 3000);
    });
};

const displayStudentData = async () => {
    console.log("\nLoading Student Data...");

    const data = await loadStudentData();

    console.log("\nStudent Data Loaded Successfully:");

    data.forEach((student) => {
        console.log(
            `ID: ${student.id}, Name: ${student.name}, Age: ${student.age}`
        );
    });
};

displayStudentData();