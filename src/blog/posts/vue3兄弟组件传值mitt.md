---
title: vue3 兄弟组件传值（mitt 插件）
category:
  - 前端
tag:
  - vue
  - mitt
date: 2023-07-13
sticky: false
star: false
article: true
timeline: true
---

> 原文：[vue3兄弟组件传值（mitt插件）](https://blog.csdn.net/qq_40596257/article/details/131713400)，2023-07-13 发表于 CSDN。
>
> 在 vue2 项目中，我们要在兄弟组件之间传值，要在声明一个 vue 示例，bus 事件总线，传值的话使用 bus.emit，接收值使用 bus.on，但是在 vue3 中有些不一样，记录一下在 vue3 中使用 mitt 进行兄弟组件传值。

首先要使用 mitt，先要下载：

```bash
npm install mitt -S
```

然后新建 `utils.js`：

```typescript
import mitt from "mitt";

const emiter = mitt();

export default emiter;
```

然后在要发送的组件导入这个组件：

```typescript
import emiter from "@/utils/Bus.js";
```

然后在要发送的组件中使用：

```javascript
// 自定义事件，点击按钮发送数据
const emitclick = () => {
    emiter.emit('event',msg)
}
```

在要接收信息的组件中：

```javascript
emiter.on('event',(data)=>{
    console.log(data,'兄弟组件传值');
})
```

mitt 使用还是比较简单的。
