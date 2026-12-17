# Модуль 5 — колбеки та методи масивів

[Далі: практика](06-module-5-practice.js)

```js
const double = number => number * 2;
const doubleAgain = number => { return number * 2; };
function apply(value, callback) { return callback(value); }
apply(3, double); // 6: передаємо функцію, а не double()
const numbers = [3, 1, 2];
numbers.map(double); // [6, 2, 4]
numbers.filter(n => n > 1); // [3, 2]
numbers.find(n => n > 1); // 3
numbers.reduce((sum, n) => sum + n, 0); // 6
[...numbers].sort((a, b) => a - b); // [1, 2, 3]
```

| Метод | Для чого | Результат |
|---|---|---|
| forEach | Побічна дія для кожного елемента | undefined |
| map | Перетворити кожен елемент | Новий масив тієї ж довжини |
| filter | Відібрати всі збіги | Новий масив, за відсутності збігів [] |
| find | Перший збіг | Елемент або undefined |
| findIndex | Індекс першого збігу | Індекс або -1 |
| some | Хоча б один відповідає умові | boolean; для [] false |
| every | Усі відповідають умові | boolean; для [] true |
| reduce | Зібрати один результат | Акумулятор |
| flatMap | Перетворити й розгорнути один рівень | Новий масив |
| sort | Сортувати | Змінює початковий масив |

Колбек отримує `(element, index, array)`, reduce — `(acc, element, index, array)`.
Завжди задавай початковий акумулятор reduce: без нього порожній масив спричинить помилку.
Стрілка з `{}` потребує `return`; об’єкт повертай як `x => ({ value: x })`.
`sort()` без компаратора порівнює як рядки. Для спадання чисел: `(a, b) => b - a`.
Новий масив від map/filter не означає копію вкладених об’єктів.
Ланцюжок: спочатку відбір filter, потім перетворення map.
