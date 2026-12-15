setInterval(function() {
  var value = analogRead(A0);
  print(value);
}, 200);