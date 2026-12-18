---
category:
  - 前端
tag:
  - html

sticky: false
star: false
article: true
timeline: true
---

# HTML 基础

HTML（HyperText Markup Language，超文本标记语言）是**标记语言**，用成对标签描述页面结构。

## 一、文档基本结构

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>页面标题</title>
</head>
<body>
  <h1>Hello HTML</h1>
</body>
</html>
```

几个必知标签：

- `<!DOCTYPE html>`：声明文档类型，让浏览器用标准模式渲染
- `<meta charset="UTF-8">`：指定字符编码，不写中文会乱码
- `<meta name="viewport">`：移动端适配的关键，控制视口宽度和缩放
- `<head>`：放元信息，不直接显示在页面上
- `<body>`：放用户能看到的内容

## 二、常用标签

### 文本与排版

```html
<h1>~<h6>    <!-- 标题，h1 最大，一个页面通常只有一个 h1 -->
<p>          <!-- 段落 -->
<br>         <!-- 换行 -->
<hr>         <!-- 水平分割线 -->
<strong>     <!-- 加粗，表强调 -->
<em>         <!-- 斜体，表强调 -->
```

### 链接与图片

```html
<a href="https://example.com" target="_blank">链接</a>
<img src="/logo.png" alt="站点 Logo" width="100">
```

- `href`：链接目标；`target="_blank"` 表示新标签页打开
- `img` 的 `alt` 属性很重要：图片加载失败时显示的文字，也是屏幕阅读器读给视障用户的内容，**不能省略**

### 列表

```html
<ul>            <!-- 无序列表 -->
  <li>苹果</li>
  <li>香蕉</li>
</ul>

<ol>            <!-- 有序列表 -->
  <li>第一步</li>
  <li>第二步</li>
</ol>

<dl>            <!-- 定义列表 -->
  <dt>HTML</dt>
  <dd>标记语言</dd>
</dl>
```

### 表格

```html
<table>
  <thead>
    <tr><th>姓名</th><th>年龄</th></tr>
  </thead>
  <tbody>
    <tr><td>张三</td><td>18</td></tr>
  </tbody>
</table>
```

`thead` 表头、`tbody` 表体、`tr` 行、`th` 表头单元格、`td` 普通单元格。

## 三、表单

表单用于收集用户输入。

```html
<form action="/submit" method="post">
  <label for="username">用户名：</label>
  <input id="username" name="username" type="text" required>

  <label for="pwd">密码：</label>
  <input id="pwd" name="password" type="password" required>

  <label><input type="radio" name="sex" value="male"> 男</label>
  <label><input type="radio" name="sex" value="female"> 女</label>

  <label><input type="checkbox" name="hobby" value="read"> 阅读</label>

  <select name="city">
    <option value="bj">北京</option>
    <option value="sh">上海</option>
  </select>

  <textarea name="desc" rows="4"></textarea>
  <button type="submit">提交</button>
</form>
```

要点：

- `label` 的 `for` 要和输入框的 `id` 对应，点击文字就能聚焦输入框，提升可访问性
- `name` 是提交到后端的字段名，没有 `name` 的值不会被提交
- `required` 启用浏览器自带的必填校验
- `type` 决定输入框类型：`text` / `password` / `email` / `number` / `date` / `file` 等

## 四、语义化标签

HTML5 引入语义化标签：

| 标签 | 含义 |
| ---- | ---- |
| `<header>` | 页头 / 区块头部 |
| `<nav>` | 导航链接区 |
| `<main>` | 页面主体内容 |
| `<article>` | 独立文章内容 |
| `<section>` | 一个内容区块 |
| `<aside>` | 侧边栏 |
| `<footer>` | 页脚 |

语义化对 SEO 和屏幕阅读器友好，代码可读性高。典型布局：

```html
<body>
  <header>...</header>
  <nav>...</nav>
  <main>
    <article>...</article>
    <aside>...</aside>
  </main>
  <footer>...</footer>
</body>
```

## 五、块级元素与行内元素

- **块级元素**（`div`、`p`、`h1`、`ul`）：独占一行，可设宽高
- **行内元素**（`span`、`a`、`img`、`strong`）：和其他元素排在同一行，设宽高通常无效

用 CSS 的 `display` 可以互相转换：`display: block` / `inline` / `inline-block`。
