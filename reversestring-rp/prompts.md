# Prompts utilizados

Como desarrollador 

Debes crear una página HTML con lógica que implemente el 'Reverse String' donde el usuario pueda ingresar una palabra y el resultado sea mostrar la misma palabra invertida 

Por ejemplo: 

1. Si el usuario ingresa 'arroz' luego la página debe devolver 'zorra'
2. Si el usuario ingresa 'aplicacion' luego la página debe devolver 'noicacilpa'

Lo esperado en la implementación es: 

1. Un directorio reversestring-rp
2. Un archivo index.html (dentro del directorio reverse-string) que implemente la página HTML que reciba la palabra del usuario, tenga un botón para hacer la acción y luego muestre un label con la palabra invertida
3. Un archivo script.js (dentro del directorio reverse-string) que implemente la lógica para invertir la palabra que ingresa el usuario
4. Un archivo [prompts.md](http://prompts.md) que contenga el(los) prompts utilizados en este chat y al final el nombre de este chatbot

Implementa los ajustes siguientes (sin alterar la cantidad de archivos originales): 

1. El botón debe aparecer solo cuando haya texto suficiente, es decir, más de 3 letras.
2. La cadena invertida debe actualizarse en tiempo real, de forma que no dependa del botón.

En función a la versión actual y como desarrollador experto Ejecuta un code review basándote en estándares de los lenguajes de programación utilizados, las buenas prácticas de programación, uso de patrones de diseño y muestra qué ajustes harías para que la versión mejorada sea mejor, es decir, mantenible, más fácil de ajustar y entender por tus compañeros desarrolladores

Por favor implementa una versión actualizada en función al code review realizado

Al ejecutar la solución, la consola arroja script.js:3 Uncaught SyntaxError: Unexpected token ':' Implementa la versión que corrija este bug y permita que la solución funcione correctamente



Aplicar los cambios siguientes sugeridos en el code review de un compañero 

1) 62-69: Initialize UI state once during startup. Right now, rendering starts only after the first event. Calling the handler once in init() keeps result/button state correct for prefilled/autofilled input. 💡 Proposed refactor function init() { DOM.input.addEventListener('input', handleInput); // Botón opcional (fallback / accesibilidad) DOM.button.addEventListener('click', () => { updateResult(DOM.input.value); }); + + // Sincroniza estado inicial (ej. autofill o navegación atrás/adelante) + handleInput(); } 

2) Add HTML5 doctype to avoid quirks mode. Line 1 starts directly with <html>. Add <!doctype html> first to keep standards mode and satisfy the linter. 💡 Proposed fix +<!doctype html> <html lang="es"> <head> 

3) [error] 1-1: Doctype must be declared before any non-comment content. (doctype-first)

## Chatbot

ChatGPT (OpenAI)