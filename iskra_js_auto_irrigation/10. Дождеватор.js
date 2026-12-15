E.setTimeZone(+3);
var rtc = require('@amperka/rtc').connect();
rtc.setTime();

var pump = require('@amperka/power-control')
  .connect(P11);

var servo = require('@amperka/servo').connect(P12);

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

swing.on('update', function(val) {
  servo.write(val);
});

var lastWatering = -1;

setInterval(function () {
  var date = rtc.getTime();
  print(date.toString());
  if (lastWatering === date.getDate()) return;

  if (date.getHours() === 13 && date.getMinutes() === 42) {
    lastWatering = date.getDate();
    swing.play();
    pump.pulse(10);
  }
}, 1000);