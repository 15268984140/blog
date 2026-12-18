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

# Node.js 进阶

## 一、事件循环深入

一次完整的事件循环按固定顺序走阶段：

```
        ┌───────────────────────┐
        │        timers         │  setTimeout / setInterval
        ├───────────────────────┤
        │  pending callbacks    │  系统级回调，如 TCP 错误
        ├───────────────────────┤
        │   idle, prepare       │  内部使用
        ├───────────────────────┤
        │        poll           │  IO 回调，可能阻塞
        ├───────────────────────┤
        │        check          │  setImmediate
        ├───────────────────────┤
        │  close callbacks      │  close 事件
        └───────────────────────┘
```

微任务在两个阶段之间清空，优先级：`process.nextTick` > `Promise` 微任务 > 宏任务。

`nextTick` 递归会饿死事件循环：

```js
function loop() {
  process.nextTick(loop)   // 微任务队列永不空，IO 没机会执行
}
```

`setImmediate` vs `setTimeout(fn, 0)`：在主模块里顺序不确定；在 IO 回调里 `setImmediate` 先执行。

`poll` 阶段的行为：队列非空就执行完；队列空且有 `setImmediate` 等着就进入 check；队列空且没有 `setImmediate` 就阻塞等待 IO。

## 二、Stream 深入

背压：写端速度慢于读端，数据积压。`pipe` 自动处理，手写要监听返回值：

```js
import fs from 'node:fs'

const rs = fs.createReadStream('big.txt')
const ws = fs.createWriteStream('out.txt')

rs.on('data', (chunk) => {
  if (!ws.write(chunk)) {
    rs.pause()             // 暂停读取
    ws.once('drain', () => rs.resume())
  }
})
```

`write()` 返回 `false` 表示缓冲区满了，`drain` 事件表示可以继续写。

自定义 Readable：

```js
import { Readable } from 'node:stream'

class Counter extends Readable {
  constructor(max) {
    super()
    this.max = max
    this.current = 0
  }

  _read() {
    if (this.current >= this.max) {
      this.push(null)      // 结束
      return
    }
    this.push(String(this.current++))
  }
}
```

自定义 Writable 实现 `_write(chunk, encoding, callback)`，处理完必须调 `callback()`。

对象模式 stream 传 JS 对象而不是 Buffer：

```js
const stream = new Readable({ objectMode: true, read() {} })
```

## 三、worker_threads

线程，适合 CPU 密集型任务，共享内存。

```js
import { Worker } from 'node:worker_threads'

const worker = new Worker('./worker.js', {
  workerData: { n: 10 }
})

worker.on('message', (result) => console.log(result))
worker.on('error', (err) => console.error(err))
worker.on('exit', (code) => console.log('退出', code))
```

worker 文件：

```js
import { parentPort, workerData } from 'node:worker_threads'

const result = heavyCompute(workerData.n)
parentPort.postMessage(result)
```

共享内存用 `SharedArrayBuffer` + `Atomics`：

```js
import { Worker, isMainThread, SharedArrayBuffer } from 'node:worker_threads'

const shared = new SharedArrayBuffer(4)
const view = new Int32Array(shared)
Atomics.add(view, 0, 1)
```

线程间通信还能用 `MessageChannel`。

## 四、cluster

多进程利用多核 CPU，主进程分发请求给 worker。

```js
import cluster from 'node:cluster'
import os from 'node:os'

if (cluster.isPrimary) {
  const cpuCount = os.availableParallelism()
  for (let i = 0; i < cpuCount; i++) {
    cluster.fork()
  }
  cluster.on('exit', (worker) => {
    cluster.fork()         // 挂了就重启
  })
} else {
  import('./server.js')    // 每个 worker 起一个服务
}
```

worker 之间不共享内存，要共享状态用 Redis 等外部存储。

`cluster` 用 round-robin 或主进程分发连接，Node 16+ 默认 round-robin。

## 五、性能优化

- 用 Stream 处理大文件，别一次性读入内存
- 减少同步 API（`readFileSync` 等）的使用
- 缓存热点数据，用 `lru-cache`
- CPU 密集任务丢给 worker_threads 或独立服务
- 用连接池复用数据库和 HTTP 连接
- 减少不必要的 JSON 序列化
- 开启 gzip / brotli 压缩

```js
import { gzipSync } from 'node:zlib'

const compressed = gzipSync(Buffer.from(data))
```

内存泄漏常见原因：

- 全局变量持续累积
- 事件监听器没移除（`on` 不配对 `off`）
- 闭包持有大对象
- 定时器没清理
- 缓存无上限

排查工具：

```bash
node --inspect app.js          # Chrome DevTools 调试
node --prof app.js             # CPU profile
node --expose-gc app.js        # 手动 gc
```

```js
process.memoryUsage()
```

## 六、调试

```bash
node --inspect app.js
node --inspect-brk app.js      # 首行断点
```

Chrome 打开 `chrome://inspect` 连接。

`debugger` 语句打断点：

```js
debugger
```

`console` 的进阶用法：

```js
console.time('task')
doSomething()
console.timeEnd('task')

console.table([{ a: 1 }, { a: 2 }])
console.trace()
```

第三方 `debug` 库按命名空间控制日志：

```bash
DEBUG=app:* node app.js
```

```js
import debug from 'debug'
const log = debug('app:server')
log('启动')
```

## 七、优雅退出

进程收到信号时先关掉新请求，再处理完手头的，最后退出。

```js
const server = app.listen(3000)

function shutdown() {
  server.close(() => {
    process.exit(0)
  })
  setTimeout(() => process.exit(1), 10000).unref()
}

process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
```

`server.close()` 停止接收新连接，等待已有连接结束。`unref()` 让定时器不阻止退出。

异步资源清理后再退出：

```js
await pool.end()
await redis.quit()
```

## 八、进程管理

PM2 守护进程、负载均衡、开机自启：

```bash
npm install -g pm2
pm2 start app.js -i max       # 按 CPU 核数起进程
pm2 logs
pm2 monit
pm2 restart app
pm2 save
pm2 startup
```

Docker 里跑 Node 服务，进程要能响应 SIGTERM，别直接用 `node app.js` 当 PID 1，否则信号收不到。

## 九、测试

Node 内置测试运行器：

```js
import test from 'node:test'
import assert from 'node:assert/strict'

test('add', () => {
  assert.equal(1 + 1, 2)
})
```

```bash
node --test
```

`assert` 模块常用方法：

```js
assert.equal(actual, expected)
assert.deepEqual(a, b)
assert.throws(() => fn(), /error/)
assert.rejects(() => asyncFn())
```

## 十、错误处理

未捕获异常和未处理的 Promise 拒绝：

```js
process.on('uncaughtException', (err) => {
  console.error('未捕获异常', err)
  process.exit(1)
})

process.on('unhandledRejection', (reason) => {
  console.error('未处理的拒绝', reason)
})
```

这两个是最后防线，正确做法是在业务代码里 `try/catch` 和 `.catch()`。捕获后要记录日志并重启进程，不要装作没发生继续运行。

自定义错误类：

```js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = true
  }
}
```
