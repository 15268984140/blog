---
title: threejs 创建 2D 标签（多行文字），实时定位
category:
  - 前端
tag:
  - threejs
  - 三维可视化
date: 2026-03-02
sticky: false
star: false
article: true
timeline: true
---

> 原文：[threejs 创建2D标签(多行文字)，实时定位](https://blog.csdn.net/qq_40596257/article/details/158580184)，2026-03-02 发表于 CSDN。
>
> threejs 使用 CSS2DObject 和 CSS2DRenderer 创建文字标签，监听控制器 change 事件来解决场景缩放后标签和模型分离或重叠的问题。

## 1、初始化 CSS2DRenderer

```TypeScript
private initCSS2DRenderer() {
    this.css2DRenderer = new CSS2DRenderer();
    this.css2DRenderer.setSize(this.dom.clientWidth, this.dom.clientHeight);

    // 设置样式，使其叠加在 canvas 上
    this.css2DRenderer.domElement.style.position = "absolute";
    this.css2DRenderer.domElement.style.top = "0px";
    this.css2DRenderer.domElement.style.left = "0px";
    this.css2DRenderer.domElement.style.pointerEvents = "none"; // 让鼠标事件穿透标签

    this.dom.appendChild(this.css2DRenderer.domElement);
  }
```

## 2、在动画帧渲染

```TypeScript
this.css2DRenderer.render(this.scene, this.camera);
```

## 3、resize 事件中设置

```TypeScript
this.css2DRenderer.setSize(this.width, this.height);
```

## 4、创建 dom

```TypeScript
/**
 * 创建多行文本标签
 * @param lines 文本行配置数组
 * @param containerStyle 父容器样式
 * @returns HTMLElement
 */
export const createLabel = (
  lines: Array<{
    text: string;
    style?: {
      color?: string;
      fontSize?: string;
      fontWeight?: string;
      backgroundColor?: string;
      padding?: string;
      margin?: string;
      textAlign?: string;
    };
  }>,
  containerStyle?: {
    backgroundColor?: string;
    padding?: string;
    borderRadius?: string;
    border?: string;
    boxShadow?: string;
  }
): HTMLElement => {
  // 1. 创建父容器
  const container = document.createElement("div");

  // 2. 设置父容器样式
  container.style.display = "flex";
  container.style.flexDirection = "column";
  container.style.pointerEvents = "none";
  container.style.userSelect = "none";

  if (containerStyle) {
    if (containerStyle.backgroundColor) {
      container.style.backgroundColor = containerStyle.backgroundColor;
    }
    if (containerStyle.padding) {
      container.style.padding = containerStyle.padding;
    }
    if (containerStyle.borderRadius) {
      container.style.borderRadius = containerStyle.borderRadius;
    }
    if (containerStyle.border) {
      container.style.border = containerStyle.border;
    }
    if (containerStyle.boxShadow) {
      container.style.boxShadow = containerStyle.boxShadow;
    }
  } else {
    // 默认父容器样式
    container.style.backgroundColor = "rgba(0, 555, 0, 0.7)";
    container.style.padding = "4px 8px";
    container.style.borderRadius = "4px";
  }

  // 3. 添加每一行文字
  lines.forEach((line, index) => {
    const lineElement = document.createElement("div");
    lineElement.textContent = line.text;

    // 基础样式
    lineElement.style.color = "white";
    lineElement.style.fontSize = "14px";

    // 覆盖行样式
    if (line.style) {
      if (line.style.color) lineElement.style.color = line.style.color;
      if (line.style.fontSize) lineElement.style.fontSize = line.style.fontSize;
      if (line.style.fontWeight)
        lineElement.style.fontWeight = line.style.fontWeight;
      if (line.style.backgroundColor)
        lineElement.style.backgroundColor = line.style.backgroundColor;
      if (line.style.padding) lineElement.style.padding = line.style.padding;
      if (line.style.margin) lineElement.style.margin = line.style.margin;
      if (line.style.textAlign)
        lineElement.style.textAlign = line.style.textAlign;
    }

    container.appendChild(lineElement);
  });

  return container;
};
```

## 5、创建标签

```TypeScript
public addLabelToMesh(
    mesh: Object3D,
    element: HTMLElement,
    offsetY: number = 0.2
  ) {
    const label = new CSS2DObject(element);
    const labelInfo = {
      mesh: mesh,
      offsetY: offsetY,
    };
    this.labels.set(label, labelInfo);
    this.updateLabelsPosition();
    mesh.add(label);
  }
```

## 6、辅助函数

```TypeScript
/**
   * 标签像素转世界单位
   * @param pixelSize
   * @param label
   * @returns
   */
  private pixelToWorldUnits(pixelSize: number, label: CSS2DObject): number {
    // 获取标签的世界位置
    const worldPos = label.getWorldPosition(new THREE.Vector3());

    // 计算相机到标签的距离
    const distance = this.camera.position.distanceTo(worldPos);

    // 计算视场角
    const fov = (this.camera.fov * Math.PI) / 180;

    // 计算在distance距离处，屏幕高度对应的世界单位
    const worldHeightAtDistance = 2 * distance * Math.tan(fov / 2);

    // 像素到世界单位的比例
    const pixelsPerWorldUnit = this.height / worldHeightAtDistance;

    // 返回像素对应的世界单位
    return pixelSize / pixelsPerWorldUnit;
  }

  /**
   * 更新所有标签位置
   */
  private updateLabelsPosition() {
    this.labels.forEach((info, label) => {
      const bbox = new THREE.Box3().setFromObject(info.mesh);
      requestAnimationFrame(() => {
        const lableHeight = this.pixelToWorldUnits(
          label.element.offsetHeight,
          label
        );
        const modelTopY = bbox.max.y + info.offsetY + lableHeight / 2;
        label.position.set(0, modelTopY, 0);
      });
    });
  }
```

调用 `addLabelToMesh` 传入模型就可以添加标签到模型上，然后监听 OrbitControls 的 change 事件，可以解决场景变化标签不同步问题。注意：创建标签的时候需要把标签和对应模型存储起来，以便更新。

```TypeScript
this.controls.addEventListener("change", () => {
   this.updateLabelsPosition();
});
```
