const WHATSAPP_NUMBER = "09031314133";

const products = [
    {
        id: 1,
        name: "Premium Ankara Gown",
        price: "",
        image: "ankara_gown.jpg",
        description: "A stunning hand-crafted Ankara gown featuring intricate embroidery and a silhouette designed for elegance. Perfect for weddings and high-profile events."
    },
    {
        id: 2,
        name: "Skirt and Blouse",
        price: "",
        image: "skirt_blouse.jpg",
        description: "Sophisticated ensemble that blends traditional Northern Nigerian patterns with modern tailoring. Includes a custom-fit blouse and matching skirt."
    },
    {
        id: 3,
        name: "Contemporary Native Style",
        price: "",
        image: "main-style.jpg",
        description: "A modern take on traditional attire, as seen in our latest collection. This style emphasizes comfort without compromising on royal aesthetics."
    }
];

// View Management
function showView(viewId) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });

    // Show selected view
    document.getElementById(viewId).classList.add('active');

    // Update Nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.view === viewId) {
            link.classList.add('active');
        } else if (viewId === 'product-detail' && link.dataset.view === 'shop') {
             link.classList.add('active');
        }
    });

    // Scroll to top
    window.scrollTo(0, 0);

    if (viewId === 'shop') {
        renderShop();
    }
    
    if (viewId === 'measurements') {
        loadMeasurements();
    }
}

// Render Shop Grid
function renderShop() {
    const grid = document.getElementById('product-list');
    grid.innerHTML = products.map(product => `
        <div class="product-card" onclick="showProductDetail(${product.id})">
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                ${product.price ? `<p class="product-price">${product.price}</p>` : ''}
            </div>
        </div>
    `).join('');
}

// Show Product Detail
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const container = document.getElementById('detail-container');
    container.innerHTML = `
        <div class="product-detail-flex">
            <div class="detail-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="detail-content">
                <h2 class="brand-font">${product.name}</h2>
                ${product.price ? `<p class="detail-price">${product.price}</p>` : ''}
                <p class="detail-desc">${product.description}</p>
                
                <div class="measurement-form">
                    <h3 style="margin-bottom: 1.5rem; font-size: 1.2rem; color: var(--gold);">Custom Fit Request</h3>
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1.5rem;">
                        We use your saved measurements to create a perfect fit. Please ensure they are up to date.
                    </p>
                    <button class="whatsapp-btn" onclick="orderOnWhatsApp(${product.id})">
                        <i class="fab fa-whatsapp"></i> Order via WhatsApp
                    </button>
                    <p style="text-align: center; margin-top: 1rem; font-size: 0.8rem;">
                        <a href="#" onclick="showView('measurements')" style="color: var(--gold); text-decoration: underline;">Update my measurements</a>
                    </p>
                </div>
            </div>
        </div>
    `;

    showView('product-detail');
}

// Measurement System
function saveMeasurements() {
    const data = {
        bust: document.getElementById('m-bust').value,
        waist: document.getElementById('m-waist').value,
        hips: document.getElementById('m-hips').value,
        shoulder: document.getElementById('m-shoulder').value,
        sleeve: document.getElementById('m-sleeve').value,
        length: document.getElementById('m-length').value
    };

    localStorage.setItem('abu_suhailat_measurements', JSON.stringify(data));
    alert('Measurements saved successfully!');
}

function loadMeasurements() {
    const raw = localStorage.getItem('abu_suhailat_measurements');
    if (!raw) return;

    const data = JSON.parse(raw);
    document.getElementById('m-bust').value = data.bust || '';
    document.getElementById('m-waist').value = data.waist || '';
    document.getElementById('m-hips').value = data.hips || '';
    document.getElementById('m-shoulder').value = data.shoulder || '';
    document.getElementById('m-sleeve').value = data.sleeve || '';
    document.getElementById('m-length').value = data.length || '';
}

// WhatsApp Integration
function orderOnWhatsApp(productId) {
    const product = products.find(p => p.id === productId);
    const mRaw = localStorage.getItem('abu_suhailat_measurements');
    const m = mRaw ? JSON.parse(mRaw) : null;

    let message = `Hello Abu-Suhailat Fashion House, I'd like to order the following:\n\n`;
    message += `Product: ${product.name}\n`;
    if (product.price) message += `Price: ${product.price}\n`;
    message += `\n`;
    
    if (m) {
        message += `My Measurements:\n`;
        message += `- Bust: ${m.bust || 'N/A'} in\n`;
        message += `- Waist: ${m.waist || 'N/A'} in\n`;
        message += `- Hips: ${m.hips || 'N/A'} in\n`;
        message += `- Shoulder: ${m.shoulder || 'N/A'} in\n`;
        message += `- Sleeve: ${m.sleeve || 'N/A'} in\n`;
        message += `- Length: ${m.length || 'N/A'} in\n`;
    } else {
        message += `Wait for measurement instructions.`;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

function sendCustomRequest() {
    const description = document.getElementById('custom-description').value;
    if (!description) {
        alert("Please describe the style you'd like!");
        return;
    }

    const mRaw = localStorage.getItem('abu_suhailat_measurements');
    const m = mRaw ? JSON.parse(mRaw) : null;

    let message = `Hello Abu-Suhailat Fashion House, I have a custom style request:\n\n`;
    message += `Style Description:\n${description}\n\n`;
    
    if (m) {
        message += `My Measurements:\n`;
        message += `- Bust: ${m.bust || 'N/A'} in\n`;
        message += `- Waist: ${m.waist || 'N/A'} in\n`;
        message += `- Hips: ${m.hips || 'N/A'} in\n`;
        message += `- Shoulder: ${m.shoulder || 'N/A'} in\n`;
        message += `- Sleeve: ${m.sleeve || 'N/A'} in\n`;
        message += `- Length: ${m.length || 'N/A'} in\n`;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    // Check if there are saved measurements on load
    loadMeasurements();
});
