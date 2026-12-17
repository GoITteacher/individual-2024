// Модуль 4. Спочатку прочитай 03-module-4-cheatsheet.md.
// Використовуй об’єкти та цикли, без методів модуля 5.

// ОБОВ’ЯЗКОВО 4.1 (7 хв). describeProduct(product): поверни рядок
// 'Pen: 3 x 20 = 60' для { name: 'Pen', price: 20, quantity: 3 }.
// Для quantity: 0 → 'Pen: 0 x 20 = 0'. Вхід не змінюй.

// ОБОВ’ЯЗКОВО 4.2 (8 хв). updateProduct(product, changes): поверни новий
// об’єкт, де changes перекриває поля product. Оригінал не змінюй.
// updateProduct({ name: 'Pen', price: 20 }, { price: 25 })
// → { name: 'Pen', price: 25 }; changes = {} → копія product.
// Перевір: result !== product, початкова ціна залишилася 20.

// ОБОВ’ЯЗКОВО 4.3 (10 хв). getCartTotal(products): сума price * quantity.
// getCartTotal([{ price: 20, quantity: 3 }, { price: 50, quantity: 2 }]) → 160.
// getCartTotal([]) → 0. Масив і об’єкти не змінюй.

// ДОДАТКОВО 4.4 (10 хв). Створи account з balance: 100 та методами
// deposit(amount), withdraw(amount). Дозволені лише додатні числа.
// Успіх: зміни balance і поверни новий баланс. Відмова: поверни null,
// баланс не змінюй. Знімати понад баланс не можна.
// account.deposit(50) → 150; account.withdraw(40) → 110;
// account.withdraw(200) → null; account.deposit(0) → null; balance → 110.

// ДОДАТКОВО 4.5 (8 хв). sumValues(record): сума значень об’єкта,
// усі значення є числами. Використай Object.values та цикл.
// sumValues({ apples: 2, pears: 3 }) → 5; sumValues({}) → 0.
