//Question 1. Create a variable named productPrice using let and store 999 in it.
let productPrice=999;

//Question 2. Update productPrice from 999 to 1299.
productPrice=1299;

//Question 3. Create a const variable named productName and store 'Running Shoes'.

const productName="Running hoes";

//Question 4. Create a let variable named cartCount and store 0. Then increase it by 1.

let cartCount = 0;
cartCount = cartCount + 1;

//Question 5. Predict the output of this code.

let price = 500;
price = 800;
console.log(price);

//CLASS 03 — Variable Declaration, Initialization, Reassignment & Scope

function myShop(){
    var productName1 = " Running Shoes ";
    console.log(productName1);
}

function productCard(){
    if (true) {
        let productName2 = " Running Shoes "
    }
    console.log(productName2);
}


//Class 03 — Assignment
/*7 Questions

Q1. Create a variable named userName using let without assigning any value. Then print it.*/

let userName;
console.log(userName);

//Q2. Create a variable named userAge and initialize it with 23.
let userAge= 23;

console.log(userAge);


 //Q3. Create a variable price = 500. Then update its value to 800.
 let price1= 500;
price1= 800;

//Q4. Create a const variable named shopName and store MyShop in it.
const shopName = "MyShop";

//Q5. Predict the output.
let score = 10;
score = 20;
console.log(score); 
//20

//Q6. Predict the output.
if (true) {
    let amount = 500;
}
console.log(amount);
//reference error

//Q7. Predict the output.
if (true) {
    var quantity = 5;
}
console.log(quantity);
//5