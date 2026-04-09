   const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navContainer = document.getElementById('navContainer');
        const dropdownBtn = document.querySelector('.dropdown-btn');
        const dropdownParent = document.querySelector('.dropdown');

        // Toggle Mobile Menu
        mobileMenuBtn.addEventListener('click', () => {
            navContainer.classList.toggle('active');
            mobileMenuBtn.classList.toggle('open');
        });

        // Mobile Dropdown Functionality
        dropdownBtn.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdownParent.classList.toggle('active');
            }
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', (e) => {
                if (!link.classList.contains('dropdown-btn')) {
                    navContainer.classList.remove('active');
                    mobileMenuBtn.classList.remove('open');
                }
            });
        });