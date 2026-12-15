var neck = require('@amperka/servo').connect(P8);
neck.write(90);

var led = require('@amperka/led').connect(P2);

var button = require('@amperka/digital-line-sensor')
  .connect(P10);

function myCoolButtonHandler() {
  led.toggle();
}

button.on('white', myCoolButtonHandler);