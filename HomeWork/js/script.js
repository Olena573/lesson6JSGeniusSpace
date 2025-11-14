/*
Створити телефонну книгу
1. створити початковий клас Abonent, де зберігатимуться ім*я і номер
2. створити set який прийматиме телефон і номер
3. створити get який виводитиме данні про абонента
4. створити три різних юзери
5. вивести данні

*/

class Abonent {
   constructor(options) {
        this._name = options.name;
        this._number = options.number;
        this._phoneNumber = options.phoneNumber;
    }

      // SETTERS
    set number(newNumber) {
        this._number = newNumber;
    }

    set phoneNumber(newPhoneNumber) {
        this._phoneNumber = newPhoneNumber;
    }

    set name(newName) {
        this._name = newName;
    }

    get abonentData() {
        return `Abonent's name is ${this._name}, 
        abonent's number is ${this._number},
        abonent's phone number is ${this._phoneNumber}`;
    }

}

let teddyBear = new Abonent({
    name: "Fluffy Bear",
    number: 1,
    phoneNumber: "+380954351212",

}
)

let littleFox = new Abonent({
    name: "Red Fox",
    number: 2,
    phoneNumber: "+380663452178",

}
)

let smallDoll = new Abonent({
    name: "Small Pink Doll",
    number: 3,
    phoneNumber: "+380679247878",

}
)

console.log(teddyBear.abonentData);
console.log(littleFox.abonentData);
console.log(smallDoll.abonentData);