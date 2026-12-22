// <-- Brick pyramid -->

/*
  the pyramid is an infinite 2-dimensional triangle made up of bricks
  each brick weighs 1 kilogram
  each brick equally presses on the 2 bricks underneath: 1/2 kg to the left brick and 1/2 kg to the right brick
  (row, pos) - function parameters.
  row - top row number ranging from zero,
  pos - brick number from left to right ranging from zero.
  Write a function that calculates the pressure on the brick at the row, pos coordinates.

  Examples
  weight(0, 0) => 0

  weight(1, 0) => 0.5
  weight(1, 1) => 0.5

  weight(2, 0) => 0.75
  weight(2, 1) => 1.5
  weight(2, 2) => 0.75

  weight(3, 0) => 0.875
  weight(3, 1) => 2.125
  weight(3, 2) => 2.125
  weight(3, 3) => 0.875
*/

// <-- My Solution -->
function weight(row, pos) {
  let sum = 0;

  if (pos > 0) {
    sum += weight(row - 1, pos - 1) + 1;
  }

  if (pos < row) {
    sum += weight(row - 1, pos) + 1;
  }

  return sum / 2;
}
