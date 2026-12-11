function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const middle = Math.floor(arr.length / 2);
  const leftSide = arr.slice(0, middle);
  const rightSide = arr.slice(middle);

  const left = mergeSort(leftSide);
  const right = mergeSort(rightSide);

  return mergeArrays(left, right);
}

// merges two (sorted) arrays
function mergeArrays(arr1, arr2, result = []) {
  if (arr1.length === 0) {
    result.push(...arr2);
    return result;
  }

  if (arr2.length === 0) {
    result.push(...arr1);
    return result;
  }

  idx = 0;

  if (arr1[idx] <= arr2[idx]) {
    result.push(arr1[idx]);
    const sliced1 = arr1.slice(idx + 1);
    return mergeArrays(sliced1, arr2, result);
  } else {
    result.push(arr2[idx]);
    const sliced2 = arr2.slice(idx + 1);
    return mergeArrays(arr1, sliced2, result);
  }
}
