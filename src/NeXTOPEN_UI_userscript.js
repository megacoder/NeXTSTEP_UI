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

    const btn = document.createElement('div');
    btn.innerHTML = 'N';
    btn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: #000;
        color: #fff;
        border: 3px solid #fff;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: serif;
        font-weight: bold;
        font-size: 24px;
        cursor: pointer;
        z-index: 9999;
        box-shadow: 3px 3px 10px rgba(0,0,0,0.5);
    `;

    btn.onclick = () => {
        alert("NeXTSTEP Dashboard Toggled!");
        // Logic to show/hide your overlay would go here
    };

    document.body.appendChild(btn);
})();
