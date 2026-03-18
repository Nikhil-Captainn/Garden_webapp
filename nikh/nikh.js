// 1. GATE ANIMATION
document.getElementById("enter-btn").addEventListener("click", () => {
    const tl = gsap.timeline();

    tl.to(".gate-content", {
        opacity: 0,
        y: -40,
        duration: 0.6
    });

    tl.to(".left-gate", {
        xPercent: -101,
        duration: 1.6,
        ease: "power4.inOut"
    }, "-=0.2");

    tl.to(".right-gate", {
        xPercent: 101,
        duration: 1.6,
        ease: "power4.inOut"
    }, "-=1.6");

    tl.to(".gate-wrapper", {
        display: "none"
    });

    tl.to(".garden-main", {
        opacity: 1,
        visibility: "visible",
        duration: 1
    });
});

// 2. PLANT MANAGEMENT SYSTEM
let plants = [
    { id: 1, name: "Snake Plant", price: 15 },
    { id: 2, name: "Monstera Deliciosa", price: 45 },
    { id: 3, name: "Fiddle Leaf Fig", price: 60 },
    { id: 4, name: "Aloe Vera", price: 12 },
    { id: 5, name: "Golden Pothos", price: 20 },
    { id: 6, name: "ZZ Plant", price: 28 },
    { id: 7, name: "Peace Lily", price: 32 },
    { id: 8, name: "Rubber Plant", price: 38 },
    { id: 9, name: "Spider Plant", price: 15 },
    { id: 10, name: "Boston Fern", price: 22 }
];

// Generate more to make it 50
const species = ["Palm", "Cactus", "Ivy", "Fern", "Succulent", "Orchid", "Lily", "Dracaena"];
for(let i = 11; i <= 50; i++) {
    plants.push({
        id: i,
        name: `${species[Math.floor(Math.random()*species.length)]} Edition #${i}`,
        price: Math.floor(Math.random() * 50) + 10
    });
}

const inventoryGrid = document.getElementById('inventoryGrid');
const imgPlaceholder = "https://cdn-icons-png.flaticon.com/512/628/628283.png";

function renderPlants(data) {
    inventoryGrid.innerHTML = '';
    data.forEach(p => {
        const card = document.createElement('div');
        card.className = 'mgmt-card';
        card.innerHTML = `
            <button class="remove-btn" onclick="removePlant(${p.id})">×</button>
            <img src="${imgPlaceholder}" alt="plant">
            <h4>${p.name}</h4>
            <p class="price">$${p.price}.00</p>
        `;
        inventoryGrid.appendChild(card);
    });
}

function filterPlants() {
    const search = document.getElementById('plantSearch').value.toLowerCase();
    const priceFilter = document.getElementById('priceFilter').value;
    
    let filtered = plants.filter(p => p.name.toLowerCase().includes(search));

    if(priceFilter === 'low') filtered = filtered.filter(p => p.price < 20);
    if(priceFilter === 'mid') filtered = filtered.filter(p => p.price >= 20 && p.price <= 40);
    if(priceFilter === 'high') filtered = filtered.filter(p => p.price > 40);

    renderPlants(filtered);
}

function removePlant(id) {
    plants = plants.filter(p => p.id !== id);
    filterPlants();
}

function toggleAddForm() {
    const form = document.getElementById('addPlantForm');
    form.style.display = (form.style.display === 'block') ? 'none' : 'block';
}

function addNewPlant() {
    const name = document.getElementById('newName').value;
    const price = document.getElementById('newPrice').value;

    if(name && price) {
        plants.unshift({ id: Date.now(), name, price: parseInt(price) });
        filterPlants();
        toggleAddForm();
        document.getElementById('newName').value = '';
        document.getElementById('newPrice').value = '';
    }
}

// Initial Render
renderPlants(plants);

// 3. INTERACTIVE ORDER STEPS
const steps = document.querySelectorAll('.enhanced-step');
const processImg = document.getElementById('process-img');

steps.forEach(step => {
    step.addEventListener('mouseenter', () => {
        steps.forEach(s => s.classList.remove('active'));
        step.classList.add('active');
        const newSrc = step.getAttribute('data-img');
        gsap.to(processImg, {
            opacity: 0, scale: 1.05, duration: 0.3,
            onComplete: () => {
                processImg.src = newSrc;
                gsap.to(processImg, { opacity: 1, scale: 1, duration: 0.4 });
            }
        });
    });
});

// 4. CART & UI
let count = 0;
const toast = document.getElementById('toast');
const cartBtn = document.querySelector('.cart-icon');

document.addEventListener('click', (e) => {
    if(e.target.classList.contains('buy-btn')) {
        count++;
        cartBtn.innerText = `Cart (${count})`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
});

function scrollToSection(id) {
    const element = document.getElementById(id);
    if(element) element.scrollIntoView({ behavior: 'smooth' });
}