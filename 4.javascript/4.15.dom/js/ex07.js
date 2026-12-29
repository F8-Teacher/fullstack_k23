const carousel = document.querySelector('.carousel');
const carouselInner = carousel.querySelector('.carousel-inner');
const prevBtn = carousel.querySelector('.carousel-nav .prev');
const nextBtn = carousel.querySelector('.carousel-nav .next');
const carouselDots = carousel.querySelector('.carousel-dots');
const itemWidth = carouselInner.clientWidth;
const itemCount = carouselInner.children.length;

const renderDots = (count, index) => {
    carouselDots.innerHTML = Array.from(Array(count)).map((_, i) => `<span data-index="${i}" class="${i === +index ? 'active' : ''}"></span>`).join('')
}

const updateSlide = (index) => {
    const value = -index * itemWidth;
    carouselInner.style.translate = `${value}px`;
}


let index = 0;
renderDots(itemCount, index);
nextBtn.addEventListener('click', () => {
    if (index > itemCount - 2) {
        return;
    }
    index++;
    updateSlide(index);
    renderDots(itemCount, index);
});
prevBtn.addEventListener('click', () => {
    if (index <= 0) {
        return;
    }
    index--;
    updateSlide(index);
    renderDots(itemCount, index);
});
carouselDots.addEventListener('click', (e) => {
    if (e.target.localName === 'span') {
        index = e.target.dataset.index;
        updateSlide(index);
        renderDots(itemCount, index);
    }
});