// <-- Geometry Basics: Triangle Area in 2D -->

/*
  This series of katas will introduce you to basics of doing geometry with computers.

  Point objects have x, y attributes. Triangle objects have attributes a, b, c describing their corners, each of them is a Point.

  Write a function calculating area of a Triangle defined this way.
*/

// <-- My Solution -->
function triangleArea(triangle) {
  const { a, b, c } = triangle;

  const doubledArea = (b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y);

  return Math.abs(doubledArea) / 2;
}
