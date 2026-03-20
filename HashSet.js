export class HashSet {
  constructor(initialCapacity = 16, loadFactor = 0.75) {
    this.capacity = initialCapacity;
    this.loadFactor = loadFactor;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.count = 0;
  }

  hash(key) {
    let hashCode = 0;
    const prime = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (hashCode * prime + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  resize() {
    const oldBuckets = this.buckets;

    this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.count = 0;

    for (const bucket of oldBuckets) {
      for (const key of bucket) {
        this.add(key);
      }
    }
  }

  add(key) {
    if (typeof key !== "string") {
      throw new Error("Keys must be strings");
    }

    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (const existing of bucket) {
      if (existing === key) return;
    }

    bucket.push(key);
    this.count++;

    if (this.count / this.capacity > this.loadFactor) {
      this.resize();
    }
  }

  has(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (const existing of bucket) {
      if (existing === key) return true;
    }

    return false;
  }

  remove(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i] === key) {
        bucket.splice(i, 1);
        this.count--;
        return true;
      }
    }

    return false;
  }


  size() {
    return this.count;
  }

  clear() {
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.count = 0;
  }


  keys() {
    const keys = [];
    for (const bucket of this.buckets) {
      for (const key of bucket) {
        keys.push(key);
      }
    }
    return keys;
  }
}
