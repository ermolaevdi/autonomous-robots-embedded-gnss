var FORWARD = 0.8;
var BACKWARD = 1;
var ROTATE = 0.45;
var BORDER_VALUE = 0.4;
var MAX_DISTANCE = 120;

var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var progector = require('@amperka/led').connect(P2);

var buzzer = require('@amperka/buzzer').connect(P3);
buzzer.frequency(3800);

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

setInterval(detectBorder, 10);

var scan = function() {
  ultrasonic.ping(function(error, value) {
    if (!error && value < MAX_DISTANCE) {
      if (!save) {
        sumoist.go({l: FORWARD, r: FORWARD});
        progector.turnOn();
        buzzer.turnOff();
      }
    } else {
      sumoist.go({l: ROTATE, r: -ROTATE});
      progector.turnOff();
      buzzer.beep(0.5, 0.5);
    }
  }, 'cm');
};

setInterval(scan, 50);