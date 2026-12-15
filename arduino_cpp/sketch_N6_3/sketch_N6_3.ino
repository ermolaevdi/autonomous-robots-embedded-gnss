#define CONTROL_PIN 9
int brightness = 0;

void setup() 
{
  pinMode(CONTROL_PIN, OUTPUT);
}
void loop()   
{
  brightness = (brightness + 1);
  delay(10);
  if (brightness>=0, brightness<255)
  {
  analogWrite(CONTROL_PIN, brightness);
  }
  else
  {
  brightness = 0;
  analogWrite(CONTROL_PIN, brightness);  
  }
}
