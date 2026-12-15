var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var motor = require('@amperka/motor');

var leftMotor = motor.connect(motor.MotorShield.M1);
var rightMotor = motor.connect(motor.MotorShield.M2);
leftMotor.write(-0.85);
rightMotor.write(0.85);

var encoder1 = require('@amperka/digital-line-sensor').connect(P9);
var encoder2 = require('@amperka/digital-line-sensor').connect(P10);

var RADIUS1 = 32;
var RADIUS2 = 32;
var WHEEL_LENGTH1 = 2 * Math.PI * RADIUS1;
var WHEEL_LENGTH2 = 2 * Math.PI * RADIUS2;
var STEP1 = 1 / 12;
var STEP2 = 1 / 12;

var revolutions1 = 0;
var revolutions2 = 0;

encoder1.on('black', function() {
  revolutions1 = revolutions1 + STEP1;
  var distance1 = revolutions1 * WHEEL_LENGTH1;
  print(distance1, 'mm_1');
});

encoder2.on('black', function() {
  revolutions2 = revolutions2 + STEP2;
  var distance2 = revolutions2 * WHEEL_LENGTH2;
  print(distance2, 'mm_2');
});