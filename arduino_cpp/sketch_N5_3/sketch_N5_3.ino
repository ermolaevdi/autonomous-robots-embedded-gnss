#define LED_PIN  10
#define LDR_PIN  A0
int lightness = 0;
int light = 0;        // яркость светодиода

void setup()
{
  pinMode(LED_PIN, OUTPUT);
}

void loop()
{
  int lightness = analogRead(LDR_PIN);      // данные с фоторезистора
  light = map(lightness, 0, 1023, 0, 254);  // преобразуем данные
                                            // фоторезистора в яркость светодиода
  analogWrite(LED_PIN, light);
}

