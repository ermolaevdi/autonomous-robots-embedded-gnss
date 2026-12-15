var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var motor = require('@amperka/motor');

var leftMotor = motor.connect(motor.MotorShield.M1);
var rightMotor = motor.connect(motor.MotorShield.M2);

leftMotor.write(1);
rightMotor.write(1);