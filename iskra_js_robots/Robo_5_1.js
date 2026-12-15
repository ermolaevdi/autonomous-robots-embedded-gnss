var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var motor = require('@amperka/motor');
var leftMotor = motor.connect(motor.MotorShield.M2);
leftMotor.write(-0.85);

var encoder = require('@amperka/digital-line-sensor')
  .connect(P9);

var RADIUS = 32;
var WHEEL_LENGTH = 2 * Math.PI * RADIUS;
var STEP = 1 / 12;

var revolutions = 0;
encoder.on('black', function() {
  revolutions = revolutions + STEP;
  var distance = revolutions * WHEEL_LENGTH;
  print(distance / 1000, 'm');
});