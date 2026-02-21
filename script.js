// Expanded menu
const foodItems = [
    {
        id: 1,
        name: "Wagyu Beef Burger",
        desc: "Premium A5 Wagyu beef, caramelized onions, truffle aioli, brioche bun",
        price: 24.99,
        img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500"
    },
    {
        id: 2,
        name: "Wild Mushroom Risotto",
        desc: "Creamy Arborio rice, porcini, shiitake, black truffle, parmesan",
        price: 18.50,
        img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500"
    },
    {
        id: 3,
        name: "Pan-Seared Atlantic Salmon",
        desc: "Line-caught salmon, asparagus, lemon-beurre blanc, micro herbs",
        price: 22.00,
        img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500"
    },
    {
        id: 4,
        name: "Black Truffle Tagliatelle",
        desc: "Fresh handmade pasta, cream, black truffle, 24-month Parmigiano",
        price: 28.90,
        img: "https://images.unsplash.com/photo-1627308595316-94b4e0b6d099?w=500"
    },
    {
        id: 5,
        name: "Filet Mignon with Red Wine Reduction",
        desc: "8oz center-cut filet, red wine jus, roasted garlic mash",
        price: 39.00,
        img: "https://images.unsplash.com/photo-1544025162-d766942659cb?w=500"
    },
    {
        id: 6,
        name: "Lobster Thermidor",
        desc: "Whole lobster, brandy cream sauce, gruyère crust",
        price: 48.50,
        img: "https://images.unsplash.com/photo-1627308594171-8a6c5a0c4e8a?w=500"
    }
];

const cocktails = [
    {
        id: 7,
        name: "Smoked Old Fashioned",
        desc: "Bourbon, maple syrup, Angostura bitters, hickory smoke",
        price: 14.00,
        img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500"
    },
    {
        id: 8,
        name: "Passionfruit Martini",
        desc: "Vanilla vodka, fresh passionfruit, passionfruit liqueur, prosecco float",
        price: 12.50,
        img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500"
    },
    {
        id: 9,
        name: "Espresso Martini",
        desc: "Vodka, fresh espresso, coffee liqueur, vanilla syrup",
        price: 13.00,
        img: "https://images.unsplash.com/photo-1575026044445-efc30d0c3e5f?w=500"
    },
    {
        id: 10,
        name: "Yuzu Negroni",
        desc: "Gin, Campari, sweet vermouth, yuzu cordial",
        price: 15.00,
        img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500"
    },
    {
        id: 11,
        name: "Lavender French 75",
        desc: "Gin, lemon, lavender syrup, champagne",
        price: 14.50,
        img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500"
    }
];

// Cart state
let cart = JSON.parse(localStorage.getItem('luxeeatsCart')) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('luxeeatsCart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count in navbar
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').innerText = count;
}

// Render menu items
function renderMenu(items, elementId) {
    const grid = document.getElementById(elementId);
    grid.innerHTML = items.map(item => `
        <div class="card" data-id="${item.id}">
            <img src="${item.img}" alt="${item.name}" loading="lazy">
            <div class="card-content">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px;">
                    <span class="price">$${item.price.toFixed(2)}</span>
                    <button class="cta-btn add-to-cart" style="padding:10px 18px; font-size:0.9rem;">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render cart contents
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align:center; color:#777; padding:40px 0;">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => {
            const total = (item.price * item.quantity).toFixed(2);
            return `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <strong>${item.name}</strong><br>
                        <small>$${item.price.toFixed(2)} × ${item.quantity}</small>
                    </div>
                    <div style="text-align:right;">
                        <strong>$${total}</strong><br>
                        <button class="remove-btn" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Subtotal
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
    document.getElementById('cart-subtotal').innerText = subtotal;

    // Event listeners for remove buttons
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            cart = cart.filter(item => item.id !== id);
            saveCart();
            renderCart();
        });
    });
}

// Toggle cart sidebar
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.classList.toggle('active');
    if (sidebar.classList.contains('active')) {
        renderCart();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderMenu(foodItems, 'food-grid');
    renderMenu(cocktails, 'cocktail-grid');
    updateCartCount();

    // Add to cart listeners
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.card');
            const id = parseInt(card.dataset.id);
            const item = [...foodItems, ...cocktails].find(i => i.id === id);

            if (!item) return;

            const existing = cart.find(i => i.id === id);
            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({ ...item, quantity: 1 });
            }

            saveCart();
            // Optional: visual feedback
            btn.textContent = "Added ✓";
            btn.style.background = "#4caf50";
            setTimeout(() => {
                btn.textContent = "Add to Cart";
                btn.style.background = "";
            }, 1500);
        });
    });
});