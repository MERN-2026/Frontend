//Conditionals and Loops
//if
//Age Verification
let userAge = 23;
if(userAge >= 18){
    console.log("You are an Adult");
}

//product stock
let productStock = 15;
if(productStock > 0){
    console.log("Product Available");
}

//Payment Verification
let isPaymentSuccessful = true;
if(isPaymentSuccessful && true){
    console.log("Payment Successful");
}

//Minimum Purchase Amount
let cartAmount = 1500;
if(cartAmount >= 999){
    console.log("Free Delivery Available");
}

//Login validation
let username = "admin";
let password = "12345";
if(username=== "admin" && password=== "12345"){
    console.log("Welcome to MyShop");
}

//if...else
//Age Verification
let userAge1 = 16;
if(userAge1 >= 18){
    console.log("You are eligible");
}
else{
    console.log("You are not eligible");
}

//product Availability
let productStock1 = 0;
if(productStock1 > 0){
    console.log("Product Available");
}
else{
    console.log("Out of Stock");
}
//Payment Status
let isPaymentSuccessful1 = false;
if(isPaymentSuccessful1){
    console.log("Payment Successful");
}
else{
    console.log("Payment Failed");
}

//free delivery
let cartAmount1 = 500;
if(cartAmount1 >= 999){
    console.log("Free Delivery");
}
else{
    console.log("Add more products to get Free Delivery");
}

//login Validation
let username1 = "admin";
let password1 = "12345";
if(username1 === "admin" && password1 === "12345"){
    console.log("Welcome to MyShop");
}
else{
    console.log("Invalid Username or Password");
}

//else..if 
let marks = 56;
if(marks >= 90){
    console.log("Grade A");
}
else if(marks >= 75){
    console.log("Grade B");
}
else if(marks >= 60){
    console.log("Grade C");
}
else if(marks >= 40){
    console.log("Grade D");
}
else{
    console.log("Fail");
}

//MyShop Order Status
let orderStatus = "shipped";
if(orderStatus === "pending"){
    console.log("Order is Pending");
}
else if(orderStatus === "shipped"){
    console.log("Order is on the Way");
}
else if(orderStatus === "delivered"){
    console.log("Order Delivered");
}
else{
    console.log("Invalid Order Status");
}

//nested if
let username2 = "admin";
let password2 = "12345";
if(username2 === "admin"){
   

    if(password2 === "12345" ){
        console.log("Login Successful");
    }
    else{
        console.log("Incorrect Password");
    }
}
else{
    console.log("Invalid Username");
}

//Payment and Order System
let isLoggedIn = true;
let isPaymentSuccessful2 = true;
if(isLoggedIn){
    
    if(isPaymentSuccessful2){

        console.log("Order Confirmed");
    }
    else{
        console.log("Payment Failed");
    }
}
else{
    console.log("Please Login First");
}

//Product Purches System
let isLoggedIn1 = true;
let productStock2 = 10;
if(isLoggedIn1){

    if(productStock2 > 0){
        console.log("Product Available");
    }
    else{
        console.log("Product out of Stock");
    }
}
else{
    console.log("Please Login First");
}

//switch 
//my shop
//Order Status System
let orderStatus1 = "delivered";
switch(orderStatus1){

    case "pending":
        console.log("Order is Pending");
        break;
    case "shipped":
        console.log("Order is on the Way");
        break;
    case "delivered":
        console.log("Order Delivered");
        break;
    case "cancelled":
        console.log("Order Cancelled");
        break;
    default:
        console.log("Invalid Order Status");
}

//Payment Method System
let paymentMethod = "UPI";
switch(paymentMethod){
    case "COD":
        console.log("Cash on Delivery");
        break;
    case "UPI":
        console.log("UPI Payment");
        break;
    case "CARD":
        console.log("Card Payment");
        break;
    case "NETBANKING":
        console.log("Net Banking");
        break;
    default:
        console.log("Invalid Payment Method");
}

//My Support Menu
let menuOption = 2;
switch (menuOption){
    case 1:
        console.log("My Orders");
        break;
    case 2:
        console.log("My Profile");
        break;
    case 3:
        console.log("My Cart");
        break;
    case 4:
        console.log("Customer Support");
        break;
    default:
        console.log("Invalid Menu Option");
}

// loops

// print number 1 to 10
for (let i = 1; i <= 10 ; i++){
    console.log(i);
}

for(let j = 1; j <= 20 ; j++){
    if (j % 2 === 0){
    console.log(j);
    }
}
//
for(let k = 1; k <= 5; k++){
    console.log("Product",k);
}

//reverse countdown
for(let l = 10; l >= 1; l--){
    console.log(l);
}

//
for(let price = 100; price <= 1000; price += 100){
    console.log(price);
}

//while Loop
let num = 10;

while(num >= 1){
    console.log(num);
    num--;
}

//
let m = 100;

while(m <= 1000){
    console.log(m);
    m+=100;
}
//

//do while
let b = 1;
do{
    console.log(b);
    b++;
}
while(b <= 10);

   
let c = 10;
do{
    console.log(c);
    c--;
}
while(c >= 1);

//break
for(let a = 1; a <= 20; a++){
    if(a === 8){
        break;
    }
    console.log(a);
}

//continue
for(let e = 1; e <= 10; e++){
    if(e === 8 || e === 7){
        continue;
    }
    console.log(e);
}

//Nested Loops
let products = ["Mobile", "Laptop"];
let colors = ["Black", "White"];
for(let i = 0; i < products.length; i++){
    for(j = 0; j < colors.length; j++){
        console.log(products[i], colors[j]);
    }
}

//for..of
let products1 = [
    "Samsung Mobile",
    "Apple Laptop",
    "Smart Watch",
    "Headphones"
];

for(let item of products1){
    console.log("Product:", item);
}

//
let company = "GOOGLE";
for(let name of company){
    console.log(name);
}

//for..in
let product = {
    name: "Samsung Mobile",
    price: 15000,
    brand: "Samsung"
};

for(let key in product){
    console.log(key, product[key]);
}


