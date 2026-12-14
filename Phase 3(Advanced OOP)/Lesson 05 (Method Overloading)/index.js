// Requirements:
//একটি Calculator Class তৈরি করবে।
// 1. add() নামে একটি method থাকবে।
// 2. Rest Parameter ব্যবহার করতে হবে।
// 3. যতগুলো number পাঠানো হবে, সবগুলো যোগ করতে হবে।
// 4. subtract() নামে আরেকটি method থাকবে।
// 5. subtract() প্রথম number থেকে বাকি সব number বিয়োগ করবে।
// 6. কোনো argument না পাঠালে একটি উপযুক্ত message দেখাবে।

class Calculator {
    add(...numbers) {

        if (numbers.length === 0) {
            console.log("Please provide numbers to add.");
            return;
        }

        let total = 0;

        for(let num of numbers) {
            total += num;
        }

        console.log('Total: ', total);
    }

    subtract(first, ...rest) {

        if (first === undefined) {
            console.log("Please provide numbers to subtract.");
            return;
        }

        let total = 0;
        for(let num of rest){
            total += num;
        }
        const result = first - total;

        console.log(`Subtract result: ${result}`)
    }
}

const calc = new Calculator();
calc.add(10, 20);

calc.add(10, 20, 30, 40);
calc.add()

calc.subtract(100, 20, 10);
calc.subtract(50, 5);
calc.subtract()