// --- 1. DOM Elements and State ---
const galleryItems = document.querySelectorAll('.gallery-item img'); 
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const filterButtons = document.querySelectorAll('.filter-btn');

let currentIndex = 0;
let imageSources = Array.from(galleryItems).map(img => img.src);

// --- 2. Lightbox Functions ---
function openLightbox(src) {
    lightbox.style.display = "flex"; 
    lightboxImg.src = src;
    currentIndex = imageSources.indexOf(src);
}
function changeImage(direction) {
    if (imageSources.length === 0) return;
    currentIndex += direction;
    if (currentIndex >= imageSources.length) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = imageSources.length - 1;
    }
    lightboxImg.src = imageSources[currentIndex];
}

// --- 3. Event Listeners ---
galleryItems.forEach(img => {
    img.addEventListener('click', () => openLightbox(img.src));
});
document.querySelector('.close-btn').addEventListener('click', () => {
    lightbox.style.display = "none";
});
nextBtn.addEventListener('click', () => changeImage(1));
prevBtn.addEventListener('click', () => changeImage(-1));
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});
document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === "flex") {
        if (e.key === "Escape") lightbox.style.display = "none";
        else if (e.key === "ArrowRight") changeImage(1);
        else if (e.key === "ArrowLeft") changeImage(-1);
    }
});

// --- 4. Filter Logic ---
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filterValue = button.getAttribute('data-filter');

        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const visibleImages = [];
        document.querySelectorAll('.gallery-item').forEach(item => {
            const category = item.getAttribute('data-category');
            const imgElement = item.querySelector('img'); 

            if (filterValue === 'all' || category === filterValue) {
                item.classList.remove('hidden'); 
                if (imgElement) visibleImages.push(imgElement.src);
            } else {
                item.classList.add('hidden'); 
            }
        });

        imageSources = visibleImages;
        if (imageSources.length > 0) currentIndex = 0;
    });
});
