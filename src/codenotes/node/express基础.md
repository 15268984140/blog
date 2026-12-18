---
category:
  - 后端
tag:
  - express

sticky: false
star: false
article: true
timeline: true
---

# Express 基础

## 一、最小服务

```bash
npm install express
```

```js
import express from 'express'

const app = express()
app.use(express.json())   // 解析 JSON 请求体

app.get('/api/users', (req, res) => {
  res.json([{ id: 1, name: '张三' }])
})

app.post('/api/users', (req, res) => {
  const user = req.body
  res.status(201).json(user)
})

app.listen(3000, () => console.log('服务运行在 3000 端口'))
```

Express 的核心是中间件：`app.use()` 注册，请求依次流过 `req → res` 链。路由是特殊的中间件。

## 二、请求与响应

`req` 常用属性：

```js
req.params       // 路径参数 /users/:id
req.query        // 查询参数 ?page=1
req.body         // 请求体，需 express.json()
req.headers
req.method
req.path
req.ip
req.cookies      // 需 cookie-parser
```

`res` 常用方法：

```js
res.json({ a: 1 })
res.send('text')
res.status(404).send('Not Found')
res.set('X-Key', 'value')
res.redirect('/login')
res.cookie('token', 'xxx', { httpOnly: true })
res.sendFile('/path/to/file')
res.download('/path/to/file')
```

请求体解析：

```js
app.use(express.json())                    // application/json
app.use(express.urlencoded({ extended: true }))  // x-www-form-urlencoded
```

## 三、中间件

中间件是 `(req, res, next) => {}` 函数，`next()` 把控制权交给下一个。

全局中间件：

```js
app.use((req, res, next) => {
  console.log(req.method, req.path)
  next()
})
```

路由级中间件：

```js
const auth = (req, res, next) => {
  const token = req.headers.authorization
  if (!token) return res.status(401).json({ message: '未登录' })
  next()
}

app.get('/api/profile', auth, (req, res) => {
  res.json({ name: 'Tom' })
})
```

多个中间件按顺序执行，可以传数组：

```js
app.get('/x', [auth, validate, log], handler)
```

第三方中间件：`cors`、`helmet`、`morgan`、`cookie-parser`、`compression`。

```js
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'

app.use(cors())
app.use(helmet())
app.use(morgan('dev'))
```

## 四、路由

```js
app.get('/', handler)
app.post('/', handler)
app.put('/:id', handler)
app.patch('/:id', handler)
app.delete('/:id', handler)
app.all('/secret', handler)   // 所有方法
```

路径参数：

```js
app.get('/users/:id', (req, res) => {
  res.json({ id: req.params.id })
})

app.get('/files/:name.:ext', (req, res) => {})
```

查询参数：

```js
app.get('/users', (req, res) => {
  const { page = 1, size = 10 } = req.query
})
```

正则和可选参数：

```js
app.get('/user/:id(\\d+)', handler)
app.get('/users/:id?', handler)
```

路由模块化用 `Router`：

```js
// routes/user.js
import { Router } from 'express'
const router = Router()

router.get('/', (req, res) => res.json([]))
router.get('/:id', (req, res) => res.json({ id: req.params.id }))
router.post('/', (req, res) => res.status(201).json(req.body))

export default router

// app.js
import userRouter from './routes/user.js'
app.use('/api/users', userRouter)
```

## 五、错误处理

错误处理中间件有 4 个参数：

```js
app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.statusCode || 500).json({
    message: err.message || '服务器错误'
  })
})
```

普通中间件传错误给下一个：

```js
app.get('/x', (req, res, next) => {
  next(new Error('出错了'))
})
```

Express 5 自动捕获 async 路由里的 Promise 错误。Express 4 要手动：

```js
app.get('/x', async (req, res, next) => {
  try {
    const data = await fetchData()
    res.json(data)
  } catch (err) {
    next(err)
  }
})
```

或者包一层：

```js
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next)

app.get('/x', asyncHandler(async (req, res) => {
  res.json(await fetchData())
}))
```

404 处理放在所有路由后面：

```js
app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' })
})
```

## 六、连接 MySQL

```bash
npm install mysql2/promise
```

```js
import mysql from 'mysql2/promise'

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: 'blog',
  waitForConnections: true,
  connectionLimit: 10
})

app.get('/api/users', async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM user WHERE age > ?', [18]
    )
    res.json(rows)
  } catch (err) {
    next(err)
  }
})
```

用连接池，不要每次请求新建连接。SQL 用参数化查询（占位符 `?`），直接拼接字符串会有注入风险。

## 七、静态资源与模板

```js
app.use(express.static('public'))
```

访问 `/style.css` 返回 `public/style.css`。

模板引擎（以 ejs 为例）：

```js
app.set('view engine', 'ejs')
app.set('views', './views')

app.get('/page', (req, res) => {
  res.render('index', { title: '首页' })
})
```

前后端分离项目一般用 `express.static` 托管构建产物，`index.html` 兜底：

```js
app.use(express.static('dist'))
app.get('*', (req, res) => {
  res.sendFile('dist/index.html', { root: process.cwd() })
})
```

## 八、参数校验

用 `zod` 校验入参：

```bash
npm install zod
```

```js
import { z } from 'zod'

const createUserSchema = z.object({
  name: z.string().min(1),
  age: z.number().int().min(0).max(150),
  email: z.string().email()
})

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body)
  if (!result.success) {
    return res.status(400).json({ errors: result.error.issues })
  }
  req.body = result.data
  next()
}

app.post('/api/users', validate(createUserSchema), (req, res) => {
  res.status(201).json(req.body)
})
```

`joi` 是另一个选择。不要相信前端传来的数据，服务端一律校验。

## 九、工程化

- **配置**：`dotenv` 管理环境变量，密钥不进代码
- **日志**：winston / pino 记录结构化日志
- **安全**：`helmet` 设置安全响应头，`cors` 配跨域白名单
- **限流**：`express-rate-limit` 防刷接口
- **进程**：生产用 PM2 或 Docker 守护
- **TypeScript**：大型项目上 TS，配合类型定义减少低级错误

目录结构参考：

```
src/
├── app.js           # 应用配置、中间件
├── server.js        # 启动监听
├── routes/          # 路由
├── controllers/     # 控制器
├── services/        # 业务逻辑
├── models/          # 数据模型
├── middlewares/     # 自定义中间件
└── utils/           # 工具函数
```

## 十、会话与认证

JWT 认证流程：

```bash
npm install jsonwebtoken bcryptjs
```

```js
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

// 登录
const hash = await bcrypt.hash(password, 10)
const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
  expiresIn: '7d'
})

// 鉴权中间件
const auth = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ message: '无效 token' })
  }
}
```

密码用 `bcrypt` 加盐哈希存储，不能明文。Session 方案用 `express-session` + Redis 存会话。
