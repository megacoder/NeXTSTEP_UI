# NeXTSTEP_UI

A high-fidelity web reconstruction of the classic **NeXTSTEP** workstation environment. This project focuses on the iconic "Chiseled 3D" aesthetic and the unique UI layouts that defined 90s computing.

## 🖥️ Core Components

*   **`index.html`**: The main desktop interface.
*   **`style.css`**: The styling engine featuring 3D borders, grey-scale gradients, and the "top/left" scrollbar layout.
*   **`script.js`**: Functional window management (Drag, Resize, and Maximize logic).
*   **`userscript.js`**: A floating "N" Dashboard toggle for use with Tampermonkey/Greasemonkey.

## ✨ Key Features

*   **Chiseled 3D Design**: Every element is styled to give the illusion of physical depth.
*   **NeXT-Style Scrollbars**: Authentic positioning on the top and left sides of containers.
*   **Window Manager**: Fully interactive windows that handle Z-index layering (popping to front).
*   **The "N" Toggle**: A floating dashboard button that works as a system-wide overlay.

## 🚀 Getting Started

### Method 1: Local Setup
1. Download or clone this repository.
2. Ensure `index.html`, `style.css`, and `script.js` are in the same folder.
3. Open `index.html` in your browser.

### Method 2: Live Injection (Userscript)
1. Install the [Tampermonkey](https://tampermonkey.net) extension.
2. Create a new script in your dashboard.
3. Copy the code from `userscript.js` and paste it in.
4. The floating "N" will now appear on your favorite websites.

## 🛠 Customization

To change the default window colors or the chiseled effect, look for the CSS variables in `style.css`:
```css
:root {
  --next-bg: #4c4c4c;
  --next-border-light: #ffffff;
  --next-border-dark: #000000;
}
```

---
*Stay hungry. Stay foolish.*
