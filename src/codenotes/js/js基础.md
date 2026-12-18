---
category:
  - 前端
tag:
  - javascript

sticky: false
star: false
# 是否将该文章添加至文章列表中
article: true
# 是否将该文章添加至时间线中
timeline: true
---

# JavaScript 基础

JavaScript（简称 JS）是运行在浏览器里的脚本语言，借助 Node.js 也能跑在服务端。

## 一、变量与数据类型

```js
let count = 10        // 可重新赋值
const name = 'Vue'    // 常量，不能重新赋值
var old = 1           // 老写法，有变量提升，现代代码基本不用
```

七种基本类型：`string`、`number`、`boolean`、`null`、`undefined`、`symbol`、`bigint`，加上引用类型 `object`（数组、函数、对象都属于它）。

```js
typeof 123        // 'number'
typeof 'abc'      // 'string'
typeof null       // 'object'，历史遗留问题
typeof undefined  // 'undefined'
Array.isArray([]) // true
```

`const` 不能重新赋值，但对象内容可以修改：

```js
const obj = { a: 1 }
obj.a = 2      // 可以
obj = {}       // TypeError
```

## 二、运算符与类型转换

`===` 比较类型和值，`==` 会做隐式类型转换。

```js
1 == '1'             // true
1 === '1'            // false
null == undefined    // true
null === undefined   // false
```

逻辑运算支持短路求值：

```js
const name = input || '默认'   // input 为假值时取默认值
obj && obj.property            // obj 为空时返回 undefined，不报错
```

类型转换：

```js
Number('123')       // 123
String(123)         // '123'
Boolean(0)          // false
parseInt('12px')    // 12
```

假值：`false`、`0`、`''`、`null`、`undefined`、`NaN`。其余都是真值。

## 三、流程控制

```js
if (score >= 90) {
  // ...
} else if (score >= 60) {
  // ...
} else {
  // ...
}

switch (type) {
  case 'a':
    // ...
    break
  default:
    // ...
}

for (let i = 0; i < 10; i++) { /* ... */ }
for (const item of arr) { /* ... */ }     // 遍历值
for (const key in obj) { /* ... */ }      // 遍历可枚举属性
while (condition) { /* ... */ }
do { /* ... */ } while (condition)
```

`break` 跳出循环，`continue` 跳过本次循环。`for...of` 遍历可迭代对象的值，`for...in` 遍历对象的键。

## 四、函数

```js
// 函数声明
function add(a, b) {
  return a + b
}

// 函数表达式
const add2 = function (a, b) { return a + b }

// 箭头函数
const add3 = (a, b) => a + b

// 默认参数与解构
const greet = ({ name = '访客' } = {}) => `你好，${name}`

// 剩余参数
const sum = (...nums) => nums.reduce((a, b) => a + b, 0)
```

箭头函数没有自己的 `this`，会捕获外层作用域的 `this`。`this` 的指向规则与 `call` / `apply` / `bind` 见「JS 进阶」。

## 五、数组

| 方法 | 是否改变原数组 | 作用 |
| ---- | -------------- | ---- |
| `push` / `pop` | 是 | 尾部增删 |
| `shift` / `unshift` | 是 | 头部增删 |
| `splice` | 是 | 删除/插入元素 |
| `sort` / `reverse` | 是 | 排序 / 反转 |
| `slice` | 否 | 截取，返回新数组 |
| `map` | 否 | 映射，返回新数组 |
| `filter` | 否 | 过滤 |
| `reduce` | 否 | 归并成一个值 |
| `forEach` | 否 | 遍历 |
| `some` / `every` | 否 | 任一 / 全部满足 |
| `find` / `findIndex` | 否 | 找元素 / 下标 |
| `includes` / `indexOf` | 否 | 是否包含 / 首次下标 |
| `join` | 否 | 拼成字符串 |
| `flat` | 否 | 扁平化 |

```js
const nums = [1, 2, 3, 4]
nums.map(n => n * 2)                  // [2, 4, 6, 8]
nums.filter(n => n % 2 === 0)         // [2, 4]
nums.reduce((sum, n) => sum + n, 0)   // 10
nums.some(n => n > 3)                 // true
nums.find(n => n > 2)                 // 3
[1, [2, 3]].flat()                    // [1, 2, 3]
```

## 六、对象

```js
const user = {
  name: 'Tom',
  age: 18,
  sayHi() { console.log(this.name) }
}

user.name            // 点访问
user['name']         // 括号访问，key 是变量时用这种
user.city = 'Beijing'
delete user.age

'name' in user       // true
Object.keys(user)    // ['name', 'sayHi', 'city']
Object.values(user)  // ['Tom', fn, 'Beijing']
Object.entries(user) // [['name', 'Tom'], ...]
```

对象合并与拷贝：

```js
const merged = Object.assign({}, user)   // 浅拷贝
const copy = { ...user }                 // 展开运算符，浅拷贝
```

## 七、Map 与 Set

`Set` 是不重复的集合，`Map` 是键值对的集合，键可以是任意类型。

```js
const set = new Set([1, 2, 2, 3])   // {1, 2, 3}
set.add(4)
set.has(2)      // true
set.delete(1)
set.size        // 3

const map = new Map()
map.set('name', 'Tom')
map.get('name') // 'Tom'
map.has('name') // true
map.size
```

与对象的区别：`Map` 的键可以是函数、对象等任意类型，且保持插入顺序；`Object` 的键只能是字符串或 Symbol。

## 八、ES6+ 常用特性

- **解构赋值**：`const { a, b } = obj`、`const [x, y] = arr`
- **展开运算符**：`{ ...obj }`、`[...arr]`，用于浅拷贝和合并
- **模板字符串**：反引号 + `${变量}`
- **可选链**：`user?.profile?.name`，避免层层判空
- **空值合并**：`a ?? b`，仅当 `a` 是 `null`/`undefined` 时取 `b`

```js
const user = { profile: { name: 'Tom' } }
user?.profile?.name   // 'Tom'
user?.address?.city   // undefined，不会报错
```

## 九、JSON

```js
const obj = { name: 'Tom', age: 18 }
const str = JSON.stringify(obj)      // '{"name":"Tom","age":18}'
JSON.parse(str)                      // 还原对象
JSON.stringify(obj, null, 2)         // 带缩进，便于阅读
```

JSON 不支持函数、`undefined`、`Symbol`；`Date` 会被转成字符串。

## 十、模块化

一个 `.js` 文件就是一个模块，有自己的作用域，通过 `import` / `export` 交换内容。

```js
// math.js
export const add = (a, b) => a + b
export default function multiply(a, b) { return a * b }

// main.js
import multiply, { add } from './math.js'
```

`export default` 每个模块只能有一个，`import` 时名字可自定义；具名导出用花括号，名字必须对应。
