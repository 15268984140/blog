---
category:
  - 前端
tag:
  - openlayers
  - gis

sticky: false
star: false
article: true
timeline: true
---

# OpenLayers 基础

OpenLayers（简称 OL）是开源的二维 GIS 地图引擎，支持矢量、栅格、坐标转换、叠加图层等能力。

## 一、核心概念

| 概念 | 说明 |
| ---- | ---- |
| Map | 地图实例，管理所有图层和视图 |
| View | 视图，控制中心点、缩放级别、投影 |
| Layer | 图层，分底图（Tile）和矢量（Vector） |
| Source | 数据源，决定图层的数据从哪来 |
| Feature | 矢量要素，带几何形状（点/线/面）和属性 |

关系：**Map 包含 View 和多个 Layer，每个 Layer 绑定一个 Source，Source 里装 Feature**。

## 二、最小示例

```js
import Map from 'ol/Map'
import View from 'ol/View'
import TileLayer from 'ol/layer/Tile'
import OSM from 'ol/source/OSM'
import { fromLonLat } from 'ol/proj'

const map = new Map({
  target: 'map',                       // 容器 div 的 id
  layers: [
    new TileLayer({ source: new OSM() }) // OpenStreetMap 底图
  ],
  view: new View({
    center: fromLonLat([116.4, 39.9]),  // 经纬度转投影坐标
    zoom: 10
  })
})
```

这里有个关键点：OL 内部用投影坐标（默认 EPSG:3857），而 GPS 给的是经纬度（EPSG:4326），所以要用 `fromLonLat()` 转换。反之用 `toLonLat()`。

## 三、坐标系

- **EPSG:4326**：WGS84 经纬度，GPS 数据、接口返回的常见格式
- **EPSG:3857**：Web 墨卡托，Web 地图通用投影，OL 默认

```js
import { fromLonLat, toLonLat, transform } from 'ol/proj'

fromLonLat([116.4, 39.9])                       // 经纬度 → 墨卡托
toLonLat([12954000, 4860000])                   // 墨卡托 → 经纬度
transform([x, y], 'EPSG:4326', 'EPSG:3857')     // 任意转换
```

国内还有 GCJ-02（高德/腾讯）、BD-09（百度）等偏移坐标系，对接国内地图 API 时要先做纠偏，否则点位会偏移几百米。

## 四、矢量图形与样式

```js
import VectorLayer from 'ol/layer/Vector'
import VectorSource from 'ol/source/Vector'
import Feature from 'ol/Feature'
import Point from 'ol/geom/Point'
import { Style, Circle, Fill, Stroke } from 'ol/style'

const feature = new Feature(new Point(fromLonLat([116.4, 39.9])))
feature.set('name', '北京')   // 挂自定义属性

const layer = new VectorLayer({
  source: new VectorSource({ features: [feature] }),
  style: new Style({
    image: new Circle({
      radius: 8,
      fill: new Fill({ color: '#f00' }),
      stroke: new Stroke({ color: '#fff', width: 2 })
    })
  })
})
map.addLayer(layer)
```

面的样式用 `Stroke` 画线、`Fill` 填色；标注文字用 `Text`。样式可以是函数，根据 feature 属性动态返回——这就是「属性驱动样式」的基础。

## 五、交互

```js
import Draw from 'ol/interaction/Draw'
import Modify from 'ol/interaction/Modify'

// 绘制工具：点 / 线 / 面
const draw = new Draw({ source: vectorSource, type: 'Polygon' })
map.addInteraction(draw)

draw.on('drawend', (e) => {
  console.log('画了一个面', e.feature)
})

// 编辑已有图形
map.addInteraction(new Modify({ source: vectorSource }))
```

「点线面采集」就是基于 `Draw` + `Modify` 实现的，配合 `drawend` 事件就能拿到绘制完成的几何对象。

## 六、空间查询

OL 自带一些几何运算，复杂的拓扑判断配合 Turf.js 更方便：

```js
// 判断点在不在面内
import { booleanPointInPolygon } from '@turf/turf'

const hit = booleanPointInPolygon(point, polygon)
```

更复杂的空间判断（如缓冲区分析、拓扑关系）可以配合 Turf.js 这类专门的几何库来做。
