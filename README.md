# Autonomous Mobile Robots, Embedded Systems & GNSS (2020-2026)

**Author / Автор:** Dmitriy Ermolaev (Ермолаев Дмитрий Иванович)

## Overview / Описание

Original embedded firmware, robotics control scripts, and GNSS receiver configurations developed independently across Arduino UNO (C++), ESP32 (Wi-Fi / Bluetooth), Iskra JS (JavaScript), and U-blox NEO-M8N:

- **`arduino_cpp/`** - 40+ C++ microcontroller sketches covering PWM motor control, ultrasonic/IR sensors, LCD telemetry, serial command parsing, and interrupt-driven loops on Arduino UNO / Sensor Shield v5.0.
- **`esp32/`** - ESP32 C++ firmware modules including Wi-Fi and Bluetooth communication sketches (credentials sanitized for public release).
- **`iskra_js_robots/`** - 25 JavaScript control scripts for autonomous mobile robots (line following, IR remote teleoperation, ultrasonic obstacle avoidance, servo scanning, and combined release firmware `0. Robo_release.js`).
- **`iskra_js_auto_irrigation/`** - 18 JavaScript scripts for automated plant irrigation (`0. Итог.js` with RTC scheduling, moisture sensor calibration, hysteresis pump control, and water-level auto-refill).
- **`gnss_ublox_neo_m8n/`** - Receiver configuration profile (`Configuration_Ublox_Neo_M8N_1.txt`) tuned via U-blox U-Center for GPS tracker, speedometer, and odometer experiments with UBX protocol parsing.

---

## Copyright & Notice / Авторское право

**Copyright (c) 2020-2026 Dmitriy Ermolaev (Ермолаев Дмитрий Иванович). All Rights Reserved.**

Copying, reproduction, modification, redistribution, or any use of the materials in this repository without prior written permission of the author is strictly prohibited. See [LICENSE](./LICENSE) for full terms.

**Запрет на копирование:** любое копирование, воспроизведение, модификация и распространение материалов репозитория без письменного согласия автора запрещены. Полные условия см. в файле [LICENSE](./LICENSE).
