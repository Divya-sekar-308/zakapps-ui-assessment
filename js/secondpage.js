const products = [


{
    id:1,
    name:"Refridgerator",
    category:"Appliances",
    price:13000,
    rating:3.8,
    image:"../images/refridgerator.webp"
},

{
    id:2,
    name:"Washing Machine",
    category:"Appliances",
    price:30000,
    rating:4.8,
    image:"../images/washing machine.webp"
},

{
    id:3,
    name:"iPhone",
    category:"Mobiles",
    price:70000,
    rating:4.8,
    image:"../images/iphone.webp"
},

{
    id:4,
    name:"Samsung",
    category:"Mobiles",
    price:65000,
    rating:4.5,
    image:"../images/samsung.webp"
},

{
    id:5,
    name:"Dell Laptop",
    category:"Laptops",
    price:55000,
    rating:4.3,
    image:"../images/dell.jpeg"
},

{
    id:6,
    name:"HP Laptop",
    category:"Laptops",
    price:60000,
    rating:4.6,
    image:"../images/hp.avif"
},

{
    id:7,
    name:"LG",
    category:"Televisions",
    price:15000,
    rating:4.8,
    image:"../images/lg tv.jpg"
},

{
    id:8,
    name:"Sony",
    category:"Televisions",
    price:10000,
    rating:4.0,
    image:"../images/sony tv.jpg"
},

{
    id:9,
    name:"Casio",
    category:"Watches",
    price:12000,
    rating:4.5,
    image:"../images/casio.avif"
},

{
    id:10,
    name:"Fossil",
    category:"Watches",
    price:5000,
    rating:4.0,
    image:"../images/fossil.jpg"
},

{
    id:11,
    name:"Boat",
    category:"Headphones",
    price:1500,
    rating:3.9,
    image:"../images/boat.webp"
},

{
    id:12,
    name:"Sony",
    category:"Headphones",
    price:1000,
    rating:4.3,
    image:"../images/sony.jpeg"
},

{
    id:13,
    name:"Adidas",
    category:"Shoes",
    price:5000,
    rating:4.9,
    image:"../images/adidas.webp"
},

{
    id:14,
    name:"Puma",
    category:"Shoes",
    price:1000,
    rating:4.0,
    image:"../images/puma.avif"
},

{
    id:15,
    name:"Dinning Table",
    category:"Furniture",
    price:20000,
    rating:4.2,
    image:"../images/dinning table.webp"
},

{
    id:16,
    name:"Sofa",
    category:"Furniture",
    price:30000,
    rating:4.5,
    image:"../images/sofa.jpg"
},

{
    id:17,
    name:"Fiction",
    category:"Books",
    price:500,
    rating:4.5,
    image:"../images/fiction.jpg"
},

{
    id:18,
    name:"Non-Fiction",
    category:"Books",
    price:800,
    rating:4.9,
    image:"../images/non fiction.jpg"
},

{
    id:18,
    name:"Lipstick",
    category:"cosmetics",
    price:500,
    rating:4.5,
    image:"../images/lipstick.jpg"
},

{
    id:18,
    name:"Eyeliner",
    category:"cosmetics",
    price:200,
    rating:3.9,
    image:"../images/eyeliner.webp"
},

{
    id:21,
    name:"Rice Bag",
    category:"Grocery",
    price:1200,
    rating:4.7,
    image:"../images/rice.jpeg"
},

{
    id:22,
    name:"Cooking Oil",
    category:"Grocery",
    price:180,
    rating:4.4,
    image:"../images/oil.jpg"
}

];

const selectedCategory =
localStorage.getItem("selectedCategory");

document.getElementById("categoryTitle")
.textContent = selectedCategory;

const filteredProducts =
products.filter(product =>
product.category === selectedCategory
);

const productsContainer =
document.getElementById("productsContainer");

filteredProducts.forEach(product => {

    const card =
    document.createElement("div");

    card.classList.add("product-card");

    card.innerHTML = `
        <img src="${product.image}">
        <div class="product-info">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <p>⭐ ${product.rating}</p>
        </div>
    `;

    card.addEventListener("click",()=>{

        localStorage.setItem(
            "selectedProduct",
            JSON.stringify(product)
        );

        window.location.href =
        "thirdpage.html";

    });

    productsContainer.appendChild(card);

});

const sortSelect = document.getElementById("sortSelect");

sortSelect.addEventListener("change", function () {

    let value = this.value;

    let sortedProducts = [...filteredProducts]; 
    // copy original array (important)

    if (value === "lowToHigh") {

        sortedProducts.sort((a, b) => a.price - b.price);

    } 
    else if (value === "highToLow") {

        sortedProducts.sort((a, b) => b.price - a.price);

    } 
    else if (value === "rating") {

        sortedProducts.sort((a, b) => b.rating - a.rating);

    }

    displayProducts(sortedProducts);

});

function displayProducts(data) {

    const container = document.getElementById("productsContainer");

    container.innerHTML = "";

    data.forEach(product => {

        const card = document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <p>⭐ ${product.rating}</p>
        `;

        container.appendChild(card);

    });

}