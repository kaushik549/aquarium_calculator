// Calculator ki screen ko select karne ke liye
const display = document.getElementById('display');

// Buttons dabane par screen par number ya sign jodne ke liye
function appendValue(value) {
    display.value += value;
}

// 'C' button dabane par screen poori saaf (clear) karne ke liye
function clearDisplay() {
    display.value = '';
}

// '=' button dabane par calculation karke result dikhane ke liye
function calculate() {
    try {
        // eval() function automatic plus, minus, multiply, divide solve kar deta hai
        display.value = eval(display.value);
    } catch (error) {
        // Agar koi galat calculation likhe (jaise '5++2'), toh Error dikhayega
        display.value = 'Error';
    }
}
