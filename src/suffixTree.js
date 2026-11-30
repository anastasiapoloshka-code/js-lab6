class SuffixNode {
    constructor(label = '') {
        this.label = label;
        this.children = new Map();
        this.suffixIndex = null;
        this.parent = null;
        this.depth = 0;
    }
}

class SuffixTree {
    constructor(text) {
        if (typeof text !== 'string') {
            throw new TypeError('Ожидается строка');
        }

        this.text = Array.from(text);
        this.terminal = '\u0000';

        if (this.text.includes(this.terminal)) {
            throw new Error('Строка содержит зарезервированный символ');
        }

        this.fullText = [...this.text, this.terminal];
        this.root = new SuffixNode();
        this.leaves = new Map();

        this.build();
    }

    commonPrefix(a, b) {
        let i = 0;

        while (
            i < a.length &&
            i < b.length &&
            a[i] === b[i]
        ) {
            i++;
        }

        return i;
    }

    build() {
        for (let i = 0; i < this.fullText.length; i++) {
            const suffix = this.fullText.slice(i).join('');
            this.insertSuffix(suffix, i);
        }
    }

    insertSuffix(suffix, suffixIndex) {
        let node = this.root;
        let remaining = suffix;

        while (remaining.length > 0) {
            const key = Array.from(remaining)[0];
            const child = node.children.get(key);

            if (!child) {
                const leaf = new SuffixNode(remaining);

                leaf.suffixIndex = suffixIndex;
                leaf.parent = node;
                leaf.depth = node.depth + Array.from(remaining).length;

                node.children.set(key, leaf);
                this.leaves.set(suffixIndex, leaf);

                return;
            }

            const prefixLength = this.commonPrefix(
                remaining,
                child.label
            );

            if (prefixLength === child.label.length) {
                remaining = Array.from(remaining)
                    .slice(prefixLength)
                    .join('');

                node = child;
                continue;
            }

            const prefix = Array.from(child.label)
                .slice(0, prefixLength)
                .join('');

            const splitNode = new SuffixNode(prefix);

            splitNode.parent = node;
            splitNode.depth = node.depth + prefixLength;

            child.label = Array.from(child.label)
                .slice(prefixLength)
                .join('');

            child.parent = splitNode;
            child.depth = splitNode.depth +
                Array.from(child.label).length;

            splitNode.children.set(
                Array.from(child.label)[0],
                child
            );

            node.children.set(key, splitNode);

            remaining = Array.from(remaining)
                .slice(prefixLength)
                .join('');

            if (remaining.length > 0) {
                const leaf = new SuffixNode(remaining);

                leaf.suffixIndex = suffixIndex;
                leaf.parent = splitNode;
                leaf.depth = splitNode.depth +
                    Array.from(remaining).length;

                splitNode.children.set(
                    Array.from(remaining)[0],
                    leaf
                );

                this.leaves.set(suffixIndex, leaf);
            } else {
                splitNode.suffixIndex = suffixIndex;
                this.leaves.set(suffixIndex, splitNode);
            }

            return;
        }
    }

    contains(pattern) {
        if (typeof pattern !== 'string') {
            throw new TypeError('Ожидается строка');
        }

        if (pattern.length === 0) {
            return true;
        }

        let remaining = Array.from(pattern);
        let node = this.root;

        while (remaining.length > 0) {
            const child = node.children.get(remaining[0]);


if (!child) {
                return false;
            }

            const label = Array.from(child.label);
            const prefixLength = this.commonPrefix(
                remaining,
                label
            );

            if (prefixLength !== Math.min(
                remaining.length,
                label.length
            )) {
                return false;
            }

            if (prefixLength === remaining.length) {
                return true;
            }

            remaining = remaining.slice(prefixLength);
            node = child;
        }

        return true;
    }

    getSuffixCount() {
        return this.leaves.size;
    }

    getLCP(firstIndex, secondIndex) {
        const first = this.leaves.get(firstIndex);
        const second = this.leaves.get(secondIndex);

        if (!first || !second) {
            throw new RangeError('Некорректный индекс суффикса');
        }

        const ancestors = new Map();

        let node = first;

        while (node !== null) {
            ancestors.set(node, node.depth);
            node = node.parent;
        }

        node = second;

        while (node !== null) {
            if (ancestors.has(node)) {
                return ancestors.get(node);
            }

            node = node.parent;
        }

        return 0;
    }
}

module.exports = SuffixTree;