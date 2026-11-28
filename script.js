
// (a) Declare variables
let studentName = "Prathvee Singh";

let subject1 = 85;
let subject2 = 78;
let subject3 = 90;

// (b) Calculate total and percentage
let total = subject1 + subject2 + subject3;

let percentage = total / 3;

console.log("Student Name: " + studentName);
console.log("Total Marks: " + total + "/300");
console.log("Percentage: " + percentage.toFixed(2) + "%");

// (c) Calculate Grade
if (percentage >= 75) {
    console.log("Grade: A");
}
else if (percentage >= 60) {
    console.log("Grade: B");
}
else if (percentage >= 40) {
    console.log("Grade: C");
}
else {
    console.log("Grade: Fail");
}

// (d) Scholarship Eligibility
if (percentage > 80 && subject1 > 60 &&
    subject2 > 60 && subject3 > 60) {

    console.log("Eligible for scholarship");
}
else {
    console.log("Not eligible for scholarship");
}

// (e) Even Numbers from 1 to 20
let sum = 0;

console.log("Even Numbers:");

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
        sum = sum + i;
    }
}

console.log("Sum of even numbers: " + sum);
