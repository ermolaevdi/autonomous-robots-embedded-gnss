var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var motor = require('@amperka/motor');

var leftMotor = motor.connect(motor.MotorShield.M1);
leftMotor.write(1);

var encoder = require('@amperka/digital-line-sensor')
  .connect(P10);

var RADIUS = 32;
var WHEEL_LENGTH = 2 * Math.PI * RADIUS;
var STEP_LENGTH = WHEEL_LENGTH / 12 / 1000;
var speed = 0;
var lastTime = getTime();

encoder.on('black', function() {
  var currentTime = getTime();
  var deltaTime = currentTime - lastTime;
  speed = STEP_LENGTH / deltaTime;
  lastTime = currentTime;
});

setInterval(function() {
  print(speed, 'm/s');
}, 1000);