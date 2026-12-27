const menuIcon = document.querySelector('.menu-icon');
const navUl = document.querySelector('nav ul');

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const href = this.getAttribute('href');
        if (href === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
        }

        // Close the mobile menu after a link is tapped
        menuIcon.classList.remove('active');
        navUl.classList.remove('active');
        menuIcon.setAttribute('aria-expanded', 'false');
    });
});

menuIcon.addEventListener('click', () => {
    const open = menuIcon.classList.toggle('active');
    menuIcon.setAttribute('aria-expanded', String(open));
    navUl.classList.toggle('active');
});
