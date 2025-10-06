const products = [
  {
    name: "Laptop Pro",
    category: "Electronics",
    price: 45000,
    image: "images/laptop.jpg"
  },
  {
    name: "Running Shoes",
    category: "Fashion",
    price: 2500,
    image: "images/shoes.jpg"
  },
  {
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1800,
    image: "images/speaker.jpg"
  },
  {
    name: "Wooden Chair",
    category: "Home",
    price: 3500,
    image: "images/chair.jpg"
  },
  {
    name: "Smart Watch",
    category: "Electronics",
    price: 2999,
    image: "images/watch.jpg"
  }
];

const container = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const priceValue = document.getElementById("priceValue");

function displayProducts(filteredProducts) {
  container.innerHTML = "";
  if (filteredProducts.length === 0) {
    container.innerHTML = "<p>No products found</p>";
    return;
  }

  filteredProducts.forEach(product => {
    const productCard = document.createElement("div");
    productCard.classList.add("product");
    productCard.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <small>${product.category}</small>
    `;
    container.appendChild(productCard);
  });
}

function filterProducts() {
  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;
  const maxPrice = parseInt(priceFilter.value);

  const filtered = products.filter(p =>
    (selectedCategory ? p.category === selectedCategory : true) &&
    p.price <= maxPrice &&
    p.name.toLowerCase().includes(searchText)
  );

  displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
priceFilter.addEventListener("input", () => {
  priceValue.textContent = ₹${priceFilter.value};
  filterProducts();
});

displayProducts(products);