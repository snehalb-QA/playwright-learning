let name = "sadanand";

function greet() {
    console.log("Hello " + name);
}

greet();


let car = {
    color: "Red",
    brand: "BMW",

    start: function() {
        console.log("Car Started");
    }
};

console.log(car.color);
car.start();

class Student {
    name;

    study() {
        console.log("Studying");
    }
};
