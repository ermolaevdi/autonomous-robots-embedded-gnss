var hyst = require('@amperka/hysteresis')
  .create({high: 0.5, highLag: 2, low: 0.4, lowLag: 2});

var led = require('@amperka/led').connect(A2);
var buzzer = require('@amperka/buzzer').connect(A1);
buzzer.frequency(3800);

var sensor = require('@amperka/light-sensor').connect(A3);

setInterval(function() {
  hyst.push(analogRead(A0));
}, 200);

hyst.on('low', function() {
  for (i = 0; i < 1; i++) {
    if (sensor.read('lx') > 10) {
      buzzer.beep(0.5, 0.5);
      led.blink(0.5, 0.5);
      console.log('Room lightness:', sensor.read('lx'), 'luxes');
    } else {
      buzzer.turnOff();
      led.turnOff();
    }
  }
});

hyst.on('high', function() {
  if (sensor.read('lx') > 10) {
    buzzer.turnOff();
    led.turnOff();
  }
});