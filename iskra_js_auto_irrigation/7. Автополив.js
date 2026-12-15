var hyst = require('@amperka/hysteresis')
  .create({high: 0.5, highLag: 2, low: 0.4, lowLag: 2});

var pump = require('@amperka/power-control').connect(P11);
var level = require('@amperka/water-level').connect(P0);

setInterval(function() {
  hyst.push(analogRead(A0));
}, 200);

hyst.on('low', function() {
  pump.turnOn();
});

hyst.on('high', function() {
  pump.turnOff();
});

level.on('down', function () {
  pump.turnOff();
});