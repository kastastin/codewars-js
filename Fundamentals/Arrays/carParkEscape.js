// <-- Car Park Escape -->

/*
  Task
  Your task is to escape from the carpark using only the staircases provided to reach the exit. You may not jump over the edge of the levels (you’re not Superman!) and the exit is always on the far right of the ground floor.
  Rules
  1. You are passed the carpark data as an argument into the function.

  2. Free carparking spaces are represented by a 0

  3. Staircases are represented by a 1

  4. Your parking place (start position) is represented by a 2 which could be on any floor.

  5. The exit is always the far right element of the ground floor.

  6. You must use the staircases to go down a level.

  7. You will never start on a staircase.

  8. The start level may be any level of the car park.

  9. Each floor will have only one staircase apart from the ground floor which will not have any staircases.
  Returns
  Return an array of the quickest route out of the carpark

  R1 = Move Right one parking space.

  L1 = Move Left one parking space.

  D1 = Move Down one level.
  Example
  Initialise
  carpark = [[1, 0, 0, 0, 2],
            [0, 0, 0, 0, 0]];
  Working Out
  - You start in the most far right position on level 1
  - You have to move Left 4 places to reach the staircase => "L4"
  - You then go down one flight of stairs => "D1"
  - To escape you have to move Right 4 places => "R4"
  Result
  result = ["L4", "D1", "R4"]
*/

// <-- My Solution -->
function escape(carpark) {
  const res = [];

  let pos = 0;
  let startFloor = 0;

  for (let i = 0; i < carpark.length; i++) {
    let idx = carpark[i].indexOf(2);

    if (idx !== -1) {
      startFloor = i;
      pos = idx;
      break;
    }
  }

  for (let f = startFloor; f < carpark.length; f++) {
    if (f === carpark.length - 1) {
      let exit = carpark[f].length - 1;

      if (exit > pos) {
        res.push("R" + (exit - pos));
      }
    } else {
      let stairs = carpark[f].indexOf(1);

      if (stairs < pos) {
        res.push("L" + (pos - stairs));
      } else if (stairs > pos) {
        res.push("R" + (stairs - pos));
      }

      pos = stairs;

      if (res.length > 0 && res[res.length - 1][0] === "D") {
        let d = Number(res[res.length - 1].slice(1)) + 1;

        res[res.length - 1] = "D" + d;
      } else {
        res.push("D1");
      }
    }
  }
  
  return res;
}
