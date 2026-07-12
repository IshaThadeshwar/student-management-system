class Rectangle {
    constructor(length, width) {
        this.length = length;
        this.width = width;
    }

    findArea() {
        return this.length * this.width;
    }
}

const rectangle = new Rectangle(10, 5);

console.log("Length:", rectangle.length);
console.log("Width:", rectangle.width);
console.log("Area of Rectangle:", rectangle.findArea());