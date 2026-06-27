let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cartContainer");
const totalBox = document.getElementById("total");

async function loadCart(){

    container.innerHTML = "";

    let total = 0;

    for(let item of cart){

        let res = await fetch(`https://dummyjson.com/products/${item.id}`);
        let data = await res.json();

        total += data.price * item.qty;

        container.innerHTML += `
        
        <div style="background:white;margin:10px;padding:10px;border-radius:10px">

            <h3>${data.title}</h3>

            <p>Price: ₹${data.price}</p>

            <p>Quantity: ${item.qty}</p>

            <button onclick="removeItem(${item.id})">Remove</button>

        </div>

        `;
    }

    totalBox.innerHTML = "Total Amount: ₹ " + total;

}

loadCart();

function removeItem(id){

    cart = cart.filter(item => item.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    loadCart();

}