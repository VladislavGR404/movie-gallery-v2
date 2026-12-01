// Ядро ленты: состояние прокрутки, рендер заголовков и постеров, главный цикл отрисовки.
const Carousel = {
    els: {},

    // Текущий уровень ленты: корневой список разделов или подсписок выбранной категории
    categories: null,
    N: 0,
    mode: 'root',        // 'root' | 'sub'
    parentIdx: -1,       // индекс категории верхнего уровня, из которой открыт подсписок
    transitioning: false,
    currentNearestIdx: 0,
    initialGlobalIndex: 0,

    // Параметры бесконечной бесшовной ленты (набор дублируется 3 раза для плавного зацикливания)
    currentScrollX: 0,
    targetScrollX: 0,
    smoothScrollX: 0,
    wheelVelocity: 0,
    cycleLength: 0,
    currentDescriptionIndex: 0,
    titleOffsets: [],
    titleElements: [],
    posterSlides: [],
    isLoopRunning: false,

    // Плавное бесконечное перетаскивание мышью и свайп пальцем
    isDragging: false,
    hasDragged: false,
    lastClientX: 0,
    startClientX: 0,

    init() {
        this.els = {
            titlesTrack: document.getElementById('titles-track'),
            postersTrack: document.getElementById('posters-track'),
            posterWindow: document.getElementById('poster-window'),
            descriptionEl: document.getElementById('category-description'),
            carouselArea: document.getElementById('carousel-area'),
        };
        this.categories = CatalogData.rootCategories;
        this.N = CatalogData.rootCategories.length;
        this.initialGlobalIndex = CatalogData.sectionStarts[0] + (CatalogData.sections[0].initialCategoryIndex || 0);
        this.initCarousel(this.initialGlobalIndex);
    },

    // Рендер 3 копий заголовков и набора постеров для текущего раздела
    initCarousel(startCatIdx = 0) {
        const { titlesTrack, postersTrack, descriptionEl } = this.els;
        titlesTrack.innerHTML = '';
        postersTrack.innerHTML = '';
        this.titleElements = [];
        this.posterSlides = [];
        this.currentDescriptionIndex = startCatIdx;

        if (this.categories[startCatIdx]) {
            descriptionEl.style.opacity = '0';
            setTimeout(() => {
                descriptionEl.textContent = this.categories[startCatIdx].description;
                descriptionEl.style.opacity = '1';
            }, 100);
        }

        const totalItems = this.N * 3;
        for (let i = 0; i < totalItems; i++) {
            const realIdx = i % this.N;
            const item = this.categories[realIdx];

            // Элемент заголовка с посимвольной градиентной маской цвета на вертикальных линиях
            const titleBtn = document.createElement('div');
            titleBtn.className = 'title-item shrink-0 mr-36 sm:mr-52 lg:mr-72 xl:mr-96 cursor-pointer';
            titleBtn.dataset.index = i;
            titleBtn.innerHTML = `
                <span class="masked-title block text-4xl sm:text-5xl xl:text-[62px] font-normal tracking-tight whitespace-nowrap">
                    ${item.title}
                </span>
            `;
            titleBtn.addEventListener('click', () => {
                if (!this.hasDragged && this.titleOffsets[i] !== undefined) {
                    this.targetScrollX = this.titleOffsets[i];
                }
            });
            titlesTrack.appendChild(titleBtn);
            this.titleElements.push(titleBtn.querySelector('.masked-title'));
        }

        // Создаём постеры поверх друг друга (absolute inset-0), чтобы новое фото наезжало на старое
        for (let i = 0; i < this.N; i++) {
            const item = this.categories[i];
            const posterSlide = document.createElement('div');
            posterSlide.className = 'absolute inset-0 w-full h-full bg-black overflow-hidden will-change-transform shadow-[-24px_0_48px_rgba(0,0,0,0.85)]';
            posterSlide.style.display = 'none';
            posterSlide.innerHTML = `
                <img
                    src="${item.image}"
                    alt="${item.title}"
                    draggable="false"
                    class="w-full h-full min-h-[360px] object-cover object-top filter ${item.filter}"
                    onerror="this.onerror=null; this.src='https://placehold.co/600x800/0a0a0a/d4af37?text=${encodeURIComponent(item.posterTitleMain)}';"
                >
                <div class="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent pointer-events-none"></div>
                ${item.items ? `<div class="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur px-3 py-1.5 text-[12px] font-medium text-white pointer-events-none">Открыть подборку <span aria-hidden="true">→</span></div>` : ''}
                <div class="absolute bottom-3 left-0 right-0 px-4 flex flex-col items-center text-center pointer-events-none">
                    <div class="w-full max-w-[240px]">
                        ${item.posterTitleTop ? `<span class="block text-left text-2xl sm:text-3xl font-serif font-bold tracking-tight text-[#d9c5a0] leading-none drop-shadow">${item.posterTitleTop}</span>` : ''}
                        <span class="block text-3xl sm:text-4xl font-serif font-extrabold tracking-tight text-[#d9c5a0] leading-[0.88] drop-shadow">
                            ${item.posterTitleMain}
                        </span>
                    </div>
                </div>
            `;
            postersTrack.appendChild(posterSlide);
            this.posterSlides.push(posterSlide);
        }

        this.recalculateBounds(true, startCatIdx);
        if (!this.isLoopRunning) {
            this.isLoopRunning = true;
            requestAnimationFrame(() => this.renderLoop());
        }
    },

    // Расчёт координат всех заголовков и длины одного полного цикла
    recalculateBounds(setInitial = false, startCatIdx = 0) {
        const items = this.els.titlesTrack.querySelectorAll('.title-item');
        this.titleOffsets = Array.from(items).map(el => el.offsetLeft);

        if (this.titleOffsets.length >= this.N * 2) {
            const prevCycle = this.cycleLength;
            this.cycleLength = this.titleOffsets[this.N] - this.titleOffsets[0];

            if (setInitial) {
                const initialOffset = this.titleOffsets[this.N + startCatIdx] || this.titleOffsets[this.N];
                this.currentScrollX = initialOffset;
                this.targetScrollX = initialOffset;
                this.smoothScrollX = initialOffset;
            } else if (prevCycle > 0 && this.cycleLength > 0) {
                const ratio = this.cycleLength / prevCycle;
                this.currentScrollX *= ratio;
                this.targetScrollX *= ratio;
                this.smoothScrollX *= ratio;
            }
        }
    },

    // Вычисление непрерывного прогресса по средней секции ленты [N .. 2*N]
    getContinuousProgress(scrollX) {
        if (this.titleOffsets.length < this.N * 2) return this.N;
        for (let i = this.N; i < this.N * 2; i++) {
            const start = this.titleOffsets[i];
            const end = this.titleOffsets[i + 1];
            if (scrollX >= start && scrollX <= end) {
                return i + (scrollX - start) / (end - start);
            }
        }
        return this.N;
    },

    // Главный цикл отрисовки (60fps): бесконечная бесшовная прокрутка и маска цвета
    renderLoop() {
        const { titlesTrack, postersTrack, posterWindow, descriptionEl } = this.els;

        // Мягкое затухание инерционного импульса от колёсика мыши
        if (Math.abs(this.wheelVelocity) > 0.01) {
            this.targetScrollX += this.wheelVelocity;
            this.wheelVelocity *= 0.88;
        } else {
            this.wheelVelocity = 0;
        }

        // Двухступенчатое кинематическое сглаживание (убирает любые рывки от шагов мыши)
        this.smoothScrollX += (this.targetScrollX - this.smoothScrollX) * 0.075;
        this.currentScrollX += (this.smoothScrollX - this.currentScrollX) * 0.12;

        if (Math.abs(this.targetScrollX - this.currentScrollX) < 0.02 && Math.abs(this.wheelVelocity) < 0.01) {
            this.currentScrollX = this.targetScrollX;
            this.smoothScrollX = this.targetScrollX;
        }

        // Бесшовная телепортация на длину одного цикла при выходе за пределы средней секции
        if (this.cycleLength > 0 && this.titleOffsets.length >= this.N * 2) {
            const loopStart = this.titleOffsets[this.N];
            const loopEnd = this.titleOffsets[this.N * 2];

            if (this.currentScrollX >= loopEnd) {
                this.currentScrollX -= this.cycleLength;
                this.smoothScrollX -= this.cycleLength;
                this.targetScrollX -= this.cycleLength;
            } else if (this.currentScrollX < loopStart) {
                this.currentScrollX += this.cycleLength;
                this.smoothScrollX += this.cycleLength;
                this.targetScrollX += this.cycleLength;
            }
        }

        const windowRect = posterWindow.getBoundingClientRect();
        const leftBoundary = windowRect.left;
        const rightBoundary = windowRect.right;

        // Сдвиг ленты заголовков так, чтобы активная позиция вставала у левой границы колонки
        titlesTrack.style.transform = `translate3d(${leftBoundary - this.currentScrollX}px, 0, 0)`;

        // Обновление посимвольной градиентной маски цвета для каждого заголовка
        const viewportW = window.innerWidth;
        this.titleElements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            const width = rect.width;
            if (width <= 0) return;
            // Заголовки далеко за экраном не перекрашиваем (в ленте их много)
            if (rect.right < -100 || rect.left > viewportW + 100) return;

            const startPct = Math.max(0, Math.min(100, ((leftBoundary - rect.left) / width) * 100));
            const endPct = Math.max(0, Math.min(100, ((rightBoundary - rect.left) / width) * 100));

            const dimColor = 'rgba(255, 255, 255, 0.08)';
            const activeColor = '#ffffff';

            el.style.backgroundImage = `linear-gradient(to right, ${dimColor} 0%, ${dimColor} ${startPct}%, ${activeColor} ${startPct}%, ${activeColor} ${endPct}%, ${dimColor} ${endPct}%, ${dimColor} 100%)`;
        });

        // Эффект наезда: базовый постер стоит на месте (0%), а следующий плавно наезжает сверху с правого края (от 100% к 0%)
        const progress = this.getContinuousProgress(this.currentScrollX);
        if (this.mode === 'root') {
            Header.sync(progress);
        } else {
            // В подсписке полоса шапки едет внутри «слота» родительской категории
            Header.sync(this.parentIdx + (((progress % this.N) + this.N) % this.N) / this.N);
        }
        const baseIdx = Math.floor(progress) % this.N;
        const nextIdx = (baseIdx + 1) % this.N;
        const frac = progress - Math.floor(progress);

        this.posterSlides.forEach((slide, idx) => {
            if (idx === baseIdx) {
                slide.style.display = 'block';
                slide.style.zIndex = '1';
                slide.style.transform = 'translate3d(0, 0, 0)';
            } else if (idx === nextIdx && frac > 0.0001) {
                slide.style.display = 'block';
                slide.style.zIndex = '2';
                slide.style.transform = `translate3d(${(1 - frac) * 100}%, 0, 0)`;
            } else {
                slide.style.display = 'none';
                slide.style.zIndex = '0';
            }
        });

        // Обновление текстового описания слева
        const nearestRealIndex = Math.round(progress) % this.N;
        this.currentNearestIdx = nearestRealIndex;
        const clickable = this.mode === 'root' && this.categories[nearestRealIndex] && this.categories[nearestRealIndex].items ? '1' : '';
        if (posterWindow.dataset.clickable !== clickable) posterWindow.dataset.clickable = clickable;
        if (nearestRealIndex !== this.currentDescriptionIndex && this.categories[nearestRealIndex]) {
            this.currentDescriptionIndex = nearestRealIndex;
            descriptionEl.style.opacity = '0';
            setTimeout(() => {
                if (this.categories[this.currentDescriptionIndex]) {
                    descriptionEl.textContent = this.categories[this.currentDescriptionIndex].description;
                }
                descriptionEl.style.opacity = '1';
            }, 120);
        }

        requestAnimationFrame(() => this.renderLoop());
    },

    // Непрерывная бесконечная прокрутка колесиком мыши / тачпадом с мягким импульсом и малым шагом
    handleWheel(e) {
        let rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (rawDelta === 0) return;
        e.preventDefault();
        if (this.transitioning) return;

        // Нормализация режима прокрутки (построчный / постраничный / пиксельный)
        if (e.deltaMode === 1) rawDelta *= 24;
        if (e.deltaMode === 2) rawDelta *= 240;

        // Ограничиваем максимальный выброс одного тика мыши и распределяем его в плавную скорость
        const clampedDelta = Math.max(-90, Math.min(90, rawDelta));
        this.wheelVelocity += clampedDelta * 0.065;
    },

    onDragStart(clientX) {
        if (this.transitioning) return;
        this.isDragging = true;
        this.hasDragged = false;
        this.wheelVelocity = 0;
        this.startClientX = clientX;
        this.lastClientX = clientX;
    },

    onDragMove(clientX) {
        if (!this.isDragging) return;
        const dx = this.lastClientX - clientX;
        this.lastClientX = clientX;

        if (Math.abs(clientX - this.startClientX) > 6) {
            this.hasDragged = true;
        }

        this.targetScrollX += dx * 1.15;
    },

    onDragEnd() {
        if (!this.isDragging) return;
        this.isDragging = false;
        setTimeout(() => { this.hasDragged = false; }, 50);
    }
};
