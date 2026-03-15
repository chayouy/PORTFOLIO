const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
    const navItem = dropdown.querySelector('.nav-item');
    navItem.addEventListener('click', (e) => {
        if (dropdown.querySelector('.dropdown-content')) {
            e.preventDefault();
        }
        const content = dropdown.querySelector('.dropdown-content');
        content.classList.toggle('active');
    });
});

const sections = document.querySelectorAll('.content-section');
const navItems = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});
