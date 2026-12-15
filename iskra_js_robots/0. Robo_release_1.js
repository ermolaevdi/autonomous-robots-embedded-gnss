// Скорость Робоняши на линии
var SPEED_lineSensor = 0.75;
// Скорость Робоняши с пульта
var SPEED_receiver = 1;
// Первоначальный угол серво (90 градусов)
var angle = 90;
//  Шаг поворота серво (5 градусов)
var STEP = 5;

// Начальные состояния ИК-приёмника, светодиода и пьезо-пищалки
var state_receiver = false;
var state_led = true;
var state_buzzer = false;


// Ультразвуковой дальномер
var ultrasonic = require('@amperka/ultrasonic').connect({
  trigPin: P12,
  echoPin: P13
});

// Сервопривод
var neck = require('@amperka/servo').connect(P8);
neck.write(90);

// ИК-приёмник
var receiver = require('@amperka/ir-receiver').connect(P1);


// Настаиваем SPI2
SPI2.setup({mosi:B15, miso:B14, sck:B13});

// Подключаем объект работы с файловой системой
var fs = require("fs");

// Подключаем SD-карту
E.connectSDCard(SPI2, P5 /*CS*/);

// Выводим список файлов в корне карты
print(fs.readdirSync());



// Зелёный светодиод
var led = require('@amperka/led').connect(P2);
led.blink(0.5, 0.5);

// Пьезо-пищалка
var buzzer = require('@amperka/buzzer').connect(P3);
buzzer.frequency(3800);
buzzer.turnOff();


// Драйвер двухколёсного робота
var detective = require('@amperka/robot-2wd').connect();

// Аналоговые датчики линии
var lineSensor = require('@amperka/analog-line-sensor');
var leftSensor = lineSensor.connect(A0);
var rightSensor = lineSensor.connect(A1);

// ПИД-регулятор нужен для поддержания одной характеристики устройства
// на нужном уровне при помощи изменения другой характеристики
var lineFollower = require('@amperka/pid').create({
  target: 0,
  kp: 0.8,
  ki: 0.2,
  kd: 1.5,
  outputMin: -1.5,
  outputMax: 1.5
});

// Вычисляем ошибку: разность между значениями
// левого и правого датчиков линии
var rideCheck = function() {
  lineFollower.run(function() {
    var right = rightSensor.read();
    var left = leftSensor.read();
    var error = left - right;
    var output = lineFollower.update(error);
    detective.go({
      l: SPEED_lineSensor + output,
      r: SPEED_lineSensor - output
    });
  }, 0.01);
};

// Модуль для работы с модулем ИК-приёмника
receiver.on('receive', function(code) {

  // включить / выключить
  if (code === receiver.keys.POWER) {
    if (state_receiver === false) {
      state_receiver = true;
      rideCheck();
    } else if (state_receiver === true) {
      state_receiver = false;
      lineFollower.stop();
      detective.go({l: 0, r: 0});
    }
  }

  // вверх
  if (code === receiver.keys.TOP) {
    if (state_receiver === false) {
      detective.go({l: SPEED_receiver, r: SPEED_receiver});
    }
  }
  // вниз
  if (code === receiver.keys.BOTTOM) {
    if (state_receiver === false) {
      detective.go({l: -SPEED_receiver, r: -SPEED_receiver});
    }
  }
  // влево
  if (code === receiver.keys.LEFT) {
    if (state_receiver === false) {
      detective.go({l: 0, r: SPEED_receiver});
    }
  }
  // вправо
  if (code === receiver.keys.RIGHT) {
    if (state_receiver === false) {
      detective.go({l: SPEED_receiver, r: 0});
    }
  }

  // вверх влево
  if (code === receiver.keys.TOP_LEFT) {
    if (state_receiver === false) {
      detective.go({l: SPEED_receiver - 0.25, r: SPEED_receiver});
    }
  }
  // вверх вправо
  if (code === receiver.keys.TOP_RIGHT) {
    if (state_receiver === false) {
      detective.go({l: SPEED_receiver, r: SPEED_receiver - 0.25});
    }
  }
  // вниз влево
  if (code === receiver.keys.BOTTOM_LEFT) {
    if (state_receiver === false) {
      detective.go({l: -SPEED_receiver + 0.25, r: -SPEED_receiver});
    }
  }
  // вниз вправо
  if (code === receiver.keys.BOTTOM_RIGHT) {
    if (state_receiver === false) {
      detective.go({l: -SPEED_receiver, r: -SPEED_receiver + 0.25});
    }
  }

  // плюс
  if (code === receiver.keys.PLUS) {
    angle = angle + STEP;
    neck.write(angle);
  }
  // минус
  if (code === receiver.keys.MINUS) {
    angle = angle - STEP;
    neck.write(angle);
  }
  // квадрат
  if (code === receiver.keys.SQUARE) {
    if (state_buzzer === false) {
      state_buzzer = true;
      buzzer.beep(0.5, 0.5);
    } else if (state_buzzer === true) {
      state_buzzer = false;
      buzzer.turnOff();
    }
  }
  // треугольник
  if (code === receiver.keys.TRIANGLE) {
    if (state_led === false) {
      state_led = true;
      led.blink(0.5, 0.5);
    } else if (state_led === true) {
      state_led = false;
      led.turnOff();
    }
  }
});


// Драйвера для контроллера двигателей
var motor = require('@amperka/motor');
var leftMotor = motor.connect(motor.MotorShield.M2);
var rightMotor = motor.connect(motor.MotorShield.M1);

// Цифровые датчики линии
var leftEncoder = require('@amperka/digital-line-sensor').connect(P10);
var rightEncoder = require('@amperka/digital-line-sensor').connect(P9);


// Радиус колеса
var RADIUS_left = 32;
var RADIUS_right = 32;

// Длина окружности колеса - 201 мм
var WHEEL_LENGTH_left = 2 * Math.PI * RADIUS_left;
var WHEEL_LENGTH_right = 2 * Math.PI * RADIUS_right;

// Пройденный путь за один шаг оборота колеса
var STEP_LENGTH_left = WHEEL_LENGTH_left / 12 / 1000;
var STEP_LENGTH_right = WHEEL_LENGTH_right / 12 / 1000;

// Значение шага для поворота колеса
var STEP_left = 1 / 12;
var STEP_right = 1 / 12;

// Скорость и дистанция колеса
var speed_left = 0;
var speed_right = 0;
var distance_left = 0;
var distance_right = 0;

// Время предыдущего замера скорости
var lastTime_left = getTime();
var lastTime_right = getTime();

// Количество оборотов колеса
var revolutions_left = 0;
var revolutions_right = 0;

// ОДОМЕТР
// Левое колесо повернулось ещё на шаг
leftEncoder.on('black', function() {
  revolutions_left = revolutions_left + STEP_left;
  distance_left = revolutions_left * WHEEL_LENGTH_left;
});

// Дистанция = (количество оборот * окружность колеса мм) / 1000
// Вывод в консоль в метрах каждые 5 секунд
setInterval(function() {
  print((distance_left / 1000).toFixed(2), 'm_left');
}, 5000);

// Правое колесо повернулось ещё на шаг
rightEncoder.on('black', function() {
  revolutions_right = revolutions_right + STEP_right;
  distance_right = revolutions_right * WHEEL_LENGTH_right;
});

// Дистанция = (количество оборот * окружность колеса мм) / 1000
// Вывод в консоль в метрах каждые 5 секунд
setInterval(function() {
  print((distance_right / 1000).toFixed(2), 'm_right');
}, 5000);


// СПИДОМЕТР
// Текущая скорость левого колеса
leftEncoder.on('black', function() {
  var currentTime_left = getTime();
  var deltaTime_left = currentTime_left - lastTime_left;
  speed_left = STEP_LENGTH_left / deltaTime_left;
  lastTime_left = currentTime_left;
});

setInterval(function() {
  print(speed_left.toFixed(2), 'm/s_left');
}, 5000);

// Текущая скорость правого колеса
rightEncoder.on('black', function() {
  var currentTime_right = getTime();
  var deltaTime_right = currentTime_right - lastTime_right;
  speed_right = STEP_LENGTH_right / deltaTime_right;
  lastTime_right = currentTime_right;
});

setInterval(function() {
  print(speed_right.toFixed(2), 'm/s_right');
  print('~~~~~~~~~~~~~~~~~~~~');
}, 5000);

// ПОЕХАЛИ!