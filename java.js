// ELECTRO STORE - PRODUCT DATA

const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        category: "Smartphones",
        price: 999,
        rating: 5,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500"
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        category: "Smartphones",
        price: 799,
        rating: 5,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
        id: 3,
        name: "MacBook Air M2",
        category: "Laptops",
        price: 1099,
        rating: 5,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },
    {
        id: 4,
        name: "Wireless Headphones",
        category: "Audio",
        price: 89,
        rating: 4,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 5,
        name: "iPad Tablet",
        category: "Tablets",
        price: 499,
        rating: 5,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500"
    },
    {
        id: 6,
        name: "Gaming Controller",
        category: "Gaming",
        price: 65,
        rating: 4,
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=500"
    },
    {
        id: 7,
        name: "Digital Camera",
        category: "Cameras",
        price: 599,
        rating: 5,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 8,
        name: "Smart Watch",
        category: "Smartphones",
        price: 129,
        rating: 4,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    }
];


// SHOPPING CART

let cart = [];


// DISPLAY PRODUCTS

function displayProducts(items) {

    const productList = document.getElementById("product-list");

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = `
            <p class="col-span-full text-center text-gray-500 py-10">
                No products found!
            </p>
        `;
        return;
    }

    items.forEach(product => {

        productList.innerHTML += `

            <div class="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">

                <div class="bg-gray-50 p-4">

                    <img src="${product.image}"
                        alt="${product.name}"
                        class="w-full h-40 object-contain"
                        onerror="this.src='https://placehold.co/400x300?text=Product'">

                </div>

                <div class="p-4">

                    <p class="text-xs text-gray-400 mb-2">
                        ${product.category}
                    </p>

                    <h3 class="font-bold text-sm mb-2">
                        ${product.name}
                    </h3>

                    <p class="text-yellow-500 text-sm mb-3">
                        ${"★".repeat(product.rating)}
                        <span class="text-gray-300">${"★".repeat(5-product.rating)}</span>
                    </p>

                    <div class="flex justify-between items-center gap-2">

                        <span class="text-blue-600 font-bold">
                            $${product.price}
                        </span>

                        <button onclick="addToCart(${product.id})"
                            class="bg-blue-600 text-white px-3 py-2 rounded-lg text-xs hover:bg-blue-700">
                            Add +
                        </button>

                    </div>

                </div>

            </div>

        `;
    });
}


// ADD TO CART

function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    alert(product.name + " added to cart!");

}


// UPDATE CART

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;

    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="flex justify-between items-center gap-3 border-b py-4">

                <div>
                    <h3 class="font-bold text-sm">${item.name}</h3>
                    <p class="text-gray-500 text-sm">$${item.price}</p>
                </div>

                <div class="flex items-center gap-2">

                    <button onclick="changeQuantity(${item.id}, -1)"
                        class="bg-gray-200 px-3 py-1 rounded">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)"
                        class="bg-gray-200 px-3 py-1 rounded">
                        +
                    </button>

                    <button onclick="removeItem(${item.id})"
                        class="text-red-500 text-sm ml-1">
                        Delete
                    </button>

                </div>

            </div>

        `;

    });

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="text-center text-gray-500 py-8">
                Your shopping cart is empty.
            </p>
        `;

    }

    cartCount.textContent = count;

    cartTotal.textContent = "$" + total.toFixed(2);

}


// CHANGE QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeItem(id);

    } else {

        updateCart();

    }

}


// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


// OPEN AND CLOSE CART

function toggleCart() {

    const cartSection = document.getElementById("cart-section");

    cartSection.classList.toggle("hidden");

}


// SEARCH BOX

function toggleSearch() {

    const searchBox = document.getElementById("search-box");

    searchBox.classList.toggle("hidden");

}


// SEARCH PRODUCTS

document.getElementById("search-input")
    .addEventListener("input", function () {

        const value = this.value.toLowerCase();

        const filtered = products.filter(product =>

            product.name.toLowerCase().includes(value) ||

            product.category.toLowerCase().includes(value)

        );

        displayProducts(filtered);

    });


// FILTER CATEGORIES

function filterCategory(category) {

    const filtered = products.filter(product =>

        product.category === category

    );

    displayProducts(filtered);

    document.getElementById("shop").scrollIntoView({
        behavior: "smooth"
    });

}


// SHOW ALL PRODUCTS

function showAllProducts() {

    displayProducts(products);

}


// CHECKOUT

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    const total = cart.reduce((sum, item) =>

        sum + item.price * item.quantity, 0

    );

    alert(
        "Thank you for shopping!\n" +
        "Your total is: $" + total.toFixed(2) +
        "\nThis is a demo checkout."
    );

    cart = [];

    updateCart();

    toggleCart();

}


// INITIALIZE WEBSITE

displayProducts(products);

updateCart();