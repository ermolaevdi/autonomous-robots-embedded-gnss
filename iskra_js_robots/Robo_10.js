var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var angle = 90;
var STEP = 5;

setInterval(function() {
  if (angle <= 30 || angle >= 150) {
    STEP = -STEP;
  }

  angle = angle + STEP;
  neck.write(angle);
}, 100);