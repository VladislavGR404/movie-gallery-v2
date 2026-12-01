// Переходы между уровнями ленты: вход в подсписок категории и возврат на верхний уровень.
const Navigation = {
    els: {},

    init() {
        this.els.backBtn = document.getElementById('back-btn');
        this.els.backLabel = document.getElementById('back-label');
    },

    // Анимация «проваливания»: постеры приближаются и растворяются, затем новый уровень выезжает из глубины
    runTransition(direction, swapFn) {
        const { postersTrack, carouselArea, descriptionEl } = Carousel.els;
        Carousel.transitioning = true;
        Carousel.wheelVelocity = 0;
        const outScale = direction === 'in' ? 1.35 : 0.8;
        const inScale = direction === 'in' ? 0.8 : 1.35;

        postersTrack.style.transition = 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease';
        postersTrack.style.transform = `scale(${outScale})`;
        postersTrack.style.opacity = '0';
        carouselArea.style.transition = 'opacity 0.3s ease';
        carouselArea.style.opacity = '0';
        descriptionEl.style.opacity = '0';

        setTimeout(() => {
            swapFn();

            postersTrack.style.transition = 'none';
            postersTrack.style.transform = `scale(${inScale})`;
            postersTrack.style.opacity = '0';
            void postersTrack.offsetWidth; // фиксируем стартовое состояние

            postersTrack.style.transition = 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.35s ease';
            postersTrack.style.transform = 'scale(1)';
            postersTrack.style.opacity = '1';
            carouselArea.style.opacity = '1';

            setTimeout(() => {
                postersTrack.style.transition = '';
                postersTrack.style.transform = '';
                postersTrack.style.opacity = '';
                carouselArea.style.transition = '';
                carouselArea.style.opacity = '';
                Carousel.transitioning = false;
            }, 480);
        }, 340);
    },

    // Открыть подсписок категории (например, конкретные фильмы раздела «В кинотеатрах»)
    enterSub(idx) {
        const parent = CatalogData.rootCategories[idx];
        if (Carousel.transitioning || Carousel.mode !== 'root' || !parent || !parent.items) return;
        this.runTransition('in', () => {
            Carousel.mode = 'sub';
            Carousel.parentIdx = idx;
            Carousel.categories = parent.items.map(it => ({ ...it, sectionIdx: parent.sectionIdx }));
            Carousel.N = Carousel.categories.length;
            this.els.backLabel.textContent = parent.title;
            this.els.backBtn.style.display = 'flex';
            Carousel.initCarousel(0);
        });
    },

    // Вернуться на верхний уровень (к категории, из которой открывали, или к заданной)
    exitSub(targetRootIdx) {
        if (Carousel.transitioning || Carousel.mode !== 'sub') return;
        const target = targetRootIdx === undefined ? Carousel.parentIdx : targetRootIdx;
        this.runTransition('out', () => {
            Carousel.mode = 'root';
            Carousel.parentIdx = -1;
            Carousel.categories = CatalogData.rootCategories;
            Carousel.N = CatalogData.rootCategories.length;
            this.els.backBtn.style.display = 'none';
            Carousel.initCarousel(target);
        });
    }
};
