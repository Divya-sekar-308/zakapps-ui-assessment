const product =
JSON.parse(
    localStorage.getItem(
        "selectedProduct"
    )
);

const productDetail =
document.getElementById(
    "productDetail"
);

productDetail.innerHTML = `

    <img src="${product.image}">

    <h2>${product.name}</h2>

    <p>Price: ₹${product.price}</p>

    <p>Rating: ⭐ ${product.rating}</p>

    <div class="buttons">

        <button id="addToCart">
            Add To Cart
        </button>

        <button id="buyNow">
            Buy Now
        </button>

    </div>

`;

let cartCount =
Number(
    localStorage.getItem(
        "cartCount"
    )
) || 0;

document.getElementById(
    "cartCount"
).textContent = cartCount;

document
.getElementById("addToCart")
.addEventListener("click", () => {

    cartCount++;

    localStorage.setItem(
        "cartCount",
        cartCount
    );

    document.getElementById(
        "cartCount"
    ).textContent = cartCount;

});


document
.getElementById("buyNow")
.addEventListener("click", () => {

    window.location.href = "fourthpage.html";

});