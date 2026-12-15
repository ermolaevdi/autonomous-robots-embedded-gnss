E.setTimeZone(+3);
var rtc = require('@amperka/rtc').connect();
rtc.setTime();

var pump = require('@amperka/power-control')
  .connect(P11);

var servo = require('@amperka/servo').connect(P12);

var hyst = require('@amperka/hysteresis')
  .create({high: 0.5, highLag: 2, low: 0.4, lowLag: 2});

var swing = require('@amperka/animation').create({
  from: 30,
  to: 150,
  duration: 5,
  updateInterval: 0.02
}).queue({
  from: 150,
  to: 30,
  duration: 5
});

setInterval(function() {
  hyst.push(analogRead(A0));
  var date = rtc.getTime();
  print(date.toString());
}, 1000);

swing.on('update', function(val) {
  servo.write(val);
});

var lastWatering = -1;

hyst.on('low', function() {
  var date = rtc.getTime();
  if (lastWatering == date.getDate()) return;

  if (date.getHours() == 14 && date.getMinutes() == 51) {
    lastWatering = date.getDate();
    swing.play();
    pump.pulse(10);
  }
});