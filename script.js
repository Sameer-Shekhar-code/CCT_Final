// Initial Mock Data to populate the marketplace
const initialProducts = [
    { name: 'Wheat', qty: 100, price: 250, farm: 'Sunrise Farms' },
    { name: 'Corn', qty: 500, price: 180, farm: 'Midwest Grains' },
    { name: 'Fresh Tomatoes', qty: 20, price: 800, farm: 'Valley Organics' }
];

const productsGrid = document.getElementById('products-grid');

// Function to render products onto the page
function renderProducts(products) {
    productsGrid.innerHTML = '';
    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <span class="product-badge">Harvest Season</span>
            <h3>${p.name}</h3>
            <div class="price">$${p.price} / Ton</div>
            <div class="details">
                <p>Quantity: ${p.qty} Tons</p>
                <p>Listed by: ${p.farm}</p>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Render the initial products
renderProducts(initialProducts);

// ---------------------------------
// Farmer Registration Handling
// ---------------------------------
const regForm = document.getElementById('registration-form');
const regSuccess = document.getElementById('registration-success');
let currentFarm = 'Guest Farmer';

regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const farmName = document.getElementById('farm-name').value;
    
    // Store registered farm name
    currentFarm = farmName;
    
    // Show success message
    regSuccess.classList.remove('hidden');
    regForm.reset();
    
    // Hide message after 5 seconds
    setTimeout(() => {
        regSuccess.classList.add('hidden');
    }, 5000);
});

// ---------------------------------
// Product Listing Handling
// ---------------------------------
const addProductForm = document.getElementById('add-product-form');

addProductForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('product-name').value;
    const qty = document.getElementById('product-qty').value;
    const price = document.getElementById('product-price').value;
    
    // Add new product to the beginning of the list
    initialProducts.unshift({
        name: name,
        qty: qty,
        price: price,
        farm: currentFarm // Associates with the registered farm name
    });
    
    // Re-render
    renderProducts(initialProducts);
    addProductForm.reset();
});
