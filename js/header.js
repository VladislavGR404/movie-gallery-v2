// Шапка: белая полоса-индикатор и подсветка активного пункта меню,
// синхронизированные с позицией в общей ленте категорий.
const Header = {
    els: {},
    navItems: [],
    navCount: 0,
    activeSectionIndex: -1,

    init() {
        this.els.progressBar = document.getElementById('header-progress-bar');
        this.navItems = Array.from(document.querySelectorAll('.nav-item'));
        this.navCount = this.navItems.length;
    },

    // Синхронизация верхнего меню с основной прокруткой.
    // pos — непрерывная позиция в ленте категорий (целое число = заголовок стоит ровно у левой линии).
    sync(pos) {
        const sectionStarts = CatalogData.sectionStarts;
        const sectionLengths = CatalogData.sectionLengths;
        const ROOT_N = CatalogData.rootCategories.length;
        const q = ((pos % ROOT_N) + ROOT_N) % ROOT_N;
        let sIdx = 0;
        for (let i = 0; i < sectionStarts.length; i++) {
            if (q >= sectionStarts[i]) sIdx = i;
        }
        const fraction = (q - sectionStarts[sIdx]) / sectionLengths[sIdx];

        // В начале раздела полоса стоит ровно на метке его пункта меню (0%),
        // к концу раздела доезжает до метки следующего пункта и непрерывно продолжает движение.
        // Первая колонка (12.5%) — логотип, далее 7 пунктов меню по 12.5% каждый
        if (this.els.progressBar) {
            const v = sIdx + fraction;
            const barWidthPct = 12.5 + (v / this.navCount) * 87.5;
            this.els.progressBar.style.width = `${Math.min(100, barWidthPct)}%`;
        }

        if (sIdx === this.activeSectionIndex) return;
        this.activeSectionIndex = sIdx;

        this.navItems.forEach((navEl, idx) => {
            const label = navEl.querySelector('.nav-label');
            const tick = navEl.querySelector('.nav-tick');
            const isActive = idx === sIdx;
            if (label) {
                label.classList.toggle('text-white', isActive);
                label.classList.toggle('text-white/60', !isActive);
            }
            if (tick) {
                tick.classList.toggle('bg-white', isActive);
                tick.classList.toggle('bg-white/50', !isActive);
            }
        });
    },

    // Клик по разделу в меню: ближайшим путём (с учётом зацикливания) прокручиваем ленту к его первой категории
    scrollToSection(sectionIdx) {
        const sectionStarts = CatalogData.sectionStarts;
        if (sectionIdx < 0 || sectionIdx >= sectionStarts.length) return;
        const carousel = Carousel;
        if (carousel.titleOffsets.length < carousel.N * 3) return;
        carousel.wheelVelocity = 0;

        let best = null;
        for (let copy = 0; copy < 3; copy++) {
            const candidate = carousel.titleOffsets[copy * carousel.N + sectionStarts[sectionIdx]];
            if (candidate === undefined) continue;
            if (best === null || Math.abs(candidate - carousel.targetScrollX) < Math.abs(best - carousel.targetScrollX)) {
                best = candidate;
            }
        }
        if (best !== null) carousel.targetScrollX = best;
    }
};
