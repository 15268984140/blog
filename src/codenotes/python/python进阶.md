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

# Python 进阶

## 一、可迭代对象、迭代器与生成器

 iterable 是能用 `for` 遍历的对象，内部实现 `__iter__()`。迭代器还要实现 `__next__()`。

```python
nums = [1, 2, 3]
it = iter(nums)
next(it)      # 1
next(it)      # 2
next(it)      # 3
next(it)      # StopIteration
```

自己写迭代器：

```python
class CountDown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value
```

生成器用 `yield`，函数里有 `yield` 就变成生成器，调用时不会立即执行：

```python
def countdown(n):
    while n > 0:
        yield n
        n -= 1

for i in countdown(3):
    print(i)   # 3 2 1
```

生成器表达式：`(x * x for x in range(10))`，比列表推导式省内存。

`send()` 能往生成器里传值，`yield from` 委托给另一个生成器：

```python
def gen():
    x = yield 1
    print(x)

g = gen()
next(g)          # 1
g.send("hello")  # 打印 hello
```

## 二、装饰器

装饰器在不改原函数代码的前提下加功能，本质是高阶函数。

```python
def log(func):
    def wrapper(*args, **kwargs):
        print(f"调用 {func.__name__}")
        return func(*args, **kwargs)
    return wrapper

@log
def add(a, b):
    return a + b

add(1, 2)
```

`@log` 等价于 `add = log(add)`。

`functools.wraps` 保留原函数的元信息：

```python
from functools import wraps

def log(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper
```

带参数的装饰器多包一层：

```python
def repeat(times):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def hello():
    print("hi")
```

常见用途：日志、计时、权限校验、缓存。

```python
from functools import lru_cache

@lru_cache(maxsize=128)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
```

类也能当装饰器，实现 `__call__` 即可。

## 三、上下文管理器

`with` 语句背后的协议：`__enter__` 和 `__exit__`。

```python
class MyContext:
    def __enter__(self):
        print("进入")
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        print("退出")
        return False   # True 表示吞掉异常

with MyContext() as ctx:
    print("执行")
```

`__exit__` 返回 `True` 会抑制异常向外传播。

`contextlib.contextmanager` 用生成器简化：

```python
from contextlib import contextmanager

@contextmanager
def timer():
    import time
    start = time.time()
    yield
    print(time.time() - start)

with timer():
    do_something()
```

`contextlib.suppress` 忽略指定异常：

```python
from contextlib import suppress

with suppress(FileNotFoundError):
    os.remove("tmp.txt")
```

## 四、类型注解

注解只是提示，运行时不强制检查。

```python
def add(a: int, b: int) -> int:
    return a + b

name: str = "Tom"
items: list[int] = [1, 2, 3]
mapping: dict[str, int] = {"a": 1}
```

联合类型和可选类型：

```python
from typing import Union, Optional, Callable

def f(x: int | str) -> str:        # Python 3.10+
    ...

def g(x: Optional[int]) -> int:    # 等价于 int | None
    ...

callback: Callable[[int, int], int]
```

泛型用 `TypeVar`：

```python
from typing import TypeVar, Generic

T = TypeVar("T")

class Box(Generic[T]):
    def __init__(self, value: T):
        self.value = value

    def get(self) -> T:
        return self.value
```

`typing` 常用类型：`List`、`Dict`、`Set`、`Tuple`、`Any`、`Literal`、`Protocol`、`TypedDict`。

运行时检查用 `mypy` 或 `pyright`，`dataclasses` 和 `pydantic` 能在运行期做校验。

## 五、面向对象进阶

属性访问控制，用 `@property` 把方法变成属性：

```python
class User:
    def __init__(self, age):
        self._age = age

    @property
    def age(self):
        return self._age

    @age.setter
    def age(self, value):
        if value < 0:
            raise ValueError("年龄不能为负")
        self._age = value
```

双下划线触发名称改写：

```python
class A:
    def __init__(self):
        self.__secret = 1   # 存成 _A__secret
```

`__slots__` 限制实例属性，省内存：

```python
class Point:
    __slots__ = ("x", "y")

    def __init__(self, x, y):
        self.x = x
        self.y = y
```

数据类减少样板代码：

```python
from dataclasses import dataclass, field

@dataclass
class User:
    name: str
    age: int = 0
    tags: list[str] = field(default_factory=list)

u = User("Tom", 18)
```

枚举：

```python
from enum import Enum

class Color(Enum):
    RED = 1
    GREEN = 2

Color.RED.name     # "RED"
Color.RED.value    # 1
```

抽象基类：

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass
```

## 六、拷贝

```python
import copy

a = [1, [2, 3]]
b = a            # 同一个对象
c = a.copy()     # 浅拷贝，嵌套对象仍共享
d = copy.deepcopy(a)   # 深拷贝，完全独立

b[0] = 9         # a 也变
c[1][0] = 8      # a 也变，因为内层列表共享
d[1][0] = 7      # a 不变
```

切片 `[:]`、`list()`、`dict.copy()` 都是浅拷贝。深拷贝会递归复制所有层级，遇到循环引用也能处理。

## 七、并发编程

**多线程**适合 IO 密集型。GIL（全局解释器锁）让同一时刻只有一个线程执行 Python 字节码，CPU 密集型任务用多线程没用。

```python
import threading

def work(n):
    print(threading.current_thread().name, n)

t = threading.Thread(target=work, args=(1,))
t.start()
t.join()

# 线程安全计数
lock = threading.Lock()
with lock:
    counter += 1
```

线程池：

```python
from concurrent.futures import ThreadPoolExecutor

with ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(work, range(10)))
```

**多进程**适合 CPU 密集型，绕过 GIL：

```python
from multiprocessing import Process, Pool

p = Process(target=work, args=(1,))
p.start()
p.join()

with Pool(4) as pool:
    results = pool.map(work, range(10))
```

进程之间内存不共享，通信用 `Queue`、`Pipe` 或 `Manager`。

**协程**用 `asyncio`，单线程并发处理 IO：

```python
import asyncio

async def fetch(url):
    await asyncio.sleep(1)
    return url

async def main():
    tasks = [fetch(u) for u in urls]
    return await asyncio.gather(*tasks)

asyncio.run(main())
```

`async def` 定义协程，`await` 挂起等待，不阻塞线程。`aiohttp`、`asyncpg` 是异步生态常用库。

## 八、反射与元编程

```python
class User:
    def hello(self):
        pass

u = User()
type(u)                      # <class '__main__.User'>
hasattr(u, "hello")
getattr(u, "hello", None)
setattr(u, "name", "Tom")
delattr(u, "name")
dir(u)
```

`__dict__` 存实例属性，`__class__` 指向类。

元类控制类的创建：

```python
class Meta(type):
    def __new__(mcls, name, bases, attrs):
        attrs["created_by"] = "Meta"
        return super().__new__(mcls, name, bases, attrs)

class User(metaclass=Meta):
    pass
```

`type()` 也能动态创建类：`type("User", (object,), {"x": 1})`。

描述符协议：`__get__`、`__set__`、`__delete__`，`property` 就是描述符。

## 九、性能与内存

- 生成器代替列表，减少内存占用
- `__slots__` 减少对象内存
- 字符串拼接用 `join`，不用循环 `+=`
- 局部变量比全局变量快
- 用 `timeit` 测小段代码耗时

```python
import timeit
timeit.timeit("'-'.join(str(i) for i in range(10))", number=10000)
```

引用计数为主，标记清除和分代回收处理循环引用。`gc.collect()` 手动触发回收，`sys.getrefcount()` 看引用数。

## 十、虚拟环境与依赖管理

```bash
python3 -m venv venv
source venv/bin/activate
pip install requests
pip freeze > requirements.txt
```

`pyproject.toml` 是现代项目配置，`poetry` / `uv` 管理依赖和虚拟环境：

```bash
uv init
uv add requests
uv run main.py
```
