function main() {
  const prompt = require('prompt-sync')();

  let continuar = true;
  let resultado = null;

  while (continuar) {
    let num1;
    if (resultado === null) {
      num1 = parseFloat(prompt('Ingresa el primer número: '));
    } else {
      console.log(`Resultado anterior: ${resultado}`);
      num1 = resultado;
    }

    const num2 = parseFloat(prompt('Ingresa el segundo número: '));
    const operador = prompt('Ingresa el operador (+, -, *, /): ');

    resultado = calcular(num1, num2, operador);
    console.log(`Resultado: ${resultado}`);

    const seguir = prompt('¿Querés seguir operando con el resultado? (s/n): ').toLowerCase();
    continuar = seguir === 's';
    if (!continuar) console.log('¡Hasta luego!');
  }
}

function calcular(a, b, op) {
  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return b !== 0 ? a / b : 'Error: división por cero';
    default:
      return 'Operador inválido';
  }
}

main();