import{_ as l}from"./_plugin-vue_export-helper.cdc0426e.js";import{o as s,c as d,b as e,d as n,e as r,f as a,r as t}from"./app.d4e29945.js";const v={},c={href:"https://blog.csdn.net/qq_40596257/article/details/158580184",target:"_blank",rel:"noopener noreferrer"},o=e("p",null,"threejs 使用 CSS2DObject 和 CSS2DRenderer 创建文字标签，监听控制器 change 事件来解决场景缩放后标签和模型分离或重叠的问题。",-1),u=a(`<h2 id="_1、初始化-css2drenderer" tabindex="-1"><a class="header-anchor" href="#_1、初始化-css2drenderer" aria-hidden="true">#</a> 1、初始化 CSS2DRenderer</h2><div class="language-TypeScript line-numbers-mode" data-ext="TypeScript"><pre class="language-TypeScript"><code>private initCSS2DRenderer() {
    this.css2DRenderer = new CSS2DRenderer();
    this.css2DRenderer.setSize(this.dom.clientWidth, this.dom.clientHeight);

    // 设置样式，使其叠加在 canvas 上
    this.css2DRenderer.domElement.style.position = &quot;absolute&quot;;
    this.css2DRenderer.domElement.style.top = &quot;0px&quot;;
    this.css2DRenderer.domElement.style.left = &quot;0px&quot;;
    this.css2DRenderer.domElement.style.pointerEvents = &quot;none&quot;; // 让鼠标事件穿透标签

    this.dom.appendChild(this.css2DRenderer.domElement);
  }
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_2、在动画帧渲染" tabindex="-1"><a class="header-anchor" href="#_2、在动画帧渲染" aria-hidden="true">#</a> 2、在动画帧渲染</h2><div class="language-TypeScript line-numbers-mode" data-ext="TypeScript"><pre class="language-TypeScript"><code>this.css2DRenderer.render(this.scene, this.camera);
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div></div></div><h2 id="_3、resize-事件中设置" tabindex="-1"><a class="header-anchor" href="#_3、resize-事件中设置" aria-hidden="true">#</a> 3、resize 事件中设置</h2><div class="language-TypeScript line-numbers-mode" data-ext="TypeScript"><pre class="language-TypeScript"><code>this.css2DRenderer.setSize(this.width, this.height);
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div></div></div><h2 id="_4、创建-dom" tabindex="-1"><a class="header-anchor" href="#_4、创建-dom" aria-hidden="true">#</a> 4、创建 dom</h2><div class="language-TypeScript line-numbers-mode" data-ext="TypeScript"><pre class="language-TypeScript"><code>/**
 * 创建多行文本标签
 * @param lines 文本行配置数组
 * @param containerStyle 父容器样式
 * @returns HTMLElement
 */
export const createLabel = (
  lines: Array&lt;{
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
  }&gt;,
  containerStyle?: {
    backgroundColor?: string;
    padding?: string;
    borderRadius?: string;
    border?: string;
    boxShadow?: string;
  }
): HTMLElement =&gt; {
  // 1. 创建父容器
  const container = document.createElement(&quot;div&quot;);

  // 2. 设置父容器样式
  container.style.display = &quot;flex&quot;;
  container.style.flexDirection = &quot;column&quot;;
  container.style.pointerEvents = &quot;none&quot;;
  container.style.userSelect = &quot;none&quot;;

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
    container.style.backgroundColor = &quot;rgba(0, 555, 0, 0.7)&quot;;
    container.style.padding = &quot;4px 8px&quot;;
    container.style.borderRadius = &quot;4px&quot;;
  }

  // 3. 添加每一行文字
  lines.forEach((line, index) =&gt; {
    const lineElement = document.createElement(&quot;div&quot;);
    lineElement.textContent = line.text;

    // 基础样式
    lineElement.style.color = &quot;white&quot;;
    lineElement.style.fontSize = &quot;14px&quot;;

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
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_5、创建标签" tabindex="-1"><a class="header-anchor" href="#_5、创建标签" aria-hidden="true">#</a> 5、创建标签</h2><div class="language-TypeScript line-numbers-mode" data-ext="TypeScript"><pre class="language-TypeScript"><code>public addLabelToMesh(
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
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_6、辅助函数" tabindex="-1"><a class="header-anchor" href="#_6、辅助函数" aria-hidden="true">#</a> 6、辅助函数</h2><div class="language-TypeScript line-numbers-mode" data-ext="TypeScript"><pre class="language-TypeScript"><code>/**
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
    this.labels.forEach((info, label) =&gt; {
      const bbox = new THREE.Box3().setFromObject(info.mesh);
      requestAnimationFrame(() =&gt; {
        const lableHeight = this.pixelToWorldUnits(
          label.element.offsetHeight,
          label
        );
        const modelTopY = bbox.max.y + info.offsetY + lableHeight / 2;
        label.position.set(0, modelTopY, 0);
      });
    });
  }
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>调用 <code>addLabelToMesh</code> 传入模型就可以添加标签到模型上，然后监听 OrbitControls 的 change 事件，可以解决场景变化标签不同步问题。注意：创建标签的时候需要把标签和对应模型存储起来，以便更新。</p><div class="language-TypeScript line-numbers-mode" data-ext="TypeScript"><pre class="language-TypeScript"><code>this.controls.addEventListener(&quot;change&quot;, () =&gt; {
   this.updateLabelsPosition();
});
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,14);function m(b,h){const i=t("ExternalLinkIcon");return s(),d("div",null,[e("blockquote",null,[e("p",null,[n("原文："),e("a",c,[n("threejs 创建2D标签(多行文字)，实时定位"),r(i)]),n("，2026-03-02 发表于 CSDN。")]),o]),u])}const y=l(v,[["render",m],["__file","threejs创建2D标签.html.vue"]]);export{y as default};
