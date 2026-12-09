//Function
function welcomeUser(){
    console.log("Welcome to MyShop ");
    console.log("Happy Shopping!");
}
welcomeUser();

//
function showProduct(){
    console.log("Samsung Mobile");
    console.log("Price: 15000");
    console.log("Stock Available");
}
showProduct();

//
function userLogin(){
    console.log("User Login Successful");
    console.log("Welcome Back!");
}
userLogin();


//FUNCTION EXPRESSION
const showOffer = function(){
    console.log("Special Offer!");
    console.log("50% Discount Available");
}
showOffer();

//Arrow Function
const showMessage = () => {
    console.log("Welcome to JavaScript!");
    console.log("Keep Learning!");
}
showMessage();

//parameter and argument
const welcomeUser1 = (UserName) => {
    console.log("welcome" , UserName);
    console.log("Happy Shopping!");
}
welcomeUser1("Rahul!");

//
const showProduct1 = (productName , price) => {
    console.log("Product: " , productName);
    console.log("Price: " , price);
}
showProduct1("Samsung Mobile" , 15000);


const calculateTotal = (price, quantity) => {
    console.log(price * quantity);
};

calculateTotal(1200 , 4);

//return
const calculateTotal1 = (price, quantity) => {
    return(price * quantity);
};

let total = calculateTotal1(1500 , 3);
console.log(total);

//
const calculateDiscount2 = (price1 , discount1) =>{
    return(price1 * discount1 / 100);
};
let dis = calculateDiscount2(2000 , 10);
console.log(dis);


//default
function welcomeUser(userName = "Guest") {
    console.log("Welcome", userName);
}

welcomeUser("Rahul");
welcomeUser();


//global Scope 
// let userName = "Rahul";

// function welcomeUser() {
//     console.log(userName);
// }

welcomeUser();

//Local / Function Scope
function showProduct() {
    let productName = "Samsung Mobile";
    console.log(productName);
}

showProduct();

//Block Scope
// if (true) {
//     let price = 1500;
//     const quantity = 2;
// }

// console.log(price); // ReferenceError


//callback();
// function showMessage() {
//     console.log("Welcome to MyShop!");
// }

// function processUser(callback) {
//     callback();
// }

// processUser(showMessage);


//
// function processOrder(callback) {
//     console.log("Order Processing...");
//     callback();
// }

// processOrder(() => {
//     console.log("Order Delivered!");
// });

//
// function paymentSuccess() {
//     console.log("Payment Successful!");
//     console.log("Your order is confirmed.");
// }

// function makePayment(callback) {
//     console.log("Processing Payment...");

//     callback();
// }

// makePayment(paymentSuccess);

//Lexical Scope

