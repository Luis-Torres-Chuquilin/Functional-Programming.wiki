/** @format */

class Car {
  constructor(name) {
    this._name = name;
    this._lastName = name + "doc";
  }
}

carton = new Car("perro");

console.log(carton._name);
