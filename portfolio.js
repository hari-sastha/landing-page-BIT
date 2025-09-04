const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
const carousel = document.querySelector('.carousel');
const list = document.querySelector('.list');
const runningTime = document.querySelector('.timeRunning');

const timeRunning = 3000; // Animation duration for transition effects
const timeAutoNext = 7000; // Automatic navigation interval

let runTimeout;
let autoNextTimeout;

// Event listeners for navigation buttons
nextBtn.addEventListener('click', () => showSlider('next'));
prevBtn.addEventListener('click', () => showSlider('prev'));

// Auto-slide functionality
function startAutoNext() {
    clearTimeout(autoNextTimeout);
    autoNextTimeout = setTimeout(() => {
        nextBtn.click();
    }, timeAutoNext);
}

// Reset animation for the progress bar
function resetTimeAnimation() {
    runningTime.style.animation = 'none'; // Remove existing animation
    runningTime.offsetHeight; // Trigger reflow to reset animation
    runningTime.style.animation = `runningTime ${timeAutoNext / 1000}s linear 1 forwards`;
}

// Slider functionality
function showSlider(direction) {
    const sliderItems = document.querySelectorAll('.carousel .list .item');

    if (direction === 'next') {
        list.appendChild(sliderItems[0]); // Move the first item to the end
        carousel.classList.add('next');
    } else if (direction === 'prev') {
        list.prepend(sliderItems[sliderItems.length - 1]); // Move the last item to the start
        carousel.classList.add('prev');
    }

    // Remove transition classes after animation
    clearTimeout(runTimeout);
    runTimeout = setTimeout(() => {
        carousel.classList.remove('next', 'prev');
    }, timeRunning);

    // Restart auto-slide and progress bar
    startAutoNext();
    resetTimeAnimation();
}

// Initialize auto-slide and progress bar
startAutoNext();
resetTimeAnimation();
