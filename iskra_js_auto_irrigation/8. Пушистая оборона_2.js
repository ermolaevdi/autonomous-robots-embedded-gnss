var sonic = require('@amperka/ultrasonic')
  .connect({trigPin: P10, echoPin: P13});

var pump = require('@amperka/power-control').connect(P11);
var buzzer = require('@amperka/buzzer')
  .connect(A1)
  .frequency(3800);

var pot = require('@amperka/pot').connect(A4);

console.log('Value =', pot.read());

setInterval(function() {
  sonic.ping(function(err, value) {
    if (err) return;

    if (pot.read() < 0.2) {
      S = 3;
    } else if (pot.read() < 0.4) {
      S = 6;
    } else if (pot.read() < 0.6) {
      S = 9;
    } else if (pot.read() < 0.8) {
      S = 12;
    } else if (pot.read() < 1) {
      S = 15;
    }

    if (value < 30) {
      buzzer.beep(0.5, 0.2);
    } else if (value < 60) {
      buzzer.beep(1, 0.5);
    } else {
      buzzer.turnOff();
    }

    if (value < S) {
      pump.turnOn();
    } else {
      pump.turnOff();
    }
  }, 'cm');
}, 500);