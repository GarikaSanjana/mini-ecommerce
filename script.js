const products = [
  { id: 1, name: "T-Shirt", price: 499, image: "https://via.placeholder.com/200x150?text=T-Shirt" },
  { id: 2, name: "Jeans", price: 899, image: "https://via.placeholder.com/200x150?text=Jeans" },
  { id: 3, name: "Shoes", price: 1299, image: "https://via.placeholder.com/200x150?text=Shoes" },
  { id: 4, name: "Watch", price: 999, image: "https://via.placeholder.com/200x150?text=Watch" },
  { id: 5, name: "Cap", price: 199, image: "https://via.placeholder.com/200x150?text=Cap" },
];

const productList = document.getElementById("product-list");
const cartBtn = document.getElementById("cart-btn");
const cart = document.getElementById("cart");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");
const cartCount = document.getElementById("cart-count");
const search = document.getElementById("search");
const checkoutBtn = document.getElementById("checkout-btn");

let cartData = [];

function displayProducts(items) {
  productList.innerHTML = "";
  items.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

displayProducts(products);

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cartData.push(item);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let totalPrice = 0;

  cartData.forEach((item, index) => {
    totalPrice += item.price;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₹${item.price}
      <button onclick="removeFromCart(${index})">❌</button>
    `;
    cartItems.appendChild(li);
  });

  total.textContent = `Total: ₹${totalPrice}`;
  cartCount.textContent = cartData.length;
}

function removeFromCart(index) {
  cartData.splice(index, 1);
  updateCart();
}

cartBtn.addEventListener("click", () => {
  cart.classList.add("active");
});

closeCart.addEventListener("click", () => {
  cart.classList.remove("active");
});

search.addEventListener("keyup", (e) => {
  const searchText = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(searchText));
  displayProducts(filtered);
});

checkoutBtn.addEventListener("click", () => {
  if (cartData.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  localStorage.setItem("cart", JSON.stringify(cartData));
  window.location.href = "checkout.html";
});