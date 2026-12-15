var angle = 90;
var STEP = 5;

var SPEED = 1;

var marsohod = require('@amperka/robot-2wd')
  .connect();

var receiver = require('@amperka/ir-receiver').connect(P1);

var led = require('@amperka/led').connect(P2);

var neck = require('@amperka/servo').connect(P8);
neck.write(90);

receiver.on('receive', function(code) {
  if (code === receiver.keys.TOP) {
    marsohod.go({l: SPEED, r: SPEED});
  }
  if (code === receiver.keys.BOTTOM) {
    marsohod.go({l: -SPEED, r: -SPEED});
  }
  if (code === receiver.keys.LEFT) {
    marsohod.go({l: 0, r: SPEED});
  }
  if (code === receiver.keys.RIGHT) {
    marsohod.go({l: SPEED, r: 0});
  }
  if (code === receiver.keys.POWER) {
    marsohod.stop();
  }
  if (code === receiver.keys.PLAY) {
    led.toggle();
  }
  if (code === receiver.keys.PLUS) {
    angle = angle + STEP;
    neck.write(angle);
  }
  if (code === receiver.keys.MINUS) {
    angle = angle - STEP;
    neck.write(angle);
  }
});