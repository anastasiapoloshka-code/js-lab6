const SuffixTree = require('./suffixTree');

function longestPalindrome(text) {
    if (typeof text !== 'string') {
        throw new TypeError('Ожидается строка');
    }

    const chars = Array.from(text);
    const n = chars.length;

    if (n === 0) {
        return '';
    }

    // Находим разделитель, которого нет в исходной строке
    const used = new Set(chars);
    let separator = '\u0001';

    while (used.has(separator) || separator === '\u0000') {
        separator = String.fromCharCode(
            separator.charCodeAt(0) + 1
        );
    }

    const reversed = [...chars].reverse();

    // Строим общее суффиксное дерево
    const combined = [
        ...chars,
        separator,
        ...reversed
    ].join('');

    const tree = new SuffixTree(combined);

    let bestStart = 0;
    let bestLength = 1;

    // Проверка палиндрома с заданным центром
    function checkCenter(center, even) {
        let firstIndex;
        let secondIndex;
        let maxLength;

        if (even) {
            firstIndex = center;
            secondIndex = n + 1 + (n - center);
            maxLength = Math.min(n - center, center);
        } else {
            firstIndex = center;
            secondIndex = n + 1 + (n - 1 - center);
            maxLength = Math.min(n - center, center + 1);
        }

        if (maxLength <= 0) {
            return;
        }

        const commonLength = Math.min(
            tree.getLCP(firstIndex, secondIndex),
            maxLength
        );

        const length = even
            ? commonLength * 2
            : commonLength * 2 - 1;

        const start = even
            ? center - commonLength
            : center - commonLength + 1;

        if (length > bestLength) {
            bestLength = length;
            bestStart = start;
        }
    }

    // Проверяем все нечётные и чётные центры
    for (let i = 0; i < n; i++) {
        checkCenter(i, false);

        if (i > 0) {
            checkCenter(i, true);
        }
    }

    return chars
        .slice(bestStart, bestStart + bestLength)
        .join('');
}

module.exports = longestPalindrome;