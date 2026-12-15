var rtc = require('@amperka/rtc').connect();
E.setTimeZone(+3);
rtc.setTime();

var hyst = require('@amperka/hysteresis')
  .create({high: 0.5, highLag: 2, low: 0.4, lowLag: 2});

var pump = require('@amperka/power-control').connect(P11);
var level = require('@amperka/water-level').connect(P0);

var led = require('@amperka/led').connect(A4);
var buzzer = require('@amperka/buzzer').connect(A1);
buzzer.frequency(3800);

var lastWatering = -1;


setInterval(function () {
  var value1 = analogRead(A0);
  print(value1);
}, 5000);

setInterval(function () {
  var date = rtc.getTime();
  print(date.toString(), "\n");

  if (lastWatering == date.getDate()) {
    return;
  }

  var turn_on = 0;
  var value2 = analogRead(A0);

  setInterval(function () {
    if (turn_on == 1) {
      turn_on = 0;
      buzzer.turnOff();
      led.turnOff();
    }
  }, 10000);

  level.on('down', function () {
    turn_on = 0;
    print('Water level is low\n');
    pump.turnOff();
    buzzer.turnOff();
    led.turnOff();
  });

  if (date.getHours() == 11 && date.getMinutes() == 16 && value2 <= 0.4) {
    lastWatering = date.getDate();
    pump.pulse(10);

    turn_on = 1;
    print("Switch on the water supply!\n");
    buzzer.beep(0.5, 0.5);
    led.blink(0.5, 0.5);
  }
}, 5000);