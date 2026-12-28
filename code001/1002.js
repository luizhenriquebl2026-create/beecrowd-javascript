// Lê o valor enviado pelo Beecrowd
const input = require('fs').readFileSync('/dev/stdin', 'utf8');

// Converte o texto em número com casas decimais
const raio = parseFloat(input);

// Valor de pi pedido no enunciado
const pi = 3.14159;

// Área do círculo: pi vezes raio vezes raio
const area = pi * raio * raio;

// Mostra o resultado com 4 casas decimais
console.log("A=" + area.toFixed(4));