# Модуль 3 — масиви та функції

[Далі: практика](02-module-3-practice.js)

```js
const colors = ['red', 'blue'];
colors[0]; // 'red', індекси від нуля
colors.length; // 2
colors.includes('blue'); // true
colors.indexOf('green'); // -1
const copy = colors.slice(); // новий масив
colors.push('green'); // змінює масив, повертає довжину
colors.pop(); // змінює масив, повертає останній елемент
const words = 'one two'.split(' ');
words.join('-'); // 'one-two'
for (const color of colors) console.log(color);

function countLong(words, minLength = 4) {
  let count = 0;
  for (const word of words) {
    if (word.length >= minLength) count += 1;
  }
  return count;
}
function collect(...items) { return items; } // rest збирає аргументи
```

Параметри — імена в оголошенні, аргументи — значення при виклику.
`return` завершує функцію; без нього результат `undefined`.
`console.log` лише друкує результат. Локальна змінна доступна у своєму блоці.
`const` забороняє переприсвоєння, але дозволяє змінювати вміст масиву.
`const b = a` не копіює масив: обидві змінні посилаються на один масив.
`slice` копіює поверхнево; вкладені об’єкти залишаються спільними.

Перед циклом визнач початковий результат, усередині онови його,
після циклу поверни. Не став `return` всередині циклу без потреби зупинитися.
