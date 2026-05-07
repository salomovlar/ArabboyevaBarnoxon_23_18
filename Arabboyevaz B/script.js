// Flying fruits animation
const fruitEmojis = ['🍎', '🍊', '🍋', '🍇', '🍓', '🍑', '🍒', '🥝', '🍌', '🍉', '🍍', '🥭'];
const fruitsContainer = document.getElementById('fruitsContainer');

function spawnFruit() {
    const fruit = document.createElement('div');
    fruit.classList.add('fruit');
    fruit.textContent = fruitEmojis[Math.floor(Math.random() * fruitEmojis.length)];

    const startX = Math.random() * 100;
    const duration = 12 + Math.random() * 18;
    const delay = Math.random() * 2;
    const size = 1.2 + Math.random() * 1.8;

    fruit.style.left = `${startX}vw`;
    fruit.style.animationDuration = `${duration}s`;
    fruit.style.animationDelay = `${delay}s`;
    fruit.style.fontSize = `${size}rem`;

    fruitsContainer.appendChild(fruit);

    setTimeout(() => {
        if (fruit.parentNode) {
            fruit.parentNode.removeChild(fruit);
        }
    }, (duration + delay) * 1000);
}

for (let i = 0; i < 15; i++) {
    setTimeout(spawnFruit, i * 200);
}

setInterval(spawnFruit, 2500);

// Statistics counter animation
function animateStatCounter(elementId, finalValue, duration = 2000) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const startTime = performance.now();

    function step(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(finalValue * easedProgress);

        element.textContent = currentValue.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            element.textContent = finalValue.toLocaleString();
        }
    }

    requestAnimationFrame(step);
}

// Load data from data.json
async function loadData() {
    try {
        const response = await fetch('data.json');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Ma\'lumotlarni yuklashda xatolik:', error);
        return null;
    }
}

// Render featured books on index page
function renderFeaturedBooks(books) {
    const booksGrid = document.querySelector('.books-section .books-grid');
    if (!booksGrid) return;

    booksGrid.innerHTML = books.map(book => `
        <div class="book-card">
            <div class="book-cover">${book.icon}</div>
            <h3>${book.title}</h3>
            <p class="book-desc">${book.description}</p>
            <span class="book-price">${book.price}</span>
        </div>
    `).join('');
}

// Render catalog categories
function renderCatalog(categories) {
    const catalogSection = document.querySelector('.catalog-section');
    if (!catalogSection) return;

    catalogSection.innerHTML = categories.map(category => `
        <div class="category">
            <h2 class="category-title">${category.icon} ${category.title}</h2>
            <div class="books-grid">
                ${category.books.map(book => `
                    <div class="book-card">
                        <div class="book-cover">${book.icon}</div>
                        <h3>${book.title}</h3>
                        <p class="book-desc">${book.description}</p>
                        <span class="book-price">${book.price}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Initialize page
window.addEventListener('DOMContentLoaded', async () => {
    const data = await loadData();
    if (!data) return;

    // Animate stats
    if (data.stats) {
        setTimeout(() => animateStatCounter('totalBooks', data.stats.totalBooks), 300);
        setTimeout(() => animateStatCounter('soldBooks', data.stats.soldBooks), 600);
        setTimeout(() => animateStatCounter('happyReaders', data.stats.happyReaders), 900);
    }

    // Render featured books if on index page
    if (document.querySelector('.books-section')) {
        renderFeaturedBooks(data.featuredBooks || []);
    }

    // Render catalog if on catalog page
    if (document.querySelector('.catalog-section')) {
        renderCatalog(data.categories || []);
    }
});
