const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter first number: ", function(num1) {
    rl.question("Enter second number: ", function(num2) {

        num1 = Number(num1);
        num2 = Number(num2);

        console.log("Sum:", num1 + num2);
        console.log("Difference:", num1 - num2);
        console.log("Product:", num1 * num2);

        rl.close();
    });
});