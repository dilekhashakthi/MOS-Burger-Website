//------------------------------------------------------------------------------
//                              NAVIGATION
//------------------------------------------------------------------------------

const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}

//------------------------------------------------------------------------------
//                          SHARED DATA - Menu Items
//------------------------------------------------------------------------------

const menuItems = [
    // Burgers
    { code: 'B1001', name: 'Classic Burger (Large)', price: 750.00, discount: 0, stock: 50, category: 'burgers', expiry: '2025-12-31' },
    { code: 'B1002', name: 'Classic Burger (Regular)', price: 1500.00, discount: 15, stock: 30, category: 'burgers', expiry: '2025-12-31' },
    { code: 'B1003', name: 'Turkey Burger', price: 1600.00, discount: 0, stock: 25, category: 'burgers', expiry: '2025-11-30' },
    { code: 'B1004', name: 'Chicken Burger (Large)', price: 1400.00, discount: 0, stock: 40, category: 'burgers', expiry: '2025-12-15' },
    { code: 'B1005', name: 'Chicken Burger (Regular)', price: 800.00, discount: 20, stock: 35, category: 'burgers', expiry: '2025-12-15' },
    { code: 'B1006', name: 'Cheese Burger (Large)', price: 1000.00, discount: 0, stock: 45, category: 'burgers', expiry: '2025-12-20' },
    { code: 'B1007', name: 'Cheese Burger (Regular)', price: 600.00, discount: 0, stock: 50, category: 'burgers', expiry: '2025-12-20' },
    { code: 'B1008', name: 'Bacon Burger', price: 650.00, discount: 15, stock: 20, category: 'burgers', expiry: '2025-11-25' },
    { code: 'B1009', name: 'Shawarma Burger', price: 800.00, discount: 0, stock: 30, category: 'burgers', expiry: '2025-12-10' },
    { code: 'B1010', name: 'Olive Burger', price: 1800.00, discount: 0, stock: 15, category: 'burgers', expiry: '2025-12-05' },
    { code: 'B1012', name: 'Double-Cheese Burger', price: 1250.00, discount: 20, stock: 28, category: 'burgers', expiry: '2025-12-18' },
    { code: 'B1013', name: 'Crispy Chicken Burger (Regular)', price: 1200.00, discount: 0, stock: 32, category: 'burgers', expiry: '2025-12-12' },
    { code: 'B1014', name: 'Crispy Chicken Burger (Large)', price: 1600.00, discount: 10, stock: 22, category: 'burgers', expiry: '2025-12-12' },
    { code: 'B1015', name: 'Paneer Burger', price: 900.00, discount: 0, stock: 18, category: 'burgers', expiry: '2025-11-28' },

    // Submarines
    { code: 'B1016', name: 'Crispy Chicken Submarine (Large)', price: 2000.00, discount: 0, stock: 20, category: 'submarines', expiry: '2025-12-30' },
    { code: 'B1017', name: 'Crispy Chicken Submarine (Regular)', price: 1500.00, discount: 0, stock: 25, category: 'submarines', expiry: '2025-12-30' },
    { code: 'B1018', name: 'Chicken Submarine (Large)', price: 1800.00, discount: 3, stock: 18, category: 'submarines', expiry: '2025-12-25' },
    { code: 'B1019', name: 'Chicken Submarine (Regular)', price: 1400.00, discount: 0, stock: 22, category: 'submarines', expiry: '2025-12-25' },
    { code: 'B1020', name: 'Grinder Submarine', price: 2300.00, discount: 0, stock: 12, category: 'submarines', expiry: '2025-12-22' },
    { code: 'B1021', name: 'Cheese Submarine', price: 2200.00, discount: 0, stock: 15, category: 'submarines', expiry: '2025-12-28' },
    { code: 'B1022', name: 'Double Cheese n Chicken Submarine', price: 1900.00, discount: 16, stock: 10, category: 'submarines', expiry: '2025-12-20' },
    { code: 'B1023', name: 'Special Horgie Submarine', price: 2800.00, discount: 0, stock: 8, category: 'submarines', expiry: '2025-12-15' },
    { code: 'B1024', name: 'MOS Special Submarine', price: 3000.00, discount: 0, stock: 10, category: 'submarines', expiry: '2025-12-31' },

    // Fries
    { code: 'B1025', name: 'Steak Fries (Large)', price: 1200.00, discount: 0, stock: 60, category: 'fries', expiry: '2025-12-31' },
    { code: 'B1026', name: 'Steak Fries (Medium)', price: 600.00, discount: 0, stock: 70, category: 'fries', expiry: '2025-12-31' },
    { code: 'B1027', name: 'French Fries (Large)', price: 800.00, discount: 0, stock: 65, category: 'fries', expiry: '2025-12-31' },
    { code: 'B1028', name: 'French Fries (Medium)', price: 650.00, discount: 0, stock: 75, category: 'fries', expiry: '2025-12-31' },
    { code: 'B1029', name: 'French Fries (Small)', price: 450.00, discount: 0, stock: 80, category: 'fries', expiry: '2025-12-31' },
    { code: 'B1030', name: 'Sweet Potato Fries (Large)', price: 600.00, discount: 0, stock: 40, category: 'fries', expiry: '2025-12-31' },

    // Pasta
    { code: 'B1031', name: 'Chicken n Cheese Pasta', price: 1600.00, discount: 15, stock: 25, category: 'pasta', expiry: '2025-12-10' },
    { code: 'B1032', name: 'Chicken Penne Pasta', price: 1700.00, discount: 0, stock: 20, category: 'pasta', expiry: '2025-12-10' },
    { code: 'B1033', name: 'Ground Turkey Pasta Bake', price: 2900.00, discount: 10, stock: 15, category: 'pasta', expiry: '2025-12-08' },
    { code: 'B1034', name: 'Creamy Shrimp Pasta', price: 2000.00, discount: 0, stock: 18, category: 'pasta', expiry: '2025-11-30' },
    { code: 'B1035', name: 'Lemon Butter Pasta', price: 1950.00, discount: 0, stock: 22, category: 'pasta', expiry: '2025-12-05' },
    { code: 'B1036', name: 'Tagliatelle Pasta', price: 2400.00, discount: 1, stock: 12, category: 'pasta', expiry: '2025-12-12' },
    { code: 'B1037', name: 'Baked Ravioli', price: 2000.00, discount: 1, stock: 16, category: 'pasta', expiry: '2025-12-12' },

    // Chicken
    { code: 'B1038', name: 'Fried Chicken (Small)', price: 1200.00, discount: 0, stock: 35, category: 'chicken', expiry: '2025-12-15' },
    { code: 'B1039', name: 'Fried Chicken (Regular)', price: 2300.00, discount: 10, stock: 28, category: 'chicken', expiry: '2025-12-15' },
    { code: 'B1040', name: 'Fried Chicken (Large)', price: 3100.00, discount: 5, stock: 20, category: 'chicken', expiry: '2025-12-15' },
    { code: 'B1041', name: 'Hot Wings (Large)', price: 2400.00, discount: 0, stock: 30, category: 'chicken', expiry: '2025-12-20' },
    { code: 'B1042', name: 'Devilled Chicken (Large)', price: 900.00, discount: 0, stock: 25, category: 'chicken', expiry: '2025-12-18' },
    { code: 'B1043', name: 'BBQ Chicken (Regular)', price: 2100.00, discount: 0, stock: 22, category: 'chicken', expiry: '2025-12-22' },

    // Beverages
    { code: 'B1044', name: 'Pepsi (330ml)', price: 990.00, discount: 5, stock: 100, category: 'beverages', expiry: '2026-06-30' },
    { code: 'B1045', name: 'Coca-Cola (330ml)', price: 1230.00, discount: 0, stock: 120, category: 'beverages', expiry: '2026-06-30' },
    { code: 'B1046', name: 'Sprite (330ml)', price: 1500.00, discount: 3, stock: 110, category: 'beverages', expiry: '2026-06-30' },
    { code: 'B1047', name: 'Mirinda (330ml)', price: 850.00, discount: 7, stock: 90, category: 'beverages', expiry: '2026-06-30' }
];

//------------------------------------------------------------------------------
//                                  MENU PAGE
//------------------------------------------------------------------------------

if (document.getElementById('itemsGrid')) {
    let currentFilter = 'all';
    let editingIndex = -1;

    function getExpiryStatus(expiryDate) {
        const today = new Date("2025-10-08");
        const expiry = new Date(expiryDate);
        return expiry < today;
    }

    function createItemCard(item, index) {
        const isExpired = getExpiryStatus(item.expiry);
        const finalPrice = item.discount > 0 ? (item.price * (1 - item.discount / 100)).toFixed(2) : item.price.toFixed(2);

        return `
            <div class="item-card ${isExpired ? 'expired' : ''}" data-category="${item.category}">
                ${isExpired ? '<div class="expired-tag">EXPIRED</div>' :
                item.discount > 0 ? `<div class="discount-tag">${item.discount}% OFF</div>` : ''}
                <div class="item-header">
                    <div class="item-code">${item.code}</div>
                    <div class="item-name">${item.name}</div>
                </div>
                <div class="item-details">
                    <div class="detail-row">
                        <span class="detail-label">Price:</span>
                        <span class="detail-value price">LKR ${finalPrice}</span>
                    </div>
                    ${item.discount > 0 ? `
                    <div class="detail-row">
                        <span class="detail-label">Original:</span>
                        <span class="detail-value" style="text-decoration: line-through; color: #999;">LKR ${item.price.toFixed(2)}</span>
                    </div>
                    ` : ''}
                    <div class="detail-row">
                        <span class="detail-label">Stock:</span>
                        <span class="detail-value">${item.stock} units</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Expiry:</span>
                        <span class="detail-value">${item.expiry}</span>
                    </div>
                </div>
                <div class="card-actions">
                    <button class="btn btn-edit" onclick="editItem(${index})">Edit</button>
                    <button class="btn btn-delete" onclick="deleteItem(${index})">Delete</button>
                </div>
            </div>
        `;
    }

    function renderItems() {
        const grid = document.getElementById('itemsGrid');
        if (!grid) return;

        grid.innerHTML = '';

        menuItems.forEach((item, index) => {
            if (currentFilter === 'all' || item.category === currentFilter) {
                grid.innerHTML += createItemCard(item, index);
            }
        });

        checkExpiredItems();
    }

    function checkExpiredItems() {
        const expiredItems = menuItems.filter(item => getExpiryStatus(item.expiry));

        if (expiredItems.length > 0) {
            const panel = document.getElementById('notificationPanel');
            const list = document.getElementById('expiredItemsList');

            if (panel && list) {
                list.innerHTML = expiredItems.map((item, idx) => {
                    const originalIndex = menuItems.findIndex(i => i.code === item.code);
                    return `
                        <div class="expired-item">
                            <div>
                                <strong>${item.code}</strong> - ${item.name}
                                <br><small>Expired: ${item.expiry}</small>
                            </div>
                            <button class="remove-expired-btn" onclick="deleteItem(${originalIndex})">Remove</button>
                        </div>
                    `;
                }).join('');

                panel.classList.add('show');
            }
        }
    }

    window.closeNotification = function () {
        const panel = document.getElementById('notificationPanel');
        if (panel) {
            panel.classList.remove('show');
        }
    };

    window.openAddModal = function () {
        editingIndex = -1;
        document.getElementById('modalTitle').textContent = 'Add New Item';
        document.getElementById('itemForm').reset();
        document.getElementById('itemCode').readOnly = false;
        document.getElementById('itemModal').classList.add('show');
    };

    window.editItem = function (index) {
        editingIndex = index;
        const item = menuItems[index];

        document.getElementById('modalTitle').textContent = 'Edit Item';
        document.getElementById('itemCode').value = item.code;
        document.getElementById('itemName').value = item.name;
        document.getElementById('itemCategory').value = item.category;
        document.getElementById('itemPrice').value = item.price;
        document.getElementById('itemDiscount').value = item.discount;
        document.getElementById('itemQuantity').value = item.stock;
        document.getElementById('itemExpiry').value = item.expiry;
        document.getElementById('itemCode').readOnly = true;

        document.getElementById('itemModal').classList.add('show');
    };

    window.deleteItem = function (index) {
        if (confirm('Are you sure you want to delete this item?')) {
            menuItems.splice(index, 1);
            renderItems();
            closeNotification();
            if (menuItems.filter(item => getExpiryStatus(item.expiry)).length > 0) {
                checkExpiredItems();
            }
        }
    };

    window.saveItem = function (event) {
        event.preventDefault();

        const item = {
            code: document.getElementById('itemCode').value,
            name: document.getElementById('itemName').value,
            category: document.getElementById('itemCategory').value,
            price: parseFloat(document.getElementById('itemPrice').value),
            discount: parseInt(document.getElementById('itemDiscount').value) || 0,
            stock: parseInt(document.getElementById('itemQuantity').value),
            expiry: document.getElementById('itemExpiry').value
        };

        if (editingIndex === -1) {
            if (menuItems.some(i => i.code === item.code)) {
                alert('Item code already exists!');
                return;
            }
            menuItems.push(item);
        } else {
            menuItems[editingIndex] = item;
        }

        closeModal();
        renderItems();
    };

    window.closeModal = function () {
        document.getElementById('itemModal').classList.remove('show');
        document.getElementById('itemForm').reset();
        editingIndex = -1;
    };

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            const searchTerm = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.item-card');

            cards.forEach(card => {
                const code = card.querySelector('.item-code').textContent.toLowerCase();
                const name = card.querySelector('.item-name').textContent.toLowerCase();
                const matches = code.includes(searchTerm) || name.includes(searchTerm);
                card.style.display = matches ? 'block' : 'none';
            });
        });
    }

    const categoryDropdown = document.getElementById('categoryDropdown');
    if (categoryDropdown) {
        categoryDropdown.addEventListener('change', function () {
            currentFilter = this.value;
            renderItems();
        });
    }

    const itemModal = document.getElementById('itemModal');
    if (itemModal) {
        itemModal.addEventListener('click', function (e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }

    renderItems();
}

//------------------------------------------------------------------------------
//                                 ORDER PAGE
//------------------------------------------------------------------------------

if (document.getElementById('menuGrid')) {
    let cart = [];
    let orderCurrentFilter = 'all';

    // Load Menu Items
    function loadMenu() {
        const menuGrid = document.getElementById('menuGrid');
        if (!menuGrid) return;

        menuGrid.innerHTML = '';

        menuItems.forEach(item => {
            if (orderCurrentFilter === 'all' || item.category === orderCurrentFilter) {
                const finalPrice = item.discount > 0 ? item.price * (1 - item.discount / 100) : item.price;

                const card = document.createElement('div');
                card.className = 'order-menu-card';
                card.innerHTML = `
                    ${item.discount > 0 ? `<div class="order-discount-badge">${item.discount}% OFF</div>` : ''}
                    <div class="order-item-code">${item.code}</div>
                    <div class="order-item-name">${item.name}</div>
                    <div class="order-item-price">LKR ${finalPrice.toFixed(2)}</div>
                    ${item.discount > 0 ? `<div class="order-item-original-price">LKR ${item.price.toFixed(2)}</div>` : ''}
                    <div class="order-item-stock">Stock: ${item.stock} units</div>
                    <button class="order-add-btn" onclick="addToCart('${item.code}')">Add to Cart</button>
                `;
                menuGrid.appendChild(card);
            }
        });
    }

    // Add to Cart
    window.addToCart = function (code) {
        const item = menuItems.find(i => i.code === code);
        if (!item) return;

        const existingItem = cart.find(c => c.code === code);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            const finalPrice = item.discount > 0 ? item.price * (1 - item.discount / 100) : item.price;
            cart.push({
                code: item.code,
                name: item.name,
                price: finalPrice,
                originalPrice: item.price,
                discount: item.discount,
                quantity: 1
            });
        }
        renderCart();
        updateSummary();
    };

    // Remove from Cart
    window.removeFromCart = function (index) {
        cart.splice(index, 1);
        renderCart();
        updateSummary();
    };

    // Update Quantity
    window.updateQuantity = function (index, change) {
        cart[index].quantity += change;
        if (cart[index].quantity < 1) {
            cart[index].quantity = 1;
        }
        renderCart();
        updateSummary();
    };

    // Render Cart
    function renderCart() {
        const container = document.getElementById('cartItemsContainer');
        if (!container) return;

        if (cart.length === 0) {
            container.innerHTML = `
                <div class="order-empty-cart-message">
                    <div class="order-empty-cart-icon"><i class="fa-solid fa-cart-shopping"></i></div>
                    <p>Your cart is empty</p>
                    <p style="font-size: 0.9em; margin-top: 5px;">Add items from the menu</p>
                </div>
            `;
            return;
        }

        container.innerHTML = cart.map((item, index) => `
            <div class="order-cart-item">
                <div class="order-cart-item-top">
                    <div class="order-cart-item-info">
                        <div class="order-cart-item-name">${item.name}</div>
                        <div class="order-cart-item-code">${item.code}</div>
                    </div>
                    <button class="order-remove-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
                <div class="order-cart-item-details">
                    <div class="order-cart-detail-row">
                        <span>Unit Price:</span>
                        <strong>LKR ${item.originalPrice.toFixed(2)}</strong>
                    </div>
                    ${item.discount > 0 ? `
                    <div class="order-cart-detail-row">
                        <span>Item Discount:</span>
                        <strong style="color: #4caf50;">${item.discount}%</strong>
                    </div>
                    ` : ''}
                    <div class="order-cart-detail-row">
                        <span>Item Total:</span>
                        <strong style="color: #ee5a6f;">LKR ${(item.price * item.quantity).toFixed(2)}</strong>
                    </div>
                </div>
                <div class="order-quantity-controls">
                    <button class="order-qty-btn" onclick="updateQuantity(${index}, -1)">−</button>
                    <div class="order-qty-display">${item.quantity}</div>
                    <button class="order-qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
            </div>
        `).join('');
    }

    // Update Summary
    function updateSummary() {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const discountInput = document.getElementById('orderDiscount');
        const discountPercent = discountInput ? (parseFloat(discountInput.value) || 0) : 0;
        const discountAmount = (subtotal * discountPercent) / 100;
        const finalAmount = subtotal - discountAmount;

        const subtotalEl = document.getElementById('subtotalValue');
        const discountEl = document.getElementById('discountValue');
        const finalEl = document.getElementById('finalValue');

        if (subtotalEl) subtotalEl.textContent = `LKR ${subtotal.toFixed(2)}`;
        if (discountEl) discountEl.textContent = `LKR ${discountAmount.toFixed(2)}`;
        if (finalEl) finalEl.textContent = `LKR ${finalAmount.toFixed(2)}`;
    }

    // Category Filter
    const categoryButtons = document.querySelectorAll('.order-category-btn');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.order-category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            orderCurrentFilter = this.dataset.category;
            loadMenu();
        });
    });

    // Search
    const orderSearchInput = document.getElementById('searchInput');
    if (orderSearchInput && document.getElementById('menuGrid')) {
        orderSearchInput.addEventListener('input', function (e) {
            const searchTerm = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.order-menu-card');

            cards.forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(searchTerm) ? 'block' : 'none';
            });
        });
    }

    // Order Discount Input
    const orderDiscountInput = document.getElementById('orderDiscount');
    if (orderDiscountInput) {
        orderDiscountInput.addEventListener('input', updateSummary);
    }

    // Place Order Button
    const placeOrderBtn = document.querySelector('.order-btn-order');
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', function () {
            const customerName = document.getElementById('customerName').value.trim();
            const customerPhone = document.getElementById('customerPhone').value.trim();

            if (!customerName || !customerPhone) {
                alert('Please enter customer name and telephone number!');
                return;
            }

            if (cart.length === 0) {
                alert('Cart is empty! Please add items to the cart.');
                return;
            }

            alert('Order placed successfully!');

            if (confirm('Order completed! Clear cart?')) {
                cart = [];
                document.getElementById('customerName').value = '';
                document.getElementById('customerPhone').value = '';
                document.getElementById('orderDiscount').value = '0';
                renderCart();
                updateSummary();
            }
        });
    }

    // Generate Receipt
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
        generateBtn.addEventListener('click', function () {
            const customerName = document.getElementById('customerName').value.trim();
            const customerPhone = document.getElementById('customerPhone').value.trim();

            if (!customerName || !customerPhone) {
                alert('Please enter customer name and telephone number!');
                return;
            }

            if (cart.length === 0) {
                alert('Cart is empty! Please add items to the cart.');
                return;
            }

            const orderID = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
            const orderDate = new Date().toISOString().split('T')[0];
            const orderTime = new Date().toLocaleTimeString();

            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const discountPercent = parseFloat(document.getElementById('orderDiscount').value) || 0;
            const discountAmount = (subtotal * discountPercent) / 100;
            const finalAmount = subtotal - discountAmount;

            let receipt = `
----------------------------------
        MOS BURGERS
    Order Receipt
----------------------------------

Order ID: ${orderID}
Date: ${orderDate}
Time: ${orderTime}

Customer Details:
Name: ${customerName}
Phone: ${customerPhone}

----------------------------------
ITEMS ORDERED:
----------------------------------

`;

            cart.forEach(item => {
                receipt += `
${item.name}
Code: ${item.code}
Price: LKR ${item.price.toFixed(2)} x ${item.quantity}
${item.discount > 0 ? `Item Discount: ${item.discount}%\n` : ''}Subtotal: LKR ${(item.price * item.quantity).toFixed(2)}
`;
            });

            receipt += `
----------------------------------
SUMMARY:
----------------------------------

Subtotal: LKR ${subtotal.toFixed(2)}
Order Discount (${discountPercent}%): -LKR ${discountAmount.toFixed(2)}

FINAL AMOUNT: LKR ${finalAmount.toFixed(2)}
----------------------------------


Thank you for your order!
Visit us again!

----------------------------------
`;

            alert('Receipt Generated!\n\n' + receipt);

            if (confirm('Order completed! Clear cart?')) {
                cart = [];
                document.getElementById('customerName').value = '';
                document.getElementById('customerPhone').value = '';
                document.getElementById('orderDiscount').value = '0';
                renderCart();
                updateSummary();
            }
        });
    }

    // Modal Functions
    const historyBtn = document.getElementById('historyBtn');
    if (historyBtn) {
        historyBtn.addEventListener('click', function () {
            const modal = document.getElementById('historyModal');
            if (modal) {
                modal.classList.add('show');
            }
        });
    }

    const closeModalBtn = document.getElementById('closeModalBtn');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function () {
            const modal = document.getElementById('historyModal');
            if (modal) {
                modal.classList.remove('show');
            }
        });
    }

    const historyModal = document.getElementById('historyModal');
    if (historyModal) {
        historyModal.addEventListener('click', function (e) {
            if (e.target === this) {
                this.classList.remove('show');
            }
        });
    }

    // Search Order History
    const searchOrderInput = document.getElementById('searchOrderInput');
    if (searchOrderInput) {
        searchOrderInput.addEventListener('input', function (e) {
            const searchTerm = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.order-history-card');

            cards.forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(searchTerm) ? 'block' : 'none';
            });
        });
    }

    // Initialize Order Page
    loadMenu();
    updateSummary();
}

//------------------------------------------------------------------------------
//                                 CUSTOMER PAGE
//------------------------------------------------------------------------------

// Sample customer data
let customers = [
    {
        id: 'CUST-001',
        name: 'John Doe',
        contact: '077-1234567',
        email: 'john.doe@email.com',
        address: '123 Main Street, Colombo',
        ordersCount: 5,
        orders: [
            { orderId: 'ORD-001', date: '2025-10-08', items: 3, total: 3250.00 },
            { orderId: 'ORD-015', date: '2025-10-05', items: 2, total: 1800.00 }
        ]
    },
    {
        id: 'CUST-002',
        name: 'Jane Smith',
        contact: '077-9876543',
        email: 'jane.smith@email.com',
        address: '456 Park Avenue, Negombo',
        ordersCount: 8,
        orders: [
            { orderId: 'ORD-002', date: '2025-10-07', items: 5, total: 5800.00 },
            { orderId: 'ORD-012', date: '2025-10-03', items: 4, total: 4200.00 }
        ]
    },
    {
        id: 'CUST-003',
        name: 'Mike Wilson',
        contact: '077-5554321',
        email: 'mike.wilson@email.com',
        address: '789 Beach Road, Mount Lavinia',
        ordersCount: 3,
        orders: [
            { orderId: 'ORD-003', date: '2025-10-06', items: 2, total: 2100.00 }
        ]
    },
    {
        id: 'CUST-004',
        name: 'Sarah Johnson',
        contact: '077-2223456',
        email: 'sarah.j@email.com',
        address: '321 Lake Drive, Kandy',
        ordersCount: 12,
        orders: []
    },
    {
        id: 'CUST-005',
        name: 'David Brown',
        contact: '077-8889990',
        email: 'david.brown@email.com',
        address: '654 Hill Street, Galle',
        ordersCount: 6,
        orders: []
    }
];

let editingCustomerId = null;

// Render customer table
function renderCustomers() {
    const tbody = document.getElementById('customerTableBody');
    tbody.innerHTML = '';

    customers.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
                    <td class="customer-id-cell">${customer.id}</td>
                    <td>${customer.name}</td>
                    <td>${customer.contact}</td>
                    <td>${customer.email || 'N/A'}</td>
                    <td><span class="customer-orders-count">${customer.ordersCount}</span></td>
                    <td>
                        <div class="customer-action-buttons">
                            <button class="customer-btn-view" onclick="viewOrders('${customer.id}')">View Orders</button>
                            <button class="customer-btn-edit" onclick="editCustomer('${customer.id}')">Edit</button>
                            <button class="customer-btn-delete" onclick="deleteCustomer('${customer.id}')">Delete</button>
                        </div>
                    </td>
                `;
        tbody.appendChild(row);
    });
}

// Add or update customer
document.getElementById('customerForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('customerName').value.trim();
    const contact = document.getElementById('customerContact').value.trim();
    const email = document.getElementById('customerEmail').value.trim();
    const address = document.getElementById('customerAddress').value.trim();

    if (!name || !contact) {
        alert('Please fill in all required fields!');
        return;
    }

    if (editingCustomerId) {
        // Update existing customer
        const customer = customers.find(c => c.id === editingCustomerId);
        if (customer) {
            customer.name = name;
            customer.contact = contact;
            customer.email = email;
            customer.address = address;
        }
        editingCustomerId = null;
        document.querySelector('.customer-btn-primary').textContent = 'Add Customer';
    } else {
        // Add new customer
        const newCustomer = {
            id: 'CUST-' + String(customers.length + 1).padStart(3, '0'),
            name: name,
            contact: contact,
            email: email,
            address: address,
            ordersCount: 0,
            orders: []
        };
        customers.push(newCustomer);
    }

    clearForm();
    renderCustomers();
});

// Edit customer
function editCustomer(id) {
    const customer = customers.find(c => c.id === id);
    if (!customer) return;

    document.getElementById('customerName').value = customer.name;
    document.getElementById('customerContact').value = customer.contact;
    document.getElementById('customerEmail').value = customer.email || '';
    document.getElementById('customerAddress').value = customer.address || '';

    editingCustomerId = id;
    document.querySelector('.customer-btn-primary').textContent = 'Update Customer';

    // Scroll to form
    document.querySelector('.customer-form-section').scrollIntoView({ behavior: 'smooth' });
}

// Delete customer
function deleteCustomer(id) {
    if (confirm('Are you sure you want to delete this customer?')) {
        customers = customers.filter(c => c.id !== id);
        renderCustomers();
    }
}

// View orders
function viewOrders(id) {
    const customer = customers.find(c => c.id === id);
    if (!customer) return;

    const infoContainer = document.getElementById('modalCustomerInfo');
    infoContainer.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <h3 style="color: #667eea; margin-bottom: 8px;">${customer.name}</h3>
                        <div style="color: #666; font-size: 0.95em; line-height: 1.6;">
                            <div><strong>ID:</strong> ${customer.id}</div>
                            <div><strong>Contact:</strong> ${customer.contact}</div>
                            <div><strong>Email:</strong> ${customer.email || 'N/A'}</div>
                        </div>
                    </div>
                    <div class="customer-orders-count" style="font-size: 1.2em;">
                        ${customer.ordersCount} Orders
                    </div>
                </div>
            `;

    const ordersContainer = document.getElementById('ordersListContainer');

    if (customer.orders.length === 0) {
        ordersContainer.innerHTML = `
                    <div class="customer-no-orders">
                        <p style="font-size: 1.2em;">📋</p>
                        <p>No orders found for this customer</p>
                    </div>
                `;
    } else {
        ordersContainer.innerHTML = customer.orders.map(order => `
                    <div class="customer-order-card">
                        <div class="customer-order-header">
                            <span class="customer-order-id">Order ${order.orderId}</span>
                            <span class="customer-order-date">${order.date}</span>
                        </div>
                        <div class="customer-order-details">
                            <div>Items: ${order.items}</div>
                        </div>
                        <div class="customer-order-total">Total: LKR ${order.total.toFixed(2)}</div>
                    </div>
                `).join('');
    }

    document.getElementById('ordersModal').classList.add('show');
}

// Close modal
function closeModal() {
    document.getElementById('ordersModal').classList.remove('show');
}

// Clear form
function clearForm() {
    document.getElementById('customerForm').reset();
    editingCustomerId = null;
    document.querySelector('.customer-btn-primary').textContent = 'Add Customer';
}

// Search functionality
document.getElementById('searchInput').addEventListener('input', function (e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#customerTableBody tr');

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
});

// Close modal when clicking outside
document.getElementById('ordersModal').addEventListener('click', function (e) {
    if (e.target === this) {
        closeModal();
    }
});

// Initialize
renderCustomers();


//------------------------------------------------------------------------------
//                                 REPORT PAGE
//------------------------------------------------------------------------------
if (document.querySelector('.report-container')) {
    const salesData2025 = [
        { month: 'Jan', sales: 32000, orders: 85 },
        { month: 'Feb', sales: 42000, orders: 110 },
        { month: 'Mar', sales: 48000, orders: 125 },
        { month: 'Apr', sales: 38000, orders: 98 },
        { month: 'May', sales: 52000, orders: 135 },
        { month: 'Jun', sales: 55000, orders: 142 },
        { month: 'Jul', sales: 45000, orders: 118 },
        { month: 'Aug', sales: 50000, orders: 130 },
        { month: 'Sep', sales: 43000, orders: 112 },
        { month: 'Oct', sales: 53000, orders: 138 }
    ];

    const salesData2024 = [
        { month: 'Jan', sales: 28000, orders: 75 },
        { month: 'Feb', sales: 35000, orders: 92 },
        { month: 'Mar', sales: 40000, orders: 105 },
        { month: 'Apr', sales: 33000, orders: 88 },
        { month: 'May', sales: 45000, orders: 118 },
        { month: 'Jun', sales: 48000, orders: 125 },
        { month: 'Jul', sales: 38000, orders: 100 },
        { month: 'Aug', sales: 42000, orders: 110 },
        { month: 'Sep', sales: 36000, orders: 95 },
        { month: 'Oct', sales: 44000, orders: 115 },
        { month: 'Nov', sales: 41000, orders: 108 },
        { month: 'Dec', sales: 50000, orders: 130 }
    ];

    const reportCustomers = [
        { id: 'CUST-004', name: 'Sarah Johnson', contact: '077-2223456', orders: 12, totalSpent: 48500 },
        { id: 'CUST-002', name: 'Jane Smith', contact: '077-9876543', orders: 8, totalSpent: 35200 },
        { id: 'CUST-005', name: 'David Brown', contact: '077-8889990', orders: 6, totalSpent: 28800 },
        { id: 'CUST-001', name: 'John Doe', contact: '077-1234567', orders: 5, totalSpent: 22750 },
        { id: 'CUST-003', name: 'Mike Wilson', contact: '077-5554321', orders: 3, totalSpent: 15600 }
    ];

    const orderDistribution = [
        { category: 'Burgers', percentage: 35, color: '#667eea' },
        { category: 'Submarines', percentage: 25, color: '#764ba2' },
        { category: 'Fries', percentage: 20, color: '#ff6b6b' },
        { category: 'Pasta', percentage: 12, color: '#ffc107' },
        { category: 'Others', percentage: 8, color: '#4caf50' }
    ];

    let currentYear = 2025;
    let currentSalesData = salesData2025;

    function updateDashboardSummary() {
        const totalRevenue = currentSalesData.reduce((sum, month) => sum + month.sales, 0);
        const totalOrders = currentSalesData.reduce((sum, month) => sum + month.orders, 0);
        const activeCustomers = reportCustomers.length * 18;

        const revenueEl = document.querySelector('.report-dashboard .report-summary-card:nth-child(1) .report-card-value');
        const ordersEl = document.querySelector('.report-dashboard .report-summary-card:nth-child(2) .report-card-value');
        const customersEl = document.querySelector('.report-dashboard .report-summary-card:nth-child(3) .report-card-value');

        if (revenueEl) revenueEl.textContent = `LKR ${totalRevenue.toLocaleString()}`;
        if (ordersEl) ordersEl.textContent = totalOrders;
        if (customersEl) customersEl.textContent = activeCustomers;
    }

    function renderBarChart(data) {
        const maxSales = Math.max(...data.map(d => d.sales));
        const chartContainer = document.querySelector('.report-bar-chart');
        if (!chartContainer) return;

        chartContainer.innerHTML = data.map(item => {
            const height = (item.sales / maxSales) * 100;
            const salesInK = (item.sales / 1000).toFixed(0);

            return `
                <div class="report-bar-item">
                    <div class="report-bar" style="height: ${height}%;">
                        <div class="report-bar-value">${salesInK}k</div>
                    </div>
                    <div class="report-bar-label">${item.month}</div>
                </div>
            `;
        }).join('');
    }

    function renderCustomersTable() {
        const tbody = document.querySelector('.report-table tbody');
        if (!tbody) return;

        tbody.innerHTML = reportCustomers.map((customer, index) => {
            let rankClass = '';
            if (index === 0) rankClass = 'gold';
            else if (index === 1) rankClass = 'silver';
            else if (index === 2) rankClass = 'bronze';

            return `
                <tr>
                    <td><div class="report-rank ${rankClass}">${index + 1}</div></td>
                    <td>${customer.id}</td>
                    <td>${customer.name}</td>
                    <td>${customer.contact}</td>
                    <td><span class="report-orders-badge">${customer.orders}</span></td>
                    <td><strong>LKR ${customer.totalSpent.toLocaleString()}.00</strong></td>
                </tr>
            `;
        }).join('');
    }

    function renderPieChart() {
        const svg = document.querySelector('.report-pie-chart');
        if (!svg) return;

        const radius = 40;
        const circumference = 2 * Math.PI * radius;
        let currentOffset = 0;

        svg.innerHTML = orderDistribution.map((item) => {
            const dashLength = (item.percentage / 100) * circumference;
            const dashArray = `${dashLength} ${circumference}`;
            const strokeDashoffset = -currentOffset;
            currentOffset += dashLength;

            return `
                <circle cx="50" cy="50" r="${radius}" fill="transparent" 
                        stroke="${item.color}" stroke-width="80" 
                        stroke-dasharray="${dashArray}" 
                        stroke-dashoffset="${strokeDashoffset}"
                        transform="rotate(-90 50 50)"
                        style="transition: all 0.3s ease;">
                    <title>${item.category}: ${item.percentage}%</title>
                </circle>
            `;
        }).join('');
    }

    function setupFilterButtons() {
        const filterButtons = document.querySelectorAll('.report-filter-btn');

        filterButtons.forEach(btn => {
            btn.addEventListener('click', function () {
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                const year = parseInt(this.textContent);
                currentYear = year;
                currentSalesData = year === 2025 ? salesData2025 : salesData2024;

                animateChartUpdate();
            });
        });
    }

    function animateChartUpdate() {
        const chartContainer = document.querySelector('.report-bar-chart');
        if (!chartContainer) return;

        chartContainer.style.opacity = '0';
        chartContainer.style.transform = 'translateY(20px)';

        setTimeout(() => {
            updateDashboardSummary();
            renderBarChart(currentSalesData);
            updateAnnualSummary();

            chartContainer.style.transition = 'all 0.5s ease';
            chartContainer.style.opacity = '1';
            chartContainer.style.transform = 'translateY(0)';
        }, 300);
    }

    function updateAnnualSummary() {
        const totalSales = currentSalesData.reduce((sum, month) => sum + month.sales, 0);
        const totalOrders = currentSalesData.reduce((sum, month) => sum + month.orders, 0);
        const avgOrderValue = (totalSales / totalOrders).toFixed(0);

        const bestMonth = currentSalesData.reduce((max, month) =>
            month.sales > max.sales ? month : max
        );

        const summarySection = document.querySelector('.report-section:last-child > div:last-child');
        if (!summarySection) return;

        summarySection.innerHTML = `
            <div style="background: #f8f9fa; padding: 20px; border-radius: 12px; border-left: 5px solid #667eea;">
                <div style="color: #666; font-size: 0.9em; margin-bottom: 5px;">Total Annual Sales</div>
                <div style="color: #333; font-size: 1.8em; font-weight: bold;">LKR ${totalSales.toLocaleString()}</div>
            </div>

            <div style="background: #f8f9fa; padding: 20px; border-radius: 12px; border-left: 5px solid #4caf50;">
                <div style="color: #666; font-size: 0.9em; margin-bottom: 5px;">Total Orders</div>
                <div style="color: #333; font-size: 1.8em; font-weight: bold;">${totalOrders.toLocaleString()}</div>
            </div>

            <div style="background: #f8f9fa; padding: 20px; border-radius: 12px; border-left: 5px solid #ffc107;">
                <div style="color: #666; font-size: 0.9em; margin-bottom: 5px;">Average Order Value</div>
                <div style="color: #333; font-size: 1.8em; font-weight: bold;">LKR ${avgOrderValue}</div>
            </div>

            <div style="background: #f8f9fa; padding: 20px; border-radius: 12px; border-left: 5px solid #ee5a6f;">
                <div style="color: #666; font-size: 0.9em; margin-bottom: 5px;">Best Month</div>
                <div style="color: #333; font-size: 1.8em; font-weight: bold;">${bestMonth.month} ${currentYear}</div>
            </div>
        `;
    }

    // Pie chart hover effects
    const pieChart = document.querySelector('.report-pie-chart');
    if (pieChart) {
        pieChart.addEventListener('mouseover', function (e) {
            if (e.target.tagName === 'circle') {
                e.target.style.strokeWidth = '85';
                e.target.style.filter = 'brightness(1.1)';
            }
        });

        pieChart.addEventListener('mouseout', function (e) {
            if (e.target.tagName === 'circle') {
                e.target.style.strokeWidth = '80';
                e.target.style.filter = 'brightness(1)';
            }
        });
    }

    // Bar chart click tooltips
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('report-bar')) {
            const barItem = e.target.closest('.report-bar-item');
            if (!barItem) return;

            const month = barItem.querySelector('.report-bar-label').textContent;
            const monthData = currentSalesData.find(d => d.month === month);

            if (monthData) {
                alert(`${month} ${currentYear}\nSales: LKR ${monthData.sales.toLocaleString()}\nOrders: ${monthData.orders}`);
            }
        }
    });

    // Initialize Reports Page
    function initReports() {
        updateDashboardSummary();
        renderBarChart(currentSalesData);
        renderCustomersTable();
        renderPieChart();
        setupFilterButtons();
    }

    initReports();
}

// --------------------------------------------------------------------------------
//                            ABOUT PAGE
// --------------------------------------------------------------------------------
// Handle contact form submission
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    // Validate form
    if (!name || !email || !message) {
        alert('Please fill in all required fields!');
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address!');
        return;
    }

    // Create contact record
    const contactData = {
        name: name,
        email: email,
        message: message,
        date: new Date().toISOString(),
        timestamp: new Date().toLocaleString()
    };

    // Log to console (in real app, this would be sent to backend)
    console.log('Contact Form Submission:', contactData);

    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.classList.add('show');

    // Clear form
    this.reset();

    // Hide success message after 5 seconds
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 5000);

    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Add animation to goal cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';

            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe goal cards
document.querySelectorAll('.about-goal-card').forEach(card => {
    observer.observe(card);
});

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Form input animations
document.querySelectorAll('.about-form-input, .about-form-textarea').forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.style.transform = 'translateX(5px)';
        this.parentElement.style.transition = 'transform 0.3s ease';
    });

    input.addEventListener('blur', function () {
        this.parentElement.style.transform = 'translateX(0)';
    });
});