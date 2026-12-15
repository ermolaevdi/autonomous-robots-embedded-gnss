E.setTimeZone(+3);
var rtc = require('@amperka/rtc').connect();
rtc.setTime();

var pump = require('@amperka/power-control')
  .connect(P0);

var servo = require('@amperka/servo').connect(P12);

var sonic = require('@amperka/ultrasonic')
  .connect({trigPin: P8, echoPin: P11});

var angle = 90;
var delta = 1;
var lastWatering = -1;
var portions = 50;
var wateringIntervals = portions;

setInterval(function () {
	var date = rtc.getTime();
	if (lastWatering === date.getDate()) return;

	if (date.getHours() === 9 && date.getMinutes() === 22) {
		wateringIntervals = 0;
		lastWatering = date.getDate();
	}
}, 1000);

setInterval(function() {
	sonic.ping(function(err, value) {
		if (value < 100 || wateringIntervals > portions) {
			pump.turnOff();

		} else {
		wateringIntervals = wateringIntervals + 1;
		servo.write(angle);
		pump.turnOn();
		if (angle === 150 || angle === 30) {
			delta = -delta;
		}
		angle = angle + delta;
		}
	}, 'cm');
}, 100);