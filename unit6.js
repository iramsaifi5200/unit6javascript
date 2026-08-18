// ==========================================
// JAVASCRIPT ARRAYS ASSIGNMENT
// ==========================================


// SECTION 1: ARRAY BASICS

// Question 1: Array Access and Length

let fruits = ["Apple", "Mango", "Banana", "Orange", "Grapes"];

// a) Access second fruit
console.log("Q1(a):", fruits[1]);

// b) Access last fruit
console.log("Q1(b):", fruits[fruits.length - 1]);

// c) Print length
console.log("Q1(c):", fruits.length);

// d) Modify third element
fruits[2] = "Watermelon";
console.log("Q1(d):", fruits);


// Question 2: Understanding Array References

let arr1 = [10, 20, 30, 40];

// Part 1
let arr2 = arr1;

arr2[1] = 99;

console.log("Q2 Part 1 arr1:", arr1);
console.log("Q2 Part 1 arr2:", arr2);

// Both arr1 and arr2 point to the same array in memory.
// Therefore, changing arr2 also changes arr1.


// Part 2: Shallow copy using slice()

let arr3 = arr1.slice();

arr3[arr3.length - 1] = 88;

console.log("Q2 Part 2 arr1:", arr1);
console.log("Q2 Part 2 arr2:", arr2);
console.log("Q2 Part 2 arr3:", arr3);

// arr1 and arr2 still refer to the same original array.
// arr3 is a separate shallow copy.
// Therefore, changing arr3 does not change arr1 or arr2.



// ==========================================
// SECTION 2: ARRAY METHODS
// ==========================================

// Question 1: Basic Array Methods

let numbers1 = [12, 15, 20, 25, 30];

// a) push()
numbers1.push(35);
console.log("Q1 Push:", numbers1);

// b) pop()
numbers1.pop();
console.log("Q1 Pop:", numbers1);

// c) indexOf()
console.log("Q1 Index of 20:", numbers1.indexOf(20));


// Question 2: Working with Array Methods

let colors = ["red", "blue", "green", "yellow", "purple", "black"];

// Middle three colors
let middleColors = colors.slice(2, 5);

console.log("Q2 Middle three colors:", middleColors);

// slice() does not change the original array.
console.log("Q2 Original colors:", colors);

// Explanation:
// slice() creates a new array containing the selected elements.
// Therefore, the original colors array remains unchanged.


// Question 3: Insert and Remove Elements

let items = ["pen", "pencil", "eraser", "scale", "sharpener"];

// Remove eraser and scale
items.splice(2, 2);

// Insert marker and ruler at the same position
items.splice(2, 0, "marker", "ruler");

console.log("Q3 Updated items:", items);



// ==========================================
// SECTION 3: ADVANCED ARRAY OPERATIONS
// ==========================================

// Question 1: Replace Values in an Array

let scores = [12, 25, 37, 48, 59, 63, 77];

// a) Replace last three values with 0
scores.splice(-3, 3, 0, 0, 0);

console.log("Q1 Last three replaced:", scores);

// b) Overwrite entire array with "N/A"
scores.fill("N/A");

console.log("Q1 Entire array:", scores);


// Question 2: Filtering Data from Arrays

let numbers = [11, 22, 35, 42, 59, 60, 73, 88];

// a) Numbers greater than or equal to 50
let greaterThan50 = numbers.filter(function(num) {
    return num >= 50;
});

console.log("Q2 Numbers >= 50:", greaterThan50);


// b) Function to check even numbers

function isEven(num) {
    return num % 2 === 0;
}

let evenNumbers = numbers.filter(isEven);

console.log("Q2 Even numbers:", evenNumbers);


// Question 3: Looping Through Nested Arrays

let cube = [
    [[1, 2, 3], [4, 5, 6]],
    [[7, 8, 9], [10, 11, 12]]
];

// Using for loops
for (let i = 0; i < cube.length; i++) {
    for (let j = 0; j < cube[i].length; j++) {
        for (let k = 0; k < cube[i][j].length; k++) {
            console.log("Q3:", cube[i][j][k]);
        }
    }
}
