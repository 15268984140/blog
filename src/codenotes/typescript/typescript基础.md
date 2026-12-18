---
category:
  - 前端
tag:
  - typescript

sticky: false
star: false
article: true
timeline: true
---

# TypeScript 基础

TypeScript（TS）是 JavaScript 的超集，在 JS 基础上加了静态类型系统，编译后生成纯 JS。类型只在编译期生效，运行时不存在。

## 一、环境

```bash
npm install -g typescript
tsc --init          # 生成 tsconfig.json
tsc hello.ts        # 编译成 hello.js
tsc --noEmit        # 只做类型检查，不输出文件
```

`tsconfig.json` 常用配置：

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "strict": true,
    "outDir": "./dist",
    "esModuleInterop": true
  }
}
```

`strict: true` 开启严格模式，包含 `noImplicitAny`、`strictNullChecks` 等检查。

## 二、基础类型

```ts
let name: string = 'Tom'
let age: number = 18
let isOk: boolean = true
let nothing: null = null
let undef: undefined = undefined
let sym: symbol = Symbol('key')
let big: bigint = 100n

let list: number[] = [1, 2, 3]
let list2: Array<number> = [1, 2, 3]
let tuple: [string, number] = ['Tom', 18]

let anything: any = '任意值'
let unknownVal: unknown = '未知类型'
```

`any` 关闭类型检查，`unknown` 使用前必须先收窄类型，更安全。

```ts
let value: unknown = 'hello'
if (typeof value === 'string') {
  value.toUpperCase()   // 收窄后才可用
}
```

函数类型：

```ts
function add(a: number, b: number): number {
  return a + b
}

const add2 = (a: number, b: number): number => a + b

// 可选参数与默认参数
function greet(name: string, prefix?: string): string {
  return `${prefix ?? ''}${name}`
}
```

## 三、类型推断

声明变量时赋了初值，TS 会自动推断类型，不必逐个标注。

```ts
let n = 10          // 推断为 number
let s = 'hello'     // 推断为 string
const arr = [1, 2]  // 推断为 number[]

n = 'abc'           // 报错
```

## 四、接口与类型别名

`interface` 描述对象的结构，`type` 定义类型别名，两者多数场景可互换。

```ts
interface User {
  name: string
  age?: number        // 可选属性
  readonly id: number // 只读属性
}

type Point = {
  x: number
  y: number
}

type ID = string | number
```

接口可以重复声明合并，类型别名不行。接口描述对象结构更清晰，联合、交叉、映射类型只能用 `type`。

## 五、联合与交叉类型

```ts
// 联合：满足其中一个
let id: string | number = 'abc'
id = 123

// 交叉：同时满足
type A = { a: string }
type B = { b: number }
type AB = A & B

const ab: AB = { a: 'x', b: 1 }
```

字面量类型可以把取值限定到具体值：

```ts
type Direction = 'up' | 'down' | 'left' | 'right'
let dir: Direction = 'up'
dir = 'forward'   // 报错
```

## 六、类型断言

断言是告诉 TS "这个值我知道是什么类型"，不改变运行时行为。

```ts
const el = document.querySelector('.box') as HTMLElement
el.style.color = 'red'

const value = 'hello' as const   // 常量断言，推断为字面量类型 'hello'
```

非空断言 `!` 告诉 TS 某个值一定不为 `null` / `undefined`：

```ts
const el = document.querySelector('#app')!
```

## 七、类型守卫

在分支中缩小类型范围。

```ts
function print(value: string | number) {
  if (typeof value === 'string') {
    console.log(value.toUpperCase())
  } else {
    console.log(value.toFixed(2))
  }
}

// in 操作符
function handle(obj: Dog | Cat) {
  if ('bark' in obj) obj.bark()
}

// 自定义类型守卫
function isString(value: unknown): value is string {
  return typeof value === 'string'
}
```

## 八、泛型

泛型把类型作为参数传入，让函数或类型在调用时确定具体类型。

```ts
function identity<T>(value: T): T {
  return value
}

identity<number>(123)   // number
identity('hello')       // 自动推断为 string

function first<T>(arr: T[]): T | undefined {
  return arr[0]
}

interface Box<T> {
  value: T
}

const box: Box<number> = { value: 1 }
```

泛型约束用 `extends` 限定类型范围：

```ts
function getLength<T extends { length: number }>(value: T): number {
  return value.length
}
```

## 九、常用工具类型

| 工具类型 | 作用 |
| ---- | ---- |
| `Partial<T>` | 所有属性变可选 |
| `Required<T>` | 所有属性变必填 |
| `Readonly<T>` | 所有属性变只读 |
| `Pick<T, K>` | 选出部分属性 |
| `Omit<T, K>` | 排除部分属性 |
| `Record<K, V>` | 定义键值映射 |
| `Exclude<T, U>` | 从 T 中排除 U |
| `Extract<T, U>` | 从 T 中提取 U |
| `ReturnType<T>` | 取函数返回值类型 |
| `Parameters<T>` | 取函数参数类型元组 |

```ts
interface User {
  id: number
  name: string
  age: number
}

type UserDraft = Partial<User>
type UserBase = Omit<User, 'age'>
type UserPreview = Pick<User, 'id' | 'name'>
```

## 十、类

TS 的类在 JS 基础上增加了类型标注、访问修饰符和抽象类。

```ts
class Person {
  public name: string
  private age: number
  protected id: number

  constructor(name: string, age: number) {
    this.name = name
    this.age = age
    this.id = 0
  }

  sayHi(): string {
    return `我是 ${this.name}`
  }
}
```

- `public`：默认，任意位置可访问
- `private`：仅类内部可访问
- `protected`：类内部和子类可访问

抽象类不能被实例化，用于定义子类的公共结构：

```ts
abstract class Shape {
  abstract area(): number
}

class Circle extends Shape {
  area(): number {
    return Math.PI * 1 * 1
  }
}
```
