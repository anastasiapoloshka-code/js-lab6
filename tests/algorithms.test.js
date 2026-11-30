const test = require('node:test');
const assert = require('node:assert/strict');

const SuffixTree = require('../src/suffixTree');
const longestPalindrome = require('../src/longestPalindrome');

// Проверка построения суффиксного дерева
test('Построение суффиксного дерева', () => {
    const tree = new SuffixTree('banana');

    assert.equal(tree.getSuffixCount(), 7);
});

// Проверка существующих подстрок
test('Поиск существующих подстрок', () => {
    const tree = new SuffixTree('banana');

    assert.equal(tree.contains('ban'), true);
    assert.equal(tree.contains('ana'), true);
    assert.equal(tree.contains('nan'), true);
    assert.equal(tree.contains('banana'), true);
});

// Проверка отсутствующих подстрок
test('Поиск отсутствующих подстрок', () => {
    const tree = new SuffixTree('banana');

    assert.equal(tree.contains('apple'), false);
    assert.equal(tree.contains('nab'), false);
    assert.equal(tree.contains('bananas'), false);
});

// Проверка LCP
test('Поиск общего префикса суффиксов', () => {
    const tree = new SuffixTree('banana');

    assert.equal(tree.getLCP(1, 3), 3);
});

// Нечётный палиндром
test('Поиск нечётного палиндрома', () => {
    assert.equal(longestPalindrome('racecar'), 'racecar');
    assert.equal(longestPalindrome('babad'), 'bab');
});

// Чётный палиндром
test('Поиск чётного палиндрома', () => {
    assert.equal(longestPalindrome('abba'), 'abba');
    assert.equal(longestPalindrome('cbbd'), 'bb');
});

// Повторяющиеся символы
test('Строка из одинаковых символов', () => {
    assert.equal(longestPalindrome('aaaa'), 'aaaa');
});

// Отсутствие длинного палиндрома
test('Строка без длинных палиндромов', () => {
    assert.equal(longestPalindrome('abcdef').length, 1);
});

// Пустая строка
test('Пустая строка', () => {
    assert.equal(longestPalindrome(''), '');
});

// Один символ
test('Строка из одного символа', () => {
    assert.equal(longestPalindrome('a'), 'a');
});

// Русские символы
test('Проверка русских слов', () => {
    assert.equal(longestPalindrome('топот'), 'топот');
    assert.equal(longestPalindrome('казак'), 'казак');
});

// Некорректный тип данных
test('Проверка некорректного типа', () => {
    assert.throws(
        () => longestPalindrome(123),
        TypeError
    );

    assert.throws(
        () => new SuffixTree(123),
        TypeError
    );
});


