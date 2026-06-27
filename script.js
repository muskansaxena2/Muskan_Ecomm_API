
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// API URL
const api = "https://dummyjson.com/products";

// HTML Product Section
const productContainer = document.getElementById("products");

// Fetch Products
async function getProducts() {

    const response = await fetch(api);

    const data = await response.json();

    displayProducts(data.products);

}

getProducts();


// Display Products

function displayProducts(products){

    productContainer.innerHTML = "";

    products.forEach((product)=>{

        productContainer.innerHTML += `

        <div class="card" onclick="openProduct(${product.id})">

            <img src="${product.thumbnail}" alt="">

            <h3>${product.title}</h3>

            <p style="padding:10px;">
                ${product.description.substring(0,50)}...
            </p>

            <h2>₹ ${product.price}</h2>

            <button onclick="event.stopPropagation(); addToCart(${product.id})">
                Add To Cart
            </button>

        </div>

        `;

    });

}


// Open Product Page
function openProduct(id){

    localStorage.setItem("productId", id);

    window.location.href = "product.html";

}


// Add to Cart (temporary)
function addToCart(id){

    let existing = cart.find(item => item.id === id);

    if(existing){
        existing.qty += 1;
    }
    else{
        cart.push({id:id, qty:1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added To Cart");
updateCartCount();
}


function updateCartCount(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let count = cart.reduce((sum,item)=>{
        return sum + item.qty;
    },0);

    document.getElementById("cartCount").innerText = count;

}

updateCartCount();