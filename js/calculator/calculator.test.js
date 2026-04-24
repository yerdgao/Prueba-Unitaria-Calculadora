const calculator = require('./calculator');
//Sumar
test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('adds -4 + 8 to equal 4', () => {
  expect(calculator.add(-4, 8)).toBe(4);
});
//Restar
test('subtract 5 - 4 to equal 1', () => {
  expect(calculator.subtract(5, 4)).toBe(1);
});

test('subtract -5 - -10 to equal 5', () => {
  expect(calculator.subtract(-5, -10)).toBe(5);
});

// Multiplicar
test('multiplica 3*2 para dar 6', () => {
  expect(calculator.multiply(3, 2)).toBe(6);
});

test('multiplica -2*4 para dar -8', () => {
  expect(calculator.multiply(-2, 4)).toBe(-8);
});

// Dividir

test('Divide 10/2 para dar 5', () => {
  expect(calculator.divide(10, 2)).toBe(5);
});

/* ESTA ES LA PRUEBA UNITARIA DE ERROR
test('Divide 10/0 para dar 0', () => {
  expect(calculator.divide(10, 0)).toBe(Infinity);
});
*/

//Tarea 3
test('Error: dvisión de 0', () => {
  expect(() => {
    calculator.divide(10, 0);
  }).toThrow("No se puede dividir entre 0");
});