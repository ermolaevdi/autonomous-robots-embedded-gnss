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
var STEP_LENGTH1 = WHEEL_LENGTH1 / 12 / 1000;
var STEP_LENGTH2 = WHEEL_LENGTH2 / 12 / 1000;
var speed1 = 0;
var speed2 = 0;
var lastTime1 = getTime();
var lastTime2 = getTime();

encoder1.on('black', function() {
  var currentTime1 = getTime();
  var deltaTime1 = currentTime1 - lastTime1;
  speed1 = STEP_LENGTH1 / deltaTime1;
  lastTime1 = currentTime1;

  print(speed1.toFixed(2), 'm/s_1');
});

encoder2.on('black', function() {
  var currentTime2 = getTime();
  var deltaTime2 = currentTime2 - lastTime2;
  speed2 = STEP_LENGTH2 / deltaTime2;
  lastTime2 = currentTime2;

  print(speed2.toFixed(2), 'm/s_2');
});