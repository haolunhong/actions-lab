import test from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide } from '../src/calculator.js';

test('正數加法', () => {
    assert.equal(add(2, 3), 5);
});

test('負數加法', () => {
    assert.equal(add(-2, -3), -5);
});

test('正數減法', () => {
    assert.equal(subtract(5, 3), 2);
});

test('負數減法', () => {
    assert.equal(subtract(-5, -3), -2);
});

test('正數乘法', () => {
    assert.equal(multiply(3, 4), 12);
});

test('負數乘法', () => {
    assert.equal(multiply(-3, 4), -12);
});

test('正數除法', () => {
    assert.equal(divide(10, 2), 5);
});

test('負數除法', () => {
    assert.equal(divide(-10, 2), -5);
});

test('除以零的錯誤處理', () => {
    assert.throws(() => divide(10, 0));
});
