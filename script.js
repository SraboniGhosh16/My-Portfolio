document.addEventListener('DOMContentLoaded', function() {
    // Hamburger Menu
    const toggleButton = document.querySelector('.mobile-menu__button');
    const mobileMenu = document.querySelector('.mobile-menu__content');

    toggleButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
    });
});


//Navigation Scroll Background
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 0) {
        navbar.classList.add('navbar--scroll');
    }
    else {
        navbar.classList.remove('navbar--scroll')
    }
});