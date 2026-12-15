var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var SPEED = 0.5;
var DISTANCE_MIN = 10;
var DISTANCE_MAX = 14;

var sticker = require('@amperka/robot-2wd').connect();

var ultrasonic = require('@amperka/ultrasonic').connect({
  trigPin: P12,
  echoPin: P13
});

var check = function(distance) {
  if (distance > DISTANCE_MAX) {
    sticker.go({l: SPEED, r: SPEED});
  } else if (distance < DISTANCE_MIN) {
    sticker.go({l: -SPEED, r: -SPEED});
  } else {
    sticker.stop();
  }
};

setInterval(function() {
  ultrasonic.ping(function(error, value) {
    if (!error) {
      check(value);
    }
  }, 'cm');
}, 100);