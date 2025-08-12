function isPerfect(number) {
  if (number <= 1) return false;
  let sum = 0;
  for (let i = 1; i <= number / 2; i++) {
    if (number % i === 0) {
      sum += i;
    }
  }
  return sum === number;
}

function findPerfectNumbers(start, end) {
  const perfectNumbers = [];
  for (let i = start; i <= end; i++) {
    if (isPerfect(i)) {
      perfectNumbers.push(i);
    }
  }
  return perfectNumbers;
}

const perfectNumbers = findPerfectNumbers(1, 100);
console.log(perfectNumbers); // Output: [6, 28]