// Hero slideshow functionality
document.addEventListener('DOMContentLoaded', function() {
    const heroImages = document.querySelectorAll('.hero-image');
    let currentImage = 0;
    
    function nextImage() {
        heroImages[currentImage].classList.remove('active');
        currentImage = (currentImage + 1) % heroImages.length;
        heroImages[currentImage].classList.add('active');
    }
    
    setInterval(nextImage, 5000);

    // Gallery filter functionality
    const filterButtons = document.querySelectorAll('.gallery-filter-btn .btn');
    const galleryGrids = document.querySelectorAll('.gallery-grid');

    filterButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            this.classList.add('active');
            
            const targetCategory = this.getAttribute('href').substring(1);
            
            galleryGrids.forEach(grid => {
                grid.classList.remove('active');
            });
            
            const targetGrid = document.getElementById(targetCategory);
            if (targetGrid) {
                targetGrid.classList.add('active');
            }
        });
    });
});

// Hamburger Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-link');
    const contactBtn = document.querySelector('.nav-list .btn');
    
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    
    function toggleMenu() {
        hamburgerMenu.classList.toggle('active');
        navList.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = navList.classList.contains('active') ? 'hidden' : '';
    }
    
    hamburgerMenu.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navList.classList.contains('active')) {
                toggleMenu();
            }
        });
    });
    
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            if (navList.classList.contains('active')) {
                toggleMenu();
            }
        });
    }
    
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navList.classList.contains('active')) {
            toggleMenu();
        }
    });
});