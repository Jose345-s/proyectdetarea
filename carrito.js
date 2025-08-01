document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: 'Audífonos Bluetooth', price: 50 },
        { id: 2, name: 'Celular Smartphone', price: 299.99 },
        { id: 3, name: 'Laptop Ultrabook', price: 899 },
        { id: 4, name: 'Tablet 10 pulgadas', price: 200 },
        { id: 5, name: 'Mouse Inalámbrico', price: 202 },
        { id: 6, name: 'Teclado Mecánico', price: 79 }
    ];

    const productList = document.getElementById('product-list');
    const cartList = document.getElementById('cart-list');
    const cartTotalDisplay = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutContainer = document.getElementById('checkout-container');
    const paymentForm = document.getElementById('payment-form');
    const confirmationMessage = document.getElementById('confirmation-message');
    const discountMessage = document.getElementById('discount-message');

    // Cargar carrito de localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const saveCart = () => {
        localStorage.setItem('cart', JSON.stringify(cart));
    };

    const renderProducts = () => {
        productList.innerHTML = '';
        products.forEach(product => {
            const li = document.createElement('li');
            li.className = 'product-item';
            li.innerHTML = `
                <span>${product.name} - $${product.price.toFixed(2)}</span>
                <button data-id="${product.id}">Añadir al Carrito</button>
            `;
            productList.appendChild(li);
        });
    };

    const renderCart = () => {
        cartList.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            const li = document.createElement('li');
            li.className = 'cart-item';
            li.innerHTML = `
                <span>${item.name} - $${item.price.toFixed(2)}</span>
                <button class="remove-btn" data-id="${item.id}">Quitar</button>
            `;
            cartList.appendChild(li);
            total += item.price;
        });

        // Aplicar descuento
        const discountThreshold = 100;
        if (total > discountThreshold) {
            const discount = total * 0.10; // 10% de descuento
            const newTotal = total - discount;
            cartTotalDisplay.textContent = newTotal.toFixed(2);
            discountMessage.textContent = `¡Descuento del 10% aplicado! Ahorras $${discount.toFixed(2)}.`;
        } else {
            cartTotalDisplay.textContent = total.toFixed(2);
            discountMessage.textContent = '';
        }

        saveCart();
    };

    const addToCart = (productId) => {
        const product = products.find(p => p.id === productId);
        if (product) {
            cart.push(product);
            renderCart();
        }
    };

    const removeFromCart = (productId) => {
        const index = cart.findIndex(item => item.id === productId);
        if (index > -1) {
            cart.splice(index, 1);
            renderCart();
        }
    };

    productList.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
        }
    });

    cartList.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-btn')) {
            const productId = parseInt(e.target.dataset.id);
            removeFromCart(productId);
        }
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            checkoutContainer.style.display = 'block';
            checkoutBtn.style.display = 'none';
        } else {
            alert('El carrito está vacío. Agrega productos para proceder al pago.');
        }
    });

    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulación de pago
        confirmationMessage.textContent = '¡Pago procesado con éxito! Gracias por tu compra.';
        confirmationMessage.style.display = 'block';
        
        cart = [];
        saveCart();
        renderCart();
        
        paymentForm.reset();
        checkoutContainer.style.display = 'none';
        checkoutBtn.style.display = 'block';
    });

    renderProducts();
    renderCart();
});