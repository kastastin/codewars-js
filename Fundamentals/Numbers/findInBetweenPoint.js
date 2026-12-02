// <-- Find the in-between point -->

/*
  For this kata, you are given three points (x1,y1,z1), (x2,y2,z2), and (x3,y3,z3) that lie on a straight line in 3-dimensional space.
  You have to figure out which point lies in between the other two.

  Your function should return 1, 2, or 3 to indicate which point is the in-between one.
*/

// <-- My Solution -->
function middle_point(x1, y1, z1, x2, y2, z2, x3, y3, z3) {
  a = [1, x1 + y1 + z1];
  b = [2, x2 + y2 + z2];
  c = [3, x3 + y3 + z3];

  const arr = [a, b, c].sort((a, b) => a[1] - b[1]);

  return arr[1][0];
}
