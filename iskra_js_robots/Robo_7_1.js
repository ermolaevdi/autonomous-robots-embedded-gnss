var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var SPEED = 0.5;

var marsohod = require('@amperka/robot-2wd')
  .connect();

var receiver = require('@amperka/ir-receiver')
  .connect(P1);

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
});