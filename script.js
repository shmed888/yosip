document.addEventListener("DOMContentLoaded", () => {
    const slides = Array.from(document.querySelectorAll(".slide"));
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const fullscreenBtn = document.getElementById("fullscreenBtn");
    const currentSlideNum = document.getElementById("currentSlideNum");
    const totalSlidesNum = document.getElementById("totalSlidesNum");
    const progressBar = document.getElementById("progressBar");
    const viewport = document.querySelector(".presentation-viewport");

    let currentIndex = 0;
    const totalSlides = slides.length;

    totalSlidesNum.textContent = totalSlides;

    function updatePresentation(newIndex) {
        if (newIndex < 0 || newIndex >= totalSlides) return;

        const direction = newIndex > currentIndex ? "next" : "prev";

        slides.forEach((slide, idx) => {
            slide.classList.remove("active", "prev-exit");
            if (idx === currentIndex && idx !== newIndex && direction === "next") {
                slide.classList.add("prev-exit");
            }
        });

        currentIndex = newIndex;
        slides[currentIndex].classList.add("active");

        // Обновление счётчика и прогресс-бара
        currentSlideNum.textContent = currentIndex + 1;
        const progressPercent = ((currentIndex + 1) / totalSlides) * 100;
        progressBar.style.width = `${progressPercent}%`;

        // Состояние кнопок навигации
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === totalSlides - 1;
    }

    function nextSlide() {
        if (currentIndex < totalSlides - 1) {
            updatePresentation(currentIndex + 1);
        }
    }

    function prevSlide() {
        if (currentIndex > 0) {
            updatePresentation(currentIndex - 1);
        }
    }

    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            viewport.requestFullscreen().catch(err => {
                console.warn(`Не удалось включить полноэкранный режим: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }

    // Клики по кнопкам
    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);
    fullscreenBtn.addEventListener("click", toggleFullscreen);

    // Управление с клавиатуры (стрелки влево/вправо, пробел, клавиша F для полного экрана)
    document.addEventListener("keydown", e => {
        if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
            e.preventDefault();
            nextSlide();
        } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
            e.preventDefault();
            prevSlide();
        } else if (e.key.toLowerCase() === "f") {
            toggleFullscreen();
        }
    });

    // Поддержка свайпов на сенсорных экранах
    let touchStartX = 0;
    viewport.addEventListener(
        "touchstart",
        e => {
            touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true },
    );

    viewport.addEventListener(
        "touchend",
        e => {
            const touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) nextSlide();
                else prevSlide();
            }
        },
        { passive: true },
    );

    // Инициализация первого слайда
    updatePresentation(0);
});
