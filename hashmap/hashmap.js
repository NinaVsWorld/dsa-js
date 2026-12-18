import { HashList } from "./hashlist.js";

export class HashMap {
  constructor() {
    this.loadFactor = 0.75;
    this.capacity = 16;
    this.buckets = new Array(this.capacity).fill(null);
    this.numOfEntries = 0;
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
    // has the key to determine the bucket
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    // case 1: the bucket is null
    if (this.buckets[index] === null) {
      const list = new HashList();
      list.append(key, value);
      this.buckets[index] = list;
      this.numOfEntries++;
    }

    // case 2: bucket isn't null
    else {
      const list = this.buckets[index];

      // find the key in the linked list
      const foundKey = list.find(key);

      // if key is already in the hashmap, overwrite the old value with a new one
      if (foundKey) {
        foundKey.value = value;
      } else {
        list.append(key, value);
        this.numOfEntries++;
      }
    }

    // handle resizing later
    const resizeFactor = this.capacity * this.loadFactor;
    if (this.entries > resizeFactor) {
      // grow the hashmap (write a helper function)
      this.grow();
    }
  }

  grow() {
    // double the capacity
    this.capacity = this.capacity * 2;
    const oldBuckets = this.buckets;
    this.buckets = new Array(this.capacity).fill(null);

    // loop thru every bucket in the current buckets array and rehash to newBuckets
    for (const bucket of oldBuckets) {
      if (bucket === null) continue;

      let current = bucket._head;
      while (current !== null) {
        const index = this.hash(current.key);

        if (index < 0 || index >= this.buckets.length) {
          throw new Error("Trying to access index out of bounds");
        }

        // insert into new bucket
        // case 1: bucket is null
        if (this.buckets[index] === null) {
          const list = new HashList();
          list.append(current.key, current.value);
          this.buckets[index] = list;
        }

        // case 2: bucket isn't null
        else {
          const list = this.buckets[index];
          list.append(current.key, current.value);
        }

        current = current.next;
      }
    }
  }

  get(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    // case 1: bucket is empty
    if (this.buckets[index] === null) return;

    // case 2: bucket isn't null
    const list = this.buckets[index];
    const foundKey = list.find(key);
    return foundKey ? foundKey.value : undefined;
  }

  has(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    // case 1: bucket is empty
    if (this.buckets[index] === null) return false;

    // case 2: bucket isn't null
    const list = this.buckets[index];
    const foundKey = list.find(key);
    return foundKey ? true : false;
  }

  remove(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    // case 1: bucket is null
    if (this.buckets[index] === null) return false;

    // case 2: bucket isn't null
    const list = this.buckets[index];
    let before = null;
    let current = list._head;

    while (current !== null) {
      if (current.key === key) {
        // case: first node
        if (!before) {
          list._head = current.next;

          // if only one entry
          if (list._head === null) {
            this.buckets[index] = null;
          }

          this.numOfEntries--;
          return true;
        }

        // not first node
        before.next = current.next;
        current.next = null;
        this.numOfEntries--;
        return true;
      }
      before = current;
      current = current.next;
    }
    return false;
  }

  length() {
    return this.numOfEntries;
  }

  clear() {
    this.buckets.fill(null);
    this.numOfEntries = 0;
  }

  keys() {
    const keysArr = [];
    for (const bucket of this.buckets) {
      if (bucket === null) continue;

      // loop thru bucket list
      let current = bucket._head;
      while (current !== null) {
        keysArr.push(current.key);
        current = current.next;
      }
    }
    return keysArr;
  }

  values() {
    const valuesArr = [];
    for (const bucket of this.buckets) {
      if (bucket === null) continue;

      // loop thru bucket list
      let current = bucket._head;
      while (current !== null) {
        valuesArr.push(current.value);
        current = current.next;
      }
    }
    return valuesArr;
  }

  entries() {
    const pairs = [];
    for (const bucket of this.buckets) {
      if (bucket === null) continue;

      let current = bucket._head;
      while (current !== null) {
        const pair = [current.key, current.value];
        pairs.push(pair);
        current = current.next;
      }
    }
    return pairs;
  }
}
