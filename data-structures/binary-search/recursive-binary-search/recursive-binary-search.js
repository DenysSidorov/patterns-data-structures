function recursiveBinarySearch(arr, t, l = 0, r = arr.length - 1) {
    if (l > r) return -1;

    const m = Math.floor(l + (r - l) / 2);

    if (arr[m] === t) return m;

    if (t > arr[m]) {
        return recursiveBinarySearch(arr, t, m + 1, r);
    }
    return recursiveBinarySearch(arr, t, l, m - 1);
}

function binarySearch(a, target) {
    let left = 0;
    let right = a.length - 1;
    while (left <= right) {
        const mid = Math.floor(left + (right - left) / 2);
        if (target === a[mid]) return mid;
        if (target > a[mid]) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
}

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] // length = 10
const t = 5;
console.log(binarySearch(arr, t));
console.log(recursiveBinarySearch(arr, t));
