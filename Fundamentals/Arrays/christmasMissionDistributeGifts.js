// <-- Christmas mission: Distribute gifts -->

/*
  Christmas is coming soon. Santa Claus is ready for the gift, he will give the gifts to the children. The problem is, the gift of Santa Claus is not enough to give all the children. He must use a reasonable distribution plan, so that each child will get a certain amount of gifts. Your task is to help Santa Claus do the following calculation:

  Each child has two wishes (the number of gifts to be obtained): The minimum wish and maximum wish. Provides a 2D array of integers wishes representing all the wishes. Like this:

  wishes = [[2,5],[3,4],[3,7],[1,5],[6,6],[7,100]]
  Santa Claus will choose half the children to achieve their maximum wishes, and the other half to achieve their minimum wishes. Please calculate, how many gifts do Santa Claus need at least. In accordance with the above example, the results should be:

  [[2,5],[3,4],[3,7],[1,5],[6,6],[7,100]]-->
      |     |   |     |     |     |
      5  +  4 + 3  +  1  +  6  +  7 === 26
  Note:
  All elements of wishes always be positive integers.
  You can assume that the minimum wish is always less than or equals to maximum wish.
  You can assume that the array length is always an even number.
  Some Examples
  distributeGifts([[2,5],[3,4],[3,7],[1,5],[6,6],[7,100]]) === 26
  distributeGifts([[2,5],[3,6],[4,7],[5,100]]) === 20
*/

// <-- My Solution -->
function distributeGifts(wishes) {
  const diffs = [];
  const half = wishes.length >> 1;

  for (let i = 0; i < wishes.length; i++) {
    diffs.push({ idx: i, diff: wishes[i][1] - wishes[i][0] });
  }

  diffs.sort((a, b) => a.diff - b.diff);

  return diffs.reduce((acc, o, i) => (acc += wishes[o.idx][Number(i < half)]), 0);
}
