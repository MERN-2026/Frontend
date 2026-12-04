//String
const userName= "Amrutanshu Panda";
const productName= "Smart Watch";
let city= "Banglore";

console.log(userName);
console.log(productName);
console.log(city);

console.log(typeof (userName));
console.log(typeof (productName));
console.log(typeof (city));

//Number
let productPrice = 1499;
let quantity = 3;
let discount = 10.5;
let totalPrice = productPrice * quantity;

console.log(typeof (productPrice));
console.log(typeof (quantity));
console.log(typeof (discount));
console.log(typeof (totalPrice));

console.log (productPrice);
console.log (quantity);
console.log (discount);
console.log (totalPrice);

//Boolean
const isLoggedIn = true;
const isProductAvailable = false;
const isPaymentSuccessful = true;

console.log(isLoggedIn);
console.log(isProductAvailable);
console.log(isPaymentSuccessful);

console.log(typeof (isLoggedIn));
console.log(typeof (isProductAvailable));
console.log(typeof (isPaymentSuccessful));

//Undefined
let userEmail;
console.log(userEmail);
console.log(typeof (userEmail));
userEmail = "user@gmail.com";
console.log(userEmail);

//Null
let selectedProduct = null;
console.log(selectedProduct);
console.log(typeof (selectedProduct));
selectedProduct = "Smart Watch"
console.log(selectedProduct);

//BigInt
let bigNumber1 = 12345678901234567890n;
console.log(bigNumber1);
console.log(typeof (bigNumber1));

let bigNumber2 = 100n;
let totalBigNumber = bigNumber1 + bigNumber2;
console.log(totalBigNumber);

//Symbol
//special primitive data type

const userId1 = Symbol("userId");
const userId2 = Symbol("userId");
console.log(userId1);
console.log(userId2);
console.log(typeof (userId1));
console.log(typeof (userId2));
console.log(userId1 === userId2);

//Object
const student = {
    studentName : "Amru",
    age : 23,
    course : "MERN STACK",
    isLearningJavaScript : true
}

console.log(student);
console.log(student.studentName);
console.log(student.age);
console.log(student.course);
console.log(student.isLearningJavaScript);
console.log(typeof (student));
student.age = 24;
console.log(student.age);

//Revision
console.log("MERN Stack");//string
console.log(500);//number
//false --> boolean
//undefined --> undefined
//null --> object
//999n --> bigint
//symbol -- > symbol
// {
//     productName : "Shoes"  --> object
// }

//type conversion
//explict conversion --> manually
let price = "500";
let result1 = Number(price);//500  type = number

let quantity1 = 10;
let result2 = String(quantity1);
console.log(result2);
console.log(typeof (result2));//10 string

let result5 = Boolean(0);//false
console.log(result5);
console.log(typeof (result5));//boolean


//implicit conversion --> it's convert js by own

let result3 = "20" + 10; //2010 
console.log(result3);
console.log(typeof (result3));//string

let result4 = "20" - 10; //10 number



console.log(Number("Hello"));
console.log(Boolean("false"));




