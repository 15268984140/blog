---
category:
  - 后端
tag:
  - java

sticky: false
star: false
article: true
timeline: true
---

# Java 基础

## 一、JDK、JRE 与 JVM

- **JVM**：Java 虚拟机，执行字节码，跨平台靠它
- **JRE**：JVM + 核心类库，运行 Java 程序的最小环境
- **JDK**：JRE + 开发工具（`javac` 等），开发必备

三者关系：`JDK ⊃ JRE ⊃ JVM`。开发装 JDK，只运行装 JRE。

## 二、第一个程序

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

```bash
javac HelloWorld.java   # 编译，生成 HelloWorld.class
java HelloWorld         # 运行
```

文件名必须和 `public` 类名完全一致，包括大小写。`main` 是程序入口，签名固定。

## 三、变量与数据类型

变量必须先声明类型。8 种基本类型：

| 类型 | 位数 | 示例 |
| ---- | ---- | ---- |
| `byte` | 8 | `byte b = 1;` |
| `short` | 16 | `short s = 10;` |
| `int` | 32 | `int age = 18;` |
| `long` | 64 | `long l = 100L;` |
| `float` | 32 | `float f = 1.5f;` |
| `double` | 64 | `double price = 9.9;` |
| `char` | 16 | `char c = 'A';` |
| `boolean` | 1 | `boolean flag = true;` |

其余都是引用类型，如 `String`、数组、类、接口。

常量用 `final`：

```java
final double PI = 3.14159;
```

类型转换：

```java
int a = 10;
double b = a;         // 自动拓宽
int c = (int) 3.14;   // 强制收窄，可能丢精度
```

## 四、运算符

```java
// 算术
int r = 10 + 3, sub = 10 - 3, m = 10 * 3, d = 10 / 3, mod = 10 % 3;
int i = 0;
i++;    // ++i 和 i++ 单独用一样，放表达式里顺序不同

// 赋值
int x = 1;
x += 2;   // 等价于 x = x + 2

// 比较
a == b; a != b; a > b; a >= b; a < b; a <= b;

// 逻辑
flag && other;   // 短路与
flag || other;   // 短路或
!flag;

// 三元
int max = a > b ? a : b;
```

`==` 比较基本类型的值，比较引用类型时比的是地址；引用类型内容比较用 `equals()`。

## 五、流程控制

```java
if (score >= 90) {
    System.out.println("优秀");
} else if (score >= 60) {
    System.out.println("及格");
} else {
    System.out.println("不及格");
}

switch (day) {
    case 1 -> System.out.println("周一");
    case 2 -> System.out.println("周二");
    default -> System.out.println("其他");
}
```

循环：

```java
for (int i = 0; i < 10; i++) {
    System.out.println(i);
}

for (String item : list) {
    System.out.println(item);
}

int i = 0;
while (i < 10) {
    i++;
}

do {
    i++;
} while (i < 10);
```

`break` 跳出循环，`continue` 跳过本次。

## 六、数组

```java
int[] arr = new int[5];
int[] arr2 = {1, 2, 3, 4, 5};

arr[0] = 10;
int len = arr2.length;

for (int item : arr2) {
    System.out.println(item);
}
```

数组定长，创建后长度不能变。多维数组：

```java
int[][] matrix = new int[3][4];
matrix[0][1] = 5;
```

数组是引用类型，默认初始化：int 为 0，boolean 为 false，引用类型为 null。

## 七、方法

```java
public static int add(int a, int b) {
    return a + b;
}

public static void print(String msg) {
    System.out.println(msg);
}
```

void 方法没有返回值。方法重载：同名不同参数列表。

```java
int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }
```

参数传递：基本类型传值副本，引用类型传地址副本。方法内改基本类型参数不影响外部，改引用对象的内容会影响外部。

## 八、类与对象

```java
public class User {
    private String name;
    private int age;

    public User(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public void sayHello() {
        System.out.println("你好，" + name);
    }
}

User u = new User("张三", 18);
u.sayHello();
```

`new` 调构造方法创建对象。构造方法名与类名相同，没有返回值，不写则编译器生成无参默认构造。

`this` 指向当前对象，用来区分同名的成员变量和参数，也能调本类其他构造方法：

```java
public User() {
    this("默认", 0);
}
```

对象的生命周期由 GC 管理，不需要手动释放。

## 九、三大特性

**封装**：字段私有化，用方法控制访问。

```java
public class User {
    private String name;

    public String getName() { return name; }

    public void setName(String name) {
        if (name == null || name.isEmpty()) {
            throw new IllegalArgumentException("name 不能为空");
        }
        this.name = name;
    }
}
```

访问修饰符：

| 修饰符 | 同类 | 同包 | 子类 | 其他包 |
| ------ | ---- | ---- | ---- | ------ |
| `private` | ✓ | | | |
| 默认 | ✓ | ✓ | | |
| `protected` | ✓ | ✓ | ✓ | |
| `public` | ✓ | ✓ | ✓ | ✓ |

**继承**：子类复用父类属性和方法，用 `extends`。

```java
public class Animal {
    public void eat() { System.out.println("吃东西"); }
}

public class Dog extends Animal {
    @Override
    public void eat() { System.out.println("狗啃骨头"); }
}
```

`@Override` 检查是否正确重写了父类方法。Java 只支持单继承。`super` 指向父类，用来调父类构造方法和被重写的方法。

**多态**：父类引用指向子类对象，方法调用按实际对象类型执行。

```java
Animal a = new Dog();
a.eat();   // 执行 Dog 的 eat
```

## 十、抽象类与接口

```java
public abstract class Shape {
    abstract double area();

    void print() {
        System.out.println(area());
    }
}
```

抽象类不能实例化，可以有抽象方法和具体实现。

```java
public interface Flyable {
    void fly();                    // 默认 public abstract

    default void land() {          // Java 8 默认方法
        System.out.println("降落");
    }

    static void info() {           // Java 8 静态方法
        System.out.println("飞行能力");
    }
}

public class Bird implements Flyable {
    @Override
    public void fly() {
        System.out.println("鸟儿飞翔");
    }
}
```

一个类可实现多个接口，用逗号分隔。接口里的方法默认 public，字段默认 `public static final`。

抽象类和接口的区别：抽象类是「是什么」，单继承，可有成员变量和具体实现；接口是「能做什么」，多实现，Java 8 后支持默认方法。

## 十一、static 与 final

`static` 属于类，不属于某个对象：

```java
public class Counter {
    static int count = 0;
    static final String TYPE = "common";

    static void reset() {
        count = 0;
    }
}

Counter.count++;
Counter.reset();
```

静态方法里不能用 `this`，只能访问静态成员。静态代码块在类首次加载时执行一次：

```java
static {
    System.out.println("类初始化");
}
```

`final` 修饰的东西不能变：变量不能重新赋值，方法不能重写，类不能继承。

## 十二、包与导入

```java
package com.example.demo;

import java.util.List;
import java.util.*;
```

包用域名倒序命名，源文件路径和包名对应。`import` 导入其他包的类，`java.lang` 下的类不用导。

## 十三、字符串

```java
String s = "hello";
s.length();
s.charAt(0);
s.substring(1, 3);
s.equals("hello");
s.contains("ell");
s.replace("l", "L");
s.split(",");
s.trim();
```

`String` 不可变，每次修改都创建新对象。频繁拼接用 `StringBuilder`：

```java
StringBuilder sb = new StringBuilder();
sb.append("a").append("b").append("c");
String result = sb.toString();
```

`StringBuffer` 是线程安全版本，单线程用 `StringBuilder` 更快。

字符串比较用 `equals()`，不用 `==`。

## 十四、包装类与自动装箱

基本类型对应的包装类：`Integer`、`Long`、`Double`、`Boolean`、`Character` 等。

```java
int a = 10;
Integer boxed = a;      // 自动装箱
int b = boxed;          // 自动拆箱

Integer.parseInt("123");
Integer.valueOf(123);
```

包装类是引用类型，可以为 null。`Integer` 缓存了 -128 到 127 的对象，范围内用 `==` 比较可能相等，范围外不行，内容比较一律用 `equals()`。

## 十五、集合框架

| 接口 | 实现 | 特点 |
| ---- | ---- | ---- |
| `List` | `ArrayList` / `LinkedList` | 有序、可重复 |
| `Set` | `HashSet` / `TreeSet` | 无序、不可重复 |
| `Map` | `HashMap` / `TreeMap` | 键值对 |

```java
List<String> list = new ArrayList<>();
list.add("Java");
list.get(0);
list.size();
list.remove(0);

Set<String> set = new HashSet<>();
set.add("a");
set.contains("a");

Map<String, Integer> map = new HashMap<>();
map.put("age", 18);
map.get("age");
map.containsKey("age");

for (Map.Entry<String, Integer> entry : map.entrySet()) {
    System.out.println(entry.getKey() + "=" + entry.getValue());
}
```

`ArrayList` 底层数组，查询快、中间增删慢；`LinkedList` 底层链表，增删快、查询慢。`HashMap` 基于哈希表，查找平均 O(1)；`TreeMap` 基于红黑树，键有序。

## 十六、泛型

泛型在编译期做类型检查，避免运行时类型转换错误。

```java
List<String> list = new ArrayList<>();
list.add("hello");
// list.add(123);  // 编译报错

String s = list.get(0);
```

自定义泛型类和方法：

```java
public class Box<T> {
    private T value;

    public T get() { return value; }
    public void set(T value) { this.value = value; }
}

public static <T> T first(List<T> list) {
    return list.get(0);
}
```

通配符：

```java
List<?> anyList;
List<? extends Number> numberList;   // Number 及其子类
List<? super Integer> intList;       // Integer 及其父类
```

泛型擦除：编译后泛型信息被擦除，运行时拿不到具体类型。

## 十七、异常处理

```java
try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("除数不能为 0");
} catch (Exception e) {
    System.out.println("其他异常");
} finally {
    System.out.println("无论是否异常都会执行");
}
```

异常体系：`Throwable` 下分 `Error`（JVM 级错误）和 `Exception`（可处理异常）。`Exception` 又分受检异常（编译期必须处理，如 `IOException`）和非受检异常（运行时异常，继承 `RuntimeException`，如 `NullPointerException`）。

抛出异常：

```java
throw new IllegalArgumentException("参数不合法");

public void read() throws IOException {
    // 方法内可能抛出受检异常
}
```

try-with-resources 自动关闭实现了 `AutoCloseable` 的资源：

```java
try (FileInputStream fis = new FileInputStream("a.txt")) {
    // 用 fis
} catch (IOException e) {
    e.printStackTrace();
}
```

## 十八、IO 流

流按方向分输入流 / 输出流，按单位分字节流 / 字符流。

| 抽象基类 | 字节流 | 字符流 |
| -------- | ------ | ------ |
| 输入 | `InputStream` | `Reader` |
| 输出 | `OutputStream` | `Writer` |

读文件：

```java
try (BufferedReader br = new BufferedReader(new FileReader("a.txt"))) {
    String line;
    while ((line = br.readLine()) != null) {
        System.out.println(line);
    }
} catch (IOException e) {
    e.printStackTrace();
}
```

写文件：

```java
try (BufferedWriter bw = new BufferedWriter(new FileWriter("b.txt"))) {
    bw.write("hello");
} catch (IOException e) {
    e.printStackTrace();
}
```

缓冲流 `BufferedReader` / `BufferedWriter` 减少 IO 次数，比直接用 `FileReader` / `FileWriter` 快。

## 十九、多线程基础

两种创建方式：

```java
// 继承 Thread
class MyThread extends Thread {
    @Override
    public void run() {
        System.out.println("线程运行");
    }
}
new MyThread().start();
```

```java
// 实现 Runnable
Runnable task = () -> System.out.println("线程运行");
new Thread(task).start();
```

Java 单继承，优先用 `Runnable`。

线程状态：新建（NEW）、就绪（RUNNABLE）、阻塞（BLOCKED）、等待（WAITING）、超时等待（TIMED_WAITING）、终止（TERMINATED）。

常用方法：

```java
Thread.sleep(1000);   // 休眠，不释放锁
thread.join();        // 等待 thread 执行完
thread.interrupt();   // 中断
```

线程安全：多线程共享数据时用 `synchronized` 或 `Lock` 保证互斥。

```java
public synchronized void increment() {
    count++;
}
```

`volatile` 保证可见性，不保证原子性。

## 二十、Lambda 与 Stream

Lambda 简化函数式接口（只有一个抽象方法的接口）的实现：

```java
Runnable r = () -> System.out.println("hello");

Comparator<String> c = (a, b) -> a.length() - b.length();

Function<Integer, Integer> f = x -> x * 2;
```

常用内置函数式接口在 `java.util.function`：`Function`（接收一个返回一个）、`Consumer`（接收不返回）、`Supplier`（不接收返回一个）、`Predicate`（返回 boolean）。

Stream API 处理集合：

```java
List<Integer> result = list.stream()
    .filter(n -> n > 10)
    .map(n -> n * 2)
    .sorted()
    .collect(Collectors.toList());

int sum = list.stream().mapToInt(Integer::intValue).sum();
long count = list.stream().filter(n -> n > 10).count();
boolean any = list.stream().anyMatch(n -> n > 100);
```

`filter` / `map` / `sorted` 是中间操作，返回新 stream；`collect` / `sum` / `count` 是终止操作，触发计算。stream 只能用一次，终止后就关闭了。
