const productId = localStorage.getItem("productId");

const api = `https://dummyjson.com/products/${productId}`;

const container = document.getElementById("productDetails");

async function getProduct(){

    const res = await fetch(api);

    const data = await res.json();

    container.innerHTML = `

        <div style="text-align:center; padding:30px;">

            <img src="${data.thumbnail}" style="width:300px;">

            <h1>${data.title}</h1>

            <h2>₹ ${data.price}</h2>

            <p>${data.description}</p>

            <p><b>Brand:</b> ${data.brand}</p>

            <p><b>Category:</b> ${data.category}</p>

            <p><b>Rating:</b> ⭐ ${data.rating}</p>

            <p><b>Stock:</b> ${data.stock}</p>

            <p><b>Product ID:</b> ${data.id}</p>

            <button onclick="addToCart(${data.id})">
    🛒 Add To Cart
</button>
        </div>

    `;

}

getProduct();