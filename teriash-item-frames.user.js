// ==UserScript==
// @name         Teriash Item Frames
// @namespace    teriash.itemframes
// @version      1.0.0
// @description  Kolorowe ramki przedmiotow z wypelnieniem i poswiata (NI).
// @match        https://*.margonem.pl/*
// @run-at       document-end
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==
(() => {
    'use strict';
    const sprite = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAAAgCAYAAABEmHeFAAAEIElEQVR4nO2cwUvbUBzHfyYrPWQpWnQVRIU5evIqjOJBEWEHD4VdSnevf8M2dhL1b6j3iYcNethpInoYJeDVU5kD5wS7SRWzHKQk3WF94fny0mrML32J7wtFsDSfhvf9/vIayHcIBFOllOlgHn9r53qo1/uZ+Qoq//rbVk/+TDmLyj/ebvXkl0bLqPydi+2e/Eo2h7v+reYt/hNM2H1VKWU61fUxbEzHLwSZ+Urn2ZsqOt8vBDPlbGduYwKd7xeC0mi5sza5ic73C0Elm+tUJ2bQ+XQIhAmAa/7nTz3vNfYuXwc5Zn5p5DP7v+o6AHBCQMyvz3mP0/rSCMTPruQ9fIAqACcExPzT08OeTxztNwPxZxdzXv4GAHBCQMz/YmTK85Hd84NA/OXxBQ9/DTYBOCFwzT886jlOo3kabP1zk971///HDUHPy1FUos3f2LssmpbzEoOja4qRXxqpwY+/sPr+j7sdos3f+tIoOjcmCl9J60Z2JV8zDwF+f1x1t0O0+Y/2m8U20vmnNMWYXczVTk6u4PDdmbsdos2/e35QtGwLha+pmrE8vlD7fvkTPpy+dbdDtPkbzdOi6dg466+oRj43WYOrC1g9O4atVnNo4AHgmV/XlDoGy7ScAhuCnV8lYM2vpHUUvnNjFtgQjE19Atb8KaTzb1tOgQ3B3NdXwJpfUzUUvmVbBTYEGWcPWPPrioqz/o5dYEMgzBYIAIAyv41xfF1T6qblFPzep8yPwlfSet25MX35lPlR+ClNqbd7nD9lfhS+pmp1y7Z8+ZT5cdZfUeumY9/iCxUARk7Ix1MkX/JZiRwAgPAmgSr5ks+T6AEAePgkuO/kkfxHxH/olwtNfW512gFfd2b1udUZKp/H6nOrM1Q+j9XnVmeofB6rz63OcNefYsXhCkB030kQdrglP4H8OAUA4O57wqB7Tsl/ZPy4BQCg/yTA3tZJfoL4cQwAgP8kwJo8kp9QflwDAOCdBFH/oJf8BPCFuQsUUD1/7Uu+5PdT3AMgJfUgxXkLBBDdnlPyE8qPcwAGffWS/ATw4xqA2E8eyReDH8cAJGLySL4Y/LgFIDGTR/LF4McpAImaPJIvBn/QJ+WK9wA7JTXg684s/gPsOHwei/sAOxKfx+I9wI7F57F4D7Bj8WlWHK4Agw6p5CeYL3oAErfnlHyx+CIHINGTR/LF4A/6JG9J1xSj29oQdM/X80VqUfz4Slo3uq0NKHxSi+LHT2mK0UY8f1KL4sfXVM3otjag8Ektih9fV1Sj29qAs/7dWhSaOfBeIABZjCWLsR5xMRZRVNWIrPmJoqpGZM1PFFU1Imt+oqiqEVnzE0VVjUibH0CQKwBRFOW4PPMTRVGOyzM/URTluDzzE0VRjsszP1EU5bi0+QEECwCArEeX9ejR1qP/A4VM5tDjWSHlAAAAAElFTkSuQmCC';
    let enabled = GM_getValue('enabled', true);
    let glow = GM_getValue('glow', true);
    let strength = GM_getValue('strength', 35);
    const style = GM_addStyle('');
    const selector = 'html body div.highlight.h-exist';
    function apply() {
        style.textContent = enabled ? `${selector} {
            background-image: url("${sprite}") !important;
            background-size: 192px 32px !important;
        }` : '';
        if (!enabled || !glow) return;
        // Read the actual sprite offset, including positive wrapped offsets.
        style.textContent += `
${selector}[data-tif-slot] { box-shadow: var(--tif-shadow, none) !important; }`;
        scan();
    }
    function scan() {
        if (!enabled || !glow) return;
        const colors = ['', '255,221,35', '36,151,255', '88,224,45', '219,49,225', '255,45,58'];
        for (const el of document.querySelectorAll(selector)) {
            const css = getComputedStyle(el);
            const pos = css.backgroundPositionX;
            const offset = /^-?\d+(?:\.\d+)?px$/.test(pos) ? Number.parseFloat(pos) : pos === '0%' ? 0 : NaN;
            const slot = ((-offset / 32 % 6) + 6) % 6;
            const color = colors[slot];
            const shadow = color ? `0 0 4px 1px rgba(${color},${strength/100})` : 'none';
            if (el.style.getPropertyValue('--tif-shadow') !== shadow) el.style.setProperty('--tif-shadow', shadow);
            if (!el.hasAttribute('data-tif-slot')) el.setAttribute('data-tif-slot', '');
        }
    }
    apply();
    setInterval(scan, 500);
    GM_registerMenuCommand('Wlacz / wylacz ramki', () => { enabled = !enabled; GM_setValue('enabled', enabled); apply(); });
    GM_registerMenuCommand('Wlacz / wylacz poswiate', () => { glow = !glow; GM_setValue('glow', glow); apply(); });
    GM_registerMenuCommand('Intensywnosc poswiaty (0-100)', () => {
        const value = prompt('Intensywnosc poswiaty (0-100)', String(strength));
        if (value === null || value.trim() === '' || !Number.isFinite(Number(value))) return;
        strength = Math.max(0, Math.min(100, Number(value))); GM_setValue('strength', strength); apply();
    });
})();
