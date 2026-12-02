const fs = require('fs')

const http = require('http');

console.log("My name is Martins Dakat");

console.log("My course is  Backend Development");

console.log("Welcome to my Student Management Register!");

const calculator = require('./calculator');

console.log("Addition:", calculator.add(10, 2));

console.log("Subtraction:", calculator.subtract(10, 2));

console.log("Multiplication:", calculator.multiply(10, 2));

const studentInfo = `
Student Name : karl kung

Email : kung@gmail.com

Age : 18

Level : year 2`;

fs.writeFileSync('student.txt', studentInfo); ('student.txt', studentInfo);

console.log("Student information save successfully!");

const successmessage = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('student registration completed successfully!');

    }, 3000);
});

async function displayMessage() {

    const message = await successmessage;

    console.log(message);

}

displayMessage();

const server = http.createServer((req, res) => {

    res.writeHead(200, { 'Content-Type': 'text/plain' });

    res.end('Welcome to Student Management System Server!');

});

server.listen(3000, () => {

    console.log('Server is running on port 3000');

});
