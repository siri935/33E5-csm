<!DOCTYPE html>
<html>
<head>
  <title>Rectangle Calculator</title>
</head>
<body>
  <h2>Area & Perimeter of Rectangle</h2>
  <script>
    function rectangle(length, width) {
      let area = length * width;
      let perimeter = 2 * (length + width);
      document.write("Length: " + length + "<br>");
      document.write("Width: " + width + "<br>");
      document.write("Area: " + area + "<br>");
      document.write("Perimeter: " + perimeter);
    }
    rectangle(10, 5);
  </script>
</body>
</html>
