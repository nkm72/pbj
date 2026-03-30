// Products Data
const products = [
    {
        id: 1,
        name: 'Creamy Classic (500g)',
        price: 499.00,
        image: 'images/creamy.png',
        desc: 'Silky smooth perfection. Double-ground roasted peanuts.'
    },
    {
        id: 2,
        name: 'Crunchy Gold (500g)',
        price: 549.00,
        image: 'images/crunchy.png',
        desc: 'Packed with roasted peanut bits for the ultimate crunch.'
    },
    {
        id: 3,
        name: 'Dark Choco Infusion (1kg)',
        price: 649.00,
        image: 'images/choco.png',
        desc: 'Blended with 70% dark cocoa for a decadent treat.'
    },
    {
        id: 4,
        name: 'Honey Roasted (500g)',
        price: 599.00,
        image: 'images/honey.png',
        desc: 'Sweetened naturally with raw organic honey.'
    },
    {
        id: 5,
        name: 'Almond Butter Classic (500g)',
        price: 799.00,
        image: 'images/almond.png',
        desc: 'Pure stone-ground premium California almonds.'
    },
    {
        id: 6,
        name: 'Cashew Butter Premium (500g)',
        price: 849.00,
        image: 'images/cashew.png',
        desc: 'Sweet and creamy roasted cashews.'
    },
    {
        id: 7,
        name: 'Pistachio Butter Luxury (500g)',
        price: 999.00,
        image: 'images/pistachio.png',
        desc: 'Earthy, vibrant, and incredibly rich pistachio cream.'
    },
    {
        id: 8,
        name: 'Hazelnut Cocoa Spread (500g)',
        price: 699.00,
        image: 'images/hazelnut.png',
        desc: 'Rich roasted hazelnuts blended with exquisite dark cocoa.'
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];

// DOM Elements
const gridContainer = document.getElementById('products-grid');
const cartToggle = document.getElementById('cart-toggle');
const cartOverlay = document.getElementById('cart-overlay');
const cartDrawer = document.getElementById('cart-drawer');
const closeCartBtn = document.getElementById('close-cart');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');

const checkoutBtn = document.getElementById('checkout-btn');
const paymentModal = document.getElementById('payment-modal');
const closePayment = document.getElementById('close-payment');
const modalTotalPrice = document.getElementById('modal-total-price');
const mockPaymentForm = document.getElementById('mock-payment-form');
const paymentSuccess = document.getElementById('payment-success');
const continueShoppingBtn = document.getElementById('continue-shopping');
const header = document.getElementById('navbar');

// Initialize Icons
lucide.createIcons();

// Header Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Render Products
function renderProducts() {
    if (!gridContainer) return;

    gridContainer.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card glass-panel';
        
        const cleanName = product.name.replace(/\s\([^)]+\)/, ''); // Remove existing (500g)
        
        card.innerHTML = `
            <div class="product-img-wrap">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${cleanName}</h3>
                <p class="section-desc" style="font-size: 0.9rem; margin-bottom: 1rem;">${product.desc}</p>
                
                <div style="display:flex; gap: 0.5rem; margin-bottom: 1.5rem;">
                    <button class="btn-weight active" onclick="updateCardVariant(this, ${product.price}, '500g')" style="flex:1; padding: 0.5rem; border: 1px solid var(--color-primary); background:var(--color-primary-glow); border-radius: 8px; color:var(--color-primary); cursor:pointer; font-weight:600; transition:var(--transition);">500g</button>
                    <button class="btn-weight" onclick="updateCardVariant(this, ${product.price * 1.8}, '1kg')" style="flex:1; padding: 0.5rem; border: 1px solid rgba(255,255,255,0.1); background:var(--color-surface); border-radius: 8px; color:var(--color-text-muted); cursor:pointer; font-weight:600; transition:var(--transition);">1kg</button>
                </div>
                
                <div class="product-price" style="font-size: 1.35rem; margin-bottom: 1.5rem;">₹${product.price.toFixed(2)}</div>
                <button class="btn btn-primary w-100 add-to-cart-btn" data-id="${product.id}" data-size="500g" data-price="${product.price}">Add to Cart</button>
            </div>
        `;
        
        // Attach listener to Add to Cart
        const addBtn = card.querySelector('.add-to-cart-btn');
        addBtn.addEventListener('click', () => {
             const size = addBtn.getAttribute('data-size');
             const price = parseFloat(addBtn.getAttribute('data-price'));
             addVariantToCart(product.id, size, price, cleanName);
        });

        gridContainer.appendChild(card);
    });
}

window.updateCardVariant = (btn, newPrice, size) => {
    // Reset siblings
    const parent = btn.parentElement;
    parent.querySelectorAll('.btn-weight').forEach(b => {
        b.style.borderColor = 'rgba(255,255,255,0.1)';
        b.style.background = 'var(--color-surface)';
        b.style.color = 'var(--color-text-muted)';
        b.classList.remove('active');
    });
    // Active style
    btn.style.borderColor = 'var(--color-primary)';
    btn.style.background = 'var(--color-primary-glow)';
    btn.style.color = 'var(--color-primary)';
    btn.classList.add('active');
    
    // Update price and button data
    const infoDiv = parent.parentElement;
    const priceDiv = infoDiv.querySelector('.product-price');
    const addBtn = infoDiv.querySelector('.add-to-cart-btn');
    
    priceDiv.innerText = '₹' + newPrice.toFixed(2);
    addBtn.setAttribute('data-size', size);
    addBtn.setAttribute('data-price', newPrice);
};

window.addVariantToCart = (productId, size, price, cleanName) => {
    const product = products.find(p => p.id === productId);
    const variantId = productId + '-' + size;
    const existingItem = cart.find(item => item.variantId === variantId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ 
            ...product, 
            variantId: variantId,
            name: cleanName + ' (' + size + ')',
            price: price,
            quantity: 1 
        });
    }

    localStorage.setItem('aura_cart', JSON.stringify(cart));
    updateCartUI();

    // Visual feedback
    cartToggle.classList.add('pulse-anim');
    setTimeout(() => cartToggle.classList.remove('pulse-anim'), 300);
};

// Legacy method for standard operations
window.addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    addVariantToCart(productId, '500g', product.price, product.name.replace(/\s\([^)]+\)/, ''));
};

window.removeFromCart = (variantId) => {
    cart = cart.filter(item => item.variantId !== variantId);
    localStorage.setItem('aura_cart', JSON.stringify(cart));
    updateCartUI();
};

window.updateQty = (variantId, delta) => {
    const item = cart.find(p => p.variantId === variantId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(p => p.variantId !== variantId);
        }
        localStorage.setItem('aura_cart', JSON.stringify(cart));
        updateCartUI();
    }
};

function updateCartUI() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    if (cartCount) cartCount.innerText = count;

    if (cart.length === 0) {
        if(cartItemsContainer) cartItemsContainer.innerHTML = `<div class="empty-cart-msg">Your cart is perfectly empty. Let's add some PB!</div>`;
        if(cartTotalPrice) cartTotalPrice.innerText = '₹0.00';
    } else {
        if(cartItemsContainer) cartItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const cartItemHTML = `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div style="display:flex; justify-content: space-between; align-items: center; margin-top: 0.5rem;">
                            <div class="qty-control" style="display:flex; gap:0.5rem; align-items:center;">
                                <button class="qty-btn" onclick="updateQty('${item.variantId || item.id}', -1)" style="padding:0.2rem 0.6rem; background:rgba(255,255,255,0.05); border:1px solid var(--color-border); color:#fff; border-radius:4px; cursor:pointer;">-</button>
                                <span style="font-weight:600; font-size: 0.95rem;">${item.quantity}</span>
                                <button class="qty-btn" onclick="updateQty('${item.variantId || item.id}', 1)" style="padding:0.2rem 0.6rem; background:rgba(255,255,255,0.05); border:1px solid var(--color-border); color:#fff; border-radius:4px; cursor:pointer;">+</button>
                            </div>
                            <p style="font-size: 1.1rem;">₹${itemTotal.toFixed(2)}</p>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart('${item.variantId || item.id}')">
                        <i data-lucide="trash-2" style="width:18px;height:18px;"></i>
                    </button>
                </div>
            `;
            if(cartItemsContainer) cartItemsContainer.insertAdjacentHTML('beforeend', cartItemHTML);
        });

        if(cartTotalPrice) cartTotalPrice.innerText = `₹${total.toFixed(2)}`;
        lucide.createIcons();
    }

    // Dedicated Cart Page UI
    const pageCartContainer = document.getElementById('page-cart-items');
    if (pageCartContainer) {
        const pageCartTotal = document.getElementById('page-cart-total');
        const pageSummaryTotal = document.getElementById('page-summary-total');
        
        if (cart.length === 0) {
            pageCartContainer.innerHTML = '<tr><td colspan="5" class="text-center" style="padding: 3rem; color:var(--color-text-muted)">Your cart is perfectly empty. <br><a href="shop.html" class="btn btn-secondary mt-4">Return to Shop</a></td></tr>';
            if(pageCartTotal) pageCartTotal.innerText = '₹0.00';
            if(pageSummaryTotal) pageSummaryTotal.innerText = '₹0.00';
        } else {
            pageCartContainer.innerHTML = '';
            let total = 0;
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                pageCartContainer.innerHTML += `
                    <tr>
                        <td>
                            <div class="page-cart-item">
                                <img src="${item.image}" alt="${item.name}" class="page-cart-img">
                                <span class="page-cart-title">${item.name}</span>
                            </div>
                        </td>
                        <td>
                            <div class="qty-control">
                                <button class="qty-btn" onclick="updateQty('${item.variantId || item.id}', -1)">-</button>
                                <span>${item.quantity}</span>
                                <button class="qty-btn" onclick="updateQty('${item.variantId || item.id}', 1)">+</button>
                            </div>
                        </td>
                        <td>₹${item.price.toFixed(2)}</td>
                        <td>₹${itemTotal.toFixed(2)}</td>
                        <td>
                            <button class="cart-item-remove" onclick="removeFromCart('${item.variantId || item.id}')">
                                <i data-lucide="trash-2" style="width:20px;height:20px;"></i>
                            </button>
                        </td>
                    </tr>
                `;
            });
            if(pageCartTotal) pageCartTotal.innerText = `₹${total.toFixed(2)}`;
            if(pageSummaryTotal) pageSummaryTotal.innerText = `₹${(total > 0 ? total + 50.0 : 0).toFixed(2)}`;
        }
        lucide.createIcons();
    }

    // Checkout Page UI
    const checkoutContainer = document.getElementById('checkout-items');
    if (checkoutContainer) {
        const checkoutTotal = document.getElementById('checkout-total');
        checkoutContainer.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            checkoutContainer.innerHTML += `
                <div style="display:flex; justify-content: space-between; margin-bottom: 1rem; align-items: center;">
                    <div style="display:flex; align-items:center; gap: 1rem;">
                        <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; border-radius: 10px; object-fit: cover; border: 1px solid rgba(255,255,255,0.1);">
                        <div>
                            <h4 style="margin-bottom:0.2rem; font-family: var(--font-heading);">${item.name}</h4>
                            <span style="color:var(--color-text-muted); font-size:0.85rem;">Qty: ${item.quantity}</span>
                        </div>
                    </div>
                    <strong>₹${itemTotal.toFixed(2)}</strong>
                </div>
            `;
        });
        if(checkoutTotal) checkoutTotal.innerText = `₹${(total > 0 ? total + 50.0 : 0).toFixed(2)}`;
    }
}

// UI Toggles
function openCart() {
    cartOverlay.classList.add('active');
    cartDrawer.classList.add('active');
}

function closeCart() {
    cartOverlay.classList.remove('active');
    cartDrawer.classList.remove('active');
}

if (cartToggle) cartToggle.addEventListener('click', openCart);
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

// Payment Integration Navigation
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Your cart is empty. Add some PB first!");
            return;
        }
        window.location.href = 'checkout.html';
    });
}

function closePaymentModal() {
    if(paymentModal) paymentModal.classList.remove('active');
}

if (closePayment) closePayment.addEventListener('click', closePaymentModal);

if (mockPaymentForm) {
    mockPaymentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate API call
    const btn = mockPaymentForm.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    btn.innerText = "Processing...";
    btn.disabled = true;

    setTimeout(() => {
        mockPaymentForm.classList.add('hidden');
        paymentSuccess.classList.remove('hidden');
        
        // Clear cart
        cart = [];
        localStorage.setItem('aura_cart', JSON.stringify(cart));
        updateCartUI();
        lucide.createIcons();
    }, 1500);
    });
}

if (continueShoppingBtn) {
    continueShoppingBtn.addEventListener('click', () => {
        closePaymentModal();
    });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    if (gridContainer) {
        renderProducts();
    }
    updateCartUI();
});
