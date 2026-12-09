// Лабораторна робота №9: ініціалізація змінних та JavaScript у консолі
// Результати виконання записано в коментарях після кожного виразу.
// Кожне завдання винесено у функцію, щоб помилка в одному завданні
// не зупиняла виконання інших.

// ============================================================
// Завдання 1. Hoisting: var, let, const
// ============================================================
function task1() {
  console.log("--- Завдання 1 ---");
  console.log(a); // undefined: var піднімається і ініціалізується значенням undefined
  var a = 10;

  try {
    console.log(b); // ReferenceError: Cannot access 'b' before initialization (let у "мертвій зоні")
  } catch (e) {
    console.log(e.name + ": " + e.message);
  }
  let b = 20;

  try {
    console.log(c); // ReferenceError: Cannot access 'c' before initialization (const у "мертвій зоні")
  } catch (e) {
    console.log(e.name + ": " + e.message);
  }
  const c = 30;
}

// ============================================================
// Завдання 2. Область видимості після if-блоку
// ============================================================
function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }
  console.log(x); // 5: var має функціональну область видимості
  try {
    console.log(y); // ReferenceError: y is not defined (let – блокова область)
  } catch (e) {
    console.log("y: " + e.name + ": " + e.message);
  }
  try {
    console.log(z); // ReferenceError: z is not defined (const – блокова область)
  } catch (e) {
    console.log("z: " + e.name + ": " + e.message);
  }
}

function task2() {
  console.log("--- Завдання 2 ---");
  testScope();
}

// ============================================================
// Завдання 3. Приведення типів
// ============================================================
function task3() {
  console.log("--- Завдання 3 ---");
  console.log(5 + "5");        // "55": число перетворюється в рядок
  console.log("5" - 2);        // 3: рядок перетворюється в число
  console.log(true + false);   // 1: true = 1, false = 0
  console.log(null + 1);       // 1: null перетворюється в 0
  console.log(undefined + 1);  // NaN: undefined перетворюється в NaN
  console.log(0 == false);     // true: нестроге порівняння з приведенням типів
  console.log(0 === false);    // false: строге порівняння, різні типи
}

// ============================================================
// Завдання 4. Об'єкти та const
// ============================================================
function task4() {
  console.log("--- Завдання 4 (без заморожування) ---");
  const person = {
    name: "John",
    age: 30
  };

  person.age = 31;              // властивість змінюється: const забороняє лише переприсвоєння
  person.city = "New York";     // нова властивість додається
  console.log(person);          // { name: 'John', age: 31, city: 'New York' }

  try {
    person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable.
  } catch (e) {
    console.log(e.name + ": " + e.message);
  }
}

function task4Frozen() {
  console.log("--- Завдання 4 (з Object.freeze) ---");
  const person = {
    name: "John",
    age: 30
  };
  Object.freeze(person);        // заборона змін властивостей

  person.age = 31;              // ігнорується без помилки (скрипт не у strict mode)
  person.city = "New York";     // ігнорується
  console.log(person);          // { name: 'John', age: 30 }

  try {
    person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable.
  } catch (e) {
    console.log(e.name + ": " + e.message);
  }
}

// ============================================================
// Завдання 5. Функція checkType(value)
// ============================================================
function checkType(value) {
  // typeof повертає тип значення у вигляді рядка.
  // Особливість JavaScript: typeof null повертає "object".
  return typeof value;
}

function task5() {
  console.log("--- Завдання 5 ---");
  console.log(checkType(10));        // "number"
  console.log(checkType("Hello"));   // "string"
  console.log(checkType(null));      // "object"
  console.log(checkType(undefined)); // "undefined"
  console.log(checkType({}));        // "object"
  console.log(checkType(function () {})); // "function"
}

// Запуск усіх завдань
task1();
task2();
task3();
task4();
task4Frozen();
task5();
