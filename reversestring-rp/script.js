const inputElement = document.getElementById('inputText');
const resultElement = document.getElementById('result');
const buttonElement = document.getElementById('reverseBtn');

function reverseString(str) {
    return str.split('').reverse().join('');
}

function handleInput() {
    const value = inputElement.value;

    // Mostrar/ocultar botón si hay más de 3 letras
    if (value.length > 3) {
        buttonElement.style.display = 'inline-block';
    } else {
        buttonElement.style.display = 'none';
    }

    // Actualización en tiempo real
    resultElement.textContent = reverseString(value);
}

// Evento en tiempo real
inputElement.addEventListener('input', handleInput);

// Botón opcional (mantiene funcionalidad si se usa)
buttonElement.addEventListener('click', () => {
    resultElement.textContent = reverseString(inputElement.value);
});
