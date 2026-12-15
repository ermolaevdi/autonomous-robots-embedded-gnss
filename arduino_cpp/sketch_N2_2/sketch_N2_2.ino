#define LED_PIN 11
void setup()
{
  pinMode(LED_PIN, OUTPUT);
}
void loop()
{
  analogWrite(LED_PIN, 0);
  delay(1000);
  analogWrite(LED_PIN, 51);
  delay(1000);
  analogWrite(LED_PIN, 102);
  delay(1000);
  analogWrite(LED_PIN, 153);
  delay(1000);
  analogWrite(LED_PIN, 204);
  delay(1000);
  analogWrite(LED_PIN, 255);
  delay(1000);
}
