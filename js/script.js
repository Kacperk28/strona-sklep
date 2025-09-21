let cart = [];

const cartCountElement = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartIcon = document.getElementById('cart-icon');
const closeBtn = document.querySelector('.close-btn');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

function openCart() {
    cartModal.style.display = 'block';
    renderCart();
}

function closeCart() {
    cartModal.style.display = 'none';
}

function removeProduct(productName) {
    const itemIndex = cart.findIndex(item => item.name === productName);
    if (itemIndex > -1) {
        cart.splice(itemIndex, 1);
    }
    cartCountElement.textContent = cart.length;
    renderCart();
}

function renderCart() {
    cartItemsContainer.innerHTML = '';
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Twój koszyk jest pusty.</p>';
        cartTotalElement.textContent = '0';
        return;
    }

    let total = 0;
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div class="cart-item-info">
                <span>${item.name}</span>
                <span>(x${item.quantity})</span>
            </div>
            <span>${item.price * item.quantity} PLN</span>
            <button class="cart-item-remove" data-product-name="${item.name}"><i class="fas fa-trash-alt"></i></button>
        `;
        cartItemsContainer.appendChild(itemElement);
        total += item.price * item.quantity;
    });

    cartTotalElement.textContent = total;

    document.querySelectorAll('.cart-item-remove').forEach(button => {
        button.addEventListener('click', (event) => {
            const productName = event.currentTarget.dataset.productName;
            removeProduct(productName);
        });
    });
}

function handleAddToCart(event) {
    const productName = event.target.dataset.productName;
    const productPrice = parseFloat(event.target.dataset.price);

    const existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }
    cartCountElement.textContent = cart.length;
}

addToCartButtons.forEach(button => {
    button.addEventListener('click', handleAddToCart);
});

cartIcon.addEventListener('click', openCart);
closeBtn.addEventListener('click', closeCart);

window.addEventListener('click', (event) => {
    if (event.target == cartModal) {
        closeCart();
    }
});

console.log("Strona załadowana pomyślnie. Sklep gotowy do użycia!");