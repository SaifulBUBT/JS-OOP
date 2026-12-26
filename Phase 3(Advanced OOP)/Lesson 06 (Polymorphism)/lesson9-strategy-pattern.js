class RegularDiscount {
    calculate(amount) {
        return amount * 0.05;
    }
}

class PremiumDiscount  {
    calculate(amount) {
        return amount * 0.10;
    }
}

class VIPDiscount {
    calculate(amount) {
        return amount * 0.20;
    }
}

class StudentDiscount {
    calculate(amount) {
        return amount * 0.15;
    }
}

// context class .  Strategy Pattern-এ যে Class Strategy ব্যবহার করে, তাকে সাধারণত Context বলা হয়।

class DiscountCalculator {
    constructor(discountStrategy) {
        this.setStrategy(discountStrategy);
    }

    setStrategy(discountStrategy) {
        this.discountStrategy = discountStrategy;
    }

    calculate(amount) {
        return this.discountStrategy.calculate(amount);
    }
}

// const regular = new DiscountCalculator(new RegularDiscount());
// const premium = new DiscountCalculator(new PremiumDiscount());
// const vip = new DiscountCalculator(new VIPDiscount());
// const student = new DiscountCalculator(new StudentDiscount());

// console.log(regular.calculate(1000));
// console.log(premium.calculate(1000));
// console.log(vip.calculate(1000));
// console.log(student.calculate(1000));

const calculator = new DiscountCalculator(new RegularDiscount());
console.log('Regular discount: ',calculator.calculate(2000));

// change strategy
calculator.setStrategy(new PremiumDiscount());
console.log('Premium discount: ', calculator.calculate(3000));

// change stragegy again
calculator.setStrategy(new VIPDiscount());
console.log('VIP discount: ', calculator.calculate(2500));



//************==== Challenges ===******** */
class PathaoStrategy {
    calculateShipping(weight) {

        if (!Number.isFinite(weight) || weight <= 0) {
            throw new Error("Invalid weight");
        }

        if(weight <= 1){
            return 60;
        }

        return 60 + (weight -1) * 20;
    }
}

class  RedXStrategy {

    calculateShipping(weight) {

        if (!Number.isFinite(weight) || weight <= 0) {
            throw new Error("Invalid weight");
        }

        if(weight <= 1){
            return 70;
        }

        return 70 + (weight -1) * 20;
    }
} 

class SteadfastStrategy {
    calculateShipping(weight) {
        if (!Number.isFinite(weight) || weight <= 0) {
            throw new Error("Invalid weight");
        }

        if(weight <= 1){
            return 50;
        }

        return 50 + (weight -1) * 20;
    }
}

class ShippingCalculator {
    constructor(weightStrategy) {
        this.setStrategy(weightStrategy);
    }

    setStrategy(weightStrategy) {
        if (
            !weightStrategy ||
            typeof weightStrategy.calculateShipping !== 'function'
        ) {
            throw new Error(
                "Invalid Strategy: calculateShipping() method is required"
            );
        }

        this.weightStrategy = weightStrategy;
    }

    calculate(weight) {
        return this.weightStrategy.calculateShipping(weight);
    }
}

const shippingCalculator = new ShippingCalculator(new PathaoStrategy());
console.log('***************PathaoStrategy Strategy***********');

console.log(shippingCalculator.calculate(1))
console.log(shippingCalculator.calculate(2))
console.log(shippingCalculator.calculate(3))

// change strategy
console.log('***************RedXStrategy Strategy***********');

shippingCalculator.setStrategy(new RedXStrategy());
console.log(shippingCalculator.calculate(1))
console.log(shippingCalculator.calculate(2))
console.log(shippingCalculator.calculate(3))

// change strategy again
shippingCalculator.setStrategy(new SteadfastStrategy());
console.log('***************SteadfastStrategy Strategy***********');

console.log(shippingCalculator.calculate(1))
console.log(shippingCalculator.calculate(2))
console.log(shippingCalculator.calculate(3))
console.log(shippingCalculator.calculate(4))