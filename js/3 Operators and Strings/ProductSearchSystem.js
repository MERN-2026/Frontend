let productName = "Samsung Smart Watch";
let searchInput = " samsung ";
let removeSpace = searchInput.trim();
let search = removeSpace.toLowerCase();
let  product = productName.toLowerCase();
let productSearch =  product.includes(search);
let finalSearch = productSearch? "Product Found" : "Product not Found" ;

console.log(finalSearch);

