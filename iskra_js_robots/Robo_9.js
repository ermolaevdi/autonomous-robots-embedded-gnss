var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var led = require('@amperka/led').connect(P2);
led.blink(0.5, 0.5);

var detective = require('@amperka/robot-2wd').connect();

var lineSensor = require('@amperka/analog-line-sensor');
var leftSensor = lineSensor.connect(A0);
var rightSensor = lineSensor.connect(A1);

var SPEED = 0.5;

var lineFollower = require('@amperka/pid').create({
  target: 0,
  kp: 0.35,
  ki: 0.05,
  kd: 1.5,
  outputMin: -SPEED,
  outputMax: SPEED
});

lineFollower.run(function() {
  var right = rightSensor.read();
  var left = leftSensor.read();
  var error = left - right;
  var output = lineFollower.update(error);
  detective.go({
    l: SPEED + output,
    r: SPEED - output
  });
}, 0.02);