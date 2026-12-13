class Vehicle {
    static vehicleType = "Land Vehicle";

    static showVehicleType() {
        console.log(`Vehicle Type: ${this.vehicleType}`);
    }
}

class Car extends Vehicle {
    static brand = "Toyota";

    static showCarInfo() {
        super.showVehicleType();
    }
}

Car.showCarInfo(); // Output: Vehicle Type: Land Vehicle
console.log(Car.brand); // Output: Toyota
console.log(Car.vehicleType); // Output: Land Vehicle

const car1 = new Car();

console.log(car1.vehicleType)