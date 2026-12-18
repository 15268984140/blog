---
title: js 树过滤（保留树结构和不保留树结构）
category:
  - 前端
tag:
  - javascript
  - 树结构
date: 2024-10-11
sticky: false
star: false
article: true
timeline: true
---

> 原文：[js 树过滤（保留树结构和不保留树结构）](https://blog.csdn.net/qq_40596257/article/details/142859905)，2024-10-11 发表于 CSDN。

## 保留树结构过滤

```javascript
function filterTreeNodes(nodes, filterFn) {
  return nodes
    .map(node => {
      const newNode = { ...node };
      if (newNode.children) {
        newNode.children = filterTreeNodes(newNode.children, filterFn);
      }
      return newNode;
    })
    .filter(node => filterFn(node) || (node.children && node.children.length > 0));
}

// 过滤函数，例子中根据节点的 label 进行过滤
const filterFn = node => node.label.includes('1');

const filteredTree = filterTreeNodes(treeData, filterFn);
console.log(filteredTree);
```

## 不需要保留树结构的

```javascript
function filterTreeNodesToFlatList(nodes, filterFn) {
  let result = [];
  nodes.forEach(node => {
    if (filterFn(node)) {
      result.push(node); // 符合条件的节点直接添加到结果数组中
    }
    if (node.children && node.children.length > 0) {
      result = result.concat(filterTreeNodesToFlatList(node.children, filterFn)); // 递归处理子节点
    }
  });
  return result;
}

// 过滤函数，例子中根据节点的 label 进行过滤
const filterFn = node => node.label.includes('1');

const flatFilteredNodes = filterTreeNodesToFlatList(treeData, filterFn);
console.log(flatFilteredNodes);
```
