const SuffixTree = require('./src/suffixTree');
const longestPalindrome = require('./src/longestPalindrome');

console.log('Лабораторная работа №6');
console.log('Суффиксное дерево и палиндромы');

// Часть 1. Проверка суффиксного дерева

const text = 'banana';
const tree = new SuffixTree(text);

console.log('\nСуффиксное дерево:');
console.log('Исходная строка:', text);
console.log('Количество суффиксов:', tree.getSuffixCount());

console.log('\nПроверка подстрок:');

const patterns = [
    'ban',
    'ana',
    'nan',
    'banana',
    'apple',
    'na',
    'nab'
];

for (const pattern of patterns) {
    console.log(
        pattern + ':',
        tree.contains(pattern)
    );
}

// Часть 2. Поиск самого длинного палиндрома

console.log('\nПоиск самого длинного палиндрома:');

const examples = [
    'babad',
    'cbbd',
    'racecar',
    'abba',
    'abcdef',
    'banana',
    'aaaa'
];

for (const str of examples) {
    const result = longestPalindrome(str);

    console.log(
        '"' + str + '" → "' + result + '"'
    );
}