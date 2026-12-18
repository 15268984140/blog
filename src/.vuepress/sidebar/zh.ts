/*
 * @Autor: curry
 * @Description:
 * @Date: 2022-12-03 22:11:32
 */
import { sidebar } from "vuepress-theme-hope";

export const zhSidebar = sidebar({
    // 代码笔记的侧边栏
  "/codenotes/": [
    {
      text: "vue",
      icon: "vue",
      collapsible: true,
      prefix: "/codenotes/vue/",
      children: [
        {
          text: "vue基础",
          icon: "write",
          link: "vue基础.md",
        },
        {
          text: "vue进阶",
          icon: "write",
          link: "vue进阶.md",
        },
        {
          text: "vue-router基础",
          icon: "write",
          link: "vue-router基础.md",
        },
        {
          text: "pinia基础",
          icon: "write",
          link: "pinia基础.md",
        },
      ],
    },
    {
      text: "js",
      icon: "javascript",
      collapsible: true,
      prefix: "/codenotes/js/",
      children: [
        {
          text: "js基础",
          icon: "write",
          link: "js基础.md",
        },
        {
          text: "js进阶",
          icon: "write",
          link: "js进阶.md",
        },
        {
          text: "DOM 与浏览器 API",
          icon: "write",
          link: "dom与浏览器api.md",
        },
      ],
    },
    {
      text: "html",
      icon: "html",
      collapsible: true,
      prefix: "/codenotes/html/",
      children: [
        {
          text: "html基础",
          icon: "write",
          link: "html基础.md",
        },
      ],
    },
    {
      text: "小程序",
      icon: "wechat",
      collapsible: true,
      prefix: "/codenotes/miniprogram/",
      children: [
        {
          text: "小程序基础",
          icon: "write",
          link: "小程序基础.md",
        },
      ],
    },
    {
      text: "threejs",
      icon: "box",
      collapsible: true,
      prefix: "/codenotes/threejs/",
      children: [
        {
          text: "threejs基础",
          icon: "write",
          link: "threejs基础.md",
        },
      ],
    },
    {
      text: "openlayers",
      icon: "map",
      collapsible: true,
      prefix: "/codenotes/openlayers/",
      children: [
        {
          text: "openlayers基础",
          icon: "write",
          link: "openlayers基础.md",
        },
      ],
    },
    {
      text: "数据库",
      icon: "mysql",
      collapsible: true,
      prefix: "/codenotes/database/",
      children: [
        {
          text: "mysql基础",
          icon: "write",
          link: "mysql基础.md",
        },
      ],
    },
    {
      text: "java",
      icon: "tool",
      collapsible: true,
      prefix: "/codenotes/java/",
      children: [
        {
          text: "java基础",
          icon: "write",
          link: "java基础.md",
        },
      ],
    },
    {
      text: "node",
      icon: "nodeJS",
      collapsible: true,
      prefix: "/codenotes/node/",
      children: [
        {
          text: "node基础",
          icon: "write",
          link: "node基础.md",
        },
        {
          text: "node进阶",
          icon: "write",
          link: "node进阶.md",
        },
        {
          text: "express基础",
          icon: "write",
          link: "express基础.md",
        },
      ],
    },
    {
      text: "python",
      icon: "python",
      collapsible: true,
      prefix: "/codenotes/python/",
      children: [
        {
          text: "python基础",
          icon: "write",
          link: "python基础.md",
        },
        {
          text: "python进阶",
          icon: "write",
          link: "python进阶.md",
        },
        {
          text: "python标准库",
          icon: "write",
          link: "python标准库.md",
        },
      ],
    },
    {
      text: "typescript",
      icon: "typescript",
      collapsible: true,
      prefix: "/codenotes/typescript/",
      children: [
        {
          text: "typescript基础",
          icon: "write",
          link: "typescript基础.md",
        },
      ],
    },
    {
      text: "nest",
      icon: "api",
      collapsible: true,
      prefix: "/codenotes/nest/",
      children: [
        {
          text: "nest基础",
          icon: "write",
          link: "nest基础.md",
        },
      ],
    },
    {
      text: "ragflow",
      icon: "code",
      collapsible: true,
      prefix: "/codenotes/ragflow/",
      children: [
        {
          text: "RAGFlow 基础",
          icon: "write",
          link: "ragflow基础.md",
        },
      ],
    },
    {
      text: "算法",
      icon: "calculate",
      collapsible: true,
      prefix: "/codenotes/algorithm/",
      children: [
        {
          text: "算法基础",
          icon: "write",
          link: "算法基础.md",
        },
        {
          text: "排序与查找",
          icon: "write",
          link: "排序与查找.md",
        },
        {
          text: "树",
          icon: "write",
          link: "树.md",
        },
        {
          text: "图",
          icon: "write",
          link: "图.md",
        },
        {
          text: "递归与分治",
          icon: "write",
          link: "递归与分治.md",
        },
      ],
    },
    {
      text: "在线技术文档",
      icon: "read",
      collapsible: true,
      prefix: "/codenotes/cookbook/",
      children: ["README.md"],
    },
  ],
});
