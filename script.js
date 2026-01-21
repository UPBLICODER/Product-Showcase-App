// script.js
const productsContainer = document.getElementById("products");

// Using fake API
fetch("https://fakestoreapi.com/products?limit=10")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((product) => {
      const div = document.createElement("div");
      div.className = "product-card";
      div.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p>$${product.price}</p>
      `;
      productsContainer.appendChild(div);
    });
  })
  .catch((err) => console.error(err));
