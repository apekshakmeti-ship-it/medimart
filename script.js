// MediMart - basic JavaScript for product search, cart and demo checkout

// Product details are stored in an array of objects.
const products = [
    { id: 1, name: "Hand Sanitizer", category: "Care Essentials", price: 80, image: "images/hand-sanitizer.jpg", description: "Himalaya PureHands, 100 ml." },
    { id: 2, name: "Digital Thermometer", category: "Care Essentials", price: 150, image: "images/digital-thermometer.jpg", description: "Dr Trust digital thermometer." },
    { id: 3, name: "Hot Water Bag", category: "Care Essentials", price: 180, image: "images/hot-water-bag.jpg", description: "Rubber bag for warm compresses." },
    { id: 4, name: "Moov", category: "Care Essentials", price: 60, image: "images/moov.jpg", description: "Pain relief ointment." },
    { id: 5, name: "Benadryl Cough Syrup", category: "Wellness", price: 45, image: "images/benadryl.jpg", description: "Benadryl DR for dry cough, 100 ml." },
    { id: 6, name: "Tata 1mg Vitamin C+", category: "Wellness", price: 120, image: "images/vitamin-c.jpg", description: "Chewable tablets with Vitamin D3 and Zinc." },
    { id: 7, name: "Soframycin Skin Cream", category: "First Aid", price: 65, image: "images/soframycin.jpg", description: "Antiseptic cream, 30 g." },
    { id: 8, name: "Face Mask", category: "Care Essentials", price: 50, image: "images/face-mask.jpg", description: "Pleated mask with ear loops." },
    { id: 9, name: "Zandu Balm", category: "Care Essentials", price: 60, image: "images/zandu-balm.jpg", description: "Balm for headache and body ache." }
];

// The cart array stores the products selected by the user.
let cart = [];
let selectedCategory = "All";

// Get important HTML elements so JavaScript can update them.
const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Show products on the page.
function displayProducts(productList) {
    productGrid.innerHTML = "";

    productList.forEach(function(product) {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-art"><img src="${product.image}" alt="${product.name}"></div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-bottom">
                    <span class="product-price">₹${product.price}</span>
                </div>
                <div class="product-actions">
                    <button class="small-button" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="small-button buy" onclick="buyNow(${product.id})">Buy Now</button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });

    document.getElementById("product-total").textContent = productList.length;
    document.getElementById("empty-message").classList.toggle("hidden", productList.length !== 0);
}

// Search products and filter them by category.
function filterProducts() {
    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function(product) {
        const matchesName = product.name.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
        return matchesName && matchesCategory;
    });

    displayProducts(filteredProducts);
}

// Add a product to the cart. If it is already there, increase its quantity.
function addToCart(productId) {
    const selectedProduct = products.find(function(product) {
        return product.id === productId;
    });

    const cartProduct = cart.find(function(item) {
        return item.id === productId;
    });

    if (cartProduct) {
        cartProduct.quantity = cartProduct.quantity + 1;
    } else {
        cart.push({ ...selectedProduct, quantity: 1 });
    }

    updateCart();
}

// Buy Now adds one item and opens the cart.
function buyNow(productId) {
    addToCart(productId);
    openCart();
}

// Change the quantity of an item in the cart.
function changeQuantity(productId, change) {
    const item = cart.find(function(product) {
        return product.id === productId;
    });

    if (item) {
        item.quantity = item.quantity + change;

        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Remove an item from the cart.
function removeFromCart(productId) {
    cart = cart.filter(function(item) {
        return item.id !== productId;
    });
    updateCart();
}

// Calculate the total price of all items.
function calculateTotal() {
    let total = 0;

    cart.forEach(function(item) {
        total = total + (item.price * item.quantity);
    });

    return total;
}

// Update cart items, item count and total amount on the page.
function updateCart() {
    cartItems.innerHTML = "";
    let totalItems = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add a product to get started.</p>';
    }

    cart.forEach(function(item) {
        totalItems = totalItems + item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <div class="cart-item-art"><img src="${item.image}" alt="${item.name}"></div>
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price} each</p>
                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)" aria-label="Decrease quantity">−</button>
                    <strong>${item.quantity}</strong>
                    <button onclick="changeQuantity(${item.id}, 1)" aria-label="Increase quantity">+</button>
                </div>
                <button class="remove-button" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
            <strong>₹${item.price * item.quantity}</strong>
        `;
        cartItems.appendChild(row);
    });

    cartCount.textContent = totalItems;
    cartTotal.textContent = "₹" + calculateTotal();
    document.getElementById("checkout-total").textContent = "₹" + calculateTotal();
    document.getElementById("checkout-button").disabled = cart.length === 0;
}

// Open and close the cart panel.
function openCart() {
    document.getElementById("cart-panel").classList.add("open");
    document.getElementById("cart-panel").setAttribute("aria-hidden", "false");
    document.getElementById("cart-overlay").classList.remove("hidden");
}

function closeCart() {
    document.getElementById("cart-panel").classList.remove("open");
    document.getElementById("cart-panel").setAttribute("aria-hidden", "true");
    document.getElementById("cart-overlay").classList.add("hidden");
}

// Start the checkout process.
function openCheckout() {
    if (cart.length === 0) {
        return;
    }

    closeCart();
    document.getElementById("checkout-modal").classList.remove("hidden");
}

function closeCheckout() {
    document.getElementById("checkout-modal").classList.add("hidden");
}

// When the form is submitted, show a order confirmation.
document.getElementById("checkout-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const orderNumber = "MM-" + Math.floor(1000 + Math.random() * 9000);
    document.getElementById("order-id").textContent = orderNumber;

    closeCheckout();
    document.getElementById("success-modal").classList.remove("hidden");

    // Empty the cart after the sample order is completed.
    cart = [];
    updateCart();
    this.reset();
});

// Button and search events.
document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
document.getElementById("cart-overlay").addEventListener("click", closeCart);
document.getElementById("checkout-button").addEventListener("click", openCheckout);
document.getElementById("close-checkout").addEventListener("click", closeCheckout);

document.getElementById("continue-shopping").addEventListener("click", function() {
    document.getElementById("success-modal").classList.add("hidden");
    document.getElementById("medicines").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", filterProducts);

// When a category button is clicked, mark it active and filter products.
document.getElementById("category-filters").addEventListener("click", function(event) {
    if (event.target.classList.contains("filter-button")) {
        document.querySelectorAll(".filter-button").forEach(function(button) {
            button.classList.remove("active");
        });

        event.target.classList.add("active");
        selectedCategory = event.target.dataset.category;
        filterProducts();
    }
});

// Display all products when the page first opens.
displayProducts(products);
updateCart();
