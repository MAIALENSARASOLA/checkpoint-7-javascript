function calcularResultado(a, b, c, d) {
  const suma1 = a + b;
  const suma2 = c + d;
  const resultado = suma1 * suma2;

  if (resultado > 50) {
    console.log("¡El número es mayor que 50!");
  } else if (resultado < 50) {
    console.log("¡El número es menor que 50!");
  } else {
    console.log("El número es igual a 50");
  }
}

calcularResultado(5, 5, 2, 4);
calcularResultado(1, 2, 3, 4);