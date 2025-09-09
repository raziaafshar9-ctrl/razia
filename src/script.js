const products = [
    { id: 1, name: "Product 1", price: 10.99, image: "https://via.placeholder.com/200" },
    { id: 2, name: "Product 2", price: 15.99, image: "https://via.placeholder.com/200" },
    { id: 3, name: "Product 3", price: 8.99, image: "https://via.placeholder.com/200" },
    { id: 4, name: "Product 4", price: 12.49, image: "https://via.placeholder.com/200" }
];

let cart = [];

const productsContainer = document.getElementById('products');
const cartCountSpan = document.getElementById('cartCount');
const cartItemsUl = document.getElementById('cartItems');
const viewCartBtn = document.getElementById('viewCartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCart');

function displayProducts() {
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';

        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsContainer.appendChild(productDiv);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartCount();
}

function updateCartCount() {
    cartCountSpan.textContent = cart.length;
}

function showCart() {
    cartItemsUl.innerHTML = '';
    if (cart.length === 0) {
        cartItemsUl.innerHTML = '<li>Your cart is empty</li>';
    } else {
        cart.forEach((item, index) => {
            const li = document.createElement('li');
            li.textContent = `${item.name} - $${item.price.toFixed(2)} `;
            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.onclick = () => {
                removeFromCart(index);
            };
            li.appendChild(removeBtn);
            cartItemsUl.appendChild(li);
        });
    }
    cartModal.style.display = 'block';
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    showCart();
}

document.getElementById('viewCartBtn').addEventListener('click', showCart);
closeCartBtn.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

// Close modal when clicking outside of it
window.onclick = function(event) {
    if (event.target == cartModal) {
        cartModal.style.display = 'none';
    }
};

// Initialize the website
displayProducts();