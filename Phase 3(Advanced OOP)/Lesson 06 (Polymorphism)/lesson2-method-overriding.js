class Payment {
    processPayment(amount) {
        // console.log('payment processing', amount);
        throw new Error('processPayment() must be implemented');
    }
}

class Bkash extends Payment {
    processPayment(amount) {
        return {
            success: true,
            provider: 'Bkash',
            amount: amount,
            transactionId: 'BK12345'
        }
    }
}

class Nagad extends Payment {
    processPayment(amount) {
        return {
            success: true,
            provider: 'Naagd',
            amount: amount,
            transactionId: 'NG12345'
        }    
    }
}

class Paypal extends Payment {
    processPayment(amount) {
        return {
            success: true,
            provider: 'Paypal',
            amount: amount,
            transactionId: 'Pay12345'
        }
    }
}

const bkash = new Bkash();
const nagad = new Nagad();
const paypal = new Paypal();


function checkout(paymentProvider, amount) {
    return paymentProvider.processPayment(amount);
}

const bkashResult = checkout(bkash, 1000);
console.log(bkashResult);

const nagadResult = checkout(nagad, 2000);
console.log(nagadResult);

const paypalResult = checkout(paypal, 50);
console.log(paypalResult)