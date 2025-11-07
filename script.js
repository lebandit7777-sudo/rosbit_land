// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect (optional - can add shadow or transparency on scroll)
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Animation on scroll (optional - for fade-in effects)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.benefit-card, .step-card, .notification-card');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Position modal window using fixed positioning
    const navLinkUsers = document.querySelector('.nav-link-users');
    const navModal = document.querySelector('.nav-modal');
    const navLinkWrapper = document.querySelector('.nav-link-wrapper');

    if (navLinkUsers && navModal && navLinkWrapper) {
        // Move modal to body to avoid stacking context issues
        document.body.appendChild(navModal);

        function updateModalPosition() {
            const rect = navLinkWrapper.getBoundingClientRect();
            navModal.style.top = (rect.bottom + 10) + 'px';
            navModal.style.left = rect.left + 'px';
        }

        function showModal() {
            updateModalPosition();
            navModal.classList.add('show');
            navModal.style.zIndex = '99999';
        }

        function hideModal() {
            navModal.classList.remove('show');
        }

        navLinkWrapper.addEventListener('mouseenter', showModal);
        navLinkWrapper.addEventListener('mouseleave', () => {
            // Delay hiding to allow mouse to move to modal
            setTimeout(() => {
                if (!navModal.matches(':hover') && !navLinkWrapper.matches(':hover')) {
                    hideModal();
                }
            }, 100);
        });

        navModal.addEventListener('mouseenter', () => {
            updateModalPosition();
            navModal.classList.add('show');
        });

        navModal.addEventListener('mouseleave', hideModal);

        window.addEventListener('resize', () => {
            if (navModal.classList.contains('show')) {
                updateModalPosition();
            }
        });

        window.addEventListener('scroll', () => {
            if (navModal.classList.contains('show')) {
                updateModalPosition();
            }
        });

        // Change image on button click with smooth transition
        const modalButtons = navModal.querySelectorAll('.nav-modal-btn');
        const modalImage = navModal.querySelector('.nav-modal-img');
        const defaultImageSrc = 'img/nobank.png';
        const qrPayImageSrc = 'img/QRPay.png';
        const inhouseImageSrc = 'img/inhouse.png';
        let currentImage = defaultImageSrc;
        
        function changeImage(newSrc, newAlt) {
            if (modalImage) {
                // Fade out
                modalImage.classList.add('fade-out');
                
                setTimeout(() => {
                    // Change image
                    modalImage.src = newSrc;
                    modalImage.alt = newAlt;
                    currentImage = newSrc;
                    
                    // Fade in
                    modalImage.classList.remove('fade-out');
                    modalImage.classList.add('fade-in');
                }, 200);
            }
        }
        
        if (modalButtons.length > 0 && modalImage) {
            // First button - QR Pay
            modalButtons[0].addEventListener('click', () => {
                changeImage(qrPayImageSrc, 'QR Pay');
            });
            
            // Second button - Inhouse
            if (modalButtons[1]) {
                modalButtons[1].addEventListener('click', () => {
                    changeImage(inhouseImageSrc, 'Inhouse');
                });
            }
        }
    }
});

