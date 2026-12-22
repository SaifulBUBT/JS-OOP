// Composition হলো এমন একটি OOP Design Technique, যেখানে একটি Class অন্য Object-এর
//  Functionality ব্যবহার করে নিজের কাজ সম্পন্ন করে।

class EmailService {
    send(message) {
        console.log(`Email sent: ${message}`);
    }
}

class SMSService {
    send(message) {
        console.log(`SMS sent: ${message}`);
    }
}

class PushService {
    send(message) {
        console.log(`Push notification sent: ${message}`);
    }
}


class NotificationManager {
    constructor(notificationService) {
        this.setService(notificationService);
    }

    setService(service) {
        if (
            !service ||
            typeof service.send !== "function"
        ) {
            throw new Error(
                "Invalid Notification Service: send() method required"
            );
        }

        this.notificationService = service;
    }

    notify(message) {
        this.notificationService.send(message)
    }
}

const emailService = new EmailService();
const smsService = new SMSService();
const pushService = new PushService();

const emailManager = new NotificationManager(emailService);
const smsManager = new NotificationManager(smsService);
const pushManager = new NotificationManager(pushService);

emailManager.notify('Hello World!')
smsManager.notify("Hello User!");
pushManager.notify("Hello User!");


//
const manager = new NotificationManager(new EmailService());
manager.notify('Welcome!');

// Change service
manager.setService( new SMSService());

manager.notify('Your OTP is 1234')


/****************** */
class BkashPayment {
    pay(amount) {
        console.log('Bkash payment: ', amount);
    }
}

class NagadPayment {
    pay(amount) {
        console.log('Nagad payment: ', amount);
    }
}

class CardPayment {
    pay(amount) {
        console.log('Card payment: ', amount);
    }
}

class PaymentProcessor {
    constructor(paymentService) {
        this.setPaymentMethod(paymentService)
    }

    setPaymentMethod(paymentService) {
        if (
            !paymentService ||
            typeof paymentService.pay !== "function"
        ) {
            throw new Error(
                "Invalid Notification Service: send() method required"
            );
        }

        this.paymentService = paymentService;
    }

    process(amount) {
        this.paymentService.pay(amount)
    }
}

const bkash = new BkashPayment();
const nagad = new NagadPayment();
const card = new CardPayment();

const bkashPayment = new PaymentProcessor(bkash);
const nagadPayment = new PaymentProcessor(nagad);
const cardPayment = new PaymentProcessor(card);

bkashPayment.process(1000);
nagadPayment.process(2000);
cardPayment.process(3000);

//
const cardP = new PaymentProcessor(new CardPayment());
cardP.process(5000)

// Change service
cardP.setPaymentMethod(new NagadPayment())
cardP.process(6000)