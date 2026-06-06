/**
 * Murang Kuryente Coalition
 * Main JavaScript File
 * Production-Ready Code
 */

(function() {
    'use strict';

    // =====================
    // DOM Elements
    // =====================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const reportForm = document.getElementById('reportForm');
    const joinForm = document.getElementById('joinForm');
    const fileInput = document.getElementById('billImage');
    const fileName = document.getElementById('fileName');

    // =====================
    // Navigation
    // =====================
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking a link
        navMenu.querySelectorAll('.nav-link').forEach(function(link) {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Navbar scroll effect
    if (navbar) {
        let lastScroll = 0;
        
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        }, { passive: true });
    }

    // =====================
    // Smooth Scroll
    // =====================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =====================
    // Form Validation
    // =====================
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePhone(phone) {
        const re = /^[\d\s\-\+\(\)]{10,}$/;
        return re.test(phone);
    }

    function showError(input, errorId) {
        const formGroup = input.closest('.form-group');
        if (formGroup) {
            formGroup.classList.add('has-error');
            input.classList.add('error');
        }
    }

    function clearError(input) {
        const formGroup = input.closest('.form-group');
        if (formGroup) {
            formGroup.classList.remove('has-error');
            input.classList.remove('error');
        }
    }

    function clearAllErrors(form) {
        form.querySelectorAll('.form-group').forEach(function(group) {
            group.classList.remove('has-error');
        });
        form.querySelectorAll('.error').forEach(function(input) {
            input.classList.remove('error');
        });
    }

    // =====================
    // Report Form
    // =====================
    if (reportForm) {
        const locationInput = document.getElementById('location');
        const providerSelect = document.getElementById('provider');
        const billAmountInput = document.getElementById('billAmount');
        const successMessage = document.getElementById('successMessage');

        // Real-time validation
        [locationInput, billAmountInput].forEach(function(input) {
            if (input) {
                input.addEventListener('blur', function() {
                    if (this.value.trim() === '' && this.hasAttribute('required')) {
                        showError(this);
                    } else {
                        clearError(this);
                    }
                });

                input.addEventListener('input', function() {
                    if (this.value.trim() !== '') {
                        clearError(this);
                    }
                });
            }
        });

        if (providerSelect) {
            providerSelect.addEventListener('change', function() {
                if (this.value !== '') {
                    clearError(this);
                }
            });
        }

        // File input display
        if (fileInput && fileName) {
            fileInput.addEventListener('change', function() {
                if (this.files.length > 0) {
                    fileName.textContent = this.files[0].name;
                } else {
                    fileName.textContent = '';
                }
            });
        }

        // Form submission
        reportForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            clearAllErrors(this);

            // Validate location
            if (locationInput && locationInput.value.trim() === '') {
                showError(locationInput);
                isValid = false;
            }

            // Validate provider
            if (providerSelect && providerSelect.value === '') {
                showError(providerSelect);
                isValid = false;
            }

            // Validate bill amount
            if (billAmountInput && (billAmountInput.value.trim() === '' || parseFloat(billAmountInput.value) <= 0)) {
                showError(billAmountInput);
                isValid = false;
            }

            if (isValid) {
                // Simulate form submission
                reportForm.style.display = 'none';
                if (successMessage) {
                    successMessage.classList.add('show');
                }
                
                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }

    // =====================
    // Join Form
    // =====================
    if (joinForm) {
        const joinNameInput = document.getElementById('joinName');
        const joinEmailInput = document.getElementById('joinEmail');
        const joinLocationInput = document.getElementById('joinLocation');
        const involvementRadios = document.querySelectorAll('input[name="involvement"]');
        const joinSuccessMessage = document.getElementById('joinSuccessMessage');

        // Real-time validation
        [joinNameInput, joinLocationInput].forEach(function(input) {
            if (input) {
                input.addEventListener('blur', function() {
                    if (this.value.trim() === '') {
                        showError(this);
                    } else {
                        clearError(this);
                    }
                });

                input.addEventListener('input', function() {
                    if (this.value.trim() !== '') {
                        clearError(this);
                    }
                });
            }
        });

        if (joinEmailInput) {
            joinEmailInput.addEventListener('blur', function() {
                if (this.value.trim() === '' || !validateEmail(this.value)) {
                    showError(this);
                } else {
                    clearError(this);
                }
            });

            joinEmailInput.addEventListener('input', function() {
                if (validateEmail(this.value)) {
                    clearError(this);
                }
            });
        }

        // Form submission
        joinForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            clearAllErrors(this);

            // Validate name
            if (joinNameInput && joinNameInput.value.trim() === '') {
                showError(joinNameInput);
                isValid = false;
            }

            // Validate email
            if (joinEmailInput && !validateEmail(joinEmailInput.value)) {
                showError(joinEmailInput);
                isValid = false;
            }

            // Validate location
            if (joinLocationInput && joinLocationInput.value.trim() === '') {
                showError(joinLocationInput);
                isValid = false;
            }

            // Validate involvement selection
            let involvementSelected = false;
            involvementRadios.forEach(function(radio) {
                if (radio.checked) {
                    involvementSelected = true;
                }
            });

            if (!involvementSelected) {
                const radioGroup = document.querySelector('.radio-group');
                if (radioGroup) {
                    radioGroup.closest('.form-group').classList.add('has-error');
                }
                isValid = false;
            }

            if (isValid) {
                // Simulate form submission
                joinForm.style.display = 'none';
                if (joinSuccessMessage) {
                    joinSuccessMessage.classList.add('show');
                }
                
                // Scroll to success message
                joinSuccessMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });

        // Clear radio group error when selection made
        involvementRadios.forEach(function(radio) {
            radio.addEventListener('change', function() {
                const radioGroup = document.querySelector('.radio-group');
                if (radioGroup) {
                    radioGroup.closest('.form-group').classList.remove('has-error');
                }
            });
        });
    }

    // =====================
    // Intersection Observer for Animations
    // =====================
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe cards and sections
        document.querySelectorAll('.problem-card, .solution-card, .update-card, .impact-card, .coalition-card, .activity-card').forEach(function(el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(el);
        });
    }

    // =====================
    // Preload critical resources
    // =====================
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

})();
