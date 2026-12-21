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


//********Runtime Polymorphism******** */
class Notification {
    send(message) {
        throw new Error('Every method should have send() method');
    }
}

class EmailNotification extends Notification {
    send(message) {
        return {
            success: true,
            channel: 'email',
            message: message,
            status: 'sent'
        };
    }
}

class SMSNotification extends Notification {
    send(message) {
        return {
            success: true,
            channel: 'SMS',
            message: message,
            status: 'sent'
        };
    }
}

class PushNotification extends Notification {
    send(message) {
        return {
            success: true,
            channel: 'Push',
            message: message,
            status: 'sent'
        };
    }
}

function notifyUser(notification, message) {
    return notification.send(message);
}

const email = notifyUser(new EmailNotification(), "Hello User!");
const sms = notifyUser(new SMSNotification(), 'Hello User!');
const push = notifyUser(new PushNotification(), "hello User!")

console.log(email);
console.log(sms);
console.log(push);