/*1: Methods vs Separate Functions
// Approach A
const product = { name: "Laptop", price: 999 };

function getDisplayPrice(product) {

return "$" + product.price.toFixed(2);

}

getDisplayPrice(product);

// Approach B

const product = {

name: "Laptop",

price: 999,

getDisplayPrice: function() {

return "$" + this.price.toFixed(2);

}

};

product.getDisplayPrice();

Part A

In Approach B, the this keyword refers to the object that owns the method, which is the
product object itself. When product.getDisplayPrice() is called, JavaScript
automatically binds this to product, allowing direct access to this.price. This works
without passing product as a parameter because methods are executed in the 
context of the object they belong to.

Part B

Approach B is better organized because the behavior (getDisplayPrice) is grouped
together with the data (name and price) it operates on. This means the object “knows
how to work with its own data,” which improves readability and maintainability. When data
and related behavior live together, the code becomes easier to understand, reuse, and
modify without affecting unrelated parts of the program.

2: The this Keyword and Arrow Functions
javascript

const user = {

name: "Alice",

greet: () => {

return "Hello, " + this.name;

}

};

console.log(user.greet()); 

Part A
This code returns "Hello, undefined" because arrow functions do not have their own
this binding. Instead, they inherit this from the surrounding lexical scope, which in this
case is not the user object. As a result, this.name does not refer to user.name, 
leading to undefined.

Part B

The fix is to replace the arrow function with a regular function, which has its own this
binding that refers to the object calling the method. The rule to follow is: use regular
functions for object methods that rely on this, and use arrow functions when you
want this to come from the surrounding scope. 
This ensures predictable behavior when accessing object properties.

3: Reference vs Value
javascript

const settings = { theme: "dark", fontSize: 14 };

const backup = settings;

settings.theme = "light";

console.log(backup.theme);
Part A

backup.theme shows "light" because both settings and backup reference the same
object in memory. When the object’s theme property is changed through settings, 
the change affects the single shared object, so backup reflects the same updated value.

Part B

The developer misunderstood that assigning an object creates a copy. In reality, it only
copies the reference, not the object itself. To create a true independent copy, they should
use techniques such as the spread operator ({ ...settings }) or Object.assign(),
 which create a new object with copied properties.

Part C

The spread operator only creates a shallow copy, meaning it copies top-level properties only. 
If the object contains nested objects or arrays, those nested values are still 
shared by reference. In such cases, modifying a nested property can still affect the original object.

4: Factory Functions
javascript

function createCounter(startValue) {

return {

count: startValue,

increment: function() { this.count++; },

reset: function() { this.count = startValue; }

};

}

const counterA = createCounter(0);

const counterB = createCounter(10);

counterA.increment();

counterA.increment();

counterB.increment();

console.log(counterA.count); 

console.log(counterB.count); 

Part A

counterA and counterB have independent count values because each call to the factory
function creates a new object with its own separate state. Even though the same function
is used, each invocation produces a fresh object in memory, 
so changes to one counter do not affect the other.

Part B

The reset method remembers startValue because of closures. The method has access 
to the variables that existed in the scope where it was created, even after the factory
function has finished executing. This allows reset to 
reference the original startValue later.


5: Reference Behavior with Methods
javascript

function createAccount(owner, balance) {

return {

owner: owner,

balance: balance,

deposit: function(amount) {

this.balance += amount;

},

withdraw: function(amount) {

if (amount <= this.balance) {

this.balance -= amount;

}

}

};

}

const accountA = createAccount("Alice", 500);

const accountB = accountA;

const accountC = { ...accountA };

accountA.deposit(100);

accountB.withdraw(200);

accountC.deposit(50);

Part A

After the operations:

accountA.deposit(100) increases the balance from 500 to 600.

accountB.withdraw(200) reduces the same balance from 600 to 400 because accountB references the same object as accountA.

accountC.deposit(50) operates on a separate copied object, increasing its balance from 600 to 650.

Final balances:

accountA.balance = 400

accountB.balance = 400

accountC.balance = 650

Part B

accountA and accountB have the same balance because they both reference the same
object in memory, so any change through one variable affects the other. accountC has a
different balance because it was created as a new object using the spread operator, so it
does not share the same reference.

Part C

Although { ...accountA } copies the object’s properties, it only copies values, not the
object’s internal behavior bindings. Methods are functions stored as values, and when
copied this way, they lose their original object context. As a result, accountC does not
have properly working methods because the spread operator
does not preserve the original object’s structure and execution context.
*/
