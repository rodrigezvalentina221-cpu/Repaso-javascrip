// document.write("<h1>Hello World</h1>");

// tipos de datos
"Hello world"; // string (cadena de caracteres)
'Hello world'; // string (otra cadena de caracteres)

1000000; // number (número entero)
-2.3; // number (número decimal)

// Boolean
true; // boolean (verdadero)
false; // boolean (falso)

// Array
['joe','ryan','martha'] // arreglo de strings o lista de strings
[1,2,3,4,5 ]
[true, false, true, false]

// Object
'ryan'
70.4
14
true

{
    "username": 'ryan',
    "score": 70.4,
    "horus": 14,
    "proffesional": true
}// un objeto esta conformado por una llave, un valor y una coma para separar cada propiedad del objeto.
{
    "username": 'joe',
    "score": 0.4,
    "horus": 1,
    "proffesional": false
}


console.log({"username": "ryan", "score": 70.4}); // muestra en consola el mensaje que se encuentra entre comillas

var// se declara una variable llamada nombredelusuario
nombredelusuario = "jhon"; // se asigna un valor a la variable nombredelusuario
console.log(nombredelusuario); // muestra en consola el valor de la variable nombredelusuario

let lastname = "carter";
console.log(lastname)

nameuser = 'pepe';
console.log(nameuser);

const PI = 3.1415;
// PI = 100; // no se puede reasignar un valor a una constante
console.log(PI);

// 1username = "fabian"; // no se puede iniciar una variable con un número

// camelcase = "es una forma de escribir variables en la que se escriben varias palabras juntas y cada palabra comienza con mayúscula excepto la primera"; // es una convención para nombrar variables en JavaScript
let nombreDePersona = 'gordon'; 

// ->comentario que no cambia el codigo pero sirve para explicar lo que hace el código o para dejar una nota para el programador.

/*
comentario de varias lineas
que no cambia el codigo pero sirve para explicar lo que hace el código o para dejar una nota para el programador.
*/

let numberOne = 60;
let numberTwo = 100;

let result = numberOne + numberTwo; // suma de dos números

console.log(result); // muestra en consola el resultado de la suma de numberOne y numberTwo

let name = "John";
let lastname = "Carter";

let completeName = name + ' ' + lastname; // concatenación de dos strings y sus comillas dan su espacio en blanco entre name y lastname

console.log(completeName); // muestra en consola el resultado de la concatenación de name y lastname

let number1 = 100;
let number2 = 500;

let resultado = number1 > number2; // comparación de dos números

console.log(resultado); // muestra en consola el resultado de la comparación de number1 y number2

let password = "pepe1234";
let input = "pepe1234";

let resulta = input == password; // comparación de dos strings

console.log(resulta); // muestra en consola el resultado de la comparación de input y password

if (resulta === true) {
    console.log('Login Correcto')
}

if (resulta === false) {
    console.log('Login Incorrecto')
}

if (resulta === true) {
    console.log('Login Correcto')
} else {
    console.log('Contraseña Incorrecta')
}

let score = 70;

if (score >= 30) {
    console.log('You need to practica more');
} else if(score > 15) {
    console.log('estas mejorando');
}
else {
    console.log('You need to follow this tutorial')
}

let typeCard = 'DEbid Card';

switch (typeCard) {
    case 'Credit Card':
        console.log('esta aes una tarjeta de credito');
        break;
        case 'DEbid Card':
            console.log('esta aes una tarjeta de debito');
            break;
    default:
        console.log('no tienes tarjeta');
        break;
}

let count = 0;

while(count <= 50) {
    console.log(count);
    count++; // esta es la forma de restar 1 a la variable count
}

let names = ['ryan', 'joe', 'jhon'];

console.log(names[3]); // muestra en consola el valor del índice 3 del arreglo names

console.log(names.length); // muestra en consola la cantidad de elementos que tiene el arreglo names

for(let i = names.length - 1; i >= 0; i--) {
    console.log(names[i]); // muestra en consola el valor del índice i del arreglo names
// }

function greeting(name) {
    console.log(name) // muestra en consola el valor de la variable name
    console.log('hello' + ' ' + name);
}

greeting("John"); // esta es la forma de llamar a la función greeting para que se ejecute el código que se encuentra dentro de la función greeting

function add(n1, n2) {
    console.log(n1 + n2); // muestra en consola el resultado de la suma de n1 y n2
}

add(3,2); // esta es la forma de llamar a la función add para que se ejecute el código que se encuentra dentro de la función add
add(100, 300);
add(3, 'auguguh'); // esta es la forma de llamar a la función add para que se ejecute el código que se encuentra dentro de la función add y se muestra en consola el resultado de la suma de n1 y n2 pero como n2 es un string se concatena con n1 y se muestra en consola el resultado de la concatenación de n1 y n2