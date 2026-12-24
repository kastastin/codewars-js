// <-- Draw a Clock -->

/*
  to you. You will also be provided with the radius of the clock that he wants to draw.

  You will be provided with an object such as this:

  {time:{hours: 9, minutes:30, seconds:30 }, radius:30};

  The first nested object, 'time' provides you with the data to position you hour, minute and seconds hands and the second 'radius' property tells you the radius of the clock that Dave wants to draw.

  You must return an object that consists of an hours, minutes and seconds properties that are their own objects that hold the x and y locations of the end point of the hour, minute and seconds hands respectively:

  {hours: {x: -17, y: 4}, minutes: {x: 0, y: -27}, seconds:{x:0,y:-24}};

  You can assume that the centre of the clock is at position, {x:0, y:0} on a cartesian co-ordinate system. The hour hands length is 60% of the radius, the minute hands length is 90% of the radius and the seconds hand length is 80% of the radius.

  The time values provided to you will be based on the 12 hour clock format so for the sake of this task, we can ignore the representation of AM and PM. It can also be assumed that the hour and minute hands with move in increments of 1 minute, so their position on the face of the clock will always point to a whole minute.
*/

// <-- My Solution -->
function drawAClock({ time: t, radius: r }) {
  const h = (Math.PI * (360 - 30 * (t.hours + t.minutes / 60) + 90)) / 180;
  const m = (Math.PI * (360 - 6 * t.minutes + 90)) / 180;
  const s = (Math.PI * (360 - 6 * t.seconds + 90)) / 180;

  return {
    hours: { x: Math.cos(h) * r * 0.6, y: Math.sin(h) * r * 0.6 },
    minutes: { x: Math.cos(m) * r * 0.9, y: Math.sin(m) * r * 0.9 },
    seconds: { x: Math.cos(s) * r * 0.8, y: Math.sin(s) * r * 0.8 },
  };
}
