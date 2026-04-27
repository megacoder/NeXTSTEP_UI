// ==UserScript==
// @name         NeXTSTEP Dashboard Toggle
// @namespace    http://megacoder.uk
// @version      1.0
// @description  Adds a floating NeXT toggle button
// @author       Tommy Reynolds
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // --- 1. THE CSS (Styles, 3D Bevels, & Triangles) ---
    const style = document.createElement('style');
    style.innerHTML = `
        :root {
            --next-font: "Helvetica Neue", Helvetica, Arial, sans-serif;
            --next-bg: #fff;
            --next-gray-light: #ccc;
            --next-gray-mid: #999;
            --next-gray-dark: #555;
            --next-bevel-light: #eee;
            --next-bevel-dark: #666;
            --title-bg-active: #000;
            --title-bg-inactive: #999;
        }

        .next-window-wrapper {
            position: fixed; top: 50px; left: 50px; width: 450px; height: 350px;
            display: flex; flex-direction: column; box-shadow: 10px 10px 0px rgba(0,0,0,0.3);
            z-index: 1000000; outline: none; border: 1px solid #000;
            --current-title-bg: var(--title-bg-inactive);
        }
        .next-window-wrapper.is-active { --current-title-bg: var(--title-bg-active); }

        .next-title-bar {
            background: var(--current-title-bg); color: #fff; height: 24px;
            display: flex; align-items: center; padding: 0 4px;
            font-family: var(--next-font); font-size: 12px; font-weight: bold; cursor: move;
        }
        .next-title-btn {
            width: 16px; height: 16px; background: var(--next-gray-light); color: #000;
            text-align: center; line-height: 16px; border: 1px solid #000; cursor: pointer;
        }

        .next-flip {
            flex-grow: 1; overflow: auto; direction: rtl; transform: scaleY(-1);
            background: var(--next-gray-mid);
        }
        .next-unflip { transform: scaleY(-1); direction: ltr; background: var(--next-bg); min-height: 100%; }
        .next-content { padding: 20px; font-family: var(--next-font); color: #000; }

        /* SCROLLBARS */
        .next-flip::-webkit-scrollbar { width: 18px; height: 18px; }
        .next-flip::-webkit-scrollbar-track {
            background-color: var(--next-gray-mid);
            background-image: var(--track-gradient, none);
            border: 1px solid #000;
        }
        .next-flip::-webkit-scrollbar-thumb {
            background: var(--next-gray-light); border: 2px solid;
            border-color: var(--next-bevel-light) var(--next-bevel-dark) var(--next-bevel-dark) var(--next-bevel-light);
        }
        .next-flip::-webkit-scrollbar-thumb:hover { background: #ddd; }
        .next-flip::-webkit-scrollbar-thumb:active {
            background: var(--next-gray-mid);
            border-color: var(--next-bevel-dark) var(--next-bevel-light) var(--next-bevel-light) var(--next-bevel-dark);
        }

        .next-flip::-webkit-scrollbar-button {
            background: var(--next-gray-light); border: 2px solid;
            border-color: var(--next-bevel-light) var(--next-bevel-dark) var(--next-bevel-dark) var(--next-bevel-light);
            background-repeat: no-repeat; background-position: center;
        }
        .next-flip::-webkit-scrollbar-button:hover { background: #ddd; }
        .next-flip::-webkit-scrollbar-button:active {
            border-color: var(--next-bevel-dark) var(--next-bevel-light) var(--next-bevel-light) var(--next-bevel-dark);
        }

        /* TRIANGLES */
        .next-flip::-webkit-scrollbar-button:vertical:decrement { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://w3.org' width='18' height='18'%3E%3Cpath d='M4,12 L9,6 L14,12 Z' fill='black'/%3E%3C/svg%3E"); }
        .next-flip::-webkit-scrollbar-button:vertical:increment { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://w3.org' width='18' height='18'%3E%3Cpath d='M4,6 L9,12 L14,6 Z' fill='black'/%3E%3C/svg%3E"); }

        .next-resize-handle {
            position: absolute; bottom: 0; right: 0; width: 18px; height: 18px;
            background: var(--next-gray-light); border: 1px solid #000; cursor: nwse-resize;
            background-image: radial-gradient(circle, #000 1px, transparent 1px); background-size: 4px 4px;
        }

        .next-dashboard-btn {
            position: fixed; bottom: 20px; right: 20px; width: 40px; height: 40px;
            background: var(--next-gray-light); border: 2px solid #000; z-index: 1000001;
            display: flex; align-items: center; justify-content: center; font-weight: bold; cursor: pointer;
        }
    `;
    document.head.appendChild(style);

    // --- 2. THE HTML STRUCTURE ---
    const container = document.createElement('div');
    container.innerHTML = `
        <div class="next-window-wrapper" id="next-window">
            <div class="next-title-bar" id="next-title">
                <div class="next-title-btn" id="next-close">X</div>
                <div style="flex-grow:1; text-align:center">NeXTSTEP Terminal</div>
                <div class="next-title-btn">.</div>
            </div>
            <div class="next-flip" id="next-scroll">
                <div class="next-unflip">
                    <div class="next-content">
                        <h2>NeXTSTEP Live</h2>
                        <p>This is a live injection of the NeXT UI.</p>
                        <div style="height:800px; width:100%"></div>
                    </div>
                </div>
            </div>
            <div class="next-resize-handle" id="next-resize"></div>
        </div>
        <div class="next-dashboard-btn" id="next-dash">N</div>
    `;
    document.body.appendChild(container);

    const win = document.getElementById('next-window');
    const title = document.getElementById('next-title');
    const scroller = document.getElementById('next-scroll');
    const dash = document.getElementById('next-dash');

    // --- 3. THE LOGIC ---

    // Dragging
    let isDragging = false, offset = { x: 0, y: 0 };
    title.onmousedown = (e) => {
        isDragging = true;
        win.classList.add('is-active');
        offset.x = e.clientX - win.offsetLeft;
        offset.y = e.clientY - win.offsetTop;
    };
    document.onmousemove = (e) => {
        if (isDragging) {
            win.style.left = (e.clientX - offset.x) + 'px';
            win.style.top = (e.clientY - offset.y) + 'px';
        }
    };
    document.onmouseup = () => isDragging = false;

    // Resizing
    let isResizing = false;
    document.getElementById('next-resize').onmousedown = (e) => { e.preventDefault(); isResizing = true; };
    document.addEventListener('mousemove', (e) => {
        if (!isResizing) return;
        win.style.width = (e.clientX - win.offsetLeft) + 'px';
        win.style.height = (e.clientY - win.offsetTop) + 'px';
    });

    // Inverted Scroll & Trough Tinting
    let lastST = 0, resetT;
    scroller.onwheel = (e) => { e.preventDefault(); scroller.scrollTop -= e.deltaY; };
    scroller.onscroll = () => {
        const top = scroller.scrollTop;
        const grad = top > lastST ? 'linear-gradient(to bottom, #555, #ddd)' : 'linear-gradient(to top, #555, #ddd)';
        scroller.style.setProperty('--track-gradient', grad);
        lastST = top;
        clearTimeout(resetT);
        resetT = setTimeout(() => scroller.style.setProperty('--track-gradient', 'none'), 150);
    };

    // Toggle
    dash.onclick = () => win.style.display = win.style.display === 'none' ? 'flex' : 'none';
    document.getElementById('next-close').onclick = () => win.style.display = 'none';

})();
