var sonic = require('@amperka/ultrasonic')
  .connect({trigPin: P10, echoPin: P13});

var pump = require('@amperka/power-control').connect(P11);
var buzzer = require('@amperka/buzzer')
  .connect(A1)
  .frequency(3800);

setInterval(function() {
  sonic.ping(function(err, value) {
    if (err) return;

    if (value < 20) {
      buzzer.beep(0.5, 0.2);
    } else if (value < 50) {
      buzzer.beep(1, 0.5);
    } else {
      buzzer.turnOff();
    }

    if (value < 5) {
      pump.turnOn();
    } else {
      pump.turnOff();
    }
  }, 'cm');
}, 500);