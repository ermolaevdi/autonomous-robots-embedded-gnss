E.setTimeZone(+3);
var rtc = require('@amperka/rtc').connect();
rtc.setTime();

var pump = require('@amperka/power-control').connect(P4);

var buzzer = require('@amperka/buzzer')
  .connect(A1)
  .frequency(3800);

var lastWatering = -1;

setInterval(function () {
  var date = rtc.getTime();
  print(date.toString());
  if (lastWatering === date.getDate()) return;

  if (date.getHours() === 9 && date.getMinutes() === 46) {
    lastWatering = date.getDate();
    pump.pulse(10);
    buzzer.beep(1, 0.5);
  }
}, 5000);