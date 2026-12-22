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
                "Invalid Payment Service: pay() method required"
            );
        }

        this.paymentService = paymentService;
    }

    process(amount) {
        if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
            throw new Error("Invalid payment amount");
        }

        return this.paymentService.pay(amount);
    }
}

const bkash = new BkashPayment();
const nagad = new NagadPayment();
const card = new CardPayment();


const processor = new PaymentProcessor(bkash);
processor.process(5000);

processor.setPaymentMethod(nagad);
processor.process(2000);

processor.setPaymentMethod(card);
processor.process(10000)