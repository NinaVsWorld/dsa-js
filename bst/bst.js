class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class Tree {
    constructor(arr) {
        this.root = this.#buildTree(arr);
    }

    #buildTree(arr) {
        // sorts array in ascending order
        const compareFn = (a, b) => a - b;
        arr.sort(compareFn);

        // removes duplicates
        const uniqueArr = [...new Set(arr)];

        return this.#buildTreeHelper(uniqueArr, 0, uniqueArr.length - 1);
    }

    #buildTreeHelper(arr, start, end) {

    }
}