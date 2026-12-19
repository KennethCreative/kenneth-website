[//]: # (创建日期：2025年09月27日)

[//]: # ()

[//]: # (更新日期：2025年11月15日)

# 1、概述

## 1.1 简单介绍

Python 是一种解释型、面向对象、动态类型的高级编程语言，以简洁易读的语法著称，广泛应用于 Web 开发、数据分析、人工智能、自动化脚本等领域。

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/22737698/1758955579575-49cb8ac3-4797-4279-9a10-873f0730af62.png)

---

## 1.2 发展历史

+ 由 Guido van Rossum 于 1989 年开发，1991 年首次发布。
+ Python 2.x（2000 年发布）和 Python 3.x（2008 年发布）是主要版本，3.x 为当前主流（2.x 已停止维护）。

---

## 1.3 主要特点

+ 语法简洁，类似伪代码。
+ 跨平台（Windows、Linux、macOS 等）。
+ 丰富的标准库和第三方库（如 NumPy、Pandas、Django）。
+ 支持多种编程范式（面向对象、函数式、过程式）。

---

# 2、环境搭建

## 2.1 Python 解释器

下载安装 Python 解释器，并配置系统环境变量，方便使用。

:::info
🔗下载链接：<!-- 这是一个链接，标题为：https://www.python.org/downloads/ -->
[https://www.python.org/downloads/](https://www.python.org/downloads/)

:::

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/22737698/1758909575053-7efd1139-0565-46de-9cca-dfe46ca2c49f.png)

---

安装好之后可以通过以下命令查看版本号。

```powershell
# 查看pip版本（包括Python版本）
pip --version
pip -V

# 查看Python版本
python --version
python -V
```

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/22737698/1763137699135-977f9ff0-f443-4c7a-a944-01d1b122078e.png)

---

## 2.2 集成开发环境

下载并使用 Python 的集成开发环境（IDE）PyCharm，大幅度提高开发效率。

:::info
🔗下载链接：<!-- 这是一个链接，标题为：https://www.jetbrains.com.cn/pycharm/ -->
[https://www.jetbrains.com.cn/pycharm/](https://www.jetbrains.com.cn/pycharm/)

:::

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/22737698/1758909826270-f37b97c9-3ba2-41fa-843b-e75b12b0cde7.png)

---

## 2.3 命令行/终端

安装并配置好环境变量之后，可以在命令行/终端简单地使用 Python。

很有趣🤗！让我们尝试以下代码👇。

```python
import random

print(random.randint(1, 10))
```

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/22737698/1758910317382-41e31c88-12d5-400c-ba4b-7718a58bf7e0.png)

---

# 3、基础语法

## 3.1 注释

+ 单行注释：以 `#` 开头，`#` 后的内容为注释。
+ 多行注释：用三引号 `'''` 或 `"""` 包裹。

:::info
💡提示：多行注释也被称为说明文档。

:::

```python
# 单行注释
"""
多行注释
多行注释
"""
print('hello world')
```

---

## 3.2 缩进

Python 代码使用缩进来确定代码之间的<font style="color:#DF2A3F;">逻辑关系</font>和<font style="color:#DF2A3F;">
层次关系</font>，缩进指的是一行代码之前的空白区域。

```python
flag = True
if flag:
    print("flag为真")
else:
    print("flag为假")
```

:::info
⚠️注意事项：

+ Python 用缩进（空格或 Tab）表示代码块（如 `if`、`for`、函数定义等），而非大括号 `{}`。
+ 缩进必须一致（如全用 4 个空格或 1 个 Tab，不可混用）。
+ 缩进错误会导致 `IndentationError`。

:::

---

## 3.3 标识符

（1）描述

用于命名变量、函数、类、模块等的名称。

---

（2）命名规则

+ 只能包含字母（`a-z`, `A-Z`）、数字（`0-9`）和下划线 `_`。
+ 不能以数字开头（如 `1var` 非法）。
+ 区分大小写（`name` 和 `Name` 不同）。
+ 不能是关键字（如 `if`、`for`）。

---

（3）命名建议

+ 使用有意义的名称，即见名知意（如 `student_count` 而非 `n`）。
+ 遵循命名约定：
    - 变量/函数：小写字母 + 下划线，如 `calculate_sum`。
    - 类：大写字母开头（`CamelCase`），如 `StudentClass`。
    - 常量：全大写 + 下划线，如 `MAX_SIZE`。

---

## 3.4 关键字

（1）描述

Python 中预留的特殊标识符，具有特定语法含义，不能用作变量名。

---

（2）查看

可导入 keyword 模块查看 Python 中的关键字。

```python
import keyword

print(keyword.kwlist)
```

运行以上代码可以发现，Python 中一共定义了 35 个关键字。

| False    | None    | True  | and   | as     |
|----------|---------|-------|-------|--------|
| assert   | async   | await | break | class  |
| continue | def     | del   | elif  | else   |
| except   | finally | for   | from  | global |
| if       | import  | in    | is    | lambda |
| nonlocal | not     | or    | pass  | raise  |
| return   | try     | while | with  | yield  |

---

## 3.5 变量

（1）描述

用于存储数据的容器，通过变量名访问或修改数据。

---

（2）举例

+ 以存储数据 15 和 20 的变量为例，对应的标识符名称分别为 `num` 和 `data`，下面是它们之间的关系。
+ 标识<font style="color:#DF2A3F;">内存单元的标识符</font>又称为<font style="color:#DF2A3F;">变量名</font>，通过赋值运算符（
  `=`）将内存单元中存储的数据与变量名建立联系。

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2026/png/22737698/1781879136819-c2424756-90f9-43e6-ac9a-556c0fa21d73.png)

---

（3）特点

+ 动态类型（无需声明类型，直接赋值）。
+ 变量名指向内存中的对象（如整数、字符串、列表等）。

---

## 3.6 数据类型

+ Python 中的数据类型主要分为<font style="color:#DF2A3F;">基本数据类型</font>和<font style="color:#DF2A3F;">
  复合数据类型</font>两大类。
+ Python 是一种动态类型语言，它在定义变量时不需要显式指定具体的类型。

![画板](https://cdn.nlark.com/yuque/0/2026/jpeg/22737698/1767697457670-1165690a-6d56-43a4-97b3-82b9d4a836ea.jpeg)

---

（1）基本数据类型

+ 整型（int）：表示整数，如 5、-3。
+ 浮点型（float）：表示带小数点的数字，如 3.14。
+ 布尔型（bool）：只有 True 和 False 两个值，用于逻辑判断。
+ 复数（complex）：如 3 + 5j，用于科学计算。
+ 字符串（str）：用单引号或双引号包裹的文本，如 `"Hello World"`。
+ 空值（NoneType）：特殊值 None 表示空对象，与 False 或 0 不同。

---

（2）复合数据类型

+ 列表（list）：可变序列，用方括号表示，如 `[1, "a", True] `。
+ 元组（tuple）：不可变序列，用圆括号表示，如 `(1, 2, 3)`。
+ 字典（dict）：键值对集合，用花括号表示，如 `{"name": "Alice", "age": 25}`。
+ 集合（set）：无序不重复元素集，如 `{1, 2, 3}`。

---

（3）类型转换与基本操作

1. 查看

可使用 `type()` 函数查看变量的数据类型。

```python
num1 = 1
num2 = 3.14
num3 = 1 + 2j
print("num1的类型：" + str(type(num1)))
print("num2的类型：" + str(type(num2)))
print("num3的类型：" + str(type(num3)))
```

---

2. 转换

可使用 `int()`、`float()`、`str()` 等函数进行类型转换。

```python
num1 = 3.14
num2 = int(num1)
print("num2的类型：" + str(type(num2)))
```

---

3. 切片

这里以最常用的列表为例，可使用语法 `s[i:j:k]` 进行切片。

```python
ls = [2, 3, 1, 5, 0, 4, 6]
print(ls[0:3:1])  # 输出 [2, 3, 1]
print(ls[-7:-4:1])  # 输出 [2, 3, 1]
print(ls[0:-4:1])  # 输出 [2, 3, 1]
print(ls[-7:3:1])  # 输出 [2, 3, 1]
```

:::info
💡提示：设 s 为一个序列数据类型，i 为符合要求的 s 的索引，则对于 `s[i:j:k]`，其中 i 为开始下标（包含 `s[i]`），j 为结束下标（不包含
`s[j]`），k 为步长，i、j、k可省其二。

:::

---

4. 其他

```python
ls = [2, 3, 1, 5, 0, 4, 6]
print(sum(ls))  # 输出 21
print(len(ls))  # 输出 7
print(max(ls))  # 输出 6
print(min(ls))  # 输出 0
print(sorted(ls))  # 输出 [0, 1, 2, 3, 4, 5, 6]
print(all(ls))  # 输出 False（判断元素是否全为True）
print(any(ls))  # 输出 True（判断元素是否有为True）
```

---

## 3.7 输入输出

（1）输入函数

+ Python 的 `input()` 函数用于从标准输入（通常是键盘）读取用户输入，并以字符串形式返回输入内容。其语法为 `input([prompt])`
  ，其中可选参数 `prompt` 用于显示提示信息。
+ 该函数会阻塞程序执行，直到用户按下回车键结束输入。在 Python 3.x 中，所有输入内容均会被转换为字符串类型，若需要其他数据类型需显式转换。

```python
name = input("请输入您的姓名：")
age = int(input("请输入您的年龄："))
```

---

（2）输出函数

`print()` 函数用于向标准输出（通常是控制台）打印内容，支持输出字符串、数字、变量及表达式结果。

该函数的源码如下：

```python
def print(self, *args, sep=' ', end='\n', file=None): # known special case of print
    """
    Prints the values to a stream, or to sys.stdout by default.
    
      sep
        string inserted between values, default a space.
      end
        string appended after the last value, default a newline.
      file
        a file-like object (stream); defaults to the current sys.stdout.
      flush
        whether to forcibly flush the stream.
    """
    pass
```

可知其参数含义如下：

+ `sep`：在值之间插入一个字符串，默认情况下为空格。
+ `end`：在最后一个值之后附加一个字符串，默认情况下会添加一个换行符。
+ `file`：一个类似文件的对象（流）；默认值为当前的 sys.stdout 。
+ `flush`：是否要强行属性流。

```python
print(1, 2, 3, sep="##", end="\n")
print([1, 2, 3], [4, 5, 6], sep="\n", end="\n")
"""
输入如下：
1##2##3
[1, 2, 3]
[4, 5, 6]
"""
```

:::info
💡提示：该函数默认在输出末尾添加换行符，但可通过 `end=""` 取消。

:::

---

# 4、流程控制

## 4.1 条件语句

条件语句主要包括 `if`、`elif` 和 `else`，用于根据条件的真假决定代码的执行路径。`if` 语句用于判断单个条件，若条件为真则执行对应代码块；
`elif` 用于处理多个并列条件，当前面的条件不满足时继续判断；`else` 则处理所有未满足前述条件的情况。

```python
age = int(input("请输入您的年龄："))
if 18 <= age <= 120:
    print("成年")
elif 0 <= age < 18:
    print("未成年")
else:
    print("非法输入")
```

---

## 4.2 循环语句

Python 中有两种循环结构，分别是 `for` 循环和 `while` 循环。

（1）for 循环

用于遍历序列（如列表、字符串等），结合 `range()` 函数可生成数字序列。

```python
# 遍历列表
ls = [2, 3, 1, 5, 0, 4, 6]
for i in ls:
    print(i, end=' ')

# 遍历字符串
st = 'hello world'
for i in st:
    print(i, end=' ')

# 生成序列
for i in range(0, 6, 1):
    print(i, end=' ')
```

---

（2）while 循环

基于条件重复执行代码块，直到条件为假。可搭配 `else` 在循环正常结束后执行特定操作。

```python
num = 1
while num <= 3:
    print(num)
    num += 1
else:
    print("循环结束")
```

---

## 4.3 跳转语句

跳转语句涉及到以下 3 个关键字：

+ `break‌`：立即终止当前循环，跳过else块。
+ ‌`continue‌`：跳过当前迭代，直接进入下一次循环。
+ ‌`pass‌`：空操作占位符，用于语法完整性。

---

（1）break 语句

1. 在 `for` 循环中

```python
for i in range(1, 6, 1):
    print(i, end=" ")
    if i == 3:
        break
# 输出：1 2 3
```

---

2. 在 `while` 循环中

```python
i = 1
while i <= 6:
    print(i, end=" ")
    if i == 3:
        break
    i = i + 1
# 输出：1 2 3
```

---

（2）continue 语句

1. 在 `for` 循环中

```python
for i in range(1, 6, 1):
    if i > 3:
        continue
    print(i, end=" ")
# 输出：1 2 3
```

---

2. 在 `while` 循环中

```python
i = 1
while i <= 6:
    if i > 3:
        i = i + 1
        continue
    print(i, end=" ")
    i = i + 1
# 输出：1 2 3
```

:::info
⚠️注意：在 `while` 循环中，`continue` 之前必须加计时器；在上述代码中，如果注释掉第 4 行的 `i = i + 1`，进入 `if` 块时，
`continue` 会直接跳回到 `while` 循环的开始，程序中的 `i` 永远为 4，用会一直执行 `continue`，进入死循环。

:::

---

（3）pass 语句

```python
for letter in 'Python':
    if letter == 'h':
        pass  # 这里什么都不做
    print('当前字母 :', letter)
"""
输入如下：
当前字母 : P
当前字母 : y
当前字母 : t
当前字母 : h
当前字母 : o
当前字母 : n
"""
```

---

# 5、函数

## 5.1 基本概念

函数是封装特定逻辑的代码块，通过 `def` 关键字定义，包含<font style="color:#DF2A3F;">
参数</font>、<font style="color:#DF2A3F;">函数体</font>和<font style="color:#DF2A3F;">返回值</font>
三要素。核心价值在于代码复用、模块化和可维护性提升。形参是定义时的占位符，实参是调用时传入的具体值。

:::info
💡提示：函数说明文档有利于快速了解函数的作用，提高阅读效率🚀。

:::

```python
# 定义函数
def add(a, b):  # a、b为形参
    # 下面是函数的说明文档
    """
    函数说明：求两个数的和
    :param a: 加数
    :param b: 加数
    :return: 两个参数之和
    """
    res = a + b  # 函数体
    return res


# 调用函数
add(1, 2)  # 1、2为实参
```

---

## 5.2 参数的传递

一个函数可以有 0 个或多个参数，且支持多种参数类型。

+ 位置参数：在调用函数时，你必须按照定义的顺序提供参数。
+ 关键字参数：在调用函数时，可以通过名称指定参数的值。
+ 默认参数：在定义函数时，可以为某些参数提供默认值。
+ 可变数量参数
    - `*args`：接收位置参数为<font style="color:#DF2A3F;">元组</font>。
    - `**kwargs`：接收关键字参数为<font style="color:#DF2A3F;">字典</font>。

参数顺序规则：位置参数 → 默认参数 → `*args` → 命名关键字参数 → `**kwargs`。

---

（1）位置/关键字参数

```python
def add(a, b):
    res = a + b
    return res


# 位置参数
print(add(1, 2))

# 关键字参数
print(add(b=1, a=2))
```

---

（2）默认参数

```python
# 默认参数
def add(a, b=2):
    res = a + b
    return res


print(add(1))
print(add(1, 3))
```

---

（3）可变数量参数

```python
# 可变数量参数
def func_a(*args):  # 参数将存储在元组中
    for i in args:
        print(i)


def func_b(**kwargs):  # 参数将存储在字典中
    for k, v in kwargs.items():
        print(k, v, sep='=')


func_a(1, 2, 3)
func_b(a=1, b=2, c=3)
```

---

`*args` 和 `**kwargs` 的区别：

| 特性   | *args           | **kwargs     |
|------|-----------------|--------------|
| 参数类型 | 位置参数            | 关键字参数        |
| 数据结构 | 元组（tuple）       | 字典（dict）     |
| 符号   | 单星号（*）          | 双星号（**）      |
| 参数顺序 | 必须在 **kwargs 之前 | 必须在 *args 之后 |
| 解包操作 | 可解包序列           | 可解包字典        |

参数顺序如下：

```python
def func_c(*args, **kwargs):
    print(args)
    print(kwargs)
```

---

## 5.3 返回值

函数可以使用 `return` 语句返回值。如果没有 `return` 语句，函数将返回 None。

```python
def func_a(a, b):
    res = a + b
    return res


def func_b(a, b):
    pass


print("func_a的返回值：" + str(func_a(1, 2)))
print("func_b的返回值：" + str(func_b(1, 2)))

"""
输入如下：
func_a的返回值：3
func_b的返回值：None
"""
```

---

## 5.4 作用域

（1）类型描述

Python 中的变量有 4 种作用域。

+ 局部作用域（Local Scope）:在函数内部定义的变量属于局部作用域，仅在该函数内可见。函数执行结束后，这些变量会被销毁。
+ 闭包作用域（Enclosing Scope）：嵌套函数中，内部函数可以访问外部函数的变量，但外部函数无法访问内部函数的变量。
+ 全局作用域（Global Scope）：在模块级别定义的变量属于全局作用域，整个模块内均可访问。函数内需通过 `global` 关键字声明才能修改全局变量。
+ 内置作用域（Built-in Scope）：含 Python 内置函数（如 `print()`、`len()` 等），在任何位置均可访问。

---

（2）关键字

1. `global` 关键字

该关键字用于在函数内部声明变量为全局变量。当需要在一个函数内修改全局作用域中的变量时，就需要使用 `global` 关键字。

```python
x = 10  # 全局变量


def modify_global():
    global x
    x = 20  # 修改全局变量


modify_global()
print(x)  # 输出: 20
```

---

2. `nonlocal` 关键字

该关键字用于在函数或其他作用域中使用外层（非全局）变量。它主要用在嵌套函数中，当需要修改嵌套作用域内的变量时。

```python
def outer():
    x = 10  # 外层函数中的局部变量

    def inner():
        nonlocal x
        x = 20  # 修改外层函数中的局部变量

    inner()
    return x


print(outer())  # 输出: 20
```

---

## 5.5 匿名函数

在 Python 中，匿名函数通常是通过 `lambda` 关键字来创建的。Lambda 函数允许你定义一个小的、匿名的函数，这在某些场合下非常有用，比如在需要传递一个简单函数作为参数时。Lambda
函数可以接受任何数量的参数，但只能有一个表达式。

---

（1）语法

语法格式：`lambda arguments: expression`

```python
# 一般函数
def func_a(a, b):
    res = a + b
    return res


# 匿名函数
func_b = lambda a, b: a + b

print(func_a(1, 2))
print(func_b(1, 2))
```

---

（2）示例

1. 简单应用

```python
add = lambda x, y: x + y
print(add(1, 2))  # 输出: 3
```

---

2. 作为参数

匿名函数可作为高阶函数的参数。

```python
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x ** 2, numbers))
print(squared)  # 输出: [1, 4, 9, 16, 25]
```

---

3. 元素过滤

```python
numbers = [1, 2, 3, 4, 5, 6]
even_numbers = list(filter(lambda x: x % 2 == 0, numbers))
print(even_numbers)  # 输出: [2, 4, 6]
```

---

4. 元素排序

```python
people = [('John', 'B', 18), ('Anna', 'A', 22), ('Mike', 'C', 19)]
sorted_people = sorted(people, key=lambda x: x[2])  # 根据年龄排序
print(sorted_people)
# 输出: [('John', 'B', 18), ('Mike', 'C', 19), ('Anna', 'A', 22)]
```

---

:::info
💡提示

+ `map()` 函数：将一个函数应用到一系列的元素上，并返回一个迭代器。
+ `list()` 函数：将迭代器转换为列表，返回一个列表。
+ `filter()` 函数：过滤列表中的元素，返回满足条件的元素列表。
+ `sorted()` 函数：对列表进行排序，返回排序后的列表。

:::

:::info
⚠️注意

+ Lambda 函数只能包含一个表达式。如果需要执行多条语句，应使用普通的函数定义。
+ Lambda 函数通常用于简单的情况，如果逻辑变得复杂，考虑使用常规的函数定义会更加清晰。
+ Lambda 函数在定义后可以直接调用，也可以在需要函数对象的地方使用，比如作为参数传递。

:::

---

## 5.6 递归函数

递归函数是调用自身的函数。它们通常用于解决可以分解为更小相似问题的任务。必须有一个明确的结束条件来避免无限递归。其中阶乘和斐波那契数列是递归函数最为典型的两个应用。

1. 阶乘

```python
def factorial(n):
    if n == 0:
        return 1
    else:
        return n * factorial(n - 1)


print("5的阶乘为：" + str(factorial(5)))
```

---

2. 斐波那契数列

```python
# 斐波那契数列：0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...
def fibonacci(n):
    if n <= 0:
        return 0
    elif n == 1:
        return 1
    else:
        return fibonacci(n - 1) + fibonacci(n - 2)


result_list = [fibonacci(i) for i in range(10)]  # 列表推导式
print("斐波那契数列前10项为：" + str(result_list))
```

:::info
💡提示

列表推导式语法：`[表达式 for 元素 in 可迭代对象 if 条件]`

+ 表达式：对每个元素进行的操作或转换。
+ 元素：当前循环到的元素。
+ 可迭代对象：如列表、元组、字符串等。
+ 条件（可选）：过滤条件，只有满足条件的元素才会被包含。

:::

---

# 6、模块和包

## 6.1 概念和作用

（1）概念

+ 模块（Module）：以 `.py` 结尾的源代码文件，每个文件对应一个模块。模块内可包含函数、类等组件。
+ 包（Package）：包含多个模块的目录结构，需包含特殊文件 `__init__.py`（可为空）。例如，创建包含 `pkg.py` 和 `__init__.py`
  的文件夹视为包。

---

（2）作用

+ 模块：实现代码复用，避免函数名冲突，支持程序模块化开发。例如，`time` 模块提供时间处理功能，`random` 模块生成随机数。
+ 包：解决模块名冲突问题，支持更复杂的代码组织结构。例如，将相关模块组织在包内（如 `mycompany.abc`），避免全局命名冲突。

---

## 6.2 标准库常用包

+ `os`：操作系统接口（文件/目录操作、环境变量等）。
+ `sys`：系统相关功能（命令行参数、退出程序等）。
+ `math`：数学运算（三角函数、对数等）。
+ `random`：生成随机数。
+ `datetime`：日期和时间处理。
+ `json`：JSON 数据的编码/解码。
+ `re`：正则表达式操作。
+ `collections`：扩展数据结构（如 `defaultdict`、`Counter`）。
+ `itertools`：高效迭代工具（组合、排列等）。
+ `multiprocessing`：多进程并行。

---

## 6.3 导入方式

（1）基本语法

下面是导入模块的语法，涉及到 `from`、`import`、`as` 关键字的使用。

```python
# 导入整个模块
import time

# 导入模块中的特定对象（如函数、类）
from time import sleep

# 为模块起别名
import time as t

# 为导入的对象起别名
from time import sleep as sl
```

---

（2）进阶语法

下面是导入包中的模块，使用点（`.`）进行导入。

```python
# 导入包中的模块
import my_package.my_module

# 从包中直接导入模块
from my_package import my_module
```

---

## 6.4 pip 工具

pip 是 Python 的包管理工具，用于安装、管理、升级和卸载 Python 包。它的全称是 "Pip Installs Packages"
，能够递归地处理包及其依赖项，下面介绍其基本用法。

1. 安装

```powershell
# 安装最新版本
pip install Django

# 安装指定版本
pip install Django==5.1.2

# 批量安装（从文件）
pip install -r requirements.txt
```

---

:::info
💡提示：由于国内网络原因，可能会出现安装失败的情况，这时候可以从国内镜像源进行安装。

:::

```powershell
# 清华大学镜像源
pip install Django -i https://pypi.tuna.tsinghua.edu.cn/simple/ 

# 阿里云镜像源
pip install Django -i https://mirrors.aliyun.com/pypi/simple/
```

---

2. 查看

```powershell
# 列出所有已安装包
pip list

# 显示包的详细信息
pip show Django
```

---

3. 卸载

```powershell
# 卸载包
pip uninstall Django
```

---

4. 升级

```powershell
# 升级包
pip install --upgrade Django
```

---

# 7、文件操作

## 7.1 相关函数

（1）`open()` 函数

描述：用于打开文件，返回文件对象。

语法：`open(file, mode='r', encoding=None, ...)`

参数：

+ `file`：文件路径（字符串）。
+ `mode`：模式（默认 `'r'`，只读）。
    - `'r'`：读取（文件需存在）。
    - `'w'`：写入（覆盖原有内容，不存在则创建）。
    - `'a'`：追加（内容追加到文件末尾，不存在则创建）。
    - `'b'`：二进制模式（如 `'rb'`、`'wb'`）。
    - `'+'`：读写模式（如 `'r+'`、`'w+'`）。
+ `encoding`：编码格式（如 `'utf-8'`）。

---

（2）文件对象方法

+ `read(size=-1)`：读取文件内容（`size` 指定读取字节数，默认全读）。
+ `readline()`：读取一行（包括换行符）。
+ `readlines()`：读取所有行，返回列表。
+ `write(string)`：写入字符串（需注意换行符 `\n`）。
+ `writelines(lines)`：写入多行（列表形式）。
+ `seek(offset)`：移动文件指针位置。
+ `close()`：关闭文件（👍推荐使用 `with` 语句自动关闭）。

---

（3）代码示例

[青玉案元夕.txt](https://www.yuque.com/attachments/yuque/0/2025/txt/22737698/1759510854644-ac25b7c3-af7e-441a-9540-36970c159480.txt)

```python
# 打开文件
f = open('青玉案元夕.txt', 'r', encoding='utf-8')

# 读取文件
# 1、读取所有内容
# content = f.read()
# print(content)

# 2、读取一行
# line = f.readline()
# print(line)

# 3、读取多行
lines = f.readlines()
for line in lines:
    print(line.strip())  # 去掉行末的换行符

# 关闭文件
f.close()
```

---

## 7.2 读取文件

下面是一个简单的程序，实现读取文件的内容。

```python
with open('青玉案元夕.txt', 'r', encoding='utf-8') as f:
    content = f.read()
    print(content)
```

---

## 7.3 写入文件

下面是一个简单的程序，实现将内容写入文件。

```python
poems = "床前明月光，疑是地上霜。\n举头望明月，低头思故乡。"
with open('静夜思.txt', 'w', encoding='utf-8') as f:
    f.write(poems)
```

---

## 7.4 复制文件

下面是一个简单的程序，实现复制文件的内容。

```python
# 将 source.txt 内容复制到 target.txt
with open('source.txt', 'rb') as src, open('target.txt', 'wb') as dst:
    dst.write(src.read())
```

---

## 7.5 实战应用

[桃花源记.txt](https://www.yuque.com/attachments/yuque/0/2025/txt/22737698/1759512563321-3d35543d-fd58-4dc6-a682-22e45aa6e17d.txt)

下面是一个简单的程序，用于去除文件中的阿拉伯数字。

```python
def remove_arabic_numbers(input_file, output_file):
    """
    读取源文件并去除阿拉伯数字后写入目标文件
    :param input_file:
    :param output_file:
    :return: 无
    """
    # 使用正则表达式匹配所有阿拉伯数字（0-9）
    import re
    pattern = re.compile(r'[0-9]')  # 定义匹配0-9的正则表达式
    # 打开源文件读取内容
    with open(input_file, 'r', encoding='utf-8') as f_in:
        content = f_in.read()  # 读取全部内容
    # 去除所有阿拉伯数字
    cleaned_content = pattern.sub('', content)  # 替换数字为空字符串
    # 写入目标文件
    with open(output_file, 'w', encoding='utf-8') as f_out:
        f_out.write(cleaned_content)  # 写入处理后的内容


# 调用函数处理文件
input_filename = '桃花源记.txt'  # 源文件名
output_filename = 'target.txt'  # 目标文件名
remove_arabic_numbers(input_filename, output_filename)
print(f"处理完成，结果已保存到：{output_filename}")
```

---

😘到此先告一段落了……

