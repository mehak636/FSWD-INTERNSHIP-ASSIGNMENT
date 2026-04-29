const readline = require("readline-sync");

let students = [];

let n = readline.questionInt("Enter number of students: ");

for (let i = 0; i < n; i++) {

    let name = readline.question("Enter student name: ");

    let marks = [];

    for (let j = 0; j < 3; j++) {
        let mark = readline.questionInt("Enter mark " + (j + 1) + ": ");
        marks.push(mark);
    }

    let student = {
        name: name,
        marks: marks
    };

    students.push(student);
}

console.log("\nStudent Details\n");

for (let i = 0; i < students.length; i++) {

    let total = 0;

    console.log("Name:", students[i].name);
    console.log("Marks:", students[i].marks);

    for (let j = 0; j < students[i].marks.length; j++) {
        total += students[i].marks[j];
    }

    let average = total / students[i].marks.length;

    console.log("Average:", average);
    console.log("----------------------");
}