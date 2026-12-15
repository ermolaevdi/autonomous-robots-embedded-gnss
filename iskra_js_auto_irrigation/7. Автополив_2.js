var hyst = require('@amperka/hysteresis')
  .create({high: 0.5, highLag: 2, low: 0.4, lowLag: 2});

var pump = require('@amperka/power-control').connect(P11);
var level = require('@amperka/water-level').connect(P0);

var led = require('@amperka/led').connect(A2);
var buzzer = require('@amperka/buzzer').connect(A1);
buzzer.frequency(3800);

setInterval(function() {
  hyst.push(analogRead(A0));
}, 200);

hyst.on('low', function() {
  pump.turnOn();
  buzzer.turnOff();
  led.turnOff();
  print("The soil is dry, turn on the water supply!");
});

hyst.on('high', function() {
  pump.turnOff();
  buzzer.turnOff();
  led.turnOff();
  print("The soil is wet, turn off the water supply!");
});

level.on('down', function () {
  pump.turnOff();
  buzzer.beep(0.5, 0.5);
  led.blink(0.5, 0.5);
  print("Running out of water during watering!");
});