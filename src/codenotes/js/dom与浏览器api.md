---
category:
  - 前端
tag:
  - javascript
  - 浏览器

sticky: false
star: false
article: true
timeline: true
---

# DOM 与浏览器 API

DOM（Document Object Model）是浏览器把 HTML 文档解析成的对象树，JS 通过它操作页面。DOM 和事件、Fetch、存储等都属于浏览器提供的 API，不是 JS 语言本身的一部分。

## 一、DOM 查询

```js
document.querySelector('.box')       // 第一个匹配元素
document.querySelectorAll('li')      // 所有匹配元素，NodeList
document.getElementById('app')
document.getElementsByClassName('box')
document.getElementsByTagName('div')
```

`querySelector` / `querySelectorAll` 用 CSS 选择器语法。`getElementsByClassName` 等返回的是 HTMLCollection，是实时集合；`querySelectorAll` 返回静态 NodeList。

## 二、DOM 修改

```js
el.textContent = '文本'            // 纯文本
el.innerHTML = '<b>加粗</b>'       // 解析 HTML
el.style.color = 'red'
el.classList.add('active')
el.classList.remove('active')
el.classList.toggle('active')
el.setAttribute('data-id', '1')
el.getAttribute('data-id')

const div = document.createElement('div')
div.textContent = '新节点'
el.appendChild(div)
el.removeChild(div)
```

`textContent` 按纯文本处理，`innerHTML` 会解析 HTML，插入用户输入时要用前者避免 XSS。

## 三、事件

```js
const handler = (e) => {
  console.log(e.target)    // 触发事件的元素
  console.log(e.currentTarget)  // 绑定事件的元素
}

btn.addEventListener('click', handler)
btn.addEventListener('click', handler, { once: true })  // 只触发一次
btn.removeEventListener('click', handler)
```

事件流分三个阶段：捕获 → 目标 → 冒泡。`addEventListener` 第三个参数传 `true` 时在捕获阶段触发。

```js
e.stopPropagation()     // 阻止事件继续传播
e.preventDefault()      // 阻止默认行为
```

事件委托：在父元素上监听，利用冒泡处理子元素事件，子元素动态增删时也生效。

```js
list.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    console.log(e.target.textContent)
  }
})
```

## 四、Fetch 请求

```js
async function getUser() {
  const res = await fetch('/api/user', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Tom' })
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}
```

`fetch` 返回 Promise，网络错误才会 reject，HTTP 404/500 仍需手动检查 `res.ok`。`res.json()` / `res.text()` 也返回 Promise。

## 五、本地存储

```js
localStorage.setItem('token', 'abc')   // 持久化，除非手动删除
sessionStorage.setItem('key', 'value') // 会话级，关闭标签页即清除

localStorage.getItem('token')          // 'abc'
localStorage.removeItem('token')
localStorage.clear()
```

存储的值只能是字符串，对象要先 `JSON.stringify`，读取后 `JSON.parse`。更早的方案 `document.cookie` 会随请求发给服务端，容量小（约 4KB），适合存会话标识。

## 六、定时器

```js
const id = setTimeout(() => console.log('3 秒后'), 3000)
clearTimeout(id)

const timer = setInterval(() => console.log('每秒'), 1000)
clearInterval(timer)

requestAnimationFrame(() => console.log('下一帧'))  // 约 60fps，适合动画
```

`setTimeout` 的延迟是最短时间，不是精确时间，要等同步代码和微任务执行完。

## 七、BOM

BOM（Browser Object Model）提供与浏览器窗口交互的对象，核心是 `window`。

```js
window.innerWidth              // 视口宽度
window.location.href           // 当前 URL
window.location.assign('/home') // 跳转页面
window.history.pushState({}, '', '/new')  // 改 URL 不刷新
window.history.back()
window.navigator.userAgent     // 浏览器标识
window.alert('提示')
```

`document` 是 `window` 的属性，`document`、`location`、`history`、`navigator` 都是 BOM 的一部分。
