// index.js

document.addEventListener('DOMContentLoaded', function() {
    // =============================================
    // 2.1. INTERACTIVE ELEMENTS
    // =============================================

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Header background change on scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(0, 0, 0, 0.9)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.background = 'rgba(0, 0, 0, 0.6)';
            header.style.boxShadow = 'none';
        }
    });

    // Service cards animation on scroll
    const serviceCards = document.querySelectorAll('.service-card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Testimonial slider
    const testimonials = document.querySelectorAll('.testimonial');
    let currentTestimonial = 0;

    function showTestimonial(index) {
        testimonials.forEach(testimonial => {
            testimonial.style.display = 'none';
            testimonial.style.opacity = '0';
        });
        
        testimonials[index].style.display = 'block';
        setTimeout(() => {
            testimonials[index].style.opacity = '1';
        }, 50);
    }

    // Auto-rotate testimonials every 5 seconds
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }, 5000);

    // Initialize first testimonial
    if (testimonials.length > 0) {
        testimonials.forEach(testimonial => {
            testimonial.style.transition = 'opacity 0.5s ease';
        });
        showTestimonial(0);
    }

    // =============================================
    // 2.2. DYNAMIC CONTENT & SEARCH FUNCTIONALITY
    // =============================================

    // Dynamic service filtering
    const servicesData = [
        { name: 'Business Consulting', icon: 'fas fa-briefcase', description: 'Strategic guidance to optimize your operations, increase efficiency, and maximize profitability with tailored solutions.' },
        { name: 'Market Analysis', icon: 'fas fa-chart-line', description: 'Comprehensive research and insights to help you understand market trends, customer behavior, and competitive landscape.' },
        { name: 'Commercial Negotiations', icon: 'fas fa-handshake', description: 'Expert representation in your business dealings to secure favorable terms and build profitable partnerships.' },
        { name: 'Supply Chain Solutions', icon: 'fas fa-truck', description: 'End-to-end management of your logistics and distribution networks to reduce costs and improve reliability.' },
        { name: 'Growth Strategies', icon: 'fas fa-chart-pie', description: 'Data-driven approaches to expand your market presence, diversify offerings, and increase revenue streams.' },
        { name: 'Risk Management', icon: 'fas fa-shield-alt', description: 'Identification and mitigation of potential business risks to protect your assets and ensure continuity.' }
    ];

    // Create search functionality for services
    function createSearchFunctionality() {
        const servicesSection = document.querySelector('.services');
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <div class="search-box">
                <input type="text" id="serviceSearch" placeholder="Search services...">
                <i class="fas fa-search"></i>
            </div>
            <div class="filter-buttons">
                <button class="filter-btn active" data-filter="all">All Services</button>
                <button class="filter-btn" data-filter="analysis">Analysis</button>
                <button class="filter-btn" data-filter="strategy">Strategy</button>
                <button class="filter-btn" data-filter="operations">Operations</button>
            </div>
        `;

        servicesSection.querySelector('.container').insertBefore(searchContainer, servicesSection.querySelector('.services-grid'));

        // Add CSS for search functionality
        const searchStyles = `
            .search-container {
                margin-bottom: 30px;
                text-align: center;
            }
            
            .search-box {
                position: relative;
                max-width: 400px;
                margin: 0 auto 20px;
            }
            
            .search-box input {
                width: 100%;
                padding: 12px 40px 12px 15px;
                border: 2px solid #00aced;
                border-radius: 25px;
                background: rgba(255, 255, 255, 0.1);
                color: white;
                font-size: 16px;
            }
            
            .search-box input::placeholder {
                color: #ccc;
            }
            
            .search-box i {
                position: absolute;
                right: 15px;
                top: 50%;
                transform: translateY(-50%);
                color: #00aced;
            }
            
            .filter-buttons {
                display: flex;
                justify-content: center;
                flex-wrap: wrap;
                gap: 10px;
            }
            
            .filter-btn {
                padding: 8px 16px;
                border: 2px solid #00aced;
                background: transparent;
                color: white;
                border-radius: 20px;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            
            .filter-btn.active,
            .filter-btn:hover {
                background: #00aced;
                color: white;
            }
        `;

        const styleSheet = document.createElement('style');
        styleSheet.textContent = searchStyles;
        document.head.appendChild(styleSheet);

        // Search and filter functionality
        const searchInput = document.getElementById('serviceSearch');
        const filterButtons = document.querySelectorAll('.filter-btn');
        const serviceCards = document.querySelectorAll('.service-card');

        searchInput.addEventListener('input', filterServices);
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                filterServices();
            });
        });

        function filterServices() {
            const searchTerm = searchInput.value.toLowerCase();
            const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;

            serviceCards.forEach((card, index) => {
                const serviceName = card.querySelector('h3').textContent.toLowerCase();
                const serviceDescription = card.querySelector('p').textContent.toLowerCase();
                const matchesSearch = serviceName.includes(searchTerm) || serviceDescription.includes(searchTerm);
                
                let matchesFilter = true;
                if (activeFilter !== 'all') {
                    // Simple category matching based on service content
                    const serviceText = serviceName + ' ' + serviceDescription;
                    matchesFilter = serviceText.includes(activeFilter);
                }

                if (matchesSearch && matchesFilter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        }
    }

    createSearchFunctionality();

    // =============================================
    // 4. FORM VALIDATION
    // =============================================

    const contactForm = document.querySelector('.contact-form form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Simulate form submission
                const submitBtn = this.querySelector('.submit-btn');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate AJAX request
                setTimeout(() => {
                    submitBtn.textContent = 'Message Sent!';
                    submitBtn.style.background = '#28a745';
                    
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = '#00aced';
                        contactForm.reset();
                    }, 2000);
                }, 1500);
            }
        });

        // Real-time validation
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearError);
        });
    }

    function validateForm() {
        let isValid = true;
        const formInputs = contactForm.querySelectorAll('input, textarea');
        
        formInputs.forEach(input => {
            if (!validateField.call(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    function validateField() {
        const field = this;
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing error
        clearError.call(field);

        // Required field validation
        if (field.hasAttribute('required') && value === '') {
            errorMessage = 'This field is required';
            isValid = false;
        }

        // Email validation
        if (field.type === 'email' && value !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                errorMessage = 'Please enter a valid email address';
                isValid = false;
            }
        }

        // Name validation (minimum 2 characters)
        if (field.id === 'name' && value !== '' && value.length < 2) {
            errorMessage = 'Name must be at least 2 characters long';
            isValid = false;
        }

        // Message validation (minimum 10 characters)
        if (field.id === 'message' && value !== '' && value.length < 10) {
            errorMessage = 'Message must be at least 10 characters long';
            isValid = false;
        }

        if (!isValid) {
            showError(field, errorMessage);
        }

        return isValid;
    }

    function showError(field, message) {
        field.style.borderColor = '#dc3545';
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#dc3545';
        errorDiv.style.fontSize = '14px';
        errorDiv.style.marginTop = '5px';
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
    }

    function clearError() {
        this.style.borderColor = '';
        const errorMessage = this.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    // =============================================
    // ADDITIONAL ENHANCEMENTS
    // =============================================

    // Loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Back to top button
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTop.className = 'back-to-top';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #00aced;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        font-size: 18px;
    `;
    
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Mobile menu toggle (for future responsive enhancement)
    function initMobileMenu() {
        const nav = document.querySelector('nav');
        const headerContent = document.querySelector('.header-content');
        
        if (window.innerWidth <= 768) {
            const menuToggle = document.createElement('button');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            menuToggle.className = 'menu-toggle';
            menuToggle.style.cssText = `
                background: none;
                border: none;
                color: white;
                font-size: 24px;
                cursor: pointer;
                display: none;
            `;
            
            headerContent.appendChild(menuToggle);
            
            menuToggle.addEventListener('click', function() {
                nav.classList.toggle('active');
            });
        }
    }

    initMobileMenu();
    window.addEventListener('resize', initMobileMenu);

    console.log('Félix Comercial - JavaScript loaded successfully');
});