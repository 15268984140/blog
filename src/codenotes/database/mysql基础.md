---
category:
  - 后端
tag:
  - mysql
  - 数据库

sticky: false
star: false
article: true
timeline: true
---

# MySQL 基础

MySQL 是关系型数据库，数据以「表」形式存储，表之间可建立关联，用 SQL（Structured Query Language）增删改查。

## 一、基本概念

| 概念 | 说明 |
| ---- | ---- |
| 数据库 database | 表的集合 |
| 表 table | 由行和列组成，类似 Excel |
| 行 row | 一条记录 |
| 列 column | 一个字段，有类型和约束 |
| 主键 primary key | 唯一标识一条记录，不重复、不为空 |

## 二、连接与库操作

```sql
-- 登录
mysql -u root -p

-- 查看所有数据库
SHOW DATABASES;

-- 创建数据库
CREATE DATABASE blog DEFAULT CHARACTER SET utf8mb4;

-- 使用数据库
USE blog;

-- 删除数据库（谨慎！）
DROP DATABASE blog;
```

建议用 `utf8mb4` 字符集，它是 `utf8` 的超集，完整支持 emoji 等四字节字符。

## 三、表的操作（DDL）

```sql
-- 建表
CREATE TABLE user (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  age INT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 查看表结构
DESC user;

-- 修改表
ALTER TABLE user ADD COLUMN email VARCHAR(100);
ALTER TABLE user MODIFY COLUMN age INT NOT NULL;

-- 删表（谨慎！）
DROP TABLE user;
```

常见字段类型：`INT`、`VARCHAR(n)`、`TEXT`、`DATETIME`、`DECIMAL(m,n)`（精确小数，适合金额）。

## 四、增删改查（CRUD）

```sql
-- 增
INSERT INTO user (username, age) VALUES ('张三', 18);
INSERT INTO user (username, age) VALUES ('李四', 20), ('王五', 22);

-- 删（一定要带 WHERE，否则清空整张表）
DELETE FROM user WHERE id = 1;

-- 改（同样要带 WHERE）
UPDATE user SET age = 19 WHERE username = '张三';

-- 查
SELECT * FROM user;
SELECT id, username FROM user WHERE age > 18;
```

::: danger
`DELETE FROM user` 和 `UPDATE user SET ...` 不带 `WHERE` 会作用于**全表**，这是新手最常犯的致命错误。执行前先想一遍条件写没写。
:::

## 五、条件查询

```sql
-- 比较与逻辑
SELECT * FROM user WHERE age >= 18 AND age < 30;
SELECT * FROM user WHERE username LIKE '%张%';   -- 模糊查询
SELECT * FROM user WHERE age IN (18, 20, 22);

-- 排序
SELECT * FROM user ORDER BY age DESC;            -- 降序，ASC 为升序

-- 分页：从索引 0 开始取 10 条
SELECT * FROM user LIMIT 0, 10;

-- 聚合与分组
SELECT COUNT(*) FROM user;                       -- 总数
SELECT age, COUNT(*) FROM user GROUP BY age;     -- 按年龄分组统计
SELECT age, COUNT(*) c FROM user GROUP BY age HAVING c > 1;
```

`WHERE` 过滤**原始记录**，`HAVING` 过滤**分组后的结果**。

## 六、联表查询 JOIN

当数据分散在多张表时，用 JOIN 关联：

```sql
-- 内连接：只取两边都匹配上的记录
SELECT u.username, o.order_no
FROM user u
INNER JOIN order o ON u.id = o.user_id;

-- 左连接：左表记录全保留，右表没匹配上则补 NULL
SELECT u.username, o.order_no
FROM user u
LEFT JOIN order o ON u.id = o.user_id;
```

多用 `LEFT JOIN`，它不会丢主表数据。

## 七、索引简介

索引就像书的目录，能大幅加快查询速度，代价是占用额外空间、拖慢写入。

```sql
CREATE INDEX idx_username ON user(username);
SHOW INDEX FROM user;
```

原则：**在经常用于 WHERE、ORDER BY、JOIN 的字段上建索引**。但不要滥用，索引越多写入越慢。另外要注意「最左前缀原则」——联合索引 `(a, b)` 能加速 `WHERE a=1`，但不能加速 `WHERE b=1`。

## 八、事务

事务保证一组操作要么全部成功，要么全部失败回滚。

```sql
START TRANSACTION;
UPDATE account SET balance = balance - 100 WHERE id = 1;
UPDATE account SET balance = balance + 100 WHERE id = 2;
COMMIT;   -- 提交；出错时用 ROLLBACK 回滚
```

事务的四个特性 ACID：原子性（Atomicity）、一致性（Consistency）、隔离性（Isolation）、持久性（Durability）。转账是最经典的例子。
