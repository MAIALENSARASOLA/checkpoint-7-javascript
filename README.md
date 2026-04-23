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

### ¿Qué son?
Son métodos que permiten transformar o consultar información dentro de una cadena de texto.

### ¿Para qué se utilizan?
Para realizar tareas como formatear texto que introduce el usuario o buscar palabras clave dentro de un párrafo.

### ¿Por qué se utilizan?
Evitan que el programador tenga que escribir algoritmos complejos para tareas comunes como pasar un texto a mayúsculas.

### Sintaxis
```js
string.toUpperCase();
string.toLowerCase();
string.includes("busqueda");
```

### Ejemplo
```js
let mensaje = "JavaScript es potente";

console.log(mensaje.toUpperCase()); // "JAVASCRIPT ES POTENTE"
console.log(mensaje.toLowerCase()); // "javascript es potente"
console.log(mensaje.includes("JS")); // false
```

### Explicación del ejemplo
toUpperCase y toLowerCase cambian la capitalización del texto, mientras que includes verifica si una subcadena existe dentro del mensaje original.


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
Dentro del método saludar, this apunta al objeto usuario. Al usar this.nombre, el programa sabe que debe buscar la propiedad nombre de ese objeto en particular.

### Imagen
![Diagrama explicativo de this en JavaScript](./img/this-javascript.png)

Esta imagen ayuda a entender que, dentro de un método, `this` hace referencia al objeto desde el que se está llamando a la función.

## 8. Ejercicio práctico

La resolución del ejercicio práctico solicitado se encuentra en el archivo app.js. En ese archivo se crea una función que recibe cuatro argumentos, suma los dos primeros, suma los dos segundos, multiplica ambos resultados y muestra un mensaje en consola según si el resultado es mayor o menor que 50.