// Dependency Injection হলো এমন একটি Design Technique, যেখানে কোনো Class তার প্রয়োজনীয় Dependency নিজে তৈরি না করে বাইরে থেকে গ্রহণ করে।

// সহজভাবে:

// Dependency নিজে তৈরি না করে বাইরে থেকে গ্রহণ করাই Dependency Injection।

class BkashPayment {
    pay(amount) {
        console.log(`Bkash payment: ${amount}`)
    }
}

class NagadPayment {
    pay(amount) {
        console.log(`Nagad payment: ${amount}`)
    }
}

class CardPayment {
    pay(amount) {
        console.log(`Card payment: ${amount}`);
    }
}

//Constructor Injection ==> Constructor-এর মাধ্যমে Dependency গ্রহণ করা।
class PaymentProcessor {
    constructor(paymentService) {
        this.setPaymentService(paymentService);
    }

    setPaymentService(paymentService) {
        if (
            !paymentService ||
            typeof paymentService.pay !== "function"
        ) {
            throw new Error(
                "Invalid Payment Service: pay() method required"
            );
        }


        this.paymentService = paymentService;
    }

    process(amount) {

        if (
            typeof amount !== "number" ||
            !Number.isFinite(amount) ||
            amount <= 0
        ) {
            throw new Error("Invalid payment amount");
        }

        return this.paymentService.pay(amount);
    }

}

// const process1 = new PaymentProcessor(new BkashPayment());
// const process2 = new PaymentProcessor(new NagadPayment());
// const process3 = new PaymentProcessor(new CardPayment());

// process1.process(5000);
// process2.process(10000);
// process3.process(15000);

const processor = new PaymentProcessor(new BkashPayment());
// Bkash payment
processor.process(5000);

// Changed to Nagad
processor.setPaymentService(new NagadPayment())
processor.process(2000);

// Changed to Card
processor.setPaymentService(new CardPayment());
processor.process(3000);


/************===============**** */
class EmailService {
    send(message) {
        console.log(`Email Sent: ${message}`)
    }
}

class SMSService {
    send(message) {
        console.log(`SMS Sent: ${message}`)
    }
}
class PushService {
    send(message) {
        console.log(`Push Notification Sent: ${message}`)
    }
}

// class Invalid{
//     showMore() {
//         console.log('how')
//     }
// }

class NotificationManager {
    #notification;

    constructor(notification) {
        this.setNotificationService(notification);
    }

    setNotificationService(notification) {
        if (
            !notification ||
            typeof notification.send !== "function"
        ) {
            throw new Error(
                "Invalid Notification Service: send() method required"
            );
        }

        this.#notification = notification
    }

    sendNotification(message) {
        return this.#notification.send(message);
    }
}

const manager = new NotificationManager(new EmailService())
manager.sendNotification('hello world!')

// changed to SMS 
manager.setNotificationService(new SMSService());
manager.sendNotification('How are you?');

// changed to Push
manager.setNotificationService(new PushService());
manager.sendNotification('30% off sitewide!')

// manager.setNotificationService(new Invalid());
// manager.sendNotification('hi')