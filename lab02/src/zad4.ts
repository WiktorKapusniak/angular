function mergeArrays<T>(arr1: T[], arr2: T[]): T[] {
  return [...arr1, ...arr2];
}

console.log(mergeArrays([1, 2, 3], [4, 5, 6]));
console.log(mergeArrays<string>(["dupa1", "dupa2", "dupa3"], ["dupa4", "dupa5", "dupa6"]));
// console.log(mergeArrays<string>(["dupa1", "dupa2", "dupa3"], [1, 2, 3]));
