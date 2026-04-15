(() => {
    'use strict';

    const CONFIG = {
        MIN_LENGTH: 3
    };

    const DOM = {
        input: document.getElementById('inputText'),
        result: document.getElementById('result'),
        button: document.getElementById('reverseBtn')
    };

    function reverseString(str) {
        if (typeof str !== 'string') return '';
        return Array.from(str).reverse().join('');
    }

    function updateButtonVisibility(value) {
        if (value.length > CONFIG.MIN_LENGTH) {
            DOM.button.classList.remove('hidden');
        } else {
            DOM.button.classList.add('hidden');
        }
    }

    function updateResult(value) {
        DOM.result.textContent = value ? reverseString(value) : '—';
    }

    function handleInput() {
        const value = DOM.input.value;
        updateButtonVisibility(value);
        updateResult(value);
    }

    function init() {
        DOM.input.addEventListener('input', handleInput);

        DOM.button.addEventListener('click', () => {
            updateResult(DOM.input.value);
        });

        // Sincroniza estado inicial (ej. autofill o navegación atrás/adelante)
        handleInput();
    }

    init();
})();