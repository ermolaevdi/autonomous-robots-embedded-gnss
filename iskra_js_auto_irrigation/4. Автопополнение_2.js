var pump = require('@amperka/power-control').connect(P11);

var level = require('@amperka/water-level')
  .connect(P0, {mounted: 'onTop'}, {debounce: 0.5});

level.on('up', function () {
  pump.turnOff();
});

level.on('down', function () {
  pump.turnOn();
});