//strings and string Methods

//1.Strings
let userName = "Amrutanshu";
let city = "banglore";
console.log(userName);
console.log(city);

//2.concatenation
let firstName = "Amrutanshu";
let lastName = "Panda";
let fullName = firstName + " " + lastName;
console.log(fullName);

//3.Template Literals
let productName = "Running Shoes";
let productPrice = 1999;
let product = `ProductName:-${productName},ProductPrice:- ₹${productPrice}`;
console.log(product);

//4.string length
let courseName = "JavaScript";
console.log(courseName.length);

//5.Uppercase and Lowercase
let message = "welcome To JavaScript";
console.log(message.toUpperCase());
console.log(message.toLocaleLowerCase());

//6. Real Shopping Project
let customerName = "Amrutanshu";
let product1 = "Smart Watch";
let price = 1499;
let customerDetails = `Hello ${customerName}, you purchased ${product1} for ₹${price}.`
console.log(customerDetails);

//7.trim()
let customerName1 = " Amru ";
console.log(customerName1.trim());

//8.include()
let productName2 = "Samsung Smart Watch";
console.log(productName2.includes("Samsung"));
console.log(productName2.includes("Apple"));

//9.startsWith() and endsWith()
let fileName = "profile.jpg";
console.log(fileName.startsWith("profile"));
console.log(fileName.endsWith("png"));

//10.slice()
let techStack = "MernStackDeveloper";
console.log(techStack.slice(0,4));
console.log(techStack.slice(4,9));
console.log(techStack.slice(9,18));

//real project product search
let product2 = "Apple iPhone 17 Pro";
let searchText = "iPhone";
console.log(product2.includes(searchText));

//11.replace()
let product3 = "Samsung Smart Watch";
let updateProduct = product3.replace("Samsung" , "Apple")
console.log(updateProduct);

//user 
let greeting = "Hello User";
let updateGreeting = greeting.replace("User" , "Amrutanshu");
console.log(updateGreeting);

//split()
let skills = "HTML, CSS, JavaScript, React";
console.log(skills.split(", "));

//name
let fullName1 = "Amrutanshu Panda";
let updateName = fullName1.split(" ")
console.log(updateName);

//repeat()
let message1 = "JavaScript ";
console.log(message1.repeat(5));

