#define LED_PIN_red 11
#define LED_PIN_green 3
#define LED_PIN_yellow 9
void setup()
{
  pinMode(LED_PIN_red, OUTPUT);
  pinMode(LED_PIN_green, OUTPUT);
  pinMode(LED_PIN_yellow, OUTPUT);
}
void loop()
{
  analogWrite(LED_PIN_red, 255);
  analogWrite(LED_PIN_green, 0);
  analogWrite(LED_PIN_yellow, 0);
  delay(1000);
  analogWrite(LED_PIN_red, 0);
  analogWrite(LED_PIN_green, 0);
  analogWrite(LED_PIN_yellow, 255);
  delay(1000);
  analogWrite(LED_PIN_red, 0);
  analogWrite(LED_PIN_green, 255);
  analogWrite(LED_PIN_yellow, 0);
  delay(1000);
}
