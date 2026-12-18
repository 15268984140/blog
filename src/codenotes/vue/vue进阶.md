---
category:
  - 前端
tag:
  - vue

sticky: false
# 是否收藏在博客主题的文章列表中，当填入数字时，数字越大，排名越靠前。
star: false
# 是否将该文章添加至文章列表中
article: true
# 是否将该文章添加至时间线中
timeline: true
---

# Vue3 进阶

## 一、响应式原理

Vue2 用 `Object.defineProperty` 拦截属性的 getter/setter，新增属性、数组下标改动都监听不到，得用 `$set`。Vue3 换成 `Proxy`，直接代理整个对象。

```js
const raw = { count: 0 }
const proxy = new Proxy(raw, {
  get(target, key) {
    track(target, key)
    return Reflect.get(target, key)
  },
  set(target, key, value) {
    const result = Reflect.set(target, key, value)
    trigger(target, key)
    return result
  }
})
```

`get` 里收集依赖（track），`set` 里触发更新（trigger）。

**副作用函数与依赖收集**

`effect` 包装一个函数，函数里读到的响应式属性会被记录成依赖：

```js
let activeEffect = null

function effect(fn) {
  activeEffect = fn
  fn()
  activeEffect = null
}
```

全局的 `targetMap` 存依赖，结构是 `WeakMap<target, Map<key, Set<effect>>>`：

```js
const targetMap = new WeakMap()

function track(target, key) {
  if (!activeEffect) return
  let depsMap = targetMap.get(target)
  if (!depsMap) targetMap.set(target, (depsMap = new Map()))
  let deps = depsMap.get(key)
  if (!deps) depsMap.set(key, (deps = new Set()))
  deps.add(activeEffect)
}

function trigger(target, key) {
  const depsMap = targetMap.get(target)
  if (!depsMap) return
  depsMap.get(key)?.forEach((fn) => fn())
}
```

`ref` 的原理类似，用对象包一层 `.value`，靠 getter/setter 做 track 和 trigger：

```js
function ref(value) {
  return {
    get value() {
      track(this, 'value')
      return value
    },
    set value(newVal) {
      value = newVal
      trigger(this, 'value')
    }
  }
}
```

## 二、渲染函数 h()

模板会被编译成渲染函数，也可以直接手写。

```js
import { h } from 'vue'

export default {
  render() {
    return h('div', { class: 'box' }, [
      h('h1', null, '标题'),
      h('p', { style: { color: 'red' } }, '内容')
    ])
  }
}
```

`h` 的三个参数：标签名或组件、props、子节点。子节点可以是字符串、数组，也可以是带 slot 的对象。

`<script setup>` 里用 `render` 函数要配合 `defineComponent` 或分开写 setup：

```js
import { h, ref } from 'vue'

export default {
  setup() {
    const count = ref(0)
    return () => h('button', { onClick: () => count.value++ }, count.value)
  }
}
```

JSX 写法更接近模板（需要配 `@vitejs/plugin-vue-jsx`）：

```jsx
import { ref } from 'vue'

export default {
  setup() {
    const count = ref(0)
    return () => <button onClick={() => count.value++}>{count.value}</button>
  }
}
```

## 三、nextTick 与更新调度

响应式数据变化后，DOM 更新是异步批量执行的。`nextTick` 在更新完成后执行回调。

```js
import { ref, nextTick } from 'vue'

const message = ref('')
async function update() {
  message.value = '新内容'
  console.log(document.querySelector('p').textContent)  // 旧内容
  await nextTick()
  console.log(document.querySelector('p').textContent)  // 新内容
}
```

同一个 tick 里多次改同一个值，只会触发一次更新：

```js
count.value++
count.value++
count.value++
// 视图只更新一次，最终值是 3
```

调度队列用 `Set` 去重，异步刷新：

```js
const queue = new Set()
let flushing = false

function queueJob(job) {
  queue.add(job)
  if (!flushing) {
    flushing = true
    Promise.resolve().then(flushJobs)
  }
}

function flushJobs() {
  queue.forEach((job) => job())
  queue.clear()
  flushing = false
}
```

## 四、Suspense

等待异步组件或异步 setup 时显示 fallback 内容。

```vue
<template>
  <Suspense>
    <template #default>
      <AsyncComponent />
    </template>
    <template #fallback>
      <p>加载中...</p>
    </template>
  </Suspense>
</template>
```

异步组件两种写法：

```js
import { defineAsyncComponent } from 'vue'

const AsyncComponent = defineAsyncComponent(() =>
  import('./AsyncComponent.vue')
)
```

```vue
<script setup>
const data = await fetchData()
</script>
```

`<script setup>` 里顶层 `await` 会让组件变成异步组件，要包在 `Suspense` 里用。

`Suspense` 事件：`@pending`（进入等待）、`@resolve`（就绪）、`@fallback`（进入 fallback）。

## 五、异步组件与 defineAsyncComponent

`defineAsyncComponent` 支持配置加载状态和错误状态：

```js
import { defineAsyncComponent } from 'vue'

const AsyncComp = defineAsyncComponent({
  loader: () => import('./Foo.vue'),
  loadingComponent: Loading,
  errorComponent: ErrorComp,
  delay: 200,
  timeout: 3000
})
```

`delay` 是显示 loading 前的等待时间，`timeout` 超时会显示错误组件。

## 六、自定义渲染器

`createRenderer` 把虚拟 DOM 渲染到非 DOM 平台，比如 Canvas、小程序。

```js
import { createRenderer } from 'vue'

const { createApp } = createRenderer({
  createElement(type) {
    return { type, children: [] }
  },
  patchProp(el, key, value) {
    el[key] = value
  },
  insert(child, parent) {
    parent.children.push(child)
  },
  remove(child) {
    // 从父节点移除
  },
  createText(text) {
    return { text }
  },
  setText(node, text) {
    node.text = text
  },
  setElementText(el, text) {
    el.children = []
    el.children.push({ text })
  },
  parentNode(node) {
    return node.parent
  },
  nextSibling(node) {
    return node.sibling
  }
})
```

这套接口把平台的节点操作和 Vue 的响应式、组件系统解耦，Vue 只负责算出虚拟 DOM 树，具体怎么画由渲染器决定。

## 七、编译器

模板编译分三步：解析 template 成 AST，转换 AST（指令、表达式等），生成渲染函数代码。

```vue
<p>{{ message }}</p>
```

编译后大致是：

```js
import { createElementVNode as _createElementVNode, toDisplayString as _toDisplayString } from 'vue'

export function render(_ctx) {
  return _createElementVNode('p', null, _toDisplayString(_ctx.message))
}
```

编译期优化：

- **静态提升**：不变的节点提到 render 外面，避免每次重建
- **PatchFlag**：编译时给动态节点打标记，diff 时只比较标记的部分
- **缓存事件处理函数**：内联事件缓存起来，避免每次生成新函数

```js
// 静态节点提升到 render 外
const _hoisted_1 = _createElementVNode('p', null, '静态文本', -1)

export function render(_ctx) {
  return _createElementVNode('div', null, [
    _hoisted_1,
    _createElementVNode('span', null, _toDisplayString(_ctx.msg), 1 /* TEXT */)
  ])
}
```

`PatchFlag` 的 `1` 表示只有文本是动态的，diff 时跳过其他属性对比。
