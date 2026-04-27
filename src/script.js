/**
 * NeXTSTEP UI Engine
 * Features: Drag, Resize, Maximize, Context Menu, and Interactive Scroll Troughs
 */

const windowEl = document.getElementById('resizable-window');
const dragZone = document.getElementById('drag-zone');
const maxBtn = document.getElementById('max-btn');
const handle = document.getElementById('resize-handle');
const scrollContainer = document.getElementById('next-scroll-container');
const menu = document.getElementById('next-menu');
const dashBtn = document.getElementById('next-dashboard-toggle');

let isDraggableEnabled = true;

// --- 1. WINDOW DRAGGING ---
let isDragging = false;
let offset = { x: 0, y: 0 };

if (isDraggableEnabled) {
    dragZone.addEventListener('mousedown', (e) => {
        if (windowEl.classList.contains('is-maximized')) return;
        isDragging = true;
        // Ensure window is on top when clicked
        windowEl.classList.add('is-active');
        offset.x = e.clientX - windowEl.offsetLeft;
        offset.y = e.clientY - windowEl.offsetTop;
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        windowEl.style.left = (e.clientX - offset.x) + 'px';
        windowEl.style.top = (e.clientY - offset.y) + 'px';
    });

    document.addEventListener('mouseup', () => isDragging = false);
}

// --- 2. WINDOW RESIZING ---
let isResizing = false;
handle.addEventListener('mousedown', (e) => {
    e.preventDefault();
    isResizing = true;
});

document.addEventListener('mousemove', (e) => {
    if (!isResizing) return;
    const rect = windowEl.getBoundingClientRect();
    windowEl.style.width = (e.clientX - rect.left) + 'px';
    windowEl.style.height = (e.clientY - rect.top) + 'px';
});

document.addEventListener('mouseup', () => isResizing = false);

// --- 3. INVERTED MOUSE WHEEL & TROUGH TINTING ---
let lastScrollTop = 0;
let lastScrollLeft = 0;
let resetTimeout;

scrollContainer.addEventListener('wheel', (e) => {
    // Standard mouse wheel is inverted because of the scaleY(-1) CSS flip
    e.preventDefault();
    scrollContainer.scrollTop -= e.deltaY;
    scrollContainer.scrollLeft -= e.deltaX;
}, { passive: false });

scrollContainer.addEventListener('scroll', () => {
    const currentTop = scrollContainer.scrollTop;
    const currentLeft = scrollContainer.scrollLeft;

    // Vertical Trough Tinting Logic
    // Darken the backward path, Lighten the forward path
    if (currentTop > lastScrollTop) {
        // Scrolling Down
        scrollContainer.style.setProperty('--track-gradient', 'linear-gradient(to bottom, #555, #ddd)');
    } else if (currentTop < lastScrollTop) {
        // Scrolling Up
        scrollContainer.style.setProperty('--track-gradient', 'linear-gradient(to top, #555, #ddd)');
    }

    lastScrollTop = currentTop;
    lastScrollLeft = currentLeft;

    // Reset to neutral original colors after scrolling stops
    clearTimeout(resetTimeout);
    resetTimeout = setTimeout(() => {
        scrollContainer.style.setProperty('--track-gradient', 'none');
    }, 150); 
});

// --- 4. MAXIMIZE WINDOW ---
maxBtn.addEventListener('click', () => {
    windowEl.classList.toggle('is-maximized');
});

// --- 5. TITLE BAR CONTEXT MENU ---
document.getElementById('title-bar').addEventListener('contextmenu', (e) => {
    e.preventDefault();
    menu.style.display = 'block';
    menu.style.left = e.clientX + 'px';
    menu.style.top = e.clientY + 'px';
});

// Hide menu when clicking outside
document.addEventListener('mousedown', (e) => {
    if (!menu.contains(e.target)) {
        menu.style.display = 'none';
    }
    // Set window active/inactive based on click
    if (windowEl.contains(e.target)) {
        windowEl.classList.add('is-active');
    } else {
        windowEl.classList.remove('is-active');
    }
});

// --- 6. DASHBOARD & SYSTEM FUNCTIONS ---
if (dashBtn) {
    dashBtn.addEventListener('click', () => {
        windowEl.style.display = (windowEl.style.display === 'none') ? 'flex' : 'none';
    });
}

function toggleDarkMode() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    body.setAttribute('data-theme', currentTheme === 'dark' ? 'light' : 'dark');
    menu.style.display = 'none';
}

function closeWindow() {
    windowEl.style.display = 'none';
    menu.style.display = 'none';
}
