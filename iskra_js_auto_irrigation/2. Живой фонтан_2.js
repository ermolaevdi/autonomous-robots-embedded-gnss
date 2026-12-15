var button = require('@amperka/button').connect(A1);
var pump = require('@amperka/power-control').connect(P11);
var led = require('@amperka/led').connect(A2);

button.on('press', function() {
  pump.toggle();
});

pump.on('on', function () {
  led.turnOn();
});

pump.on('off', function () {
  led.turnOff();
});