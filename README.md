# Checkpoint 7: Documentación de Fundamentos de JavaScript

En este checkpoint se explican conceptos clave de JavaScript para principiantes, detallando su funcionamiento, utilidad y sintaxis.

---

## 1. Diferencias de JavaScript con otros lenguajes

### ¿Qué es?
JavaScript es un lenguaje de programación de alto nivel, interpretado y multiparadigma, muy utilizado en el desarrollo web. Es uno de los lenguajes más importantes para crear páginas interactivas y aplicaciones web dinámicas.

### ¿Para qué se utiliza?
Se utiliza principalmente para añadir interactividad a las páginas web. Por ejemplo, permite validar formularios, mostrar mensajes, cambiar contenido en pantalla o responder a acciones del usuario sin recargar la página. También puede utilizarse en el servidor mediante entornos como Node.js.

### ¿Por qué se utiliza?
JavaScript se utiliza porque es el lenguaje estándar del desarrollo web en el navegador. A diferencia de muchos otros lenguajes, puede ejecutarse directamente en cualquier navegador moderno sin necesidad de compilación previa. Además, tiene tipado dinámico, una sintaxis relativamente accesible para principiantes y la capacidad de usarse tanto en frontend como en backend.

### Sintaxis
JavaScript puede escribirse en archivos `.js` o dentro de etiquetas `<script>` en un archivo HTML.

### Ejemplo

```js
let mensaje = "Hola";
console.log(mensaje);
```

### Explicación del ejemplo
En este ejemplo se crea una variable llamada mensaje y después se muestra su contenido en la consola. Es un ejemplo simple de cómo JavaScript puede ejecutarse de forma directa e inmediata.

### Imagen
![Diagrama sobre las diferencias de JavaScript con otros lenguajes](./img/diferencias-javascript.png)

Esta imagen resume de forma visual algunas características que diferencian a JavaScript de otros lenguajes, como su ejecución directa en el navegador, su tipado dinámico y su uso tanto en frontend como en backend.

## 2. Tipos de datos en JavaScript

### ¿Qué son?
Son las categorías que definen qué tipo de valor puede almacenar una variable. Se dividen en primitivos (como strings o numbers) y objetos.

### ¿Para qué se utilizan?
Se utilizan para representar y manipular información, como nombres, cantidades matemáticas o estados lógicos.

### ¿Por qué se utilizan?
Permiten al motor de JavaScript gestionar la memoria de forma eficiente y aplicar las operaciones correctas a cada dato.

### Sintaxis
```js
let texto = "Hola";
let numero = 100;
let booleano = true;
```

### Ejemplo
```js
let nombre = "Maialen";
let edad = 25;
let activo = true;
```

### Explicación del ejemplo
Se definen tres variables: un String para texto, un Number para valores numéricos y un Boolean para valores de verdadero o falso.

### Imagen
![Esquema de tipos de datos en JavaScript](./img/tipos-datos-javascript.png)

Esta imagen muestra de forma visual los principales tipos de datos en JavaScript y ayuda a entender la diferencia entre datos primitivos y de referencia.

## 3. Tres funciones de String en JS

### ¿Qué es un String en JavaScript?

Un String es un tipo de dato que representa texto. En JavaScript, los textos se escriben entre comillas simples (' '), comillas dobles (" ") o backticks (` `).

```js
let nombre = "Maialen";
let ciudad = 'Donostia';
let saludo = `Hola, ${nombre}`;
```

Los Strings tienen métodos (funciones) que permiten manipular el texto, como cambiar mayúsculas/minúsculas o buscar contenido dentro de él.

### ¿Para qué se utilizan los métodos de String?

Se utilizan para trabajar con texto de forma sencilla. Por ejemplo:

- Formatear texto introducido por el usuario
- Comparar palabras sin errores de mayúsculas/minúsculas
- Buscar contenido dentro de una frase

### ¿Por qué son importantes?

Porque en casi cualquier aplicación se trabaja con texto (formularios, nombres, emails, mensajes).
Estos métodos evitan tener que crear lógica compleja para tareas básicas.

### 3.1 Método toUpperCase()

### ¿Qué hace?

Convierte todo el texto a mayúsculas.

Sintaxis

```js
texto.toUpperCase();
```

### Ejemplo
```js
let mensaje = "JavaScript es potente";

console.log(mensaje.toUpperCase());
```

### Resultado
"JAVASCRIPT ES POTENTE"

### Explicación

El método transforma todas las letras a mayúsculas.
Importante: no modifica el String original, devuelve uno nuevo.

```js
let palabra = "hola";

console.log(palabra.toUpperCase()); // "HOLA"
console.log(palabra); // "hola"
```

### ¿Cuándo se utiliza?
Mostrar títulos o mensajes
Normalizar texto
Comparaciones sin errores de formato

###  3.2 Método toLowerCase()

¿Qué hace?

Convierte todo el texto a minúsculas.

### Sintaxis

texto.toLowerCase();

Ejemplo

```js
let email = "MAIALEN@GMAIL.COM";

console.log(email.toLowerCase());
```

### Resultado
"maialen@gmail.com"

### Explicación

Convierte el texto a minúsculas, lo que es muy útil para evitar errores al comparar textos.

```js
let respuesta = "SI";

if (respuesta.toLowerCase() === "si") {
  console.log("Respuesta válida");
}
```

### ¿Cuándo se utiliza?
Validación de formularios
Comparación de texto sin importar mayúsculas
Normalización de datos

### 3.3 Método includes()

### ¿Qué hace?

Comprueba si un texto contiene otro texto dentro.
Devuelve true o false.

### Sintaxis

texto.includes("valor");

### Ejemplo

```js
let mensaje = "JavaScript es potente";

console.log(mensaje.includes("JavaScript"));
console.log(mensaje.includes("JS"));
```

### Resultado
true
false

### Explicación

Devuelve true si encuentra el texto exacto.
Devuelve false si no lo encuentra.

En este caso:

"JavaScript" sí está → true
"JS" no aparece como tal → false

⚠️ Importante: distingue mayúsculas y minúsculas

```js
let texto = "Hola Mundo";

console.log(texto.includes("Mundo")); // true
console.log(texto.includes("mundo")); // false
```

### Cómo evitar problemas con mayúsculas

```js
let texto = "Hola Mundo";

console.log(texto.toLowerCase().includes("mundo")); // true
```

### ¿Cuándo se utiliza?
Buscar palabras en textos
Validar emails o inputs
Filtros de búsqueda

### Conclusión

Los métodos de String como toUpperCase(), toLowerCase() e includes() son fundamentales para trabajar con texto en JavaScript. Permiten transformar, comparar y analizar cadenas de forma sencilla y eficiente.

## 4. ¿Qué es un condicional?

### ¿Qué es?
Es una estructura que permite ejecutar un bloque de código solo si se cumple una condición específica.

### ¿Para qué se utiliza?
Para que el programa tome decisiones y se comporte de manera diferente según los datos de entrada.

### ¿Por qué se utiliza?
Es fundamental para la lógica de cualquier aplicación. Sin ellos, el código se ejecutaría siempre de la misma forma, de principio a fin.

### Sintaxis
```js
if (condicion) {
  // código
} else {
  // código alternativo
}
```

### Ejemplo
```js
let puntuacion = 85;

if (puntuacion >= 50) {
  console.log("Aprobado");
} else {
  console.log("Suspendido");
}
```

### Explicación del ejemplo
El programa evalúa si puntuacion es mayor o igual a 50. Al ser 85, se ejecuta el primer bloque de código mostrando "Aprobado".

### Imagen
![Diagrama de flujo de un condicional en JavaScript](./img/condicional-flujo.png)

Esta imagen muestra cómo el programa evalúa una condición y decide qué bloque de código ejecutar según el resultado.

## 5. ¿Qué es un operador ternario?

### ¿Qué es?
Es una forma simplificada de escribir un condicional if...else en una sola línea.

### ¿Para qué se utiliza?
Se usa para asignar valores a variables de forma rápida basándose en una condición booleana.

### ¿Por qué se utiliza?
Reduce la cantidad de líneas de código y hace que la lectura sea más fluida cuando la decisión es sencilla.

### Sintaxis
```js
condicion ? resultado_si_cierto : resultado_si_falso;
```

### Ejemplo
```js
let edad = 16;
let acceso = (edad >= 18) ? "Permitido" : "Denegado";
console.log(acceso); // "Denegado"
```

###  Explicación del ejemplo

El programa evalúa la edad. Como 16 es menor que 18, el operador elige el segundo valor ("Denegado") y lo asigna a la variable acceso.

### ¿Cuándo conviene usarlo?

Conviene usar el operador ternario cuando la condición es sencilla y solo hay dos posibles resultados. Por ejemplo, cuando queremos asignar un mensaje a una variable según si una condición se cumple o no.

### ¿Cuándo no conviene usarlo?

No conviene usarlo cuando hay muchas condiciones o cuando la lógica es larga, porque puede hacer que el código sea difícil de leer. En esos casos es mejor utilizar `if...else`.


## 6. Declaración de función vs Expresión de función

### ¿Qué son?
Son las dos formas de definir funciones. La declaración usa la palabra clave function al principio, mientras que la expresión asigna una función a una variable.

### ¿Para qué se utilizan?
Para encapsular bloques de código que queremos reutilizar en diferentes partes de nuestra aplicación.

### ¿Por qué se utilizan?
La declaración permite el hoisting (usar la función antes de escribirla). La expresión permite tratar a las funciones como cualquier otra variable o dato.

### Sintaxis

```js
// Declaración
function miFuncion() {}

// Expresión
const miFuncion = function() {};
```

### Ejemplo
```js
console.log(saludar()); // "Hola desde la declaración"

function saludar() {
  return "Hola desde la declaración";
}

const saludarExpresion = function() {
  return "Hola desde la expresión";
};

console.log(saludarExpresion()); // "Hola desde la expresión"
```

### Explicación del ejemplo
En este ejemplo aparecen las dos formas de crear funciones. La declaración de función puede llamarse antes de su definición gracias al hoisting. En cambio, la expresión de función se guarda en una variable y normalmente debe definirse antes de ser utilizada. Ambas permiten reutilizar código, pero no se comportan exactamente igual.

## 7. La palabra clave this

###  ¿Qué es?
Es un término que hace referencia al objeto que está ejecutando la función en ese momento.

### ¿Para qué se utiliza?
Permite acceder a las propiedades de un objeto desde sus propios métodos internos.

### ¿Por qué se utiliza?
Hace posible que las funciones sean reutilizables y que operen sobre los datos del objeto específico que las invoca.

### Sintaxis

```js
this.nombre_propiedad;
```

### Ejemplo
```js

const usuario = {
  nombre: "Maialen",
  saludar: function() {
    console.log("Hola, soy " + this.nombre);
  }
};

usuario.saludar(); // "Hola, soy Maialen"
```

### Explicación del ejemplo
Dentro del método saludar, this apunta al objeto usuario. Es importante tener en cuenta que el valor de `this` puede cambiar según cómo se llame a la función. En este ejemplo, como la función `saludar` se llama desde `usuario.saludar()`, `this` hace referencia al objeto `usuario`.

### Imagen
![Diagrama explicativo de this en JavaScript](./img/this-javascript.png)

Esta imagen ayuda a entender que, dentro de un método, `this` hace referencia al objeto desde el que se está llamando a la función.

## 8. Ejercicio práctico

### Enunciado del ejercicio

El ejercicio pide crear una función en JavaScript que acepte cuatro argumentos.

La función debe hacer lo siguiente:

- Sumar los dos primeros argumentos.
- Sumar los dos segundos argumentos.
- Multiplicar los dos resultados obtenidos.
- Comprobar si el resultado final es mayor que 50.
- Mostrar un mensaje en consola dependiendo del resultado.

### Si el resultado es mayor que 50, debe mostrar:

"¡El número es mayor que 50!"


### Si el resultado es menor que 50, debe mostrar:

"¡El número es menor que 50!"

### Código del ejercicio

```js
function calcularNumero(num1, num2, num3, num4) {
  let sumaPrimeros = num1 + num2;
  let sumaSegundos = num3 + num4;
  let resultado = sumaPrimeros * sumaSegundos;

  if (resultado > 50) {
    console.log("¡El número es mayor que 50!");
  } else {
    console.log("¡El número es menor que 50!");
  }
}
```

### Explicación paso a paso

Primero se crea una función llamada calcularNumero.

function calcularNumero(num1, num2, num3, num4) {

Esta función recibe cuatro parámetros: num1, num2, num3 y num4.

Después, se suman los dos primeros números:

let sumaPrimeros = num1 + num2;

Luego, se suman los dos segundos números:

let sumaSegundos = num3 + num4;

Después, se multiplican los dos resultados:

let resultado = sumaPrimeros * sumaSegundos;

Por último, se usa un condicional if...else para comprobar si el resultado es mayor que 50.

```js
if (resultado > 50) {
  console.log("¡El número es mayor que 50!");
} else {
  console.log("¡El número es menor que 50!");
}

```

### Ejemplo con resultado mayor que 50

```js
calcularNumero(10, 5, 3, 2);
```

### La operación sería:

(10 + 5) * (3 + 2) → 15 * 5 → 75


### Como 75 es mayor que 50, la consola muestra:

"¡El número es mayor que 50!"

### Ejemplo con resultado menor que 50

```js
calcularNumero(2, 3, 4, 1);
```

### La operación sería:

```js
(2 + 3) * (4 + 1)
5 * 5
25
```

Como 25 es menor que 50, la consola muestra:

"¡El número es menor que 50!"

### Conclusión

Este ejercicio permite practicar varios conceptos fundamentales de JavaScript: funciones, parámetros, variables, operadores aritméticos, condicionales y uso de console.log().

La función recibe datos, realiza operaciones con ellos y toma una decisión según el resultado final.

