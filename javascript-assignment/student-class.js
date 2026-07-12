class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

const student1 = new Student("Aabha", 20);
const student2 = new Student("Zeel", 21);
const student3 = new Student("Isha", 22);

const students = [student1, student2, student3];

students.forEach((student) => {
    console.log(`Name: ${student.name}, Age: ${student.age}`);
});