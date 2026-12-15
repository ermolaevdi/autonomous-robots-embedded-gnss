#define LED_PIN 13
#define LED_PIN2 12
#define LDR_PIN A0
#define POT_PIN A1
void setup() 
{
  pinMode(LED_PIN, OUTPUT);
  pinMode(LED_PIN2, OUTPUT);
}
void loop()   
{
  int lightness = analogRead(LDR_PIN);
  int threshold = analogRead(POT_PIN);
  int threshold2 = threshold/2;
  boolean tooDark = (lightness < threshold);
  boolean tooDark2 = (lightness < threshold2);  
  if (tooDark) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW); 
  }  
if (tooDark2) {
    digitalWrite(LED_PIN, HIGH);
    digitalWrite(LED_PIN2, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
    digitalWrite(LED_PIN2, LOW); 
  }  
}


