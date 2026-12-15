var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var motor = require('@amperka/motor');

var leftMotor = motor.connect(motor.MotorShield.M1);
leftMotor.write(0.5);