// <-- Find an area -->

/*
  You have an array or list of coordinates or points (e.g. [ [1, 1], [3, 4], ... , [5, 2] ]), and your task is to find the area under the graph defined by these points (limited by x of the first and last coordinates as left and right borders, y = 0 as the bottom border and the graph as top border).

  Notes:

  x can be negative;
  x of the next pair of coordinates will always be greater than the previous one;
  y >= 0;
  the array will contain at least than 2 points.
*/

// <-- My Solution -->
function findArea(points) {
  let result = 0;

  for (let i = 0; i < points.length - 1; ++i) {
    const prev = points[i];
    const next = points[i + 1];

    const height = next.x - prev.x;
    const median = (next.y + prev.y) / 2;

    result += height * median;
  }

  return result;
}
