// Подключаем библиотеку
#include "WiFi.h"

// Указываем идентификатор и пароль от своей WiFi-сети
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

void setup() {
  Serial.begin(115200);

  // Начинаем подключение к сети
  WiFi.begin(ssid, password);

  // Проверяем статус. Если нет соединения, то выводим сообщение о подключении
  while (WiFi.status() != WL_CONNECTED) {
    delay(1000);
    Serial.println("Соединяемся к WiFi-сети...");
  }

  Serial.println("Есть подключение к WiFi-сети");
}

void loop() {}
