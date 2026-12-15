var FORWARD = 0.45;
var BACKWARD = 1;
var ROTATE = 0.45;
var BORDER_VALUE = 0.4;
var MAX_DISTANCE = 50;

var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var sumoist = require('@amperka/robot-2wd').connect();

var ultrasonic = require('@amperka/ultrasonic').connect({
  trigPin: P12,
  echoPin: P13
});

var lineSensor = require('@amperka/analog-line-sensor');
var leftSensor = lineSensor.connect(A0);
var rightSensor = lineSensor.connect(A1);

var save = false;

var detectBorder = function() {
  if (leftSensor.read() > BORDER_VALUE) {
    save = true;
    sumoist.go({l: 0, r: -BACKWARD});
  } else if (rightSensor.read() > BORDER_VALUE) {
    save = true;
    sumoist.go({l: -BACKWARD, r: 0});
  } else {
    save = false;
  }
};

setInterval(detectBorder, 150);

var scan = function() {
  ultrasonic.ping(function(error, value) {
    if (!error && value < MAX_DISTANCE) {
      if (!save) {
        sumoist.go({l: FORWARD, r: FORWARD});
      }
    } else {
      sumoist.go({l: ROTATE, r: -ROTATE});
    }
  }, 'cm');
};

setInterval(scan, 150);