// <-- Sort odd and even numbers in different order -->

/*
  You are given an array of integers. Your task is to sort odd numbers within the array in ascending order, and even numbers in descending order.

  Note that zero is an even number. If you have an empty array, you need to return it.

  For example:

  [5, 3, 2, 8, 1, 4]  -->  [1, 3, 8, 4, 5, 2]

  odd numbers ascending:   [1, 3,       5   ]
  even numbers descending: [      8, 4,    2]
*/

// <-- My Solution -->
function sortArray(array) {
  const evenNums = array.filter((n) => !(n % 2)).sort((a, b) => a - b);
  const oddNums = array.filter((n) => n % 2).sort((a, b) => b - a);

  return array.map((n) => (n % 2 ? oddNums.pop() : evenNums.pop()));
}
