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

# Vue3 基础

## 一、建项目

```bash
npm create vue@latest my-vue-app
cd my-vue-app
npm install
npm run dev
```

最小结构：

```js
import { createApp } from 'vue'

createApp({
  data() {
    return { message: 'Hello Vue!' }
  }
}).mount('#app')
```

`mount('#app')` 挂到 index.html 里 `id="app"` 的元素上。

## 二、模板语法

| 指令 | 作用 | 示例 |
| ---- | ---- | ---- |
| `{{ }}` | 文本插值 | `{{ message }}` |
| `v-bind` | 绑定属性，缩写 `:` | `:class="active"` |
| `v-on` | 绑定事件，缩写 `@` | `@click="handleClick"` |
| `v-if` | 条件渲染 | `v-if="isShow"` |
| `v-for` | 列表渲染 | `v-for="item in list" :key="item.id"` |
| `v-model` | 双向绑定 | `v-model="inputValue"` |

插值里能写表达式：

```vue
<template>
  <p>{{ message }}</p>
  <p>{{ count + 1 }}</p>
  <p>{{ ok ? 'YES' : 'NO' }}</p>
  <p>{{ message.split('').reverse().join('') }}</p>
</template>
```

## 三、条件与列表

`v-if` 会创建/销毁元素，`v-show` 只切 `display`。

```vue
<template>
  <p v-if="score >= 90">优秀</p>
  <p v-else-if="score >= 60">及格</p>
  <p v-else>不及格</p>

  <p v-show="isVisible">v-show</p>
</template>
```

`v-for` 第二参数是索引（数组）或键（对象）：

```vue
<template>
  <ul>
    <li v-for="(item, index) in list" :key="item.id">
      {{ index }} - {{ item.name }}
    </li>
  </ul>

  <p v-for="(value, key) in user" :key="key">{{ key }}: {{ value }}</p>
</template>
```

`:key` 用稳定唯一值，别用 `index`——列表顺序变了会复用错节点。

`v-if` 和 `v-for` 写同一个元素上时 `v-if` 优先，拿不到 `v-for` 的变量。

## 四、事件

```vue
<script setup>
import { ref } from 'vue'
const count = ref(0)
function handleClick(msg, event) {
  console.log(msg, event.target)
}
</script>

<template>
  <button @click="count++">+1</button>
  <button @click="handleClick('hi', $event)">传参</button>
</template>
```

修饰符：

| 修饰符 | 作用 |
| ------ | ---- |
| `.stop` | 阻止冒泡 |
| `.prevent` | 阻止默认行为 |
| `.once` | 只触发一次 |
| `.capture` | 捕获阶段触发 |
| `.self` | 事件目标是自身才触发 |

```vue
<div @click.stop="onClick">阻止冒泡</div>
<form @submit.prevent="onSubmit">阻止表单提交</form>
<input @keyup.enter="onEnter" />
```

## 五、表单绑定

```vue
<script setup>
import { ref } from 'vue'
const message = ref('')
const checked = ref(false)
const picked = ref('a')
const selected = ref('')
</script>

<template>
  <input v-model="message" />
  <textarea v-model="message"></textarea>

  <input type="checkbox" v-model="checked" />
  <input type="radio" v-model="picked" value="a" />
  <input type="radio" v-model="picked" value="b" />

  <select v-model="selected">
    <option value="a">A</option>
    <option value="b">B</option>
  </select>
</template>
```

checkbox 绑数组时收的是 `value`，radio / select 绑的是选中的 `value`。

```vue
<input v-model.lazy="message" />   <!-- change 后同步 -->
<input v-model.number="age" />     <!-- 转数字 -->
<input v-model.trim="username" />  <!-- 去首尾空格 -->
```

## 六、响应式

- `ref`：基本类型，JS 里访问要 `.value`，也能放对象
- `reactive`：对象 / 数组，直接读属性，不用 `.value`

```js
import { ref, reactive } from 'vue'

const count = ref(0)
console.log(count.value)
count.value++

const user = reactive({
  name: '张三',
  age: 18
})
user.age++
```

模板里 `ref` 自动解包，写 `{{ count }}` 就行；JS 里必须 `.value`。

`toRefs` 解构 `reactive` 不丢响应性：

```js
import { reactive, toRefs } from 'vue'

const user = reactive({ name: '张三', age: 18 })
const { name, age } = toRefs(user)
console.log(name.value)
```

`readonly` 返回只读代理，改了会警告：

```js
import { reactive, readonly } from 'vue'

const original = reactive({ count: 0 })
const copy = readonly(original)
```

## 七、计算属性与侦听器

`computed` 派生新值，有缓存，依赖不变不算。

```js
import { ref, computed } from 'vue'

const firstName = ref('张')
const lastName = ref('三')
const fullName = computed(() => firstName.value + lastName.value)
```

`watch` 在数据变化时做副作用，比如发请求、写 localStorage。

```js
import { ref, watch } from 'vue'

const question = ref('')
watch(question, (newVal, oldVal) => {
  console.log('问题从', oldVal, '变成了', newVal)
})
```

监听多个源、立即执行、深度监听：

```js
const user = reactive({ name: '张三', age: 18 })

watch([firstName, lastName], ([first, last]) => {
  console.log(first, last)
})

watch(user, (val) => {
  console.log(val)
}, { deep: true, immediate: true })
```

`watchEffect` 不用指定源，自动收集回调里的依赖，立即跑一次。

```js
import { watchEffect } from 'vue'

watchEffect(() => {
  console.log(count.value)
})
```

## 八、组件

一个 `.vue` 文件就是一个组件，`<template>` + `<script>` + `<style>`。

`<script setup>` 里 import 的组件模板里直接用：

```vue
<script setup>
import Child from './Child.vue'
</script>

<template>
  <Child title="标题" @confirm="handleConfirm" />
</template>
```

子组件用 `defineProps` 收数据，`defineEmits` 声明事件：

```vue
<!-- Child.vue -->
<script setup>
defineProps(['title'])
const emit = defineEmits(['confirm'])
</script>

<template>
  <h3>{{ title }}</h3>
  <button @click="emit('confirm')">确认</button>
</template>
```

## 九、Props 校验与组件事件

`defineProps` 写成对象可以声明类型、必填、默认值：

```js
const props = defineProps({
  title: { type: String, required: true },
  count: { type: Number, default: 0 },
  tags: { type: Array, default: () => [] }
})
```

`emit` 带参数：

```js
const emit = defineEmits(['confirm'])
emit('confirm', { id: 1 })
```

组件上的 `v-model` 就是 `modelValue` prop + `update:modelValue` 事件：

```vue
<!-- 父组件 -->
<Child v-model="message" />

<!-- 等价于 -->
<Child :modelValue="message" @update:modelValue="message = $event" />
```

```vue
<!-- Child.vue -->
<script setup>
defineProps(['modelValue'])
defineEmits(['update:modelValue'])
</script>

<template>
  <input
    :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)"
  />
</template>
```

## 十、插槽

默认插槽：

```vue
<!-- Child.vue -->
<template>
  <div class="card"><slot>默认内容</slot></div>
</template>

<!-- 父组件 -->
<Child>插入到 card 里的内容</Child>
```

具名插槽：

```vue
<!-- Child.vue -->
<template>
  <div class="card">
    <slot name="header"></slot>
    <slot></slot>
    <slot name="footer"></slot>
  </div>
</template>

<!-- 父组件 -->
<Child>
  <template #header><h2>标题</h2></template>
  <p>主体内容</p>
  <template #footer>页脚</template>
</Child>
```

作用域插槽，子组件把数据传给插槽，父组件 `#default="{ item }"` 接：

```vue
<!-- Child.vue -->
<script setup>
const items = [{ id: 1, name: 'A' }, { id: 2, name: 'B' }]
</script>

<template>
  <slot v-for="item in items" :item="item" :key="item.id"></slot>
</template>

<!-- 父组件 -->
<Child>
  <template #default="{ item }">{{ item.name }}</template>
</Child>
```

## 十一、provide / inject

祖先 `provide`，任意层级后代 `inject`，不用逐层传 props。

```js
// 祖先组件
import { provide, ref } from 'vue'
const theme = ref('dark')
provide('theme', theme)
```

```js
// 后代组件
import { inject } from 'vue'
const theme = inject('theme', 'light')
```

第二个参数是默认值，注入的数据保持响应式。

## 十二、模板引用

`ref` 属性配 `ref()` 拿 DOM 元素或组件实例：

```vue
<script setup>
import { ref, onMounted } from 'vue'
const inputRef = ref(null)

onMounted(() => {
  inputRef.value.focus()
})
</script>

<template>
  <input ref="inputRef" />
</template>
```

组件实例默认不暴露内部属性，要子组件 `defineExpose` 显式暴露父组件才能拿到：

```js
defineExpose({ open, close })
```

## 十三、生命周期

| 阶段 | 选项式 | 组合式 |
| ---- | ------ | ------ |
| 创建完成 | `created` | `setup` 本身 |
| 挂载前 | `beforeMount` | `onBeforeMount` |
| 挂载完成 | `mounted` | `onMounted` |
| 更新前 | `beforeUpdate` | `onBeforeUpdate` |
| 更新完成 | `updated` | `onUpdated` |
| 卸载前 | `beforeUnmount` | `onBeforeUnmount` |
| 卸载完成 | `unmounted` | `onUnmounted` |
| 捕获错误 | `errorCaptured` | `onErrorCaptured` |

```js
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('mounted')
})
onUnmounted(() => {
  console.log('unmounted')
})
```

## 十四、组合式函数

`useXxx()` 把响应式逻辑抽出来复用。

```js
// useMouse.js
import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)
  const update = (e) => {
    x.value = e.pageX
    y.value = e.pageY
  }
  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))
  return { x, y }
}
```

```js
import { useMouse } from './useMouse'

const { x, y } = useMouse()
```

## 十五、自定义指令

全局注册：

```js
const app = createApp(App)
app.directive('focus', {
  mounted(el) {
    el.focus()
  }
})
```

```vue
<input v-focus />
```

`<script setup>` 里以 `v` 开头的变量自动注册成局部指令：

```vue
<script setup>
const vFocus = {
  mounted: (el) => el.focus()
}
</script>
```

钩子：`created`、`beforeMount`、`mounted`、`beforeUpdate`、`updated`、`beforeUnmount`、`unmounted`。

## 十六、内置组件

`Transition` 进出场过渡：

```vue
<Transition name="fade">
  <p v-if="show">内容</p>
</Transition>
```

```css
.fade-enter-active,
.fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
```

`KeepAlive` 缓存动态组件，切换时保留状态：

```vue
<KeepAlive>
  <component :is="currentComponent" />
</KeepAlive>
```

`Teleport` 渲染到指定 DOM 位置，常用在弹窗：

```vue
<Teleport to="body">
  <div class="modal">弹窗内容</div>
</Teleport>
```

## 十七、两种 API 风格

- 选项式：`data` / `methods` / `computed` 分块写
- 组合式：`<script setup>`，同一块逻辑的代码放一起，配合 composables 复用
