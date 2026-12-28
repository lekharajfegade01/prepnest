// Stage 2: object oriented programming beyond the basics.
const py = String.raw
const stage = 'Stage 2: Stronger OOP'

export default [
  {
    id: 'adv-magic',
    stage,
    title: 'Magic methods',
    analogy: 'Teaching a new phone the usual buttons: your object learns what +, == and print should do.',
    definition: 'Magic (dunder) methods are special methods such as __str__ or __add__ that Python calls for you.',
    explain: [
      '__str__ is used by print. __repr__ is the text for programmers.',
      '__eq__ is ==, __lt__ is <, __add__ is +, __len__ is len().',
      'If you define __eq__, define __hash__ too when objects go into sets or dictionary keys.',
    ],
    mistake: 'Calling obj.__len__() yourself. Write len(obj).',
    examples: [
      {
        title: '__str__ and __repr__',
        code: py`class Book:
    def __init__(self, title):
        self.title = title

    def __str__(self):
        return self.title

    def __repr__(self):
        return "Book(" + repr(self.title) + ")"

b = Book("Python")
print(b)
print([b])`,
      },
      {
        title: 'Compare and sort your objects',
        code: py`class Player:
    def __init__(self, name, score):
        self.name, self.score = name, score

    def __lt__(self, other):
        return self.score < other.score

    def __eq__(self, other):
        return self.score == other.score

players = [Player("A", 50), Player("B", 20)]
print([p.name for p in sorted(players)])`,
      },
      {
        title: 'len, [] and in',
        code: py`class Team:
    def __init__(self, *names):
        self.names = list(names)

    def __len__(self):
        return len(self.names)

    def __getitem__(self, i):
        return self.names[i]

team = Team("Asha", "Ravi")
print(len(team), team[0], "Ravi" in team)`,
      },
    ],
    quiz: [
      { q: 'print(obj) uses', options: ['__str__', '__len__', '__init__'], answer: 0 },
      { q: 'a + b calls', options: ['__add__', '__plus__', '__sum__'], answer: 0 },
      { q: 'sorted() needs at least', options: ['__lt__', '__str__', '__len__'], answer: 0 },
    ],
    interview: [
      ['__str__ and __repr__?', '__str__ is readable text for users. __repr__ is an exact text for debugging, and is used when __str__ is missing.'],
      ['What is __init__?', 'It sets up a new object after it has been created.'],
    ],
    challenge: {
      task: 'Make Money support + and print as "Rs 12".',
      starter: py`class Money:
    def __init__(self, amount):
        self.amount = amount

print(Money(5) + Money(7))
`,
      solution: py`class Money:
    def __init__(self, amount):
        self.amount = amount

    def __add__(self, other):
        return Money(self.amount + other.amount)

    def __str__(self):
        return "Rs " + str(self.amount)

print(Money(5) + Money(7))`,
      hint: 'Add __add__ returning a new Money, and __str__ returning the text.',
      tests: [{ expected: 'Rs 12' }],
    },
  },
  {
    id: 'adv-methods',
    stage,
    title: 'property, classmethod, staticmethod',
    analogy: 'A car dashboard: you read the speed like a number, but it is worked out behind it.',
    definition: 'property makes a method look like an attribute. classmethod receives the class. staticmethod receives neither the object nor the class.',
    explain: [
      '@property lets you read obj.area without brackets.',
      'A setter can check a value before saving it.',
      '@classmethod is often used as another way to create objects.',
      '@staticmethod is a plain helper function kept inside the class.',
    ],
    mistake: 'In a setter, assigning to the property name again. It calls itself forever. Save to _name.',
    examples: [
      {
        title: 'property with a setter',
        code: py`class Account:
    def __init__(self, balance):
        self.balance = balance

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, value):
        if value < 0:
            raise ValueError("Balance cannot be negative")
        self._balance = value

a = Account(100)
print(a.balance)
try:
    a.balance = -5
except ValueError as error:
    print(error)`,
      },
      {
        title: 'classmethod and staticmethod',
        code: py`class Person:
    def __init__(self, name, age):
        self.name, self.age = name, age

    @classmethod
    def from_text(cls, text):
        name, age = text.split(",")
        return cls(name, int(age))

    @staticmethod
    def is_adult(age):
        return age >= 18

p = Person.from_text("Asha,22")
print(p.name, p.age, Person.is_adult(p.age))`,
      },
    ],
    quiz: [
      { q: 'A classmethod receives first', options: ['the class (cls)', 'the object (self)', 'nothing'], answer: 0 },
      { q: 'A property is read', options: ['without brackets', 'with brackets', 'with get()'], answer: 0 },
    ],
    interview: [
      ['classmethod and staticmethod?', 'A classmethod gets the class and can create objects. A staticmethod gets nothing extra and is just a helper.'],
      ['Why use property?', 'To check or calculate a value while keeping simple attribute syntax.'],
    ],
    challenge: {
      task: 'Add a property fahrenheit to Temperature. fahrenheit = celsius * 9 / 5 + 32.',
      starter: py`class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

print(Temperature(100).fahrenheit)
`,
      solution: py`class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def fahrenheit(self):
        return self.celsius * 9 / 5 + 32

print(Temperature(100).fahrenheit)`,
      hint: 'Put @property above def fahrenheit(self).',
      tests: [{ expected: '212.0' }],
    },
  },
  {
    id: 'adv-dataclasses',
    stage,
    title: 'Dataclasses and enums',
    analogy: 'A printed form: the fields are fixed, you only fill them in.',
    definition: 'A dataclass writes __init__, __repr__ and __eq__ for you. An enum is a fixed set of named choices.',
    explain: [
      '@dataclass reads the typed fields of the class.',
      'Use field(default_factory=list) for a list default.',
      'frozen=True makes objects read-only.',
      'Use an Enum instead of loose text such as "pending".',
    ],
    mistake: 'Writing items: list = [] in a dataclass. Python refuses it; use default_factory.',
    examples: [
      {
        title: 'A dataclass',
        code: py`from dataclasses import dataclass, field

@dataclass
class Cart:
    owner: str
    items: list = field(default_factory=list)

c = Cart("Asha")
c.items.append("Pen")
print(c)
print(c == Cart("Asha", ["Pen"]))`,
      },
      {
        title: 'Read-only and sortable',
        code: py`from dataclasses import dataclass

@dataclass(frozen=True, order=True)
class Point:
    x: int
    y: int

p = Point(1, 2)
print(sorted([Point(3, 1), p]))
try:
    p.x = 9
except AttributeError as error:
    print("Cannot change:", error)`,
      },
      {
        title: 'An enum',
        code: py`from enum import Enum

class Status(Enum):
    PENDING = 1
    PAID = 2

order = Status.PENDING
print(order.name, order.value)
print(Status(2))
print([s.name for s in Status])`,
      },
    ],
    quiz: [
      { q: 'A dataclass writes for you', options: ['__init__, __repr__, __eq__', 'database tables', 'tests'], answer: 0 },
      { q: 'frozen=True means', options: ['fields cannot be changed', 'it runs slowly', 'it has no fields'], answer: 0 },
    ],
    interview: [
      ['Why use a dataclass?', 'Less repeated code for classes that mainly hold data.'],
      ['Why use an enum?', 'It limits a value to known choices, so typing mistakes are caught.'],
    ],
    challenge: {
      task: 'Make a dataclass Book with title and price. Print the title of the cheaper book.',
      starter: py`from dataclasses import dataclass

# write the class here

`,
      solution: py`from dataclasses import dataclass

@dataclass
class Book:
    title: str
    price: int

books = [Book("Deep Python", 500), Book("Python Basics", 300)]
print(min(books, key=lambda b: b.price).title)`,
      hint: 'Create "Deep Python" for 500 and "Python Basics" for 300, then use min with a key.',
      tests: [{ expected: 'Python Basics' }],
    },
  },
  {
    id: 'adv-inheritance',
    stage,
    title: 'Multiple inheritance and protocols',
    analogy: 'A job advert: anyone who can do the listed tasks fits, whatever family they come from.',
    definition: 'A class can have several parents. An abstract class or a Protocol describes which methods a class must have.',
    explain: [
      'MRO (method resolution order) is the order Python searches parents. See it with ClassName.__mro__.',
      'super() follows the MRO, not just the first parent.',
      'ABC with @abstractmethod stops you creating a class that misses a method.',
      'A Protocol checks only the methods, without inheritance (duck typing).',
    ],
    mistake: 'Deep inheritance trees. Often it is simpler to keep one object inside another (composition).',
    examples: [
      {
        title: 'Method resolution order',
        code: py`class A:
    def hello(self):
        print("A")

class B(A):
    def hello(self):
        print("B")
        super().hello()

class C(A):
    def hello(self):
        print("C")
        super().hello()

class D(B, C):
    pass

D().hello()
print([k.__name__ for k in D.__mro__])`,
      },
      {
        title: 'Abstract class',
        code: py`from abc import ABC, abstractmethod

class Payment(ABC):
    @abstractmethod
    def pay(self, amount): ...

class Upi(Payment):
    def pay(self, amount):
        print("Paid", amount, "by UPI")

Upi().pay(50)
try:
    Payment()
except TypeError:
    print("An abstract class cannot be created")`,
      },
      {
        title: 'Protocol: duck typing',
        code: py`from typing import Protocol

class Speaker(Protocol):
    def speak(self) -> str: ...

class Dog:
    def speak(self) -> str:
        return "Woof"

def announce(thing: Speaker) -> None:
    print(thing.speak())

announce(Dog())  # Dog never mentions Speaker`,
      },
    ],
    quiz: [
      { q: 'MRO is', options: ['the order parents are searched', 'a memory tool', 'a type of loop'], answer: 0 },
      { q: 'A class with a missing abstract method', options: ['cannot be created', 'works normally', 'is deleted'], answer: 0 },
    ],
    interview: [
      ['Composition or inheritance?', 'Inheritance means "is a". Composition means "has a". Composition is usually easier to change.'],
      ['ABC and Protocol?', 'An ABC must be inherited. A Protocol matches any class with the right methods.'],
    ],
    challenge: {
      task: 'Make Square a kind of Shape with an area() method. Print the area of a square with side 4.',
      starter: py`from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...

`,
      solution: py`from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side * self.side

print(Square(4).area())`,
      hint: 'class Square(Shape): with __init__ and area.',
      tests: [{ expected: '16' }],
    },
  },
]
