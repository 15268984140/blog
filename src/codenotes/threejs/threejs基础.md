---
category:
  - 前端
tag:
  - threejs
  - 可视化

sticky: false
star: false
article: true
timeline: true
---

# Three.js 基础

## 一、安装与项目结构

```bash
npm install three
```

Vite 项目里直接引：

```js
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
```

`examples/jsm` 下是官方扩展：控制器、加载器、后处理等，按需引。

## 二、核心概念

| 概念 | 作用 |
| ---- | ---- |
| Scene（场景） | 容器，所有物体和灯光都加进这里 |
| Camera（相机） | 决定从哪看、看多远，常用 PerspectiveCamera |
| Renderer（渲染器） | 把场景按相机视角画到 canvas 上 |
| Mesh（网格） | 物体，由 Geometry（几何体）+ Material（材质）组成 |
| Light（灯光） | 环境光、平行光、点光源等 |

场景装物体，相机取景，渲染器出图。

## 三、最小示例

```js
import * as THREE from 'three'

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
)
camera.position.z = 5

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

const geometry = new THREE.BoxGeometry()
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 })
const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

function animate() {
  requestAnimationFrame(animate)
  cube.rotation.x += 0.01
  cube.rotation.y += 0.01
  renderer.render(scene, camera)
}
animate()
```

`requestAnimationFrame` 按屏幕刷新率调用，一般 60fps。每次都要 `renderer.render()` 才更新画面。

## 四、Object3D 与变换

`Scene`、`Mesh`、`Camera`、`Group` 都继承 `Object3D`，共有 position / rotation / scale 三个变换属性。

```js
mesh.position.set(1, 2, 3)
mesh.rotation.set(Math.PI / 4, 0, 0)
mesh.scale.set(2, 2, 2)

// 按轴单独改
mesh.position.x = 5
mesh.rotation.y += 0.1
```

rotation 用弧度，角度要 `Math.PI / 180` 换算。

`Group` 是容器，子物体的变换相对父级：

```js
const group = new THREE.Group()
group.add(meshA)
group.add(meshB)
group.position.set(10, 0, 0)   // 两个子物体一起移动
scene.add(group)
```

`add` 会把物体从原父级移除，一个物体只能有一个父级。

常用向量运算：

```js
const v = new THREE.Vector3(1, 0, 0)
v.normalize()
v.length()
v.distanceTo(new THREE.Vector3(0, 1, 0))
v.clone().multiplyScalar(2)
```

## 五、几何体

```js
new THREE.BoxGeometry(1, 1, 1)          // 立方体
new THREE.SphereGeometry(1, 32, 32)     // 球体，半径 + 横向/纵向分段
new THREE.PlaneGeometry(10, 10)         // 平面
new THREE.CylinderGeometry(1, 1, 2)     // 圆柱，上半径/下半径/高
new THREE.ConeGeometry(1, 2, 32)        // 圆锥
new THREE.TorusGeometry(1, 0.4)         // 圆环
new THREE.BufferGeometry()              // 自定义顶点数据
```

`BufferGeometry` 是底层结构，顶点数据放在 attribute 里：

```js
const geometry = new THREE.BufferGeometry()
geometry.setAttribute(
  'position',
  new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 1, 0], 3)
)
geometry.setIndex([0, 1, 2])             // 顶点索引
geometry.computeVertexNormals()          // 计算法线
```

分段数越多越平滑，顶点数也越多。改顶点要 `position.needsUpdate = true`。

## 六、材质

```js
new THREE.MeshBasicMaterial({ color: 0xff0000 })       // 不受光照
new THREE.MeshLambertMaterial({ color: 0xff0000 })     // 漫反射
new THREE.MeshPhongMaterial({ color: 0xff0000, shininess: 30 })  // 高光
new THREE.MeshStandardMaterial({ color: 0xff0000, metalness: 0.5, roughness: 0.3 })  // PBR
new THREE.MeshPhysicalMaterial({ clearcoat: 1 })       // PBR 扩展，清漆等
new THREE.MeshNormalMaterial()                         // 用法线当颜色，调试用
new THREE.MeshWireframeMaterial()                      // 线框
```

常用属性：

```js
const mat = new THREE.MeshStandardMaterial({
  color: 0x00ff00,
  transparent: true,
  opacity: 0.8,
  side: THREE.DoubleSide,   // FrontSide / BackSide / DoubleSide
  wireframe: false,
  depthWrite: true
})
```

`MeshBasicMaterial` 不需要灯光，`MeshStandardMaterial` 是 PBR 材质，要配合灯光才有质感。

一个网格可以多个材质，几何体用 `addGroup` 分组对应材质索引。

## 七、纹理

```js
const loader = new THREE.TextureLoader()
const texture = loader.load('/textures/wall.jpg')

const material = new THREE.MeshStandardMaterial({ map: texture })
```

`load` 是异步的，返回对象可以先用作材质，加载完自动更新。

常见贴图类型：

```js
new THREE.MeshStandardMaterial({
  map: colorMap,           // 颜色贴图
  normalMap: normalMap,    // 法线贴图，表面细节
  roughnessMap: roughMap,  // 粗糙度
  metalnessMap: metalMap,  // 金属度
  aoMap: aoMap,            // 环境光遮蔽
  emissiveMap: glowMap     // 自发光
})
```

纹理设置：

```js
texture.wrapS = THREE.RepeatWrapping
texture.wrapT = THREE.RepeatWrapping
texture.repeat.set(2, 2)
texture.colorSpace = THREE.SRGBColorSpace   // 颜色贴图必须设，否则偏色
```

环境贴图用 `RGBELoader` 加载 `.hdr`，配 `scene.environment` 给 PBR 材质提供反射。

## 八、灯光与阴影

```js
new THREE.AmbientLight(0xffffff, 0.5)              // 环境光，均匀照亮
new THREE.HemisphereLight(0xffffff, 0x444444, 1)  // 半球光，上下不同色
new THREE.DirectionalLight(0xffffff, 1)           // 平行光，像太阳
new THREE.PointLight(0xff0000, 1, 100)            // 点光源，带距离衰减
new THREE.SpotLight(0xffffff, 1)                  // 聚光灯
```

阴影要三处都开：

```js
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

dirLight.castShadow = true
dirLight.shadow.mapSize.set(2048, 2048)

cube.castShadow = true
ground.receiveShadow = true
```

`castShadow` 是投射阴影，`receiveShadow` 是接收阴影。平行光的阴影相机范围用 `shadow.camera.left/right/top/bottom` 调，范围太大阴影会糊。

## 九、相机与控制器

两种相机：

```js
// 透视相机，近大远小
new THREE.PerspectiveCamera(75, aspect, 0.1, 1000)

// 正交相机，无透视，常用于 CAD、等距视图
new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 1000)
```

`OrbitControls` 鼠标旋转、缩放、平移：

```js
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.05
controls.maxDistance = 100
controls.minDistance = 2
controls.target.set(0, 0, 0)

function animate() {
  requestAnimationFrame(animate)
  controls.update()   // 启用阻尼后每帧都要调
  renderer.render(scene, camera)
}
```

其他控制器：`MapControls`（地图拖拽）、`PointerLockControls`（第一人称）、`TransformControls`（物体拖拽缩放旋转的 gizmo）、`FlyControls`（飞行漫游）。

## 十、动画

手动按帧改属性是最简单的方式。

Three.js 自带的动画系统针对模型里的关键帧：

```js
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

let mixer
loader.load('/model/robot.glb', (gltf) => {
  mixer = new THREE.AnimationMixer(gltf.scene)
  const action = mixer.clipAction(gltf.animations[0])
  action.play()
  scene.add(gltf.scene)
})

const clock = new THREE.Clock()
function animate() {
  requestAnimationFrame(animate)
  const delta = clock.getDelta()
  mixer?.update(delta)
  renderer.render(scene, camera)
}
```

用 GSAP 做补间：

```js
import gsap from 'gsap'

gsap.to(mesh.position, {
  x: 10,
  duration: 1,
  ease: 'power2.inOut'
})
```

`Clock` 的 `getDelta()` 返回与上一帧的时间差，动画按时间走而不是按帧数走，掉帧时速度才一致。

## 十一、射线拾取

鼠标点选物体用 `Raycaster` 从相机发射射线：

```js
const raycaster = new THREE.Raycaster()
const mouse = new THREE.Vector2()

window.addEventListener('click', (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1

  raycaster.setFromCamera(mouse, camera)
  const hits = raycaster.intersectObjects(scene.children, true)
  if (hits.length) {
    console.log(hits[0].object, hits[0].point)
  }
})
```

坐标要转成 NDC（-1 到 1），`intersectObjects` 第二参数 `true` 表示递归检测子物体。结果按距离从近到远排序。

鼠标悬浮高亮就是把 click 换成 `pointermove`，逻辑一样。

## 十二、模型加载

```js
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

const loader = new GLTFLoader()
loader.load(
  '/model/scene.gltf',
  (gltf) => scene.add(gltf.scene),
  (progress) => console.log(progress.loaded / progress.total),
  (error) => console.error(error)
)
```

`.glb` 是 `.gltf` 的二进制单文件形式，加载更快。

压缩模型需要对应的解码器：

```js
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'

const draco = new DRACOLoader()
draco.setDecoderPath('/draco/')
loader.setDRACOLoader(draco)
```

Meshopt 压缩用 `meshoptDecoder`：

```js
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
loader.setMeshoptDecoder(MeshoptDecoder)
```

海量三维数据用 3D Tiles 这类分块格式，按视距加载瓦片，配合 `3d-tiles-renderer` 在 Three.js 里渲染。

## 十三、粒子与精灵

`Points` 批量渲染点，适合星空、粒子效果：

```js
const geometry = new THREE.BufferGeometry()
const positions = new Float32Array(1000 * 3)
for (let i = 0; i < 1000; i++) {
  positions[i * 3] = Math.random() * 100 - 50
  positions[i * 3 + 1] = Math.random() * 100 - 50
  positions[i * 3 + 2] = Math.random() * 100 - 50
}
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

const material = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1 })
const points = new THREE.Points(geometry, material)
scene.add(points)
```

`Sprite` 是始终面向相机的平面，做标签和图标：

```js
const texture = new THREE.TextureLoader().load('/icon.png')
const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }))
sprite.scale.set(2, 2, 1)
scene.add(sprite)
```

HTML 标签更好用 `CSS2DRenderer`，把 DOM 元素定位到三维坐标上。

## 十四、后处理

`EffectComposer` 把渲染结果经过多个 pass 处理：

```js
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'

const composer = new EffectComposer(renderer)
composer.addPass(new RenderPass(scene, camera))

const bloom = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1.5, 0.4, 0.85
)
composer.addPass(bloom)
composer.addPass(new OutputPass())

function animate() {
  requestAnimationFrame(animate)
  composer.render()
}
```

常见 pass：Bloom 辉光、SSAO 环境光遮蔽、OutlinePass 描边、FXAA/SMAA 抗锯齿、BokehPass 景深。最后一个 pass 通常是 `OutputPass` 做色彩空间转换。

用了后处理就用 `composer.render()` 代替 `renderer.render()`。

## 十五、着色器

`ShaderMaterial` 自己写 GLSL：

```js
const material = new THREE.ShaderMaterial({
  uniforms: {
    uTime: { value: 0 }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    varying vec2 vUv;
    void main() {
      vec3 color = vec3(vUv.x, vUv.y, abs(sin(uTime)));
      gl_FragColor = vec4(color, 1.0);
    }
  `
})
```

JS 里更新 uniform：

```js
material.uniforms.uTime.value = clock.getElapsedTime()
```

`uniforms` 是 JS 传给着色器的变量，`varying` 是顶点着色器传给片元着色器的值。`projectionMatrix`、`modelViewMatrix`、`position`、`uv` 是 Three.js 自动注入的。

不想写完整光照又想改材质逻辑，用 `onBeforeCompile` 改内置着色器，或用 `MeshStandardNodeMaterial` 的节点式写法。

## 十六、性能优化

- 合并几何体、用 `InstancedMesh` 渲染大量相同物体，减少 draw call
- 静止场景按需渲染，不跑 `requestAnimationFrame` 循环
- 用 `LOD` 按距离切换高低模
- 纹理用 KTX2 / Basis 压缩，减小显存占用
- 远程模型配 Draco / Meshopt 压缩
- 关掉不需要的阴影和抗锯齿
- 用 `renderer.info` 看 draw call 和三角形数量

```js
const mesh = new THREE.InstancedMesh(geometry, material, 1000)
const matrix = new THREE.Matrix4()
for (let i = 0; i < 1000; i++) {
  matrix.setPosition(Math.random() * 100, 0, Math.random() * 100)
  mesh.setMatrixAt(i, matrix)
}
scene.add(mesh)
```

## 十七、响应式与资源释放

窗口变化时更新相机和渲染器：

```js
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
  composer?.setSize(window.innerWidth, window.innerHeight)
})
```

离开页面时释放 GPU 资源：

```js
scene.traverse((obj) => {
  if (obj.geometry) obj.geometry.dispose()
  if (obj.material) {
    const materials = Array.isArray(obj.material) ? obj.material : [obj.material]
    materials.forEach((m) => {
      Object.values(m).forEach((v) => v?.isTexture && v.dispose())
      m.dispose()
    })
  }
})
renderer.dispose()
controls.dispose()
```

`dispose()` 只是释放 GPU 端资源，JS 对象还要解除引用才能被回收。

## 十八、调试工具

```js
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import Stats from 'three/examples/jsm/libs/stats.module.js'
import GUI from 'three/examples/jsm/libs/lil-gui.module.min.js'

const stats = new Stats()
document.body.appendChild(stats.dom)

const gui = new GUI()
gui.add(material, 'wireframe')
gui.addColor(material, 'color')
gui.add(mesh.position, 'x', -10, 10).name('位置 X')

function animate() {
  requestAnimationFrame(animate)
  stats.update()
  renderer.render(scene, camera)
}
```

`Stats` 显示 FPS 和帧耗时，`lil-gui` 生成参数面板，实时改材质和变换。
