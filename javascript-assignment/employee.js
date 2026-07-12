class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    showSalary() {
        console.log(`${this.name} earns ${this.salary}`);
    }
}

const employee = new Employee("Riya", 50000);

employee.showSalary();