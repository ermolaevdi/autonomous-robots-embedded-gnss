var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var angle = 90;
var STEP = 5;

var receiver = require('@amperka/ir-receiver').connect(P1);

receiver.on('receive', function(code) {
  if (code === receiver.keys.PLUS) {
    angle = angle + STEP;
  }
  if (code === receiver.keys.MINUS) {
    angle = angle - STEP;
  }
  neck.write(angle);
}, 100);