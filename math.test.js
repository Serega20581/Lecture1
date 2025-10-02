import { divide } from './math.js';

describe('divide function', () => {
  test('деление 6 на 2 должно вернуть 3', () => {
    expect(divide(6, 2)).toBe(3);
  });

  test('деление на ноль должно выбросить ошибку', () => {
    expect(() => divide(6, 0)).toThrow('Division by zero');
  });

  test('деление отрицательного числа -6 на 2 должно вернуть -3', () => {
    expect(divide(-6, 2)).toBe(-3);
  });
});