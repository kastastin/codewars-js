// <-- Elevator With a Stubborn Memory -->

/*
  An elevator starts at floor 0 and receives several floor requests.

  It first moves toward the floor requested earliest. However, if any other requested floors are on its way, it stops at those floors before reaching its destination.

  Rules
  All requests are queued before movement begins.
  The elevator always targets the oldest unserved request.
  Any requested floor passed or reached during movement is served immediately.
  Duplicate requests count as a single stop.
  Floor 0, if requested, is served immediately.
  Return the floors in the order they are served.

  Examples
  [5, 2, 8, 1] ➞ [1, 2, 5, 8]   #  The elevator moves toward 5, stopping at 1 and 2 on the way, then goes to 8.
  [5, -3, 2] ➞ [2, 5, -3]       #  The elevator stops at 2 on its way to 5, then moves down to -3.
  [0, 3, 1] ➞ [0, 1, 3]         #  Floor 0 is served immediately, followed by 1 on the way to 3.
  [4, 4, 2] ➞ [2, 4]            #  The elevator stops at 2 before reaching 4. Duplicate requests are served only once.
  [] ➞ []                       #  No requests, so the elevator stays at floor 0.
  Constraints
  Maximum 25 requests.
  Floor numbers range from -30 to 30.
*/

// <-- My Solution -->
function elevator(requests) {
  requests = new Set(requests);

  let start = 0;
  let served = new Set();

  for (const request of requests)
    if (!served.has(request)) {
      const d = Math.sign(request - start);
      for (let floor = start; floor !== request + d; floor += d) if (requests.has(floor)) served.add(floor);

      start = request;
    }

  return Array.from(served);
}
