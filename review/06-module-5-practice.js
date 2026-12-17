// Модуль 5. Спочатку прочитай 05-module-5-cheatsheet.md.
// Дані спільні для вправ. Кожна функція має працювати незалежно.
// Масив і вкладені об’єкти не змінюй.
const products = [
  { id: 1, name: 'Pen', price: 20, quantity: 3, inStock: true },
  { id: 2, name: 'Book', price: 150, quantity: 2, inStock: true },
  { id: 3, name: 'Bag', price: 500, quantity: 1, inStock: false },
  { id: 4, name: 'Pencil', price: 10, quantity: 5, inStock: true },
];

// ОБОВ’ЯЗКОВО 5.1 (5 хв). applyToNumber(number, callback): поверни
// результат виклику callback з number. Створи стрілку triple.
// applyToNumber(4, triple) → 12; applyToNumber(0, triple) → 0.

// ОБОВ’ЯЗКОВО 5.2 (9 хв). getAvailableNames(items, maxPrice): через
// filter + map поверни назви товарів inStock з price <= maxPrice.
// getAvailableNames(products, 100) → ['Pen', 'Pencil']; для [] → [].

// ОБОВ’ЯЗКОВО 5.3 (6 хв). findProduct(items, id): через find поверни
// товар за id або undefined. findProduct(products, 2) → об’єкт Book;
// findProduct(products, 99) → undefined; для [] → undefined.

// ОБОВ’ЯЗКОВО 5.4 (10 хв). getAvailableTotal(items): через filter + reduce
// порахуй суму price * quantity лише товарів inStock.
// getAvailableTotal(products) → 410; getAvailableTotal([]) → 0.

// ДОДАТКОВО 5.5 (8 хв). sortByPrice(items): новий масив за зростанням ціни.
// sortByPrice(products).map(item => item.name) → ['Pencil', 'Pen', 'Book', 'Bag'].
// Для [] → []; порядок products після виклику має залишитися незмінним.

// ДОДАТКОВО 5.6 (6 хв). hasUnavailable(items) через some та
// allAvailable(items) через every: чи є відсутні / чи всі доступні.
// Для products → true / false; для [] → false / true.

// ДОДАТКОВО 5.7 (12 хв). buildReport(items, maxPrice): поверни об’єкт
// { names, total }, враховуючи лише inStock і price <= maxPrice.
// buildReport(products, 100) → { names: ['Pen', 'Pencil'], total: 110 }.
// Для [] → { names: [], total: 0 }. total враховує quantity.
