// Сборка приложения: привязка событий и запуск ленты после загрузки страницы.
(function boot() {
    Header.init();
    Navigation.init();

    const carouselArea = document.getElementById('carousel-area');
    const posterWindow = document.getElementById('poster-window');

    // Колесо мыши / тачпад
    carouselArea.addEventListener('wheel', (e) => Carousel.handleWheel(e), { passive: false });
    posterWindow.addEventListener('wheel', (e) => Carousel.handleWheel(e), { passive: false });

    // Перетаскивание мышью и свайп пальцем
    [carouselArea, posterWindow].forEach(zone => {
        zone.addEventListener('mousedown', (e) => Carousel.onDragStart(e.clientX));
        zone.addEventListener('touchstart', (e) => Carousel.onDragStart(e.touches[0].clientX), { passive: true });
    });
    window.addEventListener('mousemove', (e) => Carousel.onDragMove(e.clientX));
    window.addEventListener('mouseup', () => Carousel.onDragEnd());
    window.addEventListener('touchmove', (e) => Carousel.onDragMove(e.touches[0].clientX), { passive: true });
    window.addEventListener('touchend', () => Carousel.onDragEnd());

    // Плавное смещение стрелками клавиатуры без границ, Esc/Backspace — выход из подсписка
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Backspace') {
            Navigation.exitSub();
        } else if (e.key === 'ArrowRight') {
            Carousel.targetScrollX += 180;
        } else if (e.key === 'ArrowLeft') {
            Carousel.targetScrollX -= 180;
        }
    });

    // Пересчет координат при изменении размера окна
    window.addEventListener('resize', () => Carousel.recalculateBounds(false));

    // Клик по разделу меню: из подсписка выходим на верхний уровень, иначе прокручиваем ленту к началу раздела
    Header.navItems.forEach((navEl, idx) => {
        navEl.addEventListener('click', () => {
            if (Carousel.transitioning) return;
            if (Carousel.mode === 'sub') {
                Navigation.exitSub(CatalogData.sectionStarts[idx]);
            } else {
                Header.scrollToSection(idx);
            }
        });
    });

    // Клик по постеру открывает подсписок (если он есть у текущей категории)
    posterWindow.addEventListener('click', () => {
        if (Carousel.hasDragged || Carousel.transitioning || Carousel.mode !== 'root') return;
        Navigation.enterSub(Carousel.currentNearestIdx);
    });

    // Кнопка «назад»: не должна запускать перетаскивание ленты
    Navigation.els.backBtn.addEventListener('mousedown', (e) => e.stopPropagation());
    Navigation.els.backBtn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
    Navigation.els.backBtn.addEventListener('click', () => Navigation.exitSub());

    CustomCursor.init();

    // Запуск после полной загрузки шрифтов и разметки
    window.addEventListener('load', () => {
        Carousel.init();
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                Carousel.recalculateBounds(true, Carousel.initialGlobalIndex);
            });
        }
    });
})();
