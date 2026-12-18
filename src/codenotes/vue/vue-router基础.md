---
category:
  - 前端
tag:
  - vue-router

sticky: false
# 是否收藏在博客主题的文章列表中，当填入数字时，数字越大，排名越靠前。
star: false
# 是否将该文章添加至文章列表中
article: true
# 是否将该文章添加至时间线中
timeline: true
---

# Vue Router 基础

## 一、安装与基本用法

```bash
npm install vue-router@4
```

定义路由，创建实例，挂载到应用：

```js
// router/index.js
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('../views/Home.vue') },
  { path: '/about', component: () => import('../views/About.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
```

```js
// main.js
import { createApp } from 'vue'
import router from './router'

createApp(App).use(router).mount('#app')
```

视图出口和导航链接：

```vue
<template>
  <nav>
    <router-link to="/">首页</router-link>
    <router-link to="/about">关于</router-link>
  </nav>
  <router-view />
</template>
```

`<router-link>` 渲染成 `<a>`，`<router-view>` 是匹配组件的出口。

## 二、history 模式

- `createWebHistory()`：HTML5 模式，URL 是 `/about`，需要服务器把所有路径回退到 index.html
- `createWebHashHistory()`：hash 模式，URL 是 `/#/about`，不需要服务器配置

## 三、命名路由与路由传参

```js
const routes = [
  { path: '/user/:id', name: 'user', component: User }
]
```

模板里用 `$route.params`，`<script setup>` 里用 `useRoute()`：

```vue
<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
console.log(route.params.id)
</script>
```

query 参数 `/user?id=1` 用 `route.query.id`。

跳转时传参：

```js
import { useRouter } from 'vue-router'
const router = useRouter()

router.push('/user/1')
router.push({ name: 'user', params: { id: 1 } })
router.push({ path: '/user', query: { id: 1 } })

router.replace('/user/1')  // 不留下历史记录
router.go(-1)              // 后退
```

## 四、嵌套路由

```js
const routes = [
  {
    path: '/user/:id',
    component: User,
    children: [
      { path: '', component: UserHome },
      { path: 'profile', component: UserProfile },
      { path: 'posts', component: UserPosts }
    ]
  }
]
```

父组件的 `<router-view>` 里渲染子路由，子路径不要以 `/` 开头，否则会被当根路径。

## 五、命名视图

一个路由同时渲染多个出口：

```js
const routes = [
  {
    path: '/',
    components: {
      default: Home,
      Sidebar: SidebarView
    }
  }
]
```

```vue
<router-view />
<router-view name="Sidebar" />
```

## 六、重定向与别名

```js
const routes = [
  { path: '/home', redirect: '/' },
  { path: '/index', redirect: { name: 'home' } },
  { path: '/', component: Home, alias: '/home' }
]
```

`redirect` 是跳转，`alias` 是同一个组件换了个 URL，URL 不变。

## 七、导航守卫

全局前置守卫，常用于登录校验：

```js
router.beforeEach((to, from) => {
  if (to.meta.requiresAuth && !isLoggedIn()) {
    return { name: 'login' }
  }
})
```

返回 `false` 取消导航，返回路由地址重定向，不返回则继续。

其他守卫：

- `beforeResolve`：所有组件内守卫和异步路由组件解析后调用
- `afterEach`：导航完成后调用，没有 `next`
- `onBeforeRouteUpdate`：当前路由参数变化、组件复用时触发
- `onBeforeRouteLeave`：离开当前组件时触发

```vue
<script setup>
import { onBeforeRouteLeave } from 'vue-router'

onBeforeRouteLeave((to, from) => {
  if (hasUnsavedChanges) return confirm('有未保存内容，确定离开？')
})
</script>
```

## 八、路由元信息

```js
const routes = [
  { path: '/admin', component: Admin, meta: { requiresAuth: true, title: '管理页' } }
]
```

守卫里读 `to.meta.requiresAuth`，组件里读 `route.meta.title`。

## 九、keep-alive 与路由

缓存组件状态，配合 `meta` 控制哪些页面缓存：

```vue
<router-view v-slot="{ Component, route }">
  <keep-alive :include="route.meta.keepAlive ? [Component.name] : []">
    <component :is="Component" />
  </keep-alive>
</router-view>
```

被缓存的组件会触发 `onActivated` / `onDeactivated`，代替 `onMounted` / `onUnmounted`。

## 十、滚动行为

```js
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})
```

返回 `{ top: 0 }` 每次导航滚到顶部，返回 `savedPosition` 恢复浏览器后退时的位置。
