// Initialize Telegram Web App
const tg = window.Telegram.WebApp;
tg.expand();
tg.enableClosingConfirmation();

// App state
let state = {
    cart: [],
    currentProduct: null,
    searchQuery: ''
};

// Product data
const products = {
    jewelry: [
        {
            id: 1,
            name: "Кільце з діамантом",
            price: 5000,
            category: "jewelry",
            description: "Елегантне кільце з натуральним діамантом височної якості. Виготовлене з білого золота 585 проби. Ідеально підходить для особливих подій та щоденного носіння.",
            features: ["Натуральний діамант 0.5 карат", "Золото 585 проби", "Італійська якість", "Гарантія 2 роки"],
            material: "Біле золото",
            size: "17-19",
            delivery: "1-3 дні"
        },
        {
            id: 2,
            name: "Сережки золоті",
            price: 3000,
            category: "jewelry",
            description: "Класичні золоті сережки з діамантовими вставками. Витончений дизайн для щоденного носіння. Комфортні застібки.",
            features: ["Золото 585 проби", "Діамантові вставки", "Гіпоалергенні", "Комфортне носіння"],
            material: "Жовте золото",
            size: "Standard",
            delivery: "1-3 дні"
        },
        {
            id: 3,
            name: "Браслет срібний",
            price: 2000,
            category: "jewelry",
            description: "Стильний срібний браслет з гравіюванням. Унікальний дизайн для сучасних людей. Регульований розмір.",
            features: ["Срібло 925 проби", "Гравіювання", "Регульований розмір", "Антиалергенний"],
            material: "Срібло 925",
            size: "Універсальний",
            delivery: "2-4 дні"
        },
        {
            id: 4,
            name: "Підвіска з сапфіром",
            price: 4500,
            category: "jewelry",
            description: "Розкішна підвіска з натуральним сапфіром. Вишуканий вибір для особливих моментів. Доставляється в подарунковій упаковці.",
            features: ["Натуральний сапфір", "Золото 585 проби", "Ексклюзивний дизайн", "Подарункова упаковка"],
            material: "Жовте золото",
            size: "3 см",
            delivery: "1-3 дні"
        }
    ],
    watches: [
        {
            id: 5,
            name: "Годинник Rolex",
            price: 10000,
            category: "watches",
            description: "Легендарний годинник Rolex з автоматичним механізмом. Символ статусу та неперевершеної якості. Водостійкість 100 метрів.",
            features: ["Автоматичний механізм", "Водостійкість 100м", "Сапфірове скло", "Швейцарська якість"],
            material: "Нержавіюча сталь",
            size: "41 мм",
            delivery: "3-5 днів"
        },
        {
            id: 6,
            name: "Годинник Casio",
            price: 2000,
            category: "watches",
            description: "Надійний годинник Casio з цифровим дисплеєм. Ідеальний вибір для активного способу життя. Багатофункціональний.",
            features: ["Цифровий дисплей", "Водостійкість 50м", "Таймер і секундомір", "Підсвітка"],
            material: "Пластик/метал",
            size: "45 мм",
            delivery: "1-2 дні"
        },
        {
            id: 7,
            name: "Годинник Apple Watch",
            price: 8000,
            category: "watches",
            description: "Інноваційний розумний годинник Apple Watch. Поєднує в собі стиль та передові технології. Моніторинг здоров'я.",
            features: ["Сенсорний дисплей", "Моніторинг здоров'я", "Інтеграція з iPhone", "До 18 год роботи"],
            material: "Алюміній",
            size: "44 мм",
            delivery: "2-4 дні"
        },
        {
            id: 8,
            name: "Годинник Tissot",
            price: 6000,
            category: "watches",
            description: "Елегантний годинник Tissot з механічним механізмом. Класика швейцарського годинникарства. Крокодиловий ремінець.",
            features: ["Механічний механізм", "Швейцарська якість", "Крокодиловий ремінець", "Сапфірове скло"],
            material: "Нержавіюча сталь",
            size: "40 мм",
            delivery: "3-5 днів"
        }
    ]
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadProducts();
    updateCartUI();
    
    // Set up main button
    tg.MainButton.setText('Перейти до кошика');
    tg.MainButton.onClick(showCart);
});

// Initialize app functionality
function initializeApp() {
    // Navigation tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
            
            // Update active tab
            document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Category tabs
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            showCategory(category);
            
            // Update active tab
            document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // CTA buttons with data-section attribute
    document.querySelectorAll('.cta-button[data-section]').forEach(btn => {
        btn.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
            
            // Update active tab
            document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
            document.querySelector(`.nav-tab[data-section="${sectionId}"]`).classList.add('active');
        });
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    searchInput.addEventListener('input', function() {
        state.searchQuery = this.value.toLowerCase();
        filterProducts();
    });
    
    // Modal close button
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    document.getElementById('productModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
}

// Show section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Special handling for cart section
    if (sectionId === 'cart') {
        updateCartUI();
    }
}

// Show category
function showCategory(category) {
    // Hide all product grids
    document.querySelectorAll('.products-grid').forEach(grid => {
        grid.classList.remove('active');
    });
    
    // Show selected category
    document.getElementById(category).classList.add('active');
    
    // Reset search when changing category
    document.querySelector('.search-box input').value = '';
    state.searchQuery = '';
    filterProducts();
}

// Load products into the DOM
function loadProducts() {
    // Load jewelry products
    const jewelryGrid = document.getElementById('jewelry');
    products.jewelry.forEach(product => {
        jewelryGrid.appendChild(createProductCard(product));
    });
    
    // Load watch products
    const watchesGrid = document.getElementById('watches');
    products.watches.forEach(product => {
        watchesGrid.appendChild(createProductCard(product));
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card chrome-card';
    card.setAttribute('data-name', product.name.toLowerCase());
    card.innerHTML = `
        <div class="product-image">
            <i class="fas ${product.category === 'jewelry' ? 'fa-gem' : 'fa-clock'}"></i>
            <div class="product-badge">Новинка</div>
        </div>
        <div class="product-info">
            <div class="product-title">${product.name}</div>
            <div class="product-price">${product.price} грн</div>
            <div class="product-actions">
                <button class="btn-secondary view-details" data-id="${product.id}">
                    <i class="fas fa-eye"></i>
                    <span>Деталі</span>
                </button>
                <button class="btn-primary add-to-cart" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i>
                    <span>Купити</span>
                </button>
            </div>
        </div>
    `;
    
    // Add event listeners
    card.querySelector('.view-details').addEventListener('click', () => showProductDetails(product.id));
    card.querySelector('.add-to-cart').addEventListener('click', () => addToCart(product.id));
    
    return card;
}

// Filter products based on search query
function filterProducts() {
    const activeCategory = document.querySelector('.category-tab.active').getAttribute('data-category');
    const productGrid = document.getElementById(activeCategory);
    const productCards = productGrid.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const productName = card.getAttribute('data-name');
        if (productName.includes(state.searchQuery)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Show product details in modal
function showProductDetails(productId) {
    const product = [...products.jewelry, ...products.watches].find(p => p.id === productId);
    if (!product) return;
    
    state.currentProduct = product;
    
    const modalBody = document.querySelector('.modal-body');
    modalBody.innerHTML = `
        <div class="product-image large" style="height: 200px; margin-bottom: 24px;">
            <i class="fas ${product.category === 'jewelry' ? 'fa-gem' : 'fa-clock'}" style="font-size: 64px;"></i>
        </div>
        <h2 style="margin-bottom: 12px; font-size: 24px;">${product.name}</h2>
        <div class="product-price large" style="font-size: 28px; margin-bottom: 20px;">${product.price} грн</div>
        <p style="margin-bottom: 24px; line-height: 1.6; color: var(--text-secondary);">${product.description}</p>
        
        <div class="product-specs" style="margin-bottom: 24px;">
            <h3 style="margin-bottom: 12px; font-size: 18px;">Характеристики</h3>
            <div class="specs-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                <div class="spec-item">
                    <span style="color: var(--text-muted);">Матеріал:</span>
                    <span style="font-weight: 600;">${product.material}</span>
                </div>
                <div class="spec-item">
                    <span style="color: var(--text-muted);">Розмір:</span>
                    <span style="font-weight: 600;">${product.size}</span>
                </div>
                <div class="spec-item">
                    <span style="color: var(--text-muted);">Доставка:</span>
                    <span style="font-weight: 600;">${product.delivery}</span>
                </div>
            </div>
        </div>
        
        <div class="product-features" style="margin-bottom: 30px;">
            <h3 style="margin-bottom: 12px; font-size: 18px;">Особливості</h3>
            <ul style="list-style: none; padding: 0;">
                ${product.features.map(feature => `
                    <li style="padding: 8px 0; border-bottom: 1px solid rgba(0,0,0,0.1); display: flex; align-items: center;">
                        <i class="fas fa-check" style="color: var(--mercury-accent); margin-right: 12px;"></i>
                        ${feature}
                    </li>
                `).join('')}
            </ul>
        </div>
        
        <button class="cta-button mercury-button add-to-cart-modal" style="width: 100%; padding: 18px;">
            <i class="fas fa-cart-plus"></i>
            <span>Додати до кошика</span>
        </button>
    `;
    
    // Add event listener to modal add to cart button
    modalBody.querySelector('.add-to-cart-modal').addEventListener('click', () => {
        addToCart(productId);
        closeModal();
    });
    
    // Show modal
    document.getElementById('productModal').style.display = 'flex';
}

// Close modal
function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Add product to cart
function addToCart(productId) {
    const product = [...products.jewelry, ...products.watches].find(p => p.id === productId);
    if (!product) return;
    
    // Check if product already in cart
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Update UI
    updateCartUI();
    
    // Show toast notification
    showToast(`${product.name} додано до кошика`);
}

// Remove product from cart
function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    updateCartUI();
    showToast('Товар видалено з кошика');
}

// Update product quantity in cart
function updateQuantity(productId, change) {
    const item = state.cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
    }
}

// Update cart UI
function updateCartUI() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartEmpty = document.querySelector('.cart-empty');
    const cartCount = document.querySelector('.cart-count');
    const totalPrice = document.querySelector('.total-price');
    const subtotal = document.getElementById('subtotal');
    const totalItems = document.getElementById('total-items');
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    // Update cart count
    const itemsCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = itemsCount;
    totalItems.textContent = itemsCount;
    
    // Show/hide empty cart message
    if (state.cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartItemsContainer.innerHTML = '';
        checkoutBtn.disabled = true;
    } else {
        cartEmpty.style.display = 'none';
        
        // Render cart items
        cartItemsContainer.innerHTML = '';
        state.cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item chrome-card';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <i class="fas ${item.category === 'jewelry' ? 'fa-gem' : 'fa-clock'}"></i>
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price} грн</div>
                </div>
                <div class="cart-item-actions">
                    <button class="quantity-btn decrease" data-id="${item.id}">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="remove-btn" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            // Add event listeners
            cartItem.querySelector('.decrease').addEventListener('click', () => updateQuantity(item.id, -1));
            cartItem.querySelector('.increase').addEventListener('click', () => updateQuantity(item.id, 1));
            cartItem.querySelector('.remove-btn').addEventListener('click', () => removeFromCart(item.id));
            
            cartItemsContainer.appendChild(cartItem);
        });
        
        checkoutBtn.disabled = false;
    }
    
    // Update prices
    const cartTotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = `${cartTotal} грн`;
    subtotal.textContent = `${cartTotal} грн`;
}

// Show toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = toast.querySelector('.toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Show cart section
function showCart() {
    showSection('cart');
    
    // Update active tab
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('.nav-tab[data-section="cart"]').classList.add('active');
}

// Handle checkout
function checkout() {
    if (state.cart.length === 0) return;
    
    const orderData = {
        products: state.cart,
        total: state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        timestamp: new Date().toISOString()
    };
    
    // In a real app, you would send this data to your backend
    tg.sendData(JSON.stringify(orderData));
    
    // Show confirmation
    showToast('Замовлення оформлено! Дякуємо за покупку!');
    
    // Clear cart
    state.cart = [];
    updateCartUI();
}

// Add checkout button handler
document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('.checkout-btn').addEventListener('click', checkout);
});

// Додаємо цей код на початок функції initializeApp() в script.js

// Заборона контекстного меню (правого кліку)
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    return false;
});

// Заборона перетягування
document.addEventListener('dragstart', function(e) {
    e.preventDefault();
    return false;
});

// Заборона виділення тексту (додатковий захист)
document.addEventListener('selectstart', function(e) {
    e.preventDefault();
    return false;
});

// Заборона копіювання
document.addEventListener('copy', function(e) {
    e.preventDefault();
    return false;
});

// Заборона вирізання
document.addEventListener('cut', function(e) {
    e.preventDefault();
    return false;
});

// Заборона вставки
document.addEventListener('paste', function(e) {
    e.preventDefault();
    return false;
});

// Додатковий захист від DevTools
document.addEventListener('keydown', function(e) {
    // Блокуємо F12
    if (e.key === 'F12') {
        e.preventDefault();
        return false;
    }
    
    // Блокуємо Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) {
        e.preventDefault();
        return false;
    }
    
    if (e.ctrlKey && e.key === 'u') {
        e.preventDefault();
        return false;
    }
});

// Покращена обробка кліків для кнопок
function setupButtonInteractions() {
    document.querySelectorAll('button, .btn-primary, .btn-secondary, .nav-tab, .category-tab').forEach(button => {
        // Видаляємо стандартний outline
        button.addEventListener('mousedown', (e) => {
            e.preventDefault();
        });
        
        // Додаємо кастомну анімацію натискання
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('touchcancel', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Викликаємо функцію налаштування кнопок
setupButtonInteractions();

// Додайте цей код в script.js після ініціалізації Telegram Web App
if (window.Telegram && window.Telegram.WebApp) {
    const tg = window.Telegram.WebApp;
    
    // Спроба відключити знімки екрану (працює не на всіх пристроях)
    try {
        // Це експериментальна функція, може не працювати
        if (tg.disableVerticalSwipes) {
            tg.disableVerticalSwipes();
        }
    } catch (e) {
        console.log('Screenshot protection not available');
    }
    
    // Включаємо повноекранний режим
    tg.expand();
    
    // Блокуємо закриття випадково
    tg.enableClosingConfirmation();
}