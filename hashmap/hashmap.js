class HashMap {
    constructor() {
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.bucket = new Array(this.capacity).fill(null);
    }

    // takes a string key
    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);

            // modulo hash code on every iteration to stay in the bounds of num of buckets
            hashCode = hashCode % this.capacity;
        }

        return hashCode;
    }

    set(key, value) {
        // if key is already in the hashmap, overwrite the old value with a new one

        // otherwise set a new node


    }
}