# 1、面相对象

## 1.1 概述

Q：啥是面对对象？

A：在 Python 中，面向对象编程（OOP）是一种常用的编程范式，它允许我们将现实世界的问题抽象为一系列的对象。每个对象都有一个状态（属性）和一系列的行为（方法）。

---

## 1.2 基本概念

（1）类与对象

+ 类：用 `class` 关键字定义，是创建对象的蓝图。
+ 对象：类的实例化结果，具有属性和方法。
+ 实例化：通过 `类名()` 创建对象。

```python
# 定义一个类
class Student:  # 类
    name = None
    gender = None


# 实例化对象
s = Student()  # 对象
```

---

（2）类的成员

+ 实例属性：属于具体对象的变量，通过 `self.` 定义。
+ 类属性：属于类的变量，所有实例共享。
+ 实例方法：第一个参数为 `self`，可访问实例和类成员。
+ 类方法：`@classmethod` 装饰，第一个参数为 `cls`，只能访问类成员。
+ 静态方法：`@staticmethod` 装饰，无默认参数，与类和实例无关。

```python
class Student:
    # 类属性
    school = "清华大学"

    def __init__(self, name):
        # 实例属性
        self.name = name

    # 实例方法
    def show_info(self):
        print(f"学生：{self.name}，学校：{self.school}")

    # 类方法
    @classmethod
    def change_school(cls, new_school):
        cls.school = new_school
        print(f"学校已更改为：{cls.school}")

    # 静态方法
    @staticmethod
    def is_valid_name(name):
        return len(name) >= 2


if __name__ == "__main__":
    # 实例化
    s1 = Student("张三")
    s2 = Student("李四")

    # 访问实例属性和方法
    s1.show_info()  # 输出：学生：张三，学校：清华大学

    # 修改类属性
    Student.change_school("北京大学")
    s2.show_info()  # 输出：学生：李四，学校：北京大学

    # 调用静态方法
    print(Student.is_valid_name("王"))  # 输出：False
```

---

:::info
💡提示：`if __name__ == "__main__":` 的作用

+ <font style="color:#DF2A3F;">模块名称检查</font>：`__name__` 是 Python 的一个内置变量，表示当前模块的名称。当一个模块被直接运行时（例如通过命令行执行），
  `__name__` 的值会被设置为 `"__main__"`。如果模块是被其他模块导入的，`__name__` 的值则是模块的文件名（不带 .py 后缀）。
+ <font style="color:#DF2A3F;">主程序入口</font>：`if __name__ == "__main__":`
  下的代码块只会在模块直接运行时执行，而不会在模块被导入时执行。这通常用于定义模块的测试代码或主程序逻辑。
+ <font style="color:#DF2A3F;">典型用途</font>：测试模块功能：可以在 `if __name__ == "__main__":`
  下编写测试代码，方便单独测试模块。避免导入时执行：确保模块被导入时不会执行某些代码（如初始化操作或测试代码）。

😯所以说，`if __name__ == "__main__":` 可以理解为 Java 中的 `main()` 函数。

:::

---

## 1.3 魔术方法

魔术方法是 Python 中内置的一些特殊方法，官方并没有这种称呼，这些特殊的方法用于实现类的核心行为，如构造、运算、比较、属性访问等。

（1）生命周期相关

+ `__new__(cls, [...])`：实例创建时第一个调用的方法，负责返回实例对象。
+ `__init__(self, [...])`：构造器，初始化实例属性。
+ `__del__(self)`：析构器，对象销毁时调用（依赖垃圾回收机制）。

---

（2）字符串相关

`__str__(self)`：定义 `str(obj)` 和 `print(obj)` 的输出格式。

`__repr__(self)`：定义 `repr(obj)` 的输出，通常用于调试。

---

（3）运算符相关

+ `__add__(self, other)`：实现 `+` 运算。
+ `__eq__(self, other)`：实现 `==` 比较。
+ `__getitem__(self, key)`：实现 `obj[key]` 取值操作（如字典）。

---

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/22737698/1760190493596-93f24d25-3ab1-4f72-b7d7-fecb3b6a7679.png)

---

```python
class Student:
    # 创建对象
    def __new__(cls, *args, **kwargs):
        print("__new__")
        return super().__new__(cls)

    # 初始化
    def __init__(self, name, gender):
        print("__init__")
        self.name = name
        self.gender = gender

    # 销毁对象
    def __del__(self):
        print("__del__")

    # 字符串表示
    def __str__(self):
        return f"学生：{self.name}，性别：{self.gender}"


if __name__ == "__main__":
    s = Student("张三", "男")
    print(s)
```

---

## 1.4 封装

封装是将数据（属性）和操作数据的方法（行为）捆绑在一起，形成一个独立的单元（即类）。通过访问控制（如私有/公有成员），<font style="color:#DF2A3F;">
隐藏内部实现细节</font>，仅<font style="color:#DF2A3F;">暴露必要的接口</font>。

```python
class Student:
    def __init__(self, name, gender):
        # 私有属性
        self.__name = name
        self.__gender = gender

    # 私有方法
    def __show_info(self):
        print(f"学生：{self.__name}，性别：{self.__gender}")

    # 对外提供公共方法
    def get_name(self):
        return self.__name

    def set_name(self, name):
        self.__name = name

    def get_gender(self):
        return self.__gender

    def set_gender(self, gender):
        self.__gender = gender


if __name__ == '__main__':
    s = Student("张三", "男")
    print(s.get_name())
    print(s.get_gender())
```

---

## 1.5 继承

继承是面向对象编程的另一个基本概念，它允许我们<font style="color:#DF2A3F;">
基于现有的类创建新的类</font>，<font style="color:#DF2A3F;">新类继承了旧类的属性和方法</font>，并可以添加新的属性和方法或者覆盖（重写）旧的方法。

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        # raise NotImplementedError("子类必须实现此方法")
        return f"{self.name} 说: ?"


class Dog(Animal):
    def speak(self):
        return f"{self.name} 说: 汪汪!"


class Cat(Animal):
    def speak(self):
        return f"{self.name} 说: 喵喵!"


class Other(Animal):
    pass


# 使用示例
if __name__ == "__main__":
    dog = Dog("旺财")
    cat = Cat("咪咪")
    other = Other("Other")
    print(dog.speak())  # 旺财 说: 汪汪!
    print(cat.speak())  # 咪咪 说: 喵喵!
    print(other.speak())  # Other 说: ?
```

---

## 1.6 多态

多态意味着<font style="color:#DF2A3F;">不同的类可以有相同的方法名称</font>，但各自以不同的方式执行。在 Python
中，多态主要通过继承和方法的重写（Override）来实现。

```python
class Shape:
    def area(self):
        # raise NotImplementedError("子类必须实现此方法")
        return 0


class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height


class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14 * self.radius ** 2


# 多态示例
def print_area(shape: Shape):  # 类型注解
    print(f"形状的面积是: {shape.area()}")


# 使用示例
if __name__ == '__main__':
    rect = Rectangle(5, 4)
    circle = Circle(3)
    print_area(rect)  # 形状的面积是: 20
    print_area(circle)  # 形状的面积是: 28.26
```

---

# 2、异常处理

## 2.1 概述

（1）异常的概念

异常是<font style="color:#DF2A3F;">程序运行时发生的错误或意外情况</font>，会中断正常执行流程。Python
通过异常机制捕获并处理这些错误，避免程序崩溃。

---

（2）引起异常的原因

+ 语法错误：（如拼写错误）在编译阶段会被直接报错（`SyntaxError`），不属于异常处理范畴。
+ 运行时错误：（如访问不存在的变量、文件不存在、除零等）会触发异常。

---

## 2.2 异常类型

以下是一些常见内置异常类型。

+ `NameError`：访问未定义的变量或名称。
+ `TypeError`：操作或函数应用于不兼容的类型（如字符串与数字相加）。
+ `ValueError`：操作或函数接收到正确类型但值不合法（如 `int("abc")`）。
+ `IndexError`：序列索引超出范围（如列表访问不存在的索引）。
+ `KeyError`：字典中访问不存在的键。
+ `FileNotFoundError`：文件或目录不存在。
+ `ZeroDivisionError`：除数为零。
+ `AttributeError`：访问对象不存在的属性或方法。
+ `IOError`（Python 3 中合并为 `OSError`）：输入/输出操作失败（如文件无法打开）。
+ `Exception`：所有内置异常的基类，可用于捕获所有异常。

---

## 2.3 捕获/处理异常

这里介绍 `try`/`except`/`else`/`finally` 的使用。

（1）作用描述

+ `try`/`except`：捕获并处理异常，避免程序崩溃。
+ `else`：当 `try` 块未引发异常时执行。
+ `finally`：无论是否发生异常，都会执行的代码块（常用于资源清理，如关闭文件）。

:::info
💡提示：`else` 和 `finally` 块提供了对程序流更细致的控制，增强了异常处理的灵活性和完整性。

:::

---

（2）最佳实践

1. 捕获多个异常

```python
try:
    # 可能引发异常的代码
    result = 10 / 0
except ZeroDivisionError:
    print("除数不能为零！")
except (TypeError, ValueError) as e:  # 捕获多个异常
    print(f"类型或值错误: {e}")
except Exception as e:  # 捕获所有异常（慎用）
    print(f"未知错误: {e}")
```

在上述代码中，我们使用了多个 `except` 语句以及元组的形式（如：`(TypeError, ValueError)`）来实现同时捕获多个异常。

---

2. 未发生异常执行

```python
try:
    num = int(input("输入数字: "))
except ValueError:
    print("输入无效！")
else:
    print(f"输入的数字是: {num}")
```

---

3. 发生与否最终执行

```python
file = None
try:
    file = open("test.txt", "r", encoding="utf-8")
    content = file.read()
    print(content)
except FileNotFoundError:
    print("文件不存在！")
finally:
    if file:  # 确保文件对象存在
        file.close()
```

---

## 2.4 主动抛出异常

这里介绍 `raise` 的使用。

（1）作用描述

`raise` 的作用：主动触发异常，可用于自定义错误条件或中断程序。

---

（2）最佳实践

1. 抛出内置异常

```python
try:
    age = int(input("请输入年龄："))
    if age < 0:
        raise ValueError("年龄不能为负数")
except ValueError as e:
    print(f"捕获异常：{e}")
```

---

2. 抛出自定义异常

```python
class CustomError(Exception):
    pass


try:
    raise CustomError("这是一个自定义异常")
except CustomError as e:
    print(f"捕获异常：{e}")
```

:::info
⚠️注意：自定义异常类需要继承 `Exception` 类。

:::

---

3. 异常重新抛出

```python
try:
    # 可能引发异常的代码
    result = 10 / 0
except ZeroDivisionError:
    print("除数不能为零！")
    raise  # 再次抛出异常
```

运行上述代码，会出现以下结果。

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/22737698/1761835413754-c5fd07c9-12cc-4ab4-87f7-fe7e1b8ef07c.png)

:::info
💡提示：上述代码中 `raise` 语句的作用是<font style="color:#DF2A3F;">重新抛出当前异常</font>，在 `except` 块中捕获了
`ZeroDivisionError` 异常后，先执行了打印操作，然后通过单独的 `raise` 语句<font style="color:#DF2A3F;">
将刚刚捕获的同一个异常对象再次抛出</font>。

:::

---

# 3、函数式编程

## 3.1 概述

🤔啥是函数式编程？

函数式编程（Functional Programming, FP）是一种<font style="color:#DF2A3F;">编程范式</font>
，它将计算视为数学函数的求值，避免改变状态和可变数据。核心思想是通过<font style="color:#DF2A3F;">纯函数</font>
（无副作用）和<font style="color:#DF2A3F;">函数组合</font>来构建程序。

---

🤔函数式编程有啥特点？

+ 不可变性（Immutability）：数据一旦创建不可修改，避免副作用。
+ 纯函数（Pure Functions）：相同输入总是返回相同输出，无外部依赖。
+ 函数作为一等公民：函数可以赋值给变量、作为参数传递或返回。
+ 高阶函数（Higher-Order Functions）：支持操作其他函数的函数。
+ 递归替代循环：通过递归实现迭代，避免显式循环。

---

## 3.2 高阶函数

（1）高阶函数的定义

高阶函数是至少满足以下条件之一的函数：

+ 接受一个或多个函数作为<font style="color:#DF2A3F;">参数</font>。
+ 返回一个函数作为<font style="color:#DF2A3F;">结果</font>。

---

（2）自定义高阶函数

下面是一个简单的代码示例，展示高阶函数的使用。

```python
# 高阶函数
def apply_operation(x, y, operation):
    """
    高阶函数，接收一个函数作为参数并返回一个结果
    """
    return operation(x, y)


# 定义两个纯函数
def add(a, b):
    return a + b


def mul(a, b):
    return a * b


# 使用高阶函数
if __name__ == '__main__':
    result = apply_operation(2, 3, add)
    print(result)  # 输出：5

    result = apply_operation(2, 3, mul)
    print(result)  # 输出：6
```

---

## 3.3 内置函数

（1）`map(function, iterable)`

该函数对可迭代对象的每个元素应用函数，返回迭代器。

```python
numbers = [1, 2, 3]
squared = map(lambda x: x ** 2, numbers)  # 计算平方
print(list(squared))  # 输出: [1, 4, 9]
```

下面是该函数的工作原理。

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/22737698/1762692976002-5a90fcc5-68f4-427a-88a0-9df9cf2b0b92.png)

---

（2）`filter(function, iterable)`

该函数过滤可迭代对象中满足条件的元素，返回迭代器。

```python
numbers = [1, 2, 3, 4, 5, 6]
evens = filter(lambda x: x % 2 == 0, numbers)  # 筛选偶数
print(list(evens))  # 输出: [2, 4, 6]
```

---

（3）`reduce(function, iterable[, initializer])`

该函数对可迭代对象累计应用函数，返回单个结果。

```python
from functools import reduce

numbers = [1, 2, 3]
product = reduce(lambda x, y: x * y, numbers)  # 计算乘积
print(product)  # 输出: 6
```

下面是该函数的工作原理。

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/22737698/1762693428158-7036d200-b152-4959-82b5-edb1716b3cfb.png)

---

（4）`sorted(iterable, key=None, reverse=False)`

该函数对可迭代对象排序，`key` 参数接受函数自定义排序规则。

```python
words = ["apple", "banana", "cherry", "date"]
# 按字符串长度排序
sorted_words = sorted(words, key=lambda x: len(x))
print(sorted_words)  # 输出: ['date', 'apple', 'banana', 'cherry']
```

---

下面对以上函数做一个简单的小结。

| 函数         | 作用        | 返回值类型 | 典型用途         |
|------------|-----------|-------|--------------|
| `map()`    | 对每个元素应用函数 | 迭代器   | 数据转换         |
| `filter()` | 筛选满足条件的元素 | 迭代器   | 数据过滤         |
| `reduce()` | 累计计算所有元素  | 单个值   | 聚合操作（如求和、乘积） |
| `sorted()` | 排序可迭代对象   | 列表    | 自定义排序        |

---

## 3.4 迭代器

（1）迭代器的定义

迭代器（Iterator）是<font style="color:#DF2A3F;">访问集合元素的一种方式</font>，是<font style="color:#DF2A3F;">
一种能够依次访问数据集合中每个元素的对象</font>。它实现了 `__iter__()` 和 `__next__()` 方法（ Python 3 中为 `__next__`）。

迭代器遵循迭代协议，必须实现以下方法。

+ `iter()` 方法：返回迭代器对象本身
+ `next()` 方法：返回下一个元素，并移动指针。

---

（2）迭代器的作用

+ 高效遍历数据（如大文件、网络流）
+ 节省内存（惰性计算）
+ 支持 `for...in` 循环和生成器

---

（3）代码示例

下面演示 Python 3 内置的迭代器。

```python
# 创建可迭代对象
numbers = [10, 20, 30]

# 创建迭代器
iterator = iter(numbers)

print(next(iterator))  # 10
print(next(iterator))  # 20
print(next(iterator))  # 30
# print(next(iterator))  # StopIteration
```

---

（4）自定义迭代器

下面是一个自定义的斐波那契数列迭代器。

```python
# 自定义斐波那契迭代器
class FibIterator:
    def __init__(self, max_count):
        # 保存最大生成数量
        self.max_count = max_count
        # 保存已生成的数量
        self.count = 0
        # 斐波那契数列初始项
        self.a, self.b = 0, 1

    def __iter__(self):
        # 返回迭代器自身
        return self

    def __next__(self):
        # 判断是否已生成指定数量的斐波那契数列项
        if self.count >= self.max_count:
            raise StopIteration
        # 获取当前项
        value = self.a
        # 更新两个斐波那契数列项
        self.a, self.b = self.b, self.a + self.b
        # 已生成的数量加 1
        self.count += 1
        # 返回当前项
        return value


if __name__ == "__main__":
    fib_iter = FibIterator(10)
    print(next(fib_iter))  # 0
    print(list(fib_iter))  # [1, 1, 2, 3, 5, 8, 13, 21, 34]
```

---

## 3.5 生成器

（1）生成器的定义

生成器（Generator）是一种<font style="color:#DF2A3F;">特殊的迭代器</font>，使用 `yield` 关键字实现。它不会一次性生成所有数据，而是按需生成。

---

（2）生成器的作用

+ 简化迭代器实现。
+ 节省内存（尤其适合大数据）。
+ 支持协程和状态保持。

---

（3）代码示例

🔥生成器表达式 VS 列表推导式

```python
# 1. 生成器表达式
numbers = (x for x in range(10))
print(list(numbers))

# 2. 列表推导式
numbers = [x for x in range(10)]
print(numbers)
```

---

（4）自定义生成器

下面是一个自定义的斐波那契数列生成器。

```python
# 自定义斐波那契生成器
def fib_generator(max_count):
    a, b = 0, 1
    count = 0
    while count < max_count:
        yield a
        a, b = b, a + b
        count += 1


if __name__ == '__main__':
    fib_gen = fib_generator(10)
    print(next(fib_gen))  # 0
    print(list(fib_gen))  # [1, 1, 2, 3, 5, 8, 13, 21, 34]
```

---

## 3.6 装饰器

（1）装饰器的定义

装饰器（Decorator）是一种设计模式，本质是<font style="color:#DF2A3F;">接收函数作为参数的函数</font>，用于动态扩展原函数功能。

---

（2）装饰器的作用

+ 代码复用与功能扩展
+ 横切关注点处理（如日志、权限、缓存）
+ 保持函数签名不变

:::info
🔥装饰器应用场景：日志记录、权限验证、缓存机制、性能监控、事务处理

:::

---

（3）代码示例

1. 快速开始

下面是一个入门程序，快速了解装饰器的原理。

```python
# 装饰器
def decorator(func):
    def wrapper(*args, **kwargs):
        print("开始执行")
        result = func(*args, **kwargs)
        print("结束执行")
        return result

    return wrapper


# 目标函数
@decorator
def target_func(name):
    print(f"Hello, {name}!")


if __name__ == '__main__':
    target_func("Tom")
```

2. 日志记录

下面是一个日志装饰器以及测试用例。

```python
import logging
import time
from functools import wraps

# 配置日志系统
logging.basicConfig(
    level=logging.INFO,  # 设置日志级别为INFO
    format='%(asctime)s - %(levelname)s - %(message)s',  # 设置日志格式
    datefmt='%Y-%m-%d %H:%M:%S'  # 设置日期格式
)
logger = logging.getLogger(__name__)  # 创建日志记录器


# 日志装饰器
def log_decorator(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        # 记录函数开始信息
        logger.info(f"开始执行函数: {func.__name__}")
        logger.info(f"参数: args={args}, kwargs={kwargs}")
        # 记录开始时间
        start_time = time.perf_counter()
        try:
            # 执行被装饰的函数
            result = func(*args, **kwargs)
            # 记录正常结束信息
            logger.info(f"函数 {func.__name__} 执行成功")
            return result
        except Exception as e:
            # 记录异常信息
            logger.error(f"函数 {func.__name__} 执行失败: {str(e)}")
            raise e  # 重新抛出异常
        finally:
            # 计算并记录执行时间
            end_time = time.perf_counter()
            elapsed = end_time - start_time
            logger.info(f"执行时间: {elapsed:.6f} 秒")

    return wrapper


# 测试用例
if __name__ == "__main__":
    @log_decorator
    def divide(a, b):
        return a / b


    @log_decorator
    def greet(name):
        return f"Hello, {name}!"


    # 正常执行测试
    print(greet("Alice"))
    # 异常执行测试
    try:
        divide(5, 0)
    except ZeroDivisionError:
        pass
```

---

# 4、标准库深入

## 4.1 操作系统

1. `os` 库 - 操作系统接口

```python
import os

# 获取当前目录
current_dir = os.getcwd()
print(current_dir)

# 查看当前目录下的文件和目录
for item in os.listdir(current_dir):
    print(item)

# 创建目录
os.mkdir("new_dir")

# 递归创建目录
os.makedirs("new_dir/sub_dir", exist_ok=True)
# exist_ok=True 避免目录已存在的报错

# 重命名文件或目录
os.rename("new_dir", "new_dir_renamed")

# 判断文件或目录是否存在
if os.path.exists("new_dir_renamed"):
    print("目录已存在")

# 创建一个空文件
open("new_file.txt", "w").close()

# 执行系统命令
os.system("echo Hello, World! > new_file.txt")

# 路径拼接
new_path = os.path.join('dir', 'subdir', 'file.txt')
print(new_path)

# 删除目录
# os.rmdir("new_dir")

# 递归删除目录
# os.removedirs("new_dir/sub_dir")

# 删除文件
# os.remove("new_file.txt")
```

---

2. `sys` 库 - 系统相关操作

```python
import sys

# 获取命令行参数
for arg in sys.argv:
    print(arg)

# 模块的搜索路径
for path in sys.path:
    print(path)

# 添加自定义模块的搜索路径
sys.path.append("D:\\python\\python_demo")

# 移除自定义模块的搜索路径
sys.path.remove("D:\\python\\python_demo")

# 获取解释器的版本信息
print(sys.version)

# 输入与输出
sys.stdout.write("请输入内容：")
content = sys.stdin.readline()
print(f"输入的内容是：{content}")

# 退出程序
sys.exit(0)
```

在终端执行命令，可以查看命令行参数。

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/22737698/1762701356973-89f4dacd-e3dc-42ce-9cd5-1af1280ce80a.png)

---

3. `pathlib` 库 - 面向对象路径操作

① 文件操作

```python
import pathlib

# 创建 Path 对象
path = pathlib.Path('./file.txt')

# 写入文件
path.write_text('Hello, World!')

# 读取文件
content = path.read_text()
print(content)

# 判断文件是否存在
is_exists = path.exists()
print(is_exists)

# 删除文件
path.unlink()
```

② 目录操作

```python
import pathlib

# 创建 Path 对象
path = pathlib.Path('./dir1/dir2')

# 查看当前目录
current_dir = path.cwd()
print(current_dir)

# 查看当前目录下的所有Python文件
for item in path.cwd().glob('*.py'):
    print(item)

# 递归创建目录
path.mkdir(parents=True, exist_ok=True)

# 查看目录（./dir1/dir2）下的文件和目录
for item in path.iterdir():
    print(item)
```

---

## 4.2 日志记录

🔥`logging` 库 - 日志记录工具

（1）日志级别

+ DEBUG‌：详细信息，通常仅在调试时使用。
+ ‌INFO‌：确认事情按预期进行。
+ ‌WARNING‌：表明有潜在问题。
+ ‌ERROR‌：由于更严重的问题，某些功能不能执行。
+ ‌CRITICAL‌：严重错误，表明程序不能继续运行。

---

（2）最佳实践

+ 配置日志系统：在程序开始处配置日志系统，保证日志行为的一致性。
+ 使用日志级别：合理使用不同的日志级别，区分日志的重要性。
+ 使用日志对象：使用 `getLogger()` 为不同模块创建独立的日志对象。

```python
import logging

# 基础配置
logging.basicConfig(
    level=logging.DEBUG,  # 日志级别
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',  # 日志格式
    datefmt='%Y-%m-%d %H:%M:%S',  # 时间格式
    # filename='log.log',  # 日志文件名
    # filemode='w'  # 文件模式，会覆盖
    # filemode='a'  # 追加模式，默认值
)
"""
    通过调用 logging.basicConfig() 并指定 level 和 format 等参数，
    实际上会在根日志记录器（root logger）上自动添加一个 StreamHandler。
    这个 handler 默认会将日志输出到控制台（通常是 stderr）。
"""
# 创建日志记录器
logger = logging.getLogger()
# 创建日志处理器
handler = logging.FileHandler('log.log')
handler.setFormatter(
    logging.Formatter('%(asctime)s - %(name)s - %(levelname)s - %(message)s')
)
logger.addHandler(handler)
"""
    在代码中，通过以下语句创建了一个 FileHandler 实例，并将其添加到了根日志记录器中：
    这使得日志也会被写入到名为 log.log 的文件中。
"""
# 测试
if __name__ == '__main__':
    logger.debug('debug message')
    logger.info('info message')
    logger.warning('warning message')
    logger.error('error message')
    logger.critical('critical message')
```

:::info
🤔思考：为什么上述代码中的日志会同时输出到文件和控制台？

两个 `Handler` 同时工作 因为根日志记录器现在拥有两个 `handler`：

+ 一个是来自 `basicConfig` 的 `StreamHandler`
+ 一个是手动添加的 `FileHandler`

所以当日志事件发生时（例如调用 `logger.info(...)`），这两个 `handler` 都会被触发，导致日志既输出到控制台又写入文件。

:::

---

## 4.3 文件格式

🔥`csv` 库 - 文件读写

:::info
🤔CSV 文件是个啥子哦？

CSV（Comma-Separated Values）是一种以纯文本形式存储表格数据的文件格式，其核心特点是通过特定分隔符（如逗号、竖线等）将数据项分隔开，每行代表一条记录。

:::

```python
import csv

# 写入 CSV
with open('data.csv', 'w', newline='') as f:
    # newline = '' 设置为空，csv 文件中的数据不会被换行符分隔
    writer = csv.writer(f)
    writer.writerow(['姓名', '年龄'])  # 写入表头
    writer.writerow(['张三', 22])
    writer.writerow(['李四', 21])

# 读取 CSV（字典形式）
with open('data.csv', 'r') as f:
    reader = csv.DictReader(f)
    for row in reader:
        print(row['姓名'], row['年龄'])  # type:ignore

# 读取 CSV（列表形式）
with open('data.csv', 'r') as f:
    reader = csv.reader(f)
    for row in reader:
        print(row[0], row[1])
```

---

## 4.4 数据处理

🔥`json` 库 - JSON 编码器和解码器

:::info
🤔JSON 文件是个啥子哦？

JSON（JavaScript Object Notation）是一种<font style="color:#DF2A3F;">轻量级的数据交换格式</font>
，采用易于人类阅读和编写的文本格式来存储和表示数据。它基于 ECMAScript 的一个子集，采用完全独立于编程语言的文本格式。JSON
文件通常以 `.json` 为扩展名，广泛应用于网络数据交换、配置文件、数据存储等场景。

:::

下面是一个 JSON 文件。

```json
{
  "name": "Alice",
  "age": 25,
  "isStudent": false,
  "hobbies": [
    "reading",
    "swimming"
  ],
  "address": {
    "city": "New York",
    "zipCode": "10001"
  }
}
```

---

下面是一个 Python 对象与 JSON 字符串相互转化的案例。

```python
import json

# 序列化（Python 对象 → JSON 字符串）
data = {"name": "Alice", "age": 30}
json_str = json.dumps(data)
print(json_str, type(json_str))
# 输出：{"name": "Alice", "age": 30} <class 'str'>

# 反序列化（JSON 字符串 → Python 对象）
new_data = json.loads(json_str)
print(new_data, type(new_data))
# 输出：{'name': 'Alice', 'age': 30} <class 'dict'>

# 写入 JSON 文件
with open('data.json', 'w') as f:
    json.dump(data, f)  # 将 data（Python 对象） 写入文件

# 读取 JSON 文件
with open('data.json', 'r') as f:
    loaded = json.load(f)
    print(loaded, type(loaded))
# 输出：{'name': 'Alice', 'age': 30} <class 'dict'>
```

---

## 4.5 正则匹配

🔥`re` 库 - 正则表达式操作

:::info
🤔正则表达式是个啥？

正则表达式（Regular Expression，简称 Regex）是一种用于描述字符串匹配规则的工具，由普通字符和特殊元字符组成，用于检索、替换或验证符合特定模式的文本。

:::

```python
import re

# 定义匹配模式
pattern = r'\d{3}-\d{3}-\d{4}'  # 匹配电话号码（如 123-456-7890）

# 查找所有匹配项，返回一个列表
text = "Contact: 123-456-7890 or 098-765-4321"
matches = re.findall(pattern, text)
"""
  re.findall
  参数1：匹配模式
  参数2：进行匹配的字符串
"""
print(matches)
# 输出：['123-456-7890', '098-765-4321']

# 替换字符串
new_text = re.sub(pattern, 'XXX-XXX-XXXX', text)
"""
  re.sub
  参数1：匹配模式
  参数2：替换的字符串
  参数3：进行匹配的字符串
"""
print(new_text)
# 输出：Contact: XXX-XXX-XXXX or XXX-XXX-XXXX
```

---

😘到此先告一段落了……