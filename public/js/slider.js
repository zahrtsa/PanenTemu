const sliderContainer = document.getElementById('sliderContainer');
const cards = sliderContainer.querySelectorAll('.card');
const navigationButtons = document.querySelectorAll('.slider-navigation button');
let currentSlide = 0;
const totalSlides = navigationButtons.length;

function goToSlide(index) {
    currentSlide = index;

    sliderContainer.scrollLeft = sliderContainer.clientWidth * index;
    updateActiveCard(index);

    updateActiveButton(index);
}
function updateActiveButton(activeIndex) {
    navigationButtons.forEach((button, index) => {
        button.classList.toggle('active', index === activeIndex);
    });
}

function updateActiveCard(activeIndex) {
    cards.forEach((card, index) => {
        card.classList.toggle('active', index === activeIndex);
    });
}

function autoSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    goToSlide(currentSlide);
}

const autoSlideInterval = setInterval(autoSlide, 4000);

navigationButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        currentSlide = index;
        goToSlide(index);
        clearInterval(autoSlideInterval);
    });
});

updateActiveCard(currentSlide);
updateActiveButton(currentSlide);
