var neck = require('@amperka/servo').connect(P8);

neck.write(90);

var notice = require('@amperka/led')
  .connect(P3);

notice.blink(0.1, 0.15);