//Class 05 — JavaScript Operators
//Arithmetic Operators
// 1.Addition
     let productPrice = 1500;
     let deliveryCharge = 100;
     let totalAmount = productPrice + deliveryCharge;
     console.log(totalAmount);

// 2.Subtraction
    const originalPrice = 2000;
    let discount = 300;
    let finalPrice = originalPrice - discount ;
    console.log(finalPrice);

// 3.multiplication
    const  price = 499;
    let    quantity = 4;
    let totalBill = price * quantity;
    console.log(totalBill);

// 4.Division
    const totalAmount1 = 5000;
    let people = 5;
    let share = totalAmount1 / people;
    console.log(share);

// 5.Module and Exponentiation
    let number = 17;
    let remainder = number % 5;
    console.log(remainder);
    let base = 2;
    let power = 5;
    let expo = base ** power;
    console.log(expo);

//assignment
//Q1.
    let cartCount = 5;
    cartCount += 3;
    console.log(cartCount);
//Q2.
    let walletBalance = 2000;
    walletBalance -= 500;
    console.log(walletBalance); 
//Q3. 
    let productPrice1 = 250;
    productPrice1 *= 4;
    console.log(productPrice1);
//Q4.
    let totalAmount2 = 6000;
    totalAmount2 /= 3;
    console.log(totalAmount2);
//Q5.
    let number2 = 17;
    number2 %= 5;
    console.log(number2);

//Comparison Operators
let price3 = 500;
let price4 = 500;
let price5 = "500";
let price6 = 500;
let price7 = 500;
let price8 = 500;

console.log(price3 == price4);
console.log(price5 === price6);
console.log(price7 != price8);
console.log(price4 !== price8);
console.log(price7 > price5);
console.log(price7 < price5);
console.log(price7 <= price5);
console.log(price7 >= price5);

//Logical operator
// && AND
// || OR
// ! NOT

let isLoggedIn = true;
let isEmailVerified = true;
let checkValidation = isLoggedIn && isEmailVerified;
console.log(checkValidation);

let hasCash = false;
let hasCard = true;
console.log(hasCash || hasCard);

let isProductAvailable = false;
console.log(! isProductAvailable );

let age = 23;
let hasLicense = true;
console.log(age >= 18 && hasLicense);

let isAdmin = false;
let isManager = true;
console.log(isAdmin || isManager);


let userName = "admin";
let password = "12345";
console.log(userName === "admin" && password === "12345");

let userAge= 16;
console.log(!(userAge >=18) );

let isLoggedIn1 = true;
let isProductAvailable2 = true;
let hasPaymentMethod = false;
let productPurches = isLoggedIn1 && isProductAvailable2 && hasPaymentMethod;
console.log(productPurches);

let hasCash1 = false;
let hasUPI = true;
let hasCard1 = false;
console.log(hasCard1 || hasUPI || hasCard1);


//Ternary Operator
//the short form of if..else --> ? :

let age1 = 16 ;
let result = age1 >= 18 ? "Adult" : "Minor";
console.log(result);

//product availability

let isAvailable = true;
let result1 = isAvailable ? "In Stock" : "Out of Stock";
console.log(result1);

//Login checked
let isLoggedIn2 = true;
let result2 = isLoggedIn2 ? "Welcome User" : "Please Login";
console.log(result2);


//Next Topic: Operator Precedence

// Q1
console.log(10 + 5 * 2);//20 

// Q2
console.log((10 + 5) * 2);//30

// Q3
console.log(20 - 4 / 2);//18

// Q4
console.log(10 + 20 / 5 * 2);//18

// Q5
console.log(2 ** 3 + 4 * 2);//16

// Important: Operator Precedence Order
// Is order ko yaad rakho:

// | Priority | Operators | Meaning |
// |---:|---|---|
// | 1 | () | Parentheses |
// | 2 | ** | Exponentiation |
// | 3 | *, /, % | Multiplication, Division, Remainder |
// | 4 | +, - | Addition, Subtraction |
// | 5 | <, >, <=, >= | Comparison |
// | 6 | ==, ===, !=, !== | Equality |
// | 7 | && | AND |
// | 8 | || | OR |
// | 9 | ? : | Ternary |

