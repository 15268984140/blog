---
category:
  - 后端
tag:
  - ragflow
  - ai

sticky: false
star: false
article: true
timeline: true
---

# RAGFlow 与企业级知识库

RAGFlow 是开源的 RAG（Retrieval-Augmented Generation，检索增强生成）引擎，把文档解析、向量化、检索和大模型生成串成一条链路。

## 一、什么是 RAG

大模型有**知识截止日期**和**幻觉**两个问题。RAG 的思路：回答前先从文档库检索相关资料，把资料连同问题一起喂给模型。

```
用户提问 → 向量检索相关文档 → 拼接上下文 → 大模型生成答案 → 返回（附上出处）
```

好处：

- 答案基于真实文档，减少胡编
- 企业私有数据不用训练模型，改文档即可更新知识
- 可以给出引用来源，方便溯源

## 二、核心流程

| 阶段 | 做什么 |
| ---- | ---- |
| 文档解析 | PDF/Word/Excel → 文本，保留表格、标题结构 |
| 切片 Chunk | 长文档切成语义完整的小块 |
| 向量化 Embedding | 文本 → 向量，存入向量数据库 |
| 检索 Retrieval | 问题向量化 → 相似度搜索 → 召回 Top-K 块 |
| 重排 Rerank | 对召回结果重新排序，挑最相关的 |
| 生成 Generation | 上下文 + 问题 → LLM → 答案 |

效果关键在**文档解析质量**和**切片策略**。

## 三、RAGFlow 的特点

- **深度文档理解**：对 PDF 的排版、表格、图片有专门的解析，比朴素切分准确
- **可视化切片**：可以人工查看和调整 chunk，这在企业场景很重要
- **混合检索**：向量检索 + 关键词检索结合
- **引用溯源**：答案能标注来自哪份文档的第几页
- **Agent 能力**：支持工作流编排，做复杂问答

## 四、调用 API

```python
import requests

base = "http://localhost:9380/api/v1"

# 创建知识库
resp = requests.post(f"{base}/datasets", json={"name": "产品手册"})
dataset_id = resp.json()["data"]["id"]

# 上传文档
files = {"file": open("manual.pdf", "rb")}
resp = requests.post(
    f"{base}/datasets/{dataset_id}/documents",
    files=files
)

# 发起问答
resp = requests.post(f"{base}/chats/{chat_id}/completions", json={
    "question": "怎么重置密码？",
    "stream": False
})
print(resp.json()["answer"])
```

实际集成时用 FastAPI 包一层，把 RAGFlow 的能力封装成自己的业务接口，前端只感知你的 API。

## 五、搭建客服问答系统的要点

- **文档质量**：先整理好 FAQ 和手册，别把杂乱无章的文档直接丢进去
- **切片大小**：太小丢上下文，太大引入噪声，一般 200-500 字，按文档类型调
- **召回数量**：Top-K 通常 3-5，配合 rerank 模型提精度
- **兜底策略**：检索不到相关内容时，明确回答「没找到」，并转人工，别让模型硬编
- **提示词设计**：system prompt 里要求「只基于参考资料回答」，约束模型行为
- **效果评估**：准备一批测试问题，定期评估准确率和召回率

## 六、与纯大模型调用的区别

| 维度 | 纯 LLM | RAG |
| ---- | ---- | ---- |
| 知识来源 | 模型参数 | 外部文档库 |
| 更新成本 | 重新训练/微调 | 改文档即可 |
| 私有数据 | 需微调 | 直接上传 |
| 溯源 | 无 | 有引用出处 |

文档频繁变化的场景适合用 RAG，不必反复微调模型。

## 七、常见坑

- 表格类 PDF 解析后结构错乱 → 换解析策略或预处理
- 召回的内容看着相关但答非所问 → 加 rerank、优化 prompt
- 中文检索效果差 → 换中文 embedding 模型
- 响应慢 → 向量库加索引、结果缓存、流式输出
