// - Runtime Polymorphism: Object অনুযায়ী ভিন্ন Method Implementation Execute হচ্ছে।
// - Dynamic Method Dispatch: Runtime-এ JavaScript সঠিক Method খুঁজে বের করে Execute করছে।

class Animal {
    makesound() {
        throw new Error('Every animal must implement makesound()'); 
    }
}

class Dog extends Animal {
    makesound() {
        console.log('Dog says: Woof!')
    }
}

class Cat extends Animal {
    makesound() {
        console.log('Cat says: Meow!')
    }
}

class Cow extends Animal {
    makesound() {
        console.log('Cow says: Moo!')
    }
}

function animalSound(animal) {
    animal.makesound()
}


const dog = new Dog();
const cat = new Cat();
const cow = new Cow();

animalSound(dog);
animalSound(cat);
animalSound(cow);