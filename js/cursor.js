// Логика кастомного курсора-точки с glow-эффектом
const CustomCursor = {
    init() {
        const cursorDot = document.getElementById('custom-cursor-dot');
        if (!cursorDot || !window.matchMedia('(pointer: fine)').matches) return;

        let mouseX = -100;
        let mouseY = -100;
        let dotX = -100;
        let dotY = -100;
        let cursorVisible = false;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!cursorVisible) {
                cursorVisible = true;
                dotX = mouseX;
                dotY = mouseY;
                cursorDot.style.opacity = '1';
            }

            // Подсветка и увеличение glow при наведении на интерактивные элементы
            const interactive = e.target.closest('.nav-item, .title-item, button, a, #poster-window[data-clickable="1"]');
            cursorDot.classList.toggle('is-hover', Boolean(interactive));
        });

        document.addEventListener('mouseleave', () => {
            cursorVisible = false;
            cursorDot.style.opacity = '0';
        });

        window.addEventListener('mousedown', () => cursorDot.classList.add('is-down'));
        window.addEventListener('mouseup', () => cursorDot.classList.remove('is-down'));

        const animateCursor = () => {
            dotX += (mouseX - dotX) * 0.28;
            dotY += (mouseY - dotY) * 0.28;
            cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(animateCursor);
        };
        requestAnimationFrame(animateCursor);
    }
};
