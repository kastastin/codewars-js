// <-- LCM Cardinality -->

/*
  A pair of numbers has a unique LCM but a single number can be the LCM of more than one possible pairs. For example 12 is the LCM of (1, 12), (2, 12), (3,4) etc. For a given positive integer N, the number of different integer pairs with LCM is equal to N can be called the LCM cardinality of that number N. In this kata your job is to find out the LCM cardinality of a number.
*/

// <-- My Solution -->
function lcmCardinality(n) {
  return (multCount(n).reduce((acc, el) => acc * (2 * el + 1), 1) + 1) / 2;
}

function multCount(n) {
  const arr = [];

  for (let i = 2; i <= n ** 0.5; i++) {
    let pow = 0;

    while (n % i === 0) {
      n /= i;
      pow++;
    }

    if (pow) {
      arr.push(pow);
    }
  }

  if (n > 1) {
    arr.push(1);
  }
  
  return arr;
}
