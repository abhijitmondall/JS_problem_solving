const reverseStr = (str) => {
  return str.split("").reverse().join("");
};

console.log(reverseStr("hello"));

const fizBuzz = (num) => {
  let result = [];
  for (let i = 1; i <= num; i++) {
    if (i % 3 === 0 && i % 5 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i.toString());
  }
  return result;
};

console.log(fizBuzz(5));

const findMax = (arr) => {
  if (arr.length === 0) return null;
  return Math.max(...arr);
};

console.log(findMax([1, 2, 3, 4, 5]));

const isPalindrome = (str) => {
  const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");

  return cleanStr === cleanStr.split("").reverse().join("");
};

console.log(isPalindrome("racecar"));
console.log(isPalindrome("hello"));

const sum = (num) => {
  return num.reduce((acc, curr) => acc + curr, 0);
};

console.log(sum([1, 2, 3, 4]));
console.log(sum([]));

function countVowels(s) {
  const vowels = "aeiouAEIOU";
  let count = 0;

  for (let char of s) {
    if (vowels.includes(char)) count++;
  }
  return count;
}

console.log(countVowels("Hello World"));

function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(5));

function getEvens(nums) {
  return nums.filter((num) => num % 2 === 0);
}

console.log(getEvens([1, 2, 3, 4, 5, 6]));

function fibonacci(n) {
  if (n === 1) return [0];

  const result = [0, 1];
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result;
}

console.log(fibonacci(5));

function findMin(nums) {
  let min = nums[0];
  for (let num of nums) {
    if (num < min) min = num;
  }
  return min;
}

console.log(findMin([5, 2, 8, 1]));

function multiplicationTable(n) {
  const result = [];
  for (let i = 1; i <= 10; i++) {
    result.push(`${n} x ${i} = ${n * i}`);
  }
  return result;
}

console.log(multiplicationTable(5));

function isPrime(n) {
  if (n <= 1) return false;

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

console.log(isPrime(7));
console.log(isPrime(10));

function removeDuplicates(nums) {
  return [...new Set(nums)];
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

function celsiusToFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

console.log(celsiusToFahrenheit(0));

function countChar(s, c) {
  return s.split("").filter((char) => char === c).length;
}

console.log(countChar("hello", "l"));
