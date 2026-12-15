var FORWARD_SPEED = 0.45;
var BACKWARD_SPEED = 1;
var BORDER_VALUE = 0.2;
var intervalID;

var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var cleaner = require('@amperka/robot-2wd').connect();

var receiver = require('@amperka/ir-receiver')
  .connect(P1);

var lineSensor = require('@amperka/analog-line-sensor');
var leftSensor = lineSensor.connect(A0);
var rightSensor = lineSensor.connect(A1);

function clean() {
  if (leftSensor.read() > BORDER_VALUE) {
    cleaner.go({l: 0, r: -BACKWARD_SPEED});
  } else if (rightSensor.read() > BORDER_VALUE) {
    cleaner.go({l: -BACKWARD_SPEED, r: 0});
  } else {
    cleaner.go({l: FORWARD_SPEED, r: FORWARD_SPEED});
  }
}

receiver.on('receive', function(code) {
  if (code === receiver.keys.PLAY) {
    if (!intervalID) {
      leftSensor.calibrate({white: leftSensor.read()});
      rightSensor.calibrate({white: rightSensor.read()});
      intervalID = setInterval(clean, 180);
    } else {
      cleaner.stop();
      intervalID = clearInterval(intervalID);
    }
  }
});