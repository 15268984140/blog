---
category:
  - 前端
tag:
  - javascript

sticky: false
star: false
article: true
timeline: true
---

# JavaScript 进阶

## 一、this 指向

普通函数的 `this` 由调用方式决定，箭头函数没有自己的 `this`，捕获定义时所在作用域的 `this`。

- 普通调用：严格模式下是 `undefined`，非严格模式下是全局对象
- 方法调用 `obj.fn()`：`this` 是 `obj`
- `new` 调用：`this` 是新创建的对象
- 箭头函数：`this` 是外层作用域的 `this`，不受调用方式影响

```js
const obj = {
  name: 'Tom',
  normal() { console.log(this.name) },
  arrow: () => console.log(this)
}

const fn = obj.normal
fn()              // undefined，丢失了 obj
obj.normal()      // 'Tom'
```

## 二、call / apply / bind

三者都用于改变函数的 `this`。

```js
fn.call(thisArg, a, b)    // 立即调用，参数逐个传
fn.apply(thisArg, [a, b]) // 立即调用，参数用数组传
const bound = fn.bind(thisArg, a)  // 返回新函数，不立即执行
```

`bind` 返回的函数 `this` 被永久绑定，再用 `call` / `apply` 也无法改变。

## 三、作用域与闭包

闭包：函数能记住并访问它定义时所在的作用域，即使那个作用域已经执行完了。

```js
function counter() {
  let n = 0
  return () => ++n
}

const c = counter()
c() // 1
c() // 2
```

变量 `n` 本来应该随 `counter()` 执行结束而销毁，但因为返回的函数还引用着它，所以被保留了下来。闭包常见于防抖节流、函数柯里化、模块私有变量。

作用域链：内部作用域访问变量时，先找自身，找不到就逐级向外查找，直到全局作用域。

## 四、原型与原型链

每个对象都有一个原型（`__proto__`），原型对象也有自己的原型，串成原型链。访问属性时沿原型链向上查找，到 `null` 结束。

```js
function Person(name) {
  this.name = name
}
Person.prototype.sayHi = function () {
  console.log(this.name)
}

const p = new Person('Tom')
p.sayHi()

p.__proto__ === Person.prototype           // true
Person.prototype.constructor === Person    // true
```

`new` 的过程：创建新对象 → `this` 指向它 → 执行构造函数 → 返回该对象。

`class` 是原型的语法糖：

```js
class Person {
  constructor(name) {
    this.name = name
  }
  sayHi() {
    console.log(this.name)
  }
}

class Student extends Person {
  constructor(name, school) {
    super(name)
    this.school = school
  }
}
```

`super()` 调用父类构造函数。

## 五、异步编程

JS 是单线程的，异步靠**事件循环（Event Loop）**实现。演进路线是：回调函数 → Promise → async/await。

```js
// Promise
fetch('/api/user')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err))

// async/await —— 用同步的写法写异步
async function getUser() {
  try {
    const res = await fetch('/api/user')
    const data = await res.json()
    return data
  } catch (err) {
    console.error(err)
  }
}
```

Promise 三种状态：`pending`、`fulfilled`、`rejected`，一旦改变不可逆。

```js
Promise.all([p1, p2]).then(([r1, r2]) => { /* 全部成功 */ })
Promise.race([p1, p2]).then(r => { /* 第一个完成 */ })
```

`async` 函数返回的一定是 Promise，`await` 会暂停函数执行直到 Promise 兑现。执行顺序上还要注意宏任务/微任务：

```js
console.log('1')
setTimeout(() => console.log('4'), 0)       // 宏任务，最后执行
Promise.resolve().then(() => console.log('3')) // 微任务
console.log('2')
// 输出：1 2 3 4
```

事件循环的执行顺序：同步代码 → 微任务队列清空 → 一个宏任务 → 再清空微任务，如此循环。
