const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    console.log(arr[i]);
  }
}

console.log();
const arr2 = [1, "3", true, Symbol(), { a: 1 }, [1, 2, 3], 2];

for (let now of arr2) {
  if (typeof now === "number") {
    console.log(`${now} is a number`);
  }
}
