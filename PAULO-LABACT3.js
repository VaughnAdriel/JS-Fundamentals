//Vaughn Adriel R. Paulo
//BSCS-2B 
//Lab Activity 3

const lastDigitID = 6; 
const baseNumber = lastDigitID;
console.log("------------------------------------------");
console.log("Student ID Last Digit: " + lastDigitID);
console.log("Base Number: " + baseNumber);
console.log("------------------------------------------\n");

//GRADE CALCULATOR
function calculateGrade(score) {
    if (score >= 90 && score <= 100) {
        return 'A';
    } else if (score >= 80 && score <= 89) {
        return 'B';
    } else if (score >= 70 && score <= 79) {
        return 'C';
    } else if (score >= 60 && score <= 69) {
        return 'D';
    } else {
        return 'F';
    }
}

//score = (base_number * 10) + 5
let myScore = (baseNumber * 10) + 5;
let myGrade = calculateGrade(myScore);

console.log(">>> PROBLEM 1: Grade Calculator");
console.log("Calculated Score: " + myScore);
console.log("Grade: " + myGrade);
console.log("\n");


// problem 2 star pattern
function showStars(rows) {
    for (let i = 1; i <= rows; i++) {
        let pattern = "";
        for (let j = 0; j < i; j++) {
            pattern += "* ";
        }
        console.log(pattern);
    }
}

//rows = base_number + 2
let myRows = baseNumber + 2;

console.log(">>> PROBLEM 2: Star Pattern");
console.log("Number of Rows: " + myRows);
showStars(myRows);
console.log("\n");


//check if a number is prime
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}

//Problem 3: Check if base_number + 10 is prime
let numberToCheck = baseNumber + 10;
let isItPrime = isPrime(numberToCheck);

console.log(">>> PROBLEM 3: Prime Number Checker");
console.log("Number to Check: " + numberToCheck);
if (isItPrime) {
    console.log("Result: " + numberToCheck + " is a Prime number.");
} else {
    console.log("Result: " + numberToCheck + " is NOT a Prime number.");
}
console.log("\n");


// Problem 4: Multiplication Table
function multiplicationTable(n) {
    for (let i = 1; i <= 10; i++) {
        let result = n * i;
        console.log(n + " x " + i + " = " + result);
    }
}

console.log(">>> PROBLEM 4: Multiplication Table for " + baseNumber);
multiplicationTable(baseNumber);
console.log("------------------------------------------");