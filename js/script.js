// Advanced Product Data for Glomora
const products = [
    {
        id: 1,
        name: "Imperial Silk Heritage Saree",
        category: "Saree",
        price: "₹24,999",
        image: "assets/img/saree.png"
    },
    {
        id: 2,
        name: "Ivory Chikankari Ethnic Set",
        category: "Ethnic Wear",
        price: "₹8,499",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=1974&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Midnight Silk Evening Gown",
        category: "Western Wear",
        price: "₹12,299",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=2073&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Sculpted High-Rise Denim",
        category: "Jeans",
        price: "₹4,599",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1974&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Ethereal Sequin Party Dress",
        category: "Partywear",
        price: "₹15,000",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=2008&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Victorian Lace Blouse",
        category: "Tops",
        price: "₹3,299",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2040&auto=format&fit=crop"
    },
    {
        id: 7,
        name: "Kashmiri Pheron Heritage",
        category: "Ethnic Wear",
        price: "₹18,500",
        image: "https://images.unsplash.com/photo-1621185135671-229f250a821e?q=80&w=1974&auto=format&fit=crop"
    },
    {
        id: 8,
        name: "Celestial Tulle Skirt",
        category: "Western Wear",
        price: "₹6,999",
        image: "https://images.unsplash.com/photo-1518767763163-529fe73887c9?q=80&w=1974&auto=format&fit=crop"
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('glomora_cart')) || [];

// DOM Elements
const productList = document.getElementById('product-list');
const cartIcon = document.getElementById('cart-icon');
const cartDrawer = document.getElementById('cart-drawer');
const closeCart = document.getElementById('close-cart');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalAmount = document.getElementById('cart-total-amount');
const cartCountBadges = document.querySelectorAll('#cart-count, #cart-count-title');
const nav = document.getElementById('navbar');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    setupEventListeners();
    handleNavbarScroll();
    observeAnimations();
});

// Render Products
function renderProducts() {
    if (!productList) return;

    productList.innerHTML = products.map(product => `
        <div class="product-card reveal-on-scroll">
            <div class="product-img-container">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Bag</button>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${product.price}</p>
            </div>
        </div>
    `).join('');
}

// Event Listeners
function setupEventListeners() {
    if (cartIcon) cartIcon.addEventListener('click', openCart);
    if (closeCart) closeCart.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            alert(`Thank you for joining our inner circle, ${email}!`);
            newsletterForm.reset();
        });
    }
}

// Cart Logic
window.addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    cart.push(product);
    saveCart();
    updateCartUI();
    openCart();
};

window.removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
};

function saveCart() {
    localStorage.setItem('glomora_cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update Badge Counts
    cartCountBadges.forEach(badge => {
        badge.textContent = cart.length;
    });

    // Render Items
    if (cartItemsContainer) {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div style="height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #999;">
                    <i class="fa-solid fa-bag-shopping" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.2;"></i>
                    <p>Your shopping bag is empty</p>
                    <button onclick="closeCart()" style="margin-top: 2rem; background: none; border: 1px solid #ddd; padding: 0.8rem 2rem; cursor: pointer; text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Start Shopping</button>
                </div>
            `;
        } else {
            cartItemsContainer.innerHTML = cart.map((item, index) => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.price}</p>
                        <button onclick="removeFromCart(${index})" style="background: none; border: none; font-size: 0.7rem; text-decoration: underline; color: #999; cursor: pointer; margin-top: 0.5rem;">Remove</button>
                    </div>
                </div>
            `).join('');
        }
    }

    // Update Total
    const total = cart.reduce((sum, item) => {
        const p = parseInt(item.price.replace(/[₹,]/g, ''));
        return sum + p;
    }, 0);
    if (cartTotalAmount) {
        cartTotalAmount.textContent = `₹${total.toLocaleString()}`;
    }
}

function openCart() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

window.closeCart = () => {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
};

// UI Enhancements
function handleNavbarScroll() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

// Scroll Reveal Observer
function observeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.2, 1, 0.3, 1)';
        observer.observe(el);
    });
}
