// <-- Walk-up Stairs -->

/*
  Raj was to move up through a pattern of stairs of a given number (n). Help him to get to the top using the function stairs.

  Keep in mind :
  If n<1 then return ' ' .
  There are a lot of spaces before the stair starts except for pattern(1)

  Examples :
  n = 1
  1 1
  n = 6
                      1 1
                  1 2 2 1  
              1 2 3 3 2 1
          1 2 3 4 4 3 2 1
      1 2 3 4 5 5 4 3 2 1
  1 2 3 4 5 6 6 5 4 3 2 1
  n = 12
                                              1 1
                                          1 2 2 1
                                      1 2 3 3 2 1
                                  1 2 3 4 4 3 2 1
                              1 2 3 4 5 5 4 3 2 1
                          1 2 3 4 5 6 6 5 4 3 2 1
                      1 2 3 4 5 6 7 7 6 5 4 3 2 1
                  1 2 3 4 5 6 7 8 8 7 6 5 4 3 2 1
              1 2 3 4 5 6 7 8 9 9 8 7 6 5 4 3 2 1
          1 2 3 4 5 6 7 8 9 0 0 9 8 7 6 5 4 3 2 1
      1 2 3 4 5 6 7 8 9 0 1 1 0 9 8 7 6 5 4 3 2 1
  1 2 3 4 5 6 7 8 9 0 1 2 2 1 0 9 8 7 6 5 4 3 2 1
*/

// <-- My Solution -->
function stairs(n) {
  const arr = [];

  for (let i = 1; i <= n; i++) {
    let a = [];

    for (let x = 1; x <= i; x++) {
      a.push(+`${x}`.slice(-1));
    }

    arr.push([...a, ...a.reverse()].join(" "));
  }

  return arr.map((val) => " ".repeat(arr[arr.length - 1].length - val.length) + val).join("\n");
}
