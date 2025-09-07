// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effect to abilities
    const abilities = document.querySelectorAll('.ability');
    abilities.forEach(ability => {
        ability.addEventListener('mouseover', () => {
            ability.style.backgroundColor = '#e0f7fa';
            ability.style.transition = 'background-color 0.3s';
        });
        ability.addEventListener('mouseout', () => {
            ability.style.backgroundColor = 'white';
        });
    });

    // Animate quotes on click
    const quotes = document.querySelectorAll('#quotes li');
    quotes.forEach(quote => {
        quote.addEventListener('click', () => {
            quote.style.animation = 'bounce 1s';
            setTimeout(() => {
                quote.style.animation = '';
            }, 1000);
        });
    });

    // Scroll animation for sections
    const sections = document.querySelectorAll('section');
    const options = {
        threshold: 0.1
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 1s forwards';
            }
        });
    }, options);
    sections.forEach(section => {
        observer.observe(section);
    });
});