---
category:
  - 后端
tag:
  - python

sticky: false
star: false
article: true
timeline: true
---

# Python 基础

## 一、环境与运行

```bash
python3 --version
python3 hello.py
python3 -m pip install requests
```

虚拟环境隔离依赖：

```bash
python3 -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip freeze > requirements.txt
pip install -r requirements.txt
```

直接输 `python3` 进 REPL，适合临时验证代码。

## 二、注释与编码

```python
# 单行注释

"""
多行注释
或函数文档字符串
"""
```

源文件默认 UTF-8，中文不用额外声明。第一行写 shebang 可以直接执行脚本：

```python
#!/usr/bin/env python3
```

## 三、变量与数据类型

变量无需声明类型。

```python
name = "Tom"        # str
age = 18            # int
price = 9.9         # float
is_ok = True        # bool
nothing = None      # NoneType
```

`type()` 看类型，`isinstance()` 判断类型：

```python
type(18)                    # <class 'int'>
isinstance(18, int)         # True
```

基本类型：`int`、`float`、`str`、`bool`、`None`。容器类型：`list`、`tuple`、`dict`、`set`。

`None` 表示空值，和 0、空字符串、空列表不同，判断时用 `is None`。

## 四、运算符

```python
# 算术
7 / 2      # 3.5
7 // 2     # 3，整除
7 % 2      # 1，取余
2 ** 3     # 8，幂

# 比较：== != > < >= <=
# 逻辑：and or not
# 成员：in / not in
"a" in "cat"        # True
3 in [1, 2, 3]      # True

# 身份：is / is not，比较内存地址
a is None

# 位运算：& | ^ ~ << >>
5 & 3      # 1
1 << 3     # 8
```

`==` 比较值，`is` 比较是不是同一个对象。

链式比较：

```python
0 < x < 10     # 等价于 0 < x and x < 10
```

## 五、输入输出

```python
name = input("请输入名字：")   # 返回字符串
age = int(input("年龄："))

print("hello")
print("a", "b", sep="-", end="\n")   # a-b
```

`input()` 读到的都是字符串，要数字得自己转。

## 六、流程控制

```python
if score >= 90:
    print("优秀")
elif score >= 60:
    print("及格")
else:
    print("不及格")

for i in range(5):        # 0 1 2 3 4
    print(i)

for i in range(1, 10, 2): # 起点、终点、步长
    print(i)

for item in ["a", "b"]:
    print(item)

i = 0
while i < 5:
    i += 1
```

缩进（通常 4 空格）表示代码块，不用大括号。

`break` 跳出循环，`continue` 跳过本次。循环后的 `else` 在没有 `break` 时执行：

```python
for i in range(3):
    if i == 5:
        break
else:
    print("循环正常结束")
```

`pass` 是空语句，占位用。

## 七、列表 list

有序、可变。

```python
nums = [1, 2, 3]
nums = list(range(5))

nums.append(4)           # 尾部添加
nums.insert(0, 0)        # 指定位置插入
nums.extend([5, 6])      # 追加多个
nums.pop()               # 删除并返回尾部元素
nums.remove(2)           # 删除指定值的第一个
del nums[0]

nums[0]                  # 第一个
nums[-1]                 # 最后一个
nums[1:3]                # 切片 [2, 3]
nums[::2]                # 步长切片
nums[::-1]               # 反转
len(nums)
```

切片是左闭右开，`list[:]` 得到浅拷贝。

## 八、元组 tuple

有序、不可变。

```python
point = (1, 2)
x, y = point             # 解包

single = (1,)            # 单元素元组要加逗号
```

不可变指元素引用不能换，元素本身是可变对象时仍能改内部：

```python
t = ([1, 2], 3)
t[0].append(3)           # 可以
```

## 九、字典 dict

键值对，键必须可哈希。

```python
user = {"name": "Tom", "age": 18}
user = dict(name="Tom", age=18)

user["name"]             # "Tom"
user["city"] = "Beijing" # 新增
user.get("sex", "未知")   # 安全取值
user.setdefault("sex", "男")
del user["age"]
user.pop("age", None)

"name" in user           # 判断键是否存在
len(user)

for k, v in user.items():
    print(k, v)

for k in user.keys():
    pass

for v in user.values():
    pass
```

Python 3.7+ 字典保持插入顺序。

## 十、集合 set

无序、去重。

```python
s = {1, 2, 2, 3}    # {1, 2, 3}
s = set([1, 2, 3])

s.add(4)
s.remove(4)
s.discard(4)        # 不存在不报错

s & {2, 4}          # 交集
s | {2, 4}          # 并集
s - {2}             # 差集
s ^ {2, 4}          # 对称差集
```

## 十一、字符串

```python
s = "hello"
s.upper()
s.lower()
s.strip()
s.split(",")
",".join(["a", "b"])
s.replace("h", "H")
s.find("ll")
s.startswith("he")
s.count("l")
len(s)
s[0]
s[1:3]
```

f-string 格式化：

```python
name = "Tom"
age = 18
f"{name} is {age}"
f"{age:03d}"         # 018，补零
f"{3.14159:.2f}"     # 3.14
```

字符串不可变，方法都返回新字符串。转义用 `\`，原始字符串用 `r"..."`。

## 十二、函数

```python
def add(a, b):
    return a + b

def greet(name="访客"):
    return f"你好，{name}"

def min_max(nums):
    return min(nums), max(nums)   # 返回元组

lo, hi = min_max([1, 2, 3])
```

参数类型：

```python
def demo(a, b=2, *args, **kwargs):
    pass
```

- `a`：位置参数
- `b=2`：默认参数
- `*args`：可变位置参数，收到元组
- `**kwargs`：可变关键字参数，收到字典

关键字参数调用：

```python
greet(name="Tom")
```

默认参数不要用可变对象：

```python
def bad(items=[]):    # 多次调用共享同一个列表
    items.append(1)
    return items

def good(items=None):
    items = items or []
    items.append(1)
    return items
```

匿名函数：`lambda x: x * 2`。

变量作用域遵循 LEGB：Local → Enclosing → Global → Built-in。函数内改全局变量要 `global`，改外层函数变量要 `nonlocal`。

## 十三、推导式

```python
[x * 2 for x in range(5)]              # [0, 2, 4, 6, 8]
[x for x in range(10) if x % 2 == 0]   # 带条件
[(x, y) for x in range(2) for y in range(2)]  # 嵌套

{x: x * x for x in range(3)}     # 字典推导式
{x for x in [1, 2, 2]}            # 集合推导式，去重
(x for x in range(5))             # 生成器表达式
```

## 十四、面向对象

```python
class Person:
    species = "human"              # 类属性

    def __init__(self, name, age):
        self.name = name           # 实例属性
        self.age = age

    def say_hi(self):
        return f"我是 {self.name}"

    @staticmethod
    def helper():
        pass

    @classmethod
    def create(cls, name):
        return cls(name, 18)

p = Person("Tom", 18)
p.say_hi()
```

`__init__` 是构造方法，`self` 是实例本身。方法第一个参数是 `self`，类方法第一个参数是 `cls`。

继承：

```python
class Student(Person):
    def __init__(self, name, age, school):
        super().__init__(name, age)
        self.school = school

    def say_hi(self):
        return super().say_hi() + "，学生"
```

Python 支持多继承，方法解析顺序看 `__mro__`。

特殊方法：

```python
def __str__(self): ...
def __repr__(self): ...
def __len__(self): ...
def __eq__(self, other): ...
def __call__(self): ...
```

## 十五、模块与包

一个 `.py` 文件是模块，含 `__init__.py` 的目录是包。

```python
import math
import math as m
from math import sqrt
from math import *
```

`__name__` 区分直接运行和被导入：

```python
if __name__ == "__main__":
    main()
```

模块搜索路径在 `sys.path` 里，当前目录排第一。

## 十六、文件操作

```python
with open("a.txt", "r", encoding="utf-8") as f:
    content = f.read()

with open("a.txt", encoding="utf-8") as f:
    for line in f:
        print(line.strip())

with open("b.txt", "w", encoding="utf-8") as f:
    f.write("hello")
```

模式：`r` 读、`w` 写覆盖、`a` 追加、`b` 二进制、`+` 读写。

`with` 自动关闭文件，等同于手动 `try/finally`。

## 十七、异常处理

```python
try:
    result = 10 / 0
except ZeroDivisionError as e:
    print("除数不能为 0", e)
except (ValueError, TypeError) as e:
    print("其他错误", e)
except Exception as e:
    print("兜底", e)
else:
    print("无异常时执行")
finally:
    print("无论是否异常都执行")
```

异常层次：`BaseException` → `Exception` → 各种具体异常。`KeyboardInterrupt` 和 `SystemExit` 直接继承 `BaseException`，不被 `except Exception` 捕获。

主动抛异常：

```python
raise ValueError("参数错误")
raise ValueError("参数错误") from e
```

自定义异常继承 `Exception`：

```python
class MyError(Exception):
    pass
```

## 十八、常用内置函数

| 函数 | 作用 |
| ---- | ---- |
| `len` | 长度 |
| `range` | 生成整数序列 |
| `enumerate` | 带索引遍历 |
| `zip` | 打包多个可迭代对象 |
| `sorted` | 排序，返回新列表 |
| `reversed` | 反转迭代器 |
| `sum` / `min` / `max` | 求和 / 最小 / 最大 |
| `map` / `filter` | 映射 / 过滤 |
| `any` / `all` | 任一 / 全部满足 |
| `abs` / `round` | 绝对值 / 四舍五入 |
| `isinstance` | 类型判断 |
| `id` / `hash` | 内存地址 / 哈希值 |

```python
for i, name in enumerate(["a", "b"]):
    print(i, name)

list(zip([1, 2], ["a", "b"]))   # [(1, 'a'), (2, 'b')]
```
