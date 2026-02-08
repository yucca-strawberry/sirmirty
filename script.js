document.addEventListener('DOMContentLoaded', function() {
    const starsOverlay = document.querySelector('.stars-overlay');
    const starCount = 80; // Увеличьте количество для большей плотности
    
    // Размеры контейнера .fon
    const containerWidth = starsOverlay.offsetWidth;
    const containerHeight = starsOverlay.offsetHeight;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Случайные координаты ВНУТРИ .fon
        const left = Math.random() * containerWidth;
        const top = Math.random() * containerHeight;
        
        // Случайный размер от 1 до 4px
        const size = Math.random() * 3 + 1;
        
        // Случайный тип звезды (цвет)
        const starTypes = ['light', 'medium', 'dark'];
        const randomType = starTypes[Math.floor(Math.random() * starTypes.length)];
        star.classList.add(randomType);
        
        // Случайная скорость анимации
        if (Math.random() > 0.7) star.classList.add('slow');
        if (Math.random() > 0.8) star.classList.add('fast');
        
        // Случайная задержка начала анимации
        const delay = Math.random() * 3;
        
        // Применяем стили
        star.style.left = `${left}px`;
        star.style.top = `${top}px`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDelay = `${delay}s`;
        
        starsOverlay.appendChild(star);
    }
});

function knopka() {
    const slider = document.querySelector('.slider');
    const textDiv = document.querySelector('.text-div');

    if (!slider || !textDiv) return;

    // Добавляем класс для плавного исчезновения текста
    textDiv.classList.add('fade-out');

    // Через небольшую задержку (чтобы анимация завершилась) показываем слайдер
    setTimeout(() => {
        slider.classList.add('show');
    }, 300); // чуть меньше, чем длительность анимации fadeOut (600ms)
    // const slider = document.querySelector('.slider');
    // const textDiv = document.querySelector('.text-div');

    // if (slider) {
    //     slider.style.display = 'inline';
    // }
    // if (textDiv) {
    //     textDiv.style.display = 'none';
    // }
}

window.addEventListener('DOMContentLoaded', () => {
    // Находим элементы
    const slider = document.querySelector('.slider');
    const slidesContainer = document.querySelector('.slides');
    const slides = document.querySelectorAll('.slide');
    const btnPrev = document.querySelector('.but-slide-nazad');
    const btnNext = document.querySelector('.but-slide-vpered');

    // Если слайдера нет — выходим
    if (!slidesContainer || slides.length === 0) return;

    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoSlide;

    // Функция смены слайда
    function showSlide(index) {
        // Циклическая навигация
        if (index >= totalSlides) index = 0;
        if (index < 0) index = totalSlides - 1;

        currentIndex = index;
        slidesContainer.style.transform = `translateX(-${index * 100}%)`;
    }

    // Автоматическая смена каждые 3 секунды
    function startAutoSlide() {
        autoSlide = setInterval(() => {
            showSlide(currentIndex + 1);
        }, 3000);
    }

    // Остановка автосмены
    function stopAutoSlide() {
        clearInterval(autoSlide);
    }

    // Кнопки
    if (btnPrev) {
        btnPrev.addEventListener('click', () => {
            stopAutoSlide();
            showSlide(currentIndex - 1);
            startAutoSlide();
        });
    }

    if (btnNext) {
        btnNext.addEventListener('click', () => {
            stopAutoSlide();
            showSlide(currentIndex + 1);
            startAutoSlide();
        });
    }

    // Остановка при наведении (опционально, но удобно)
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoSlide);
        slider.addEventListener('mouseleave', startAutoSlide);
    }

    // Запуск
    showSlide(0);
    startAutoSlide();
});