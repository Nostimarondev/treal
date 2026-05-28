document.addEventListener("DOMContentLoaded", () => {
    // Select Elements
    const cards = gsap.utils.toArray('.carousel-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 0;
    const totalCards = cards.length;

    // Function to handle the rotation logic using GSAP
    function updateCarousel(direction = 'next') {
        // Calculate the relative positions for each card based on the current active index
        const activeIndex = currentIndex;
        const nextIndex = (currentIndex + 1) % totalCards;
        const prevIndex = (currentIndex - 1 + totalCards) % totalCards;

        cards.forEach((card, index) => {
            if (index === activeIndex) {
                // Active Card (Front Center)
                gsap.to(card, { x: '0%', scale: 1, z: 0, opacity: 1, zIndex: 3, duration: 0.8, ease: "power3.inOut" });
            } else if (index === nextIndex) {
                // Next Card (Right Back)
                gsap.to(card, { x: '50%', scale: 0.7, z: -100, opacity: 0.6, zIndex: 1, duration: 0.8, ease: "power3.inOut" });
            } else if (index === prevIndex) {
                // Previous Card (Left Back)
                gsap.to(card, { x: '-50%', scale: 0.7, z: -100, opacity: 0.6, zIndex: 1, duration: 0.8, ease: "power3.inOut" });
            } else {
                // All other cards (Hidden in back)
                gsap.to(card, { x: '0%', scale: 0.5, z: -200, opacity: 0, zIndex: 0, duration: 0.8, ease: "power3.inOut" });
            }
        });

        // Update Pagination Dots
        dots.forEach((dot, index) => {
            if (index === activeIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    // Initialize the carousel positions on load
    updateCarousel();

    // Event Listeners for controls
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalCards;
        updateCarousel('next');
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateCarousel('prev');
    });

    // Make cards clickable to bring them to front
    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            if (currentIndex !== index) {
                currentIndex = index;
                updateCarousel();
            }
        });
    });

    // Optional: Auto-rotate the carousel every 4 seconds
    let autoplayInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % totalCards;
        updateCarousel('next');
    }, 4000);

    // Pause autoplay on hover over visual section
    const visualSection = document.querySelector('.hero-visual');
    visualSection.addEventListener('mouseenter', () => {
        clearInterval(autoplayInterval);
    });
    
    visualSection.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % totalCards;
            updateCarousel('next');
        }, 4000);
    });

    // =========================================
    // Video Modal Logic
    // =========================================
    const videoBtn = document.getElementById('openVideoBtn');
    const videoModal = document.getElementById('videoModal');
    const closeModal = document.querySelector('.close-modal');
    const modalVideo = document.getElementById('modalVideo');

    if (videoBtn && videoModal && closeModal && modalVideo) {
        // Open Modal and Play Video
        videoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            videoModal.classList.add('active');
            modalVideo.play();
        });

        // Function to close modal and stop video
        const closeVideoModal = () => {
            videoModal.classList.remove('active');
            modalVideo.pause();
            modalVideo.currentTime = 0; // Reset video to start
        };

        // Close on 'X' click
        closeModal.addEventListener('click', closeVideoModal);

        // Close on outside click
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeVideoModal();
            }
        });
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && videoModal.classList.contains('active')) {
                closeVideoModal();
            }
        });
    }

    // =========================================
    // Mobile Hamburger Menu Logic
    // =========================================
    const hamburgerBtn = document.getElementById('hamburgerMenu');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenuBtn = document.getElementById('closeMenu');

    if (hamburgerBtn && mobileMenu && closeMenuBtn) {
        hamburgerBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });

        const closeMobileMenu = () => {
            mobileMenu.classList.remove('active');
        };

        closeMenuBtn.addEventListener('click', closeMobileMenu);

        // Close on outside click or link click
        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu || e.target.tagName === 'A') {
                closeMobileMenu();
            }
        });
    }
});
