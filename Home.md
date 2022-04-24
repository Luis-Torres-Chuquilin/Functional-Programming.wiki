<!-- @format -->

# Functional Programming

In a normal enterprises-size program thousands of vaariables are being operated on in thousands of different places at runtime. And the apllication can get itself into buggy states which can be difficult to recreate.

This is the exact situation that functional programming aims to avoid

In is core Functional Programming is concerned with taking a large number of complex ideas present in any large computer program and organized it in a coherance way, while at the same time making sure that the code remains easy to test and modify.

This way of organization is what Object Oriented Programming aims to do as well, although it achieves it with only varied success.

Object Oriented PRogramming

Humans thingis in terms of objects and relationships between these objects and therefore computer programs shoulb be organized in terms of objects so we can leverage our existing though patterns to write programs more easily.
And it have concepts like interfaces, subvclasses,constructors, public, private, and protected data,etc .

Functional Programming
Its more focuts on what things are as opposed to how get them.

If we want do describe what a house in a declarative way?

- What does a house consist of?
- We might say that a house is a foundation, four walls, and a roof on top.

If we want do describe what a house in a imperative way?

- How do I build a house?
  We mighty say " In order to make a house, you need ato pour the foundation, build four walls, and then put a roof on top"

| **Programming** | **this Reference**                                                               |
| --------------- | -------------------------------------------------------------------------------- |
| Imperative      | How?                                                                             |
|                 | 1. Set x equal to zero                                                           |
|                 | 2. Add the first number in the array to x                                        |
|                 | 3. Repeat step 2 for the rest of the numbers in the array                        |
|                 | 4. Divide x by the length of the array                                           |
| Declarative     | What?                                                                            |
|                 | X is the sum of all the numbers in the array, divided by the length of the array |

The main idea behind functional programming is to bring t he precision of mathematical functions into our programs.

There is 3 main concepts in Functional Programming:

1- Inmutability
2- Separating functions and data
3- First-class functions

Functional programming to enhance your code:

- More readable
- More reusable
- Easier to understand and debug
- More testable
- Less error-prone

# Imperative programming versus declarative programming

Object-oriented programming use Imperative programming.

| **Programming**             | **this Reference**      |
| --------------------------- | ----------------------- |
| Object-oriented Programming | Imperative programming  |
| Functional Programming      | Declarative programming |

Imperative programming - tell step by step to the computer what should do. It's focused on the Computer

Declarative programming - have an approached closer to the developer. It focus in the result and not how has been reached.

See the next example of functional programming.

# Inmutability

Functional programming aims to not change the variables values,
when we say x = 5 , that means that for the rest of the program it will maintain his value. There is no way can change it.  
Inmutability means that most of the values will not change, so there is use the variable declatarion [const]

We assign values to variables, as for example pi = 3.14159 has a value and no ones think in changes its value.

Functional programming treats all values as concrete and unchangin as pi or any other mathematical constant. So one you define a varialbe for the wole entire program it can not be another value.

OOP

```js OOP
var employee1 = new Employee("John", 6000);
employee1.raiseSalary(1000);
```

Functiona P.

```js
const employee1 = {
  name: "John",
  salary: 6000,
};

const updatedEmployee1 = {
  name: employee1.name,
  salary: employee1.salary + 1000,
};
```

When a programm contain many variables and there are changin constantly at different times, it can be very hard to know what state a program is in at any given point in time. As programs increase in size to include thousands or even millions of individual variables, this can lead to extremely hard-to-find-bugs and an overal fragile code base that programmers are afraid to mache changes to.

This is a problem that even test-driven development can't solve completely, since the task of testing all possible states.

In functional programming we start off with an inmutable seet of data as a single source of truth, and then usefunction to combine this data by piece and transform it intou usefull information.

This data is usually retrieved from a database or some other memory storage.
Two powerfull advantage:
1-The first is that the original data in a program will always remain intact, which makes bugs much easier to find.  
2- The second is that programs constructed in this way are much easier to keep track of, since you can focus on any given piece individually

The only thing that determines the output of a given piece is the input.
We dont have to think about the entire system all the time.

# Separating functions and data

This is where [FP] is directly in constrast with [OOP] where data and functions are almost always grouped together.

Data in:
[OOP] data is accessible by object's methos
[FP] data is represented by simple arrays and hashes , or javascript objects

Functions:
[OOP]
Functions are wrapped up inside objects along with the data that they operate on and allow us to access or make changes to that data.

[FP]
Is any operation that we can apply to data to convert it into useful information
Example, if you want to find the average salary of programmer at our company,
Functions are completely separate entities from the data that they operate on.
In order to operate on given data, the data must be passed as arguments to the function instead of using the this keyword as in [OOP]

[OOP]

```js
class TodoList {
  constructor(items) {
    this._items = items;
  }

  addItem(item) {}
  sortItemByMostUgent() {}
  getItems() {}
}

class TodoItem {
  constructor(name, deadline) {
    this._name = name;
    this._deadline = deadline;
  }
  changeName(newName) {}
  changeDeadline(newDeadline) {}
  getName() {}
}
```

[FP]

```js
const todoItem1 = {
  name: "Learn functional programming",
  deadline: Date.now(),
};

const todoItem1 = {
  name: "Get a great jon",
  deadline: Date.parse("01 Jan 2020"),
};

const sortByMostUrgent = (todos) => {};
```

# First-class functions

In [OOP] , it generally treat data and functions as different types of entites. We would probably never think of, for example, creating an array of functions or passing functions as arguments to other functions or even stranger, returning functions from other functions

However, in functional programming, it's not only possible to do these tihngs, is in fact a source of tremendous flexibility. This what it means when we say that a languages supports first-class functions,

It allows us to treate functions in a very similar way we how we normally treat other values such as numbers, strings, and objects.

```js
const arrayOfFunctions = [
  function sayHello() {},
  function shakeHands() {},
  function sayGoodbye() {},
];

doSomething(function sayHeello() {});

function giveMeaFunction() {
  return function () {
    console.log("I am a function");
  };
}
```

In functionally programming we designed functions specifically so that they work in isolation.

```js
function getName(obj) {
  return obj.name;
}

const person = {
  name: "John Doe",
  age: 34,
};

const dog = {
  name: "Fido",
  breed: "Corgi",
};

const city = {
  name: "New York",
  population: 89292,
};
```

Functions are not influenced by any kinf of internal or external state

```js
var count = 0;
function getCount() {
  return count; // External state
}
```

those are call Pure Functions

```js
function add(a, b) {
  return a + b; // No state
}

function fullName(firstName, lastName) {
  return `${firstName}  ${lastName}`; // No state
}
```

```

```
