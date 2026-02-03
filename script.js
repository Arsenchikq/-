// 1. Простая функция
function greet(name) {
    return "Привет, " + name + "!";
}
console.log(greet("Арсен"));

// 2. Функция с несколькими аргументами
function sum(a, b) {
    return a + b;
}
console.log("Сумма 5 + 10 =", sum(5, 10));

// 3. Функция без return
function showMessage() {
    alert("Функция сработала!");
}
window.onload = function() {
};

// 4. Событие клика
document.getElementById('btn1').onclick = function() {
    alert("Кнопка нажата!");
};

// 5. Событие hover
const hoverDiv = document.getElementById('hover-text');
hoverDiv.onmouseover = () => hoverDiv.style.color = 'red';
hoverDiv.onmouseout = () => hoverDiv.style.color = 'black';

// 6. Счётчик кликов
let count = 0;
document.getElementById('counter-btn').onclick = function() {
    count++;
    document.getElementById('counter-text').innerText = count;
};

// 7. Событие input
document.getElementById('input-task7').oninput = function(e) {
    document.getElementById('output-task7').innerText = e.target.value;
};

// 8. Функция с параметрами для события
function showAlert(msg) {
    alert(msg);
}
document.getElementById('alert-param-btn').onclick = () => showAlert("Произвольное сообщение!");

// 9. Смена класса
document.getElementById('color-box').onclick = function() {
    this.classList.toggle('blue');
    this.classList.toggle('red');
};

// 10. Сумма чисел через события
document.getElementById('sum-btn').onclick = function() {
    const n1 = +document.getElementById('num1').value;
    const n2 = +document.getElementById('num2').value;
    document.getElementById('sum-result').innerText = "Результат: " + (n1 + n2);
};

// 11. Создание элементов
function createBox(color) {
    const box = document.createElement('div');
    box.className = 'box';
    box.style.backgroundColor = color;
    document.getElementById('boxes').appendChild(box);
}

// 12. Делегирование событий
document.getElementById('task-list').onclick = function(event) {
    if (event.target.tagName === 'LI') {
        alert(event.target.innerText);
    }
};

// 13. Таймер
let timerId;
let seconds = 0;
document.getElementById('start-timer').onclick = function() {
    if (!timerId) {
        timerId = setInterval(() => {
            seconds++;
            document.getElementById('timer-display').innerText = seconds;
        }, 1000);
    }
};
document.getElementById('stop-timer').onclick = function() {
    clearInterval(timerId);
    timerId = null;
};

// 14. Валидация input
document.getElementById('send-email').onclick = function() {
    const email = document.getElementById('email-input').value;
    if (email.includes('@')) {
        alert("Email принят");
    } else {
        alert("Ошибка: нет символа @");
    }
};

// 15. Мини-игра «Угадай число»
const secretNum = Math.floor(Math.random() * 10) + 1;
let attempts = 0;

document.getElementById('guess-btn').onclick = function() {
    const userNum = +document.getElementById('guess-input').value;
    const hint = document.getElementById('guess-hint');
    attempts++;
    document.getElementById('attempts-count').innerText = attempts;

    if (userNum === secretNum) {
        hint.innerText = "Угадал!";
    } else if (userNum > secretNum) {
        hint.innerText = "Меньше";
    } else {
        hint.innerText = "Больше";
    }
};