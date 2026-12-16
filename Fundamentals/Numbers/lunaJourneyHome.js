// <-- Luna's journey(s) home -->

/*
  I am out for a walk with my excitable puppy Luna. When we turn around for home, she immediately runs back to the house.

  me luna --------------------------------> | home

  When she gets there, she remembers I'm not with her, and runs back up the path until she reaches me. She then turns around and runs home again.

  --------- me >< luna -------------------- | home

  ---------------- me >< luna ------------- | home

  ----------------------- me >< luna ------ | home

  ------------------------------ me >< luna | home

  She continues running back and forth between me and the house while I walk home at a steady pace. When she meets me less than 1m away from home, she stays and walks back with me.

  How many times does Luna run back to the house before we both reach home?

  You will be given the distance we walk before turning around for home (metres), and the speed of both dog and human (metres per second). Write a function run that returns the number of times Luna runs home. This count should not include us arriving home together at the end. Luna is always faster than me.

  Examples:

  // Should return 9
  run(1000, 5, 2);

  // Should return 25
  run(20000, 5, 1);

  // Should return 0
  run(0, 3, 2);
*/

// <-- My Solution -->
function run(distance, dog, human) {
  const r = (dog - human) / (dog + human);

  let count = 0;

  while (distance >= 1) {
    count++;
    distance *= r;
  }

  return count;
}
