const productsContainer = document.querySelector('#products');
const cartCount = document.querySelector('#cart-count');
let cart = [];

async function loadProducts() {
  try {
    const response = await fetch('http://localhost:3000/api/catalog');
    if (!response.ok) throw new Error('No disponible');
    const products = await response.json();
    productsContainer.innerHTML = products.map(product => `
      <article class="card">
        <div class="emoji">${product.image}</div>
        <h2>${product.name}</h2>
        <p>${product.category}</p>
        <p class="price">$${product.price.toLocaleString('es-CO')}</p>
        <button onclick="addToCart(${product.id})">Agregar al carrito</button>
      </article>
    `).join('');
  } catch (_error) {
    productsContainer.innerHTML = '<p>No fue posible cargar el catálogo.</p>';
  }
}

function addToCart(id) {
  cart.push(id);
  cartCount.textContent = `Carrito: ${cart.length}`;
}

loadProducts();
