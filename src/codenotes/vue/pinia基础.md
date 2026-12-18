---
category:
  - 前端
tag:
  - pinia

sticky: false
# 是否收藏在博客主题的文章列表中，当填入数字时，数字越大，排名越靠前。
star: false
# 是否将该文章添加至文章列表中
article: true
# 是否将该文章添加至时间线中
timeline: true
---

# Pinia 基础

## 一、安装与基本用法

```bash
npm install pinia
```

```js
// main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'

createApp(App).use(createPinia()).mount('#app')
```

定义一个 store：

```js
// stores/counter.js
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({ count: 0 }),
  getters: {
    double: (state) => state.count * 2
  },
  actions: {
    increment() {
      this.count++
    }
  }
})
```

组件里用：

```vue
<script setup>
import { useCounterStore } from './stores/counter'
import { storeToRefs } from 'pinia'

const store = useCounterStore()
const { count, double } = storeToRefs(store)

store.increment()
store.count++
</script>
```

`storeToRefs` 解构 state 和 getter 保持响应式，直接解构 `store` 会丢响应性。action 不用解构，直接 `store.xxx()` 调用。

## 二、三种定义方式

选项式：

```js
defineStore('counter', {
  state: () => ({ count: 0 }),
  getters: { double: (state) => state.count * 2 },
  actions: { increment() { this.count++ } }
})
```

组合式（setup store）：

```js
defineStore('counter', () => {
  const count = ref(0)
  const double = computed(() => count.value * 2)
  function increment() {
    count.value++
  }
  return { count, double, increment }
})
```

`defineStore` 第一个参数是唯一 id，Pinia 用它来关联 store 和 devtools。

## 三、State

state 是个返回初始状态的函数，避免多实例共享同一对象。

```js
state: () => ({
  count: 0,
  user: null,
  list: []
})
```

读写和修改：

```js
store.count++
store.$patch({ count: 10, user: { name: '张三' } })
store.$patch((state) => {
  state.list.push({ id: 1 })
  state.count = 20
})

store.$state = { count: 0, user: null, list: [] }
```

`$patch` 批量修改，多次改动合并成一次订阅触发。

重置和订阅：

```js
store.$reset()

store.$subscribe((mutation, state) => {
  localStorage.setItem('store', JSON.stringify(state))
})
```

`mutation.storeId`、`mutation.type`（`direct` / `patchObject` / `patchFunction`）描述这次改动。

## 四、Getters

getter 就是 store 里的 computed，可以读其他 getter：

```js
getters: {
  double: (state) => state.count * 2,
  quadruple() {
    return this.double * 2
  },
  getUserById: (state) => (id) => state.users.find((u) => u.id === id)
}
```

返回函数可以传参，但这种 getter 不缓存。

## 五、Actions

action 里可以同步改状态，也可以异步：

```js
actions: {
  async fetchUser(id) {
    this.loading = true
    try {
      this.user = await api.getUser(id)
    } finally {
      this.loading = false
    }
  }
}
```

订阅 action：

```js
store.$onAction(({ name, args, after, onError }) => {
  if (name === 'fetchUser') {
    after((result) => console.log('完成', result))
    onError((error) => console.log('失败', error))
  }
})
```

## 六、store 之间的调用

一个 store 里直接用另一个 store：

```js
export const useUserStore = defineStore('user', () => {
  const cartStore = useCartStore()

  function addToCart(product) {
    cartStore.add(product)
  }

  return { addToCart }
})
```

## 七、在组件外使用

在路由守卫、工具函数里用 store，要传 pinia 实例：

```js
import { createPinia } from 'pinia'

const pinia = createPinia()
app.use(pinia)

router.beforeEach(() => {
  const store = useUserStore(pinia)
})
```

组件内 `useUserStore()` 不用传，因为组件有活跃的 pinia 实例。

## 八、与 Vuex 的区别

- 没有 `mutations`，同步异步都在 action 里改状态
- 没有 modules 嵌套，每个 store 独立定义、按需引入
- 完整的 TypeScript 类型推导
- `state` 直接读写，不用 `commit` / `dispatch`
