class Book {
    constructor(title, author, price) {
        this.title = title;
        this.author = author;
        this.price = price;
    }
}

const books = [
    new Book("JavaScript", "John", 500),
    new Book("Python", "Mike", 700),
    new Book("Java", "James", 600),
    new Book("C++", "Bjarne", 550),
    new Book("HTML CSS", "David", 450)
];

console.log("Book Details Using Destructuring:");

books.forEach((book) => {
    const { title, author, price } = book;

    console.log(
        `Title: ${title}, Author: ${author}, Price: ${price}`
    );
});

const calculateTotalPrice = () => {
    return books.reduce((total, book) => {
        return total + book.price;
    }, 0);
};

console.log("\nTotal Price of All Books:", calculateTotalPrice());

const fetchBooks = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(books);
        }, 3000);
    });
};

const displayBooks = async () => {
    console.log("\nFetching Books from Database...");

    const bookData = await fetchBooks();

    console.log("\nBooks Loaded Successfully:");

    bookData.forEach((book) => {
        console.log(
            `${book.title} - ${book.author} - Rs.${book.price}`
        );
    });
};

displayBooks();