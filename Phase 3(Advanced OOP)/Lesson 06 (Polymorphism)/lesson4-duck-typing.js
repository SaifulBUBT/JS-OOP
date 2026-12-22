// Duck Typing in JavaScript — Inheritance ছাড়াই Polymorphism।

class EmailNotification {
    send(message) {
        return {
            success: true,
            channel: 'email',
            message: message,
            status: 'sent'
        };
    }
}

class SMSNotification {
    send(message) {
        return {
            success: true,
            channel: 'SMS',
            message: message,
            status: 'sent'
        };
    }
}

class PushNotification {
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
    if(typeof notification.send !== 'function') {
        throw new Error('Invalid notification provider');
    }

    return notification.send(message);
}

const email = notifyUser(new EmailNotification(), "Hello User!");
const sms = notifyUser(new SMSNotification(), 'Hello User!');
const push = notifyUser(new PushNotification(), "hello User!")

console.log(email);
console.log(sms);
console.log(push);


/************** */

const email2 = {
    send(message) {
        console.log(`Email: ${message}`);
    }
};

const sms2 = {
    send(message) {
        console.log(`SMS: ${message}`);
    }
};

const push2 = {
    send(message) {
        console.log(`Push: ${message}`);
    }
};

function notify(notification, message) {
    return notification.send(message);
}

notify(email2, 'Hello');
notify(sms2, 'Hello');
notify(push2, 'Hello');



/**************** */
class LocalStorage {
    save(file) {
        console.log('File saved to Local Storage: ', file);
    }
}

class CloudStorage {
    save(file) {
        console.log('File saved to Cloud Storage: ', file);
    }
}

function saveFile(storage, file) {
    if(typeof storage.save !== 'function') {
        throw new Error('Storage Error: Invalid Storage: save() method is required')
    }

    storage.save(file)
}


// const invalidStorage = {
//     name: 'Invalid Storage',
//     type: 'unknown'
// };

const local = new LocalStorage();
const cloud = new CloudStorage();



saveFile(local, 'document.pdf');
saveFile(cloud, 'document.doc');
// saveFile(invalidStorage, 'invalid.jpg')