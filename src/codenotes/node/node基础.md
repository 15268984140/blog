---
category:
  - 后端
tag:
  - node

sticky: false
star: false
article: true
timeline: true
---

# Node.js 基础

## 一、环境与运行

```bash
node --version
node app.js
node -e "console.log(1 + 2)"    # 直接执行代码
```

Node.js 是 JS 运行时，基于 V8 引擎，事件驱动、非阻塞 I/O，适合高并发 IO 场景。

`package.json` 管理项目：

```bash
npm init -y
npm install express
npm install -D typescript
npm run dev
```

```json
{
  "type": "module",
  "scripts": {
    "dev": "node app.js"
  },
  "dependencies": {},
  "devDependencies": {}
}
```

`"type": "module"` 决定用 ESM，否则默认 CommonJS。

## 二、模块系统

CommonJS（老项目）：

```js
const fs = require('node:fs')
module.exports = { add }
exports.add = add
```

ESM（推荐）：

```js
import fs from 'node:fs/promises'
import { readFile } from 'node:fs/promises'

export const add = (a, b) => a + b
export default add
```

ESM 的特点：静态导入、支持顶层 await、导入是值的只读引用。两种混用时 CommonJS 里 `import()` 动态导入 ESM 模块。

模块加载有缓存，同一个模块只执行一次，导出结果被缓存。

## 三、全局对象

```js
console.log(__dirname)   // 当前文件目录（CommonJS）
console.log(__filename)  // 当前文件路径（CommonJS）
console.log(process.cwd()) // 工作目录

process.env.PORT         // 环境变量
process.argv             // 命令行参数
process.exit(1)          // 退出
process.on('uncaughtException', (err) => {})
```

ESM 里没有 `__dirname`，用：

```js
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
```

`setTimeout` / `setInterval` / `setImmediate` / `queueMicrotask` 也都是全局的。

## 四、path 与 fs

路径处理：

```js
import path from 'node:path'

path.join('a', 'b', 'c')       // 'a/b/c'
path.resolve('a', '../b')      // 绝对路径
path.extname('a.txt')          // '.txt'
path.basename('/a/b.txt')      // 'b.txt'
path.dirname('/a/b.txt')       // '/a'
path.isAbsolute('/a')          // true
```

文件操作三种风格：

```js
import fs from 'node:fs'
import fsSync from 'node:fs'
import fsp from 'node:fs/promises'

// 同步，阻塞线程
const data = fsSync.readFileSync('a.txt', 'utf-8')

// 回调
fs.readFile('a.txt', 'utf-8', (err, data) => {
  if (err) throw err
  console.log(data)
})

// Promise，推荐
const data = await fsp.readFile('a.txt', 'utf-8')
await fsp.writeFile('b.txt', 'hello', 'utf-8')
await fsp.mkdir('dir', { recursive: true })
await fsp.rename('a.txt', 'b.txt')
await fsp.unlink('a.txt')
```

`recursive: true` 递归创建目录，等价于 `mkdir -p`。

## 五、Buffer

Buffer 处理二进制数据，文件、网络流底层都是它。

```js
const buf = Buffer.from('hello')
buf.toString()              // 'hello'
buf.toString('base64')
Buffer.from('68656c6c6f', 'hex')
Buffer.alloc(10)            // 10 字节全 0
Buffer.concat([buf1, buf2])
buf.length
```

Buffer 是 `Uint8Array` 的子类，可以像数组一样按字节访问，但分配的是堆外内存。

字符串和 Buffer 转换要指定编码，常见：`utf-8`、`base64`、`hex`。

## 六、Stream

流式处理大文件，不用一次性读进内存。

```js
import fs from 'node:fs'

const rs = fs.createReadStream('big.txt')
const ws = fs.createWriteStream('copy.txt')

rs.pipe(ws)
```

四种类型：`Readable`、`Writable`、`Duplex`（双向）、`Transform`（转换）。

Transform 边读边写：

```js
import { Transform } from 'node:stream'

const upper = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase())
  }
})

fs.createReadStream('a.txt').pipe(upper).pipe(fs.createWriteStream('b.txt'))
```

事件：`data`、`end`、`error`、`finish`。`pipe` 自动处理背压，手动监听 `data` 时要自己暂停和恢复。

`pipeline` 比 `pipe` 多了错误传播和清理：

```js
import { pipeline } from 'node:stream/promises'

await pipeline(rs, upper, ws)
```

## 七、EventEmitter

事件驱动的核心。

```js
import { EventEmitter } from 'node:events'

const emitter = new EventEmitter()

emitter.on('message', (data) => console.log(data))
emitter.once('ready', () => console.log('只触发一次'))
emitter.emit('message', 'hello')
emitter.off('message', handler)
```

常用方法：`on`、`once`、`off`、`emit`、`removeAllListeners`、`listenerCount`。

事件名 `error` 特殊，没有监听器时 `emit('error')` 会抛异常。

## 八、http 模块

不用框架也能起服务：

```js
import http from 'node:http'

const server = http.createServer((req, res) => {
  if (req.url === '/hello' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
    res.end(JSON.stringify({ message: 'hello' }))
    return
  }
  res.writeHead(404)
  res.end('Not Found')
})

server.listen(3000, () => console.log('监听 3000'))
```

`req` 是 `IncomingMessage`，`res` 是 `ServerResponse`。请求体要手动收集：

```js
const chunks = []
for await (const chunk of req) {
  chunks.push(chunk)
}
const body = JSON.parse(Buffer.concat(chunks).toString())
```

客户端请求：

```js
import http from 'node:http'

http.get('http://example.com', (res) => {
  let data = ''
  res.on('data', (chunk) => data += chunk)
  res.on('end', () => console.log(data))
})
```

Node 18+ 有全局 `fetch`，可以直接用。

## 九、异步与事件循环

Node 的事件循环分阶段，顺序：

```
timers → pending callbacks → idle/prepare → poll → check → close callbacks
```

- `timers`：`setTimeout`、`setInterval` 回调
- `poll`：IO 回调，在这里阻塞等待
- `check`：`setImmediate` 回调
- `process.nextTick` 和 Promise 微任务在每个阶段之间执行，优先级高于 `setImmediate`

```js
setTimeout(() => console.log('timeout'), 0)
setImmediate(() => console.log('immediate'))
Promise.resolve().then(() => console.log('promise'))
process.nextTick(() => console.log('nextTick'))
// nextTick → promise → timeout → immediate（主模块里）
```

异步演进：`callback` → `Promise` → `async/await`。

```js
import { promisify } from 'node:util'
import fs from 'node:fs'

const readFile = promisify(fs.readFile)
const data = await readFile('a.txt', 'utf-8')
```

## 十、工具模块

```js
import util from 'node:util'

util.format('%s:%d', 'a', 1)
util.inspect(obj, { depth: null })
util.promisify(fn)
util.isDeepStrictEqual(a, b)

import crypto from 'node:crypto'
crypto.randomUUID()
crypto.createHash('sha256').update('hello').digest('hex')

import os from 'node:os'
os.cpus()
os.totalmem()
os.platform()
os.tmpdir()
```

## 十一、子进程

```js
import { exec, spawn } from 'node:child_process'

exec('ls -l', (err, stdout) => console.log(stdout))

const child = spawn('npm', ['run', 'dev'], { stdio: 'inherit' })
child.on('exit', (code) => console.log('退出码', code))
```

`exec` 适合短命令，输出缓冲在内存；`spawn` 适合长时间运行的命令，流式输出。

## 十二、环境变量与配置

```bash
PORT=3000 node app.js
```

```js
const port = process.env.PORT || 3000
```

用 `dotenv` 从 `.env` 文件加载：

```bash
npm install dotenv
```

```js
import 'dotenv/config'

console.log(process.env.DATABASE_URL)
```

`.env` 不提交到 git，写进 `.gitignore`。
