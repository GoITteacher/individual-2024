# Модуль 4 — об’єкти

[Далі: практика](04-module-4-practice.js)

```js
const item = { name: 'Pen', price: 20, quantity: 3 };
item.price; // 20
const key = 'quantity';
item[key]; // 3; item.key шукає буквальну властивість key
item.quantity += 1;
item.color = 'blue';
delete item.color;
Object.keys(item); // масив ключів
Object.values(item); // масив значень
Object.entries(item); // масив пар [ключ, значення]
for (const key of Object.keys(item)) console.log(key, item[key]);
const updated = { ...item, price: 25 }; // останнє значення перемагає
const { name, discount = 0 } = item;
const counter = {
  value: 0,
  increment() { this.value += 1; return this.value; },
};
counter.increment(); // 1
```

Відсутня властивість повертає `undefined`. Для перевірки власного ключа:
`Object.hasOwn(item, 'price')`; перевірка `if (item.price)` не відрізнить 0 від відсутності.
Об’єкти порівнюються за посиланням: `{}` і `{}` — різні об’єкти.
Spread створює поверхневу копію: вкладені об’єкти потрібно копіювати окремо.
Метод викликай через об’єкт, щоб `this` посилався на нього.
Стрілка не має власного `this`, тому для такого методу використовуй звичайний метод.
Масив об’єктів перебирається `for...of`, поля доступні як `product.price`.
