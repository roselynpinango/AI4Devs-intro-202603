(() => {
    'use strict';

    /**
     * Configuración
     */
    const CONFIG = {
        MIN_LENGTH: 3
    };

    /**
     * Referencias al DOM
     */
    const DOM = {
        input: document.getElementById('inputText'),
        result: document.getElementById('result'),
        button: document.getElementById('reverseBtn')
    };

    /**
     * Invierte un string de forma segura (soporte Unicode)
     * @param {string} str
     * @returns {string}
     */
    function reverseString(str) {
        if (typeof str !== 'string') return '';
        return Array.from(str).reverse().join('');
    }

    /**
     * Actualiza visibilidad del botón
     * @param {string} value
     */
    function updateButtonVisibility(value) {
        if (value.length > CONFIG.MIN_LENGTH) {
            DOM.button.classList.remove('hidden');
        } else {
            DOM.button.classList.add('hidden');
        }
    }

    /**
     * Actualiza resultado en pantalla
     * @param {string} value
     */
    function updateResult(value) {
        DOM.result.textContent = value ? reverseString(value) : '—';
    }

    /**
     * Handler principal de input
     */
    function handleInput() {
        const value = DOM.input.value;
        updateButtonVisibility(value);
        updateResult(value);
    }

    /**
     * Inicialización
     */
    function init() {
        DOM.input.addEventListener('input', handleInput);

        // Botón opcional (fallback / accesibilidad)
        DOM.button.addEventListener('click', () => {
            updateResult(DOM.input.value);
        });
    }

    init();
})();