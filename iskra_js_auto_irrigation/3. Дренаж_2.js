var pump = require('@amperka/power-control').connect(P11);
pump.turnOn();

var level = require('@amperka/water-level').connect(P0);

level.on('down', function () {
  print('Water level is low');
  pump.turnOff();

  var myBuzzer = require('@amperka/buzzer').connect(A0);
  myBuzzer.frequency(3800);
  myBuzzer.beep(0.5, 0.5);
});