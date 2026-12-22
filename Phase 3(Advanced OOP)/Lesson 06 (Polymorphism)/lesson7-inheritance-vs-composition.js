class Engine {
    start() {
        console.log('Engine Started');
    }
}

class Car {
    constructor(engine) {
        this.engine = engine;
    }

    setEngine(newEngine) {
        this.engine = newEngine;
    }

    startVehicle() {
        this.engine.start()
        console.log('Car is ready');
    }
}

class Bike {
    constructor(engine) {
        this.engine = engine;
    }

    setEngine(newEngine) {
        this.engine = newEngine;
    }

    startVehicle() {
        this.engine.start();
        console.log('Bike is ready');
    }
}


class ElectricEngine {
    start() {
        console.log('Electric Engine Started');
    }
}


const engine = new Engine();

const car = new Car(engine);
const bike = new Bike(engine);

// Start both vehicles
car.startVehicle();
bike.startVehicle();

// Change Car engine
car.setEngine(new ElectricEngine());

// Change Bike engine
bike.setEngine(new ElectricEngine());

// Start again
car.startVehicle();
bike.startVehicle();