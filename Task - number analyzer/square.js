const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", function(n) {

    n = Number(n);

    // Even or Odd
    if (n % 2 === 0) {
        console.log("The number is Even");
    } else {
        console.log("The number is Odd");
    }

    // Print numbers from 1 to n
    console.log("Numbers from 1 to " + n + ":");
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }

    // Square of the number
    console.log("Square of the number:", n * n);

    rl.close();
});