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

# Python 标准库

## 一、os 与 sys

```python
import os
import sys

os.getcwd()                   # 当前工作目录
os.listdir(".")               # 目录内容
os.path.join("a", "b.txt")    # 路径拼接
os.path.exists("a.txt")
os.path.isfile("a.txt")
os.path.isdir("a")
os.makedirs("a/b", exist_ok=True)
os.remove("a.txt")
os.rename("a", "b")

sys.argv                      # 命令行参数列表
sys.exit(1)                   # 退出程序
sys.path                      # 模块搜索路径
sys.version
```

环境变量：

```python
os.environ.get("HOME")
os.environ["DEBUG"] = "1"
```

## 二、pathlib

面向对象的路径操作，比 `os.path` 清晰。

```python
from pathlib import Path

p = Path("data") / "a.txt"
p.exists()
p.name              # "a.txt"
p.suffix            # ".txt"
p.parent
p.read_text(encoding="utf-8")
p.write_text("hello", encoding="utf-8")

for f in Path(".").glob("*.py"):
    print(f)

for f in Path(".").rglob("*.py"):   # 递归
    print(f)

Path("a/b").mkdir(parents=True, exist_ok=True)
```

## 三、datetime 与 time

```python
from datetime import datetime, date, timedelta

now = datetime.now()
datetime(2026, 1, 1, 12, 0)
now.strftime("%Y-%m-%d %H:%M:%S")
datetime.strptime("2026-01-01", "%Y-%m-%d")

today = date.today()
tomorrow = today + timedelta(days=1)
(now - other).total_seconds()
```

时间戳：

```python
import time
time.time()          # 秒级时间戳
time.sleep(1)
```

带时区用 `zoneinfo`（Python 3.9+）：

```python
from zoneinfo import ZoneInfo
datetime.now(ZoneInfo("Asia/Shanghai"))
```

## 四、json

```python
import json

data = {"name": "Tom", "age": 18}
s = json.dumps(data, ensure_ascii=False, indent=2)
obj = json.loads(s)

with open("a.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

with open("a.json", encoding="utf-8") as f:
    obj = json.load(f)
```

`ensure_ascii=False` 让中文正常显示。自定义类型用 `default` 参数：

```python
json.dumps(obj, default=lambda o: o.__dict__)
```

`pickle` 能序列化任意 Python 对象，但不安全、不跨语言，只在可信数据间用。

## 五、collections

```python
from collections import Counter, defaultdict, deque, namedtuple, OrderedDict

Counter("abracadabra").most_common(2)
c = Counter([1, 1, 2])
c[1]        # 2

d = defaultdict(list)
d["a"].append(1)     # 键不存在时自动创建 []

q = deque([1, 2, 3])
q.appendleft(0)
q.popleft()

Point = namedtuple("Point", ["x", "y"])
p = Point(1, 2)
p.x

OrderedDict()        # 保持插入顺序，Python 3.7+ 普通 dict 也保序
```

## 六、itertools

迭代器工具，省内存。

```python
from itertools import chain, product, permutations, combinations, repeat

list(chain([1, 2], [3, 4]))            # [1, 2, 3, 4]
list(product([1, 2], ["a", "b"]))      # 笛卡尔积
list(permutations([1, 2, 3], 2))       # 排列
list(combinations([1, 2, 3], 2))       # 组合
list(repeat(1, 3))                     # [1, 1, 1]
```

无限迭代器：`count()`、`cycle()`、`repeat()`。用 `islice` 取前几个：

```python
from itertools import islice, count
list(islice(count(1), 5))       # [1, 2, 3, 4, 5]
```

## 七、functools

```python
from functools import reduce, partial, lru_cache, wraps, cmp_to_key

reduce(lambda x, y: x + y, [1, 2, 3, 4])    # 10

add5 = partial(lambda a, b: a + b, 5)
add5(3)      # 8

@lru_cache(maxsize=128)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

fib.cache_info()     # 命中统计
fib.cache_clear()
```

`partial` 固定部分参数，`wraps` 保留函数元信息，`cmp_to_key` 把比较函数转成 key 函数。

## 八、re 正则表达式

```python
import re

re.match(r"\d+", "123abc")           # 从头匹配
re.search(r"\d+", "abc123")          # 任意位置查找
re.findall(r"\d+", "a1b22c333")      # ["1", "22", "333"]
re.sub(r"\d+", "#", "a1b22")         # "a#b#"
re.split(r",\s*", "a, b, c")

m = re.search(r"(\w+)@(\w+)", "a@b.com")
m.group()      # 完整匹配
m.group(1)     # 第一个捕获组
m.groups()     # 所有捕获组
```

常用模式：

| 写法 | 含义 |
| ---- | ---- |
| `\d` | 数字 |
| `\w` | 字母数字下划线 |
| `\s` | 空白字符 |
| `.` | 任意字符（除换行） |
| `^` / `$` | 开头 / 结尾 |
| `*` / `+` / `?` | 0+ / 1+ / 0 或 1 |
| `{m,n}` | 重复 m 到 n 次 |
| `[abc]` | 字符集合 |

频繁用同一正则先 `compile`：

```python
pattern = re.compile(r"\d+")
pattern.findall("a1b2")
```

标志位：`re.I` 忽略大小写，`re.M` 多行模式，`re.S` 让 `.` 匹配换行。

## 九、logging

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
    filename="app.log"
)

logging.debug("调试")
logging.info("信息")
logging.warning("警告")
logging.error("错误")
logging.critical("严重")
```

级别从低到高：DEBUG < INFO < WARNING < ERROR < CRITICAL，只输出不低于设定级别的日志。

项目里用命名 logger：

```python
logger = logging.getLogger(__name__)
logger.info("xxx")
```

Handler 决定输出到哪（文件、控制台、网络），Formatter 决定格式，Logger 按名层级继承。

## 十、subprocess

调用外部命令：

```python
import subprocess

result = subprocess.run(
    ["ls", "-l"],
    capture_output=True,
    text=True,
    check=True
)
result.stdout
result.returncode

subprocess.run("ls -l", shell=True)
```

`check=True` 时返回码非 0 抛 `CalledProcessError`。`shell=True` 能跑管道，但有命令注入风险，能用列表就不用 shell。

## 十一、urllib 与 http

标准库自带 `urllib` 发请求，第三方常用 `requests`：

```python
from urllib.request import urlopen, Request
from urllib.parse import urlencode, quote

url = "https://example.com?q=" + quote("中文")
with urlopen(url) as resp:
    data = resp.read().decode("utf-8")

req = Request(url, headers={"User-Agent": "Mozilla/5.0"})
```

`http.server` 能快速起一个静态服务器：

```bash
python3 -m http.server 8000
```

## 十二、其他常用模块

```python
import random
random.randint(1, 10)
random.choice(["a", "b"])
random.shuffle(items)

import math
math.pi
math.sqrt(16)
math.ceil(1.2)
math.floor(1.8)

import hashlib
hashlib.md5(b"hello").hexdigest()
hashlib.sha256(b"hello").hexdigest()

import uuid
str(uuid.uuid4())

import csv
with open("a.csv", newline="", encoding="utf-8") as f:
    for row in csv.reader(f):
        print(row)

import os
os.urandom(16)
```

`secrets` 模块生成密码学安全的随机数，比 `random` 适合做 token 和密钥。
