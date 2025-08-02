document.addEventListener('DOMContentLoaded', () => {
    const navbarToggler = document.getElementById('navbarToggler');

    navbarToggler.addEventListener('click', () => {
    navbarToggler.classList.toggle('active');
    });
});
