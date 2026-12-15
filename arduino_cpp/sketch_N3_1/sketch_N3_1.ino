#define LED_PIN1 9
#define LED_PIN2 5
#define POT_PIN A0
 void setup()
{
  pinMode(LED_PIN1, OUTPUT);
  pinMode(LED_PIN2, OUTPUT);
  pinMode(POT_PIN, INPUT);
}  
 void loop()
{
  int rotation, brightness1, brightness2;
  rotation = analogRead(POT_PIN);
  brightness1 = rotation / 4;
  brightness2 = rotation / 32;
  analogWrite(LED_PIN1, brightness1);
  analogWrite(LED_PIN2, brightness2);
}  
 


  


