var pump = require('@amperka/power-control').connect(P11);
pump.turnOn();

var level = require('@amperka/water-level').connect(P0);

level.on('down', function () {
  print('Water level is low');
  pump.turnOff();
});