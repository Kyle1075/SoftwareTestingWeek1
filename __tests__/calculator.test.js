import { divide } from '../src/calculator.js';

describe('Division Calculator Tests', () => {
  
  test('correctly divide two positive numbers', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('RangeError / dividing by zero', () => {
    expect(() => divide(10, 0)).toThrow(RangeError);
    expect(() => divide(10, 0)).toThrow("Division by zero is not allowed");
  });

  test('TypeError / first argument is not a number', () => {
    expect(() => divide("10", 2)).toThrow(TypeError);
    expect(() => divide("10", 2)).toThrow("Both arguments must be numbers");
  });

  test('TypeError / second argument is not a number', () => {
    expect(() => divide(10, "2")).toThrow(TypeError);
    expect(() => divide(10, "2")).toThrow("Both arguments must be numbers");
  });

  test('TypeError / first argument is NaN', () => {
    expect(() => divide(NaN, 2)).toThrow(TypeError);
    expect(() => divide(NaN, 2)).toThrow("Arguments cannot be NaN");
  });

  test('TypeError / second argument is NaN', () => {
    expect(() => divide(10, NaN)).toThrow(TypeError);
    expect(() => divide(10, NaN)).toThrow("Arguments cannot be NaN");
  });
});
