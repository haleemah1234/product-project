const products = [
    {
        name: "Laptop",
        price: 250000,
        image: "images/img2.jpg"
    },
    {
        name: "Smartwatch",
        price: 25000,
        image: "images/img4.jpg"
    },
    {
        name: "Earpod",
        price: 10000,
        image: "images/img1.jpg"
    },
    {
        name: "Headset",
        price: 20000,
        image: "images/img5.jpg"
    },
    {
        name: "Phone",
        price: 100000,
        image: "images/img3.jpg"
    },
    {
        name: "mouse",
        price: 15000,
        image: "images/img6.jpg"
    },
];

let productList = document.getElementById("productList");

//loop through and show products

for(let i = 0; i < products.length; i++) {
    const message = `Hello i want to buy the ${products[i].name} for ₦${products[i].price}`;
    const link = `https://wa.me/2349126268452?text=${encodeURIComponent(message)}`;

    productList.innerHTML += `
    <div class="product-items">
    <img src="${products[i].image}" alt = "${products[i].name}">
    <h3>${products[i].name}</h3>
    <p>₦${products[i].price}</p>
    <a href = "${link}" target="_blank">Buy Now</a>
</div>
 `;
}


