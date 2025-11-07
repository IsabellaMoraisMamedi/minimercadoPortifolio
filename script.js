// ==================== DADOS DE PRODUTOS ====================
const products = [
    // Frutas (8 produtos)
    {
        id: 1,
        name: 'Maçã Vermelha',
        category: 'frutas',
        price: 4.50,
        description: 'Maçã fresca e crocante, ideal para lanches',
        image: '/images/products/maca-vermelha.png'
    },
    {
        id: 2,
        name: 'Banana Nanica',
        category: 'frutas',
        price: 3.00,
        description: 'Banana madura e doce, rica em potássio',
        image: '/images/products/banana-nanica.png'
    },
    {
        id: 3,
        name: 'Laranja Pera',
        category: 'frutas',
        price: 5.00,
        description: 'Laranja suculenta, perfeita para suco',
        image: '/images/products/laranja-pera.png'
    },
    {
        id: 4,
        name: 'Morango Fresco',
        category: 'frutas',
        price: 8.50,
        description: 'Morango vermelho e doce, colhido no dia',
        image: '/images/products/morango-fresco.png'
    },
    {
        id: 5,
        name: 'Melancia',
        category: 'frutas',
        price: 15.00,
        description: 'Melancia suculenta e refrescante',
        image: '/images/products/melancia.png'
    },
    {
        id: 6,
        name: 'Uva Roxa',
        category: 'frutas',
        price: 12.00,
        description: 'Uva doce e sem sementes',
        image: '/images/products/uva-roxa.png'
    },
    {
        id: 7,
        name: 'Mirtilo Fresco',
        category: 'frutas',
        price: 14.00,
        description: 'Mirtilo antioxidante e nutritivo',
        image: '/images/products/mirtilo.png'
    },
    {
        id: 8,
        name: 'Abacaxi Tropical',
        category: 'frutas',
        price: 9.50,
        description: 'Abacaxi doce e suculento',
        image: '/images/products/abacaxi.png'
    },

    // Verduras (8 produtos)
    {
        id: 9,
        name: 'Alface Crespa',
        category: 'verduras',
        price: 3.50,
        description: 'Alface fresca e crocante para saladas',
        image: '/images/products/alface-crespa.png'
    },
    {
        id: 10,
        name: 'Tomate Caqui',
        category: 'verduras',
        price: 6.00,
        description: 'Tomate vermelho e suculento',
        image: '/images/products/tomate-caqui.png'
    },
    {
        id: 11,
        name: 'Cenoura Orgânica',
        category: 'verduras',
        price: 4.00,
        description: 'Cenoura doce e crocante, 100% orgânica',
        image: '/images/products/cenoura-organica.png'
    },
    {
        id: 12,
        name: 'Brócolis',
        category: 'verduras',
        price: 7.50,
        description: 'Brócolis fresco e nutritivo',
        image: '/images/products/brocolis.png'
    },
    {
        id: 13,
        name: 'Cebola Roxa',
        category: 'verduras',
        price: 3.00,
        description: 'Cebola roxa doce e aromática',
        image: '/images/products/cebola-roxa.png'
    },
    {
        id: 14,
        name: 'Abóbora Cabotiá',
        category: 'verduras',
        price: 8.00,
        description: 'Abóbora doce e macia para receitas',
        image: '/images/products/abobora-cabutia.png'
    },
    {
        id: 15,
        name: 'Espinafre Fresco',
        category: 'verduras',
        price: 5.50,
        description: 'Espinafre verde e nutritivo',
        image: '/images/products/espinafre.png'
    },
    {
        id: 16,
        name: 'Repolho Verde',
        category: 'verduras',
        price: 4.50,
        description: 'Repolho crocante e versátil',
        image: '/images/products/repolho-verde.png'
    },

    // Laticínios (8 produtos)
    {
        id: 17,
        name: 'Leite Integral 1L',
        category: 'laticinios',
        price: 5.50,
        description: 'Leite fresco e nutritivo',
        image: '/images/products/leite-integral.png'
    },
    {
        id: 18,
        name: 'Queijo Meia Cura',
        category: 'laticinios',
        price: 22.00,
        description: 'Queijo artesanal de qualidade premium',
        image: '/images/products/queijo-meia-cura.png'
    },
    {
        id: 19,
        name: 'Iogurte Natural 500g',
        category: 'laticinios',
        price: 6.50,
        description: 'Iogurte natural sem açúcar',
        image: '/images/products/iogurte-natural.png'
    },
    {
        id: 20,
        name: 'Manteiga 250g',
        category: 'laticinios',
        price: 12.00,
        description: 'Manteiga fresca e saudável',
        image: '/images/products/manteiga.png'
    },
    {
        id: 21,
        name: 'Requeijão Cremoso 200g',
        category: 'laticinios',
        price: 8.00,
        description: 'Requeijão cremoso e delicioso',
        image: '/images/products/requeijao-cremoso.png'
    },
    {
        id: 22,
        name: 'Leite Condensado 395g',
        category: 'laticinios',
        price: 4.50,
        description: 'Leite condensado para doces',
        image: '/images/products/leite-condensado.png'
    },
    {
        id: 23,
        name: 'Mozzarela Fresca',
        category: 'laticinios',
        price: 18.00,
        description: 'Mozzarela fresca e macia',
        image: '/images/products/mozzarela-fresca.png'
    },
    {
        id: 24,
        name: 'Leite Desnatado 1L',
        category: 'laticinios',
        price: 4.80,
        description: 'Leite desnatado 0% de gordura',
        image: '/images/products/leite-desnatado.png'
    },

    // Bebidas (8 produtos)
    {
        id: 25,
        name: 'Suco Natural Laranja 1L',
        category: 'bebidas',
        price: 7.00,
        description: 'Suco natural de laranja fresco',
        image: '/images/products/suco-laranja.png'
    },
    {
        id: 26,
        name: 'Refrigerante 2L',
        category: 'bebidas',
        price: 8.50,
        description: 'Refrigerante gelado e refrescante',
        image: '/images/products/refrigerante.png'
    },
    {
        id: 27,
        name: 'Água Mineral 1.5L',
        category: 'bebidas',
        price: 2.50,
        description: 'Água mineral pura e cristalina',
        image: '/images/products/agua-mineral.png'
    },
    {
        id: 28,
        name: 'Café Premium 500g',
        category: 'bebidas',
        price: 18.00,
        description: 'Café moído premium de qualidade',
        image: '/images/products/cafe-premium.png'
    },
    {
        id: 29,
        name: 'Chá Verde 20 Sachês',
        category: 'bebidas',
        price: 6.00,
        description: 'Chá verde natural e saudável',
        image: '/images/products/cha-verde.png'
    },
    {
        id: 30,
        name: 'Suco Integral 1L',
        category: 'bebidas',
        price: 9.50,
        description: 'Suco integral sem açúcar',
        image: '/images/products/suco-integral.png'
    },
    {
        id: 31,
        name: 'Leite Desnatado 1L',
        category: 'bebidas',
        price: 4.80,
        description: 'Leite desnatado 0% de gordura',
        image: '/images/products/leite-desnatado.png'
    },
    {
        id: 32,
        name: 'Suco de Maçã 1L',
        category: 'bebidas',
        price: 6.50,
        description: 'Suco de maçã natural e refrescante',
        image: '/images/products/suco-laranja.png'
    }
];

// ==================== ESTADO DO CARRINHO ====================
let cart = [];

// ==================== ELEMENTOS DO DOM ====================
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartCount = document.getElementById('cartCount');
const checkoutBtn = document.getElementById('checkoutBtn');
const continueShopping = document.getElementById('continueShopping');
const menuToggle = document.getElementById('menuToggle');
const navMobile = document.getElementById('navMobile');
const navLinks = document.querySelectorAll('.nav-link');

// ==================== INICIALIZAÇÃO ====================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    loadCartFromStorage();
    updateCartUI();
});

// ==================== RENDERIZAR PRODUTOS ====================
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';

    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #7f8c8d;">Nenhum produto encontrado</p>';
        return;
    }

    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="product-info">
                <span class="product-category">${getCategoryLabel(product.category)}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">R$ ${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" data-id="${product.id}">
                        Adicionar
                    </button>
                </div>
            </div>
        `;

        const addBtn = productCard.querySelector('.add-to-cart-btn');
        addBtn.addEventListener('click', () => addToCart(product));

        productsGrid.appendChild(productCard);
    });
}

// ==================== FILTRAR PRODUTOS ====================
function filterProducts(category) {
    let filtered = products;

    if (category !== 'todos') {
        filtered = products.filter(p => p.category === category);
    }

    // Aplicar busca também
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm)
        );
    }

    renderProducts(filtered);
}

// ==================== BUSCAR PRODUTOS ====================
function searchProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;

    let filtered = products;

    if (activeFilter !== 'todos') {
        filtered = filtered.filter(p => p.category === activeFilter);
    }

    if (searchTerm) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm)
        );
    }

    renderProducts(filtered);
}

// ==================== ADICIONAR AO CARRINHO ====================
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartUI();
    showNotification(`${product.name} adicionado ao carrinho!`);
}

// ==================== REMOVER DO CARRINHO ====================
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
}

// ==================== ATUALIZAR QUANTIDADE ====================
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
            updateCartUI();
        }
    }
}

// ==================== ATUALIZAR UI DO CARRINHO ====================
function updateCartUI() {
    // Atualizar contador
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Atualizar modal
    if (cart.length === 0) {
        cartItems.innerHTML = '';
        cartEmpty.style.display = 'block';
    } else {
        cartEmpty.style.display = 'none';
        cartItems.innerHTML = '';

        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" data-id="${item.id}" data-action="decrease">−</button>
                    <div class="qty-display">${item.quantity}</div>
                    <button class="qty-btn" data-id="${item.id}" data-action="increase">+</button>
                </div>
                <button class="remove-btn" data-id="${item.id}">✕</button>
            `;

            cartItems.appendChild(cartItem);
        });

        // Adicionar event listeners
        document.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                const action = e.target.dataset.action;
                updateQuantity(id, action === 'increase' ? 1 : -1);
            });
        });

        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                removeFromCart(id);
            });
        });
    }

    // Atualizar totais
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = subtotal > 0 ? 10.00 : 0;
    const total = subtotal + delivery;

    document.getElementById('subtotal').textContent = `R$ ${subtotal.toFixed(2)}`;
    document.getElementById('delivery').textContent = `R$ ${delivery.toFixed(2)}`;
    document.getElementById('total').textContent = `R$ ${total.toFixed(2)}`;
}

// ==================== FINALIZAR VIA WHATSAPP ====================
function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    // Montar mensagem
    let message = '*🛒 PEDIDO DO MINIMERCADO*\n\n';
    message += '*Produtos:*\n';

    cart.forEach(item => {
        const subtotal = (item.price * item.quantity).toFixed(2);
        message += `${item.quantity}x ${item.name} - R$ ${subtotal}\n`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 10;
    message += `\n*Total: R$ ${total.toFixed(2)}*\n`;
    message += '\nPor favor, confirme o pedido!';

    // Número do WhatsApp (substitua pelo seu)
    const phoneNumber = '5511999999999';
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    // Limpar carrinho após enviar
    setTimeout(() => {
        cart = [];
        saveCartToStorage();
        updateCartUI();
        closeCartModal();
        showNotification('Pedido enviado com sucesso!');
    }, 500);
}

// ==================== MODAL DO CARRINHO ====================
function openCartModal() {
    cartModal.classList.add('active');
}

function closeCartModal() {
    cartModal.classList.remove('active');
}

// ==================== NOTIFICAÇÃO ====================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2ecc71;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 50px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== ARMAZENAMENTO LOCAL ====================
function saveCartToStorage() {
    localStorage.setItem('minimercado-cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('minimercado-cart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}

// ==================== MENU HAMBÚRGUER ====================
function toggleMenu() {
    menuToggle.classList.toggle('active');
    navMobile.classList.toggle('active');
}

// ==================== UTILITÁRIOS ====================
function getCategoryLabel(category) {
    const labels = {
        'frutas': 'Frutas',
        'verduras': 'Verduras',
        'laticinios': 'Laticínios',
        'bebidas': 'Bebidas'
    };
    return labels[category] || category;
}

function scrollToProdutos() {
    document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
}

// ==================== EVENT LISTENERS ====================

// Carrinho
cartBtn.addEventListener('click', openCartModal);
closeCartBtn.addEventListener('click', closeCartModal);
checkoutBtn.addEventListener('click', checkoutWhatsApp);
continueShopping.addEventListener('click', closeCartModal);

// Fechar modal ao clicar fora
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        closeCartModal();
    }
});

// Filtros
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterProducts(btn.dataset.filter);
    });
});

// Busca
searchInput.addEventListener('input', searchProducts);

// Menu hambúrguer
menuToggle.addEventListener('click', toggleMenu);

// Fechar menu ao clicar em link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMobile.classList.remove('active');
    });
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header') && navMobile.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navMobile.classList.remove('active');
    }
});

// ==================== ANIMAÇÕES CSS ====================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
