// An everyday comparison and extra examples for each topic.
export default {
  "print": {
    "analogy": "A variable is like a labelled jar. The label is the name, and what is inside is the value.",
    "examples": [
      {
        "title": "Change what is in the jar",
        "code": "score = 10\nprint(score)\nscore = 25\nprint(score)\nscore = score + 5\nprint(score)"
      },
      {
        "title": "Swap two jars",
        "code": "tea = \"coffee\"\ncoffee = \"tea\"\ntea, coffee = coffee, tea\nprint(tea)\nprint(coffee)"
      },
      {
        "title": "A small profile card",
        "code": "name = \"Asha\"\ncity = \"Pune\"\nage = 25\nprint(\"----------\")\nprint(\"Name:\", name)\nprint(\"City:\", city)\nprint(\"Age :\", age)\nprint(\"----------\")"
      }
    ]
  },
  "types": {
    "analogy": "Types are like different containers: numbers for counting, strings for writing, booleans for yes or no.",
    "examples": [
      {
        "title": "Shopping bill",
        "code": "price = 40\nquantity = 3\ntotal = price * quantity\nprint(\"Total:\", total)"
      },
      {
        "title": "Share chocolates",
        "code": "chocolates = 23\nfriends = 4\nprint(\"Each gets\", chocolates // friends)\nprint(\"Left over\", chocolates % friends)"
      },
      {
        "title": "True or False",
        "code": "age = 20\nis_adult = age >= 18\nprint(is_adult, type(is_adult))"
      }
    ]
  },
  "input": {
    "analogy": "input() is like a waiter taking your order. The answer always arrives as text.",
    "examples": [
      {
        "title": "Add two numbers",
        "code": "a = int(input(\"First: \"))\nb = int(input(\"Second: \"))\nprint(\"Sum:\", a + b)",
        "stdin": "7\n5"
      },
      {
        "title": "Why int() matters",
        "code": "a = input(\"Number: \")\nprint(a + a)\nprint(int(a) + int(a))",
        "stdin": "5"
      },
      {
        "title": "Area of a room",
        "code": "length = float(input(\"Length: \"))\nwidth = float(input(\"Width: \"))\nprint(\"Area:\", length * width)",
        "stdin": "4.5\n3"
      }
    ]
  },
  "if": {
    "analogy": "if is like a traffic signal: what you do depends on the colour.",
    "examples": [
      {
        "title": "Traffic signal",
        "code": "signal = input(\"Colour: \")\nif signal == \"red\":\n    print(\"Stop\")\nelif signal == \"yellow\":\n    print(\"Wait\")\nelif signal == \"green\":\n    print(\"Go\")\nelse:\n    print(\"Unknown colour\")",
        "stdin": "green"
      },
      {
        "title": "Even or odd",
        "code": "n = int(input(\"Number: \"))\nif n % 2 == 0:\n    print(\"Even\")\nelse:\n    print(\"Odd\")",
        "stdin": "7"
      },
      {
        "title": "Two conditions together",
        "code": "age = 22\nhas_ticket = True\nif age >= 18 and has_ticket:\n    print(\"Enter\")\nelse:\n    print(\"Sorry\")"
      }
    ]
  },
  "loops": {
    "analogy": "A loop is like doing push-ups: the same action, counted again and again.",
    "examples": [
      {
        "title": "Add up 1 to 5",
        "code": "total = 0\nfor i in range(1, 6):\n    total = total + i\nprint(total)"
      },
      {
        "title": "Star triangle",
        "code": "for row in range(1, 6):\n    print(\"*\" * row)"
      },
      {
        "title": "Skip and stop",
        "code": "for n in range(1, 10):\n    if n == 3:\n        continue\n    if n == 6:\n        break\n    print(n)"
      }
    ]
  },
  "strings": {
    "analogy": "A string is like beads on a thread: each letter has its own position.",
    "examples": [
      {
        "title": "Count the vowels",
        "code": "word = \"banana\"\ncount = 0\nfor letter in word:\n    if letter in \"aeiou\":\n        count += 1\nprint(count)"
      },
      {
        "title": "Reverse letter by letter",
        "code": "word = \"code\"\nresult = \"\"\nfor letter in word:\n    result = letter + result\nprint(result)"
      },
      {
        "title": "Clean up text",
        "code": "name = \"  asha patil  \"\nname = name.strip().title()\nprint(name)\nprint(name.replace(\"Patil\", \"Joshi\"))"
      }
    ]
  },
  "lists": {
    "analogy": "A list is like a train: coaches in order, and you can add or remove them.",
    "examples": [
      {
        "title": "Shopping list",
        "code": "cart = []\ncart.append(\"milk\")\ncart.append(\"bread\")\ncart.append(\"eggs\")\ncart.remove(\"bread\")\nprint(cart)\nprint(\"Items:\", len(cart))"
      },
      {
        "title": "Find the biggest yourself",
        "code": "nums = [4, 9, 2, 7]\nbiggest = nums[0]\nfor n in nums:\n    if n > biggest:\n        biggest = n\nprint(biggest)"
      },
      {
        "title": "Sort and slice",
        "code": "marks = [72, 95, 60, 88]\nmarks.sort()\nprint(marks)\nprint(\"Top two:\", marks[-2:])"
      }
    ]
  },
  "tuple-set": {
    "analogy": "A tuple is a sealed packet. A set is a bag that refuses duplicates.",
    "examples": [
      {
        "title": "Remove duplicates",
        "code": "visitors = [\"Ravi\", \"Asha\", \"Ravi\", \"Neha\", \"Asha\"]\nunique = set(visitors)\nprint(len(unique), \"different people\")"
      },
      {
        "title": "Common friends",
        "code": "mine = {\"Ravi\", \"Asha\", \"Neha\"}\nyours = {\"Neha\", \"Sam\", \"Ravi\"}\nprint(mine & yours)\nprint(mine - yours)"
      },
      {
        "title": "A tuple cannot change",
        "code": "days = (\"Mon\", \"Tue\")\ntry:\n    days[0] = \"Sun\"\nexcept TypeError:\n    print(\"Not allowed!\")\nprint(days)"
      }
    ]
  },
  "dict": {
    "analogy": "A dictionary is like your phone contacts: search by name, get the number.",
    "examples": [
      {
        "title": "Menu prices",
        "code": "menu = {\"tea\": 10, \"coffee\": 20}\nmenu[\"juice\"] = 30\nmenu[\"tea\"] = 12\nprint(menu)"
      },
      {
        "title": "Total a bill",
        "code": "menu = {\"tea\": 10, \"coffee\": 20}\norder = [\"tea\", \"coffee\", \"tea\"]\nbill = 0\nfor item in order:\n    bill += menu[item]\nprint(\"Bill:\", bill)"
      },
      {
        "title": "Count the votes",
        "code": "votes = [\"A\", \"B\", \"A\", \"A\"]\ncount = {}\nfor v in votes:\n    count[v] = count.get(v, 0) + 1\nprint(count)"
      }
    ]
  },
  "functions": {
    "analogy": "A function is like a juicer: put fruit in, get juice out.",
    "examples": [
      {
        "title": "Juicer",
        "code": "def juicer(fruit):\n    return fruit + \" juice\"\n\nfirst = juicer(\"Mango\")\nsecond = juicer(\"Apple\")\nprint(first)\nprint(second)"
      },
      {
        "title": "A function calling a function",
        "code": "def square(n):\n    return n * n\n\ndef sum_of_squares(a, b):\n    return square(a) + square(b)\n\nprint(sum_of_squares(3, 4))"
      },
      {
        "title": "Recursion: factorial",
        "code": "def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(4))"
      }
    ]
  },
  "comprehension": {
    "analogy": "A comprehension is a factory line: items go in, get checked and changed, and come out as a new list.",
    "examples": [
      {
        "title": "Long way and short way",
        "code": "long = []\nfor n in range(4):\n    long.append(n * 10)\nshort = [n * 10 for n in range(4)]\nprint(long)\nprint(short)"
      },
      {
        "title": "Pick the passed marks",
        "code": "marks = [20, 80, 45, 10]\npassed = [m for m in marks if m >= 35]\nprint(passed)"
      },
      {
        "title": "Name lengths",
        "code": "names = [\"Asha\", \"Ravi\", \"Neha\"]\nprint({name: len(name) for name in names})"
      }
    ]
  },
  "errors": {
    "analogy": "try and except is a safety net under a tightrope.",
    "examples": [
      {
        "title": "Missing key",
        "code": "ages = {\"Asha\": 25}\ntry:\n    print(ages[\"Ravi\"])\nexcept KeyError:\n    print(\"No such name\")"
      },
      {
        "title": "Skip bad values",
        "code": "values = [\"10\", \"two\", \"30\"]\ntotal = 0\nfor v in values:\n    try:\n        total += int(v)\n    except ValueError:\n        print(\"Skipped\", v)\nprint(\"Total\", total)"
      },
      {
        "title": "Raise your own error",
        "code": "def withdraw(balance, amount):\n    if amount > balance:\n        raise ValueError(\"Not enough money\")\n    return balance - amount\n\ntry:\n    print(withdraw(100, 500))\nexcept ValueError as e:\n    print(e)"
      }
    ]
  },
  "files": {
    "analogy": "A file is a notebook: open it, write or read, then close it.",
    "examples": [
      {
        "title": "Add a line to a diary",
        "code": "with open(\"diary.txt\", \"w\") as f:\n    f.write(\"Day 1\\n\")\nwith open(\"diary.txt\", \"a\") as f:\n    f.write(\"Day 2\\n\")\nwith open(\"diary.txt\") as f:\n    print(f.read())"
      },
      {
        "title": "Read line by line",
        "code": "with open(\"fruits.txt\", \"w\") as f:\n    f.write(\"apple\\nmango\\n\")\nwith open(\"fruits.txt\") as f:\n    for line in f:\n        print(\"Fruit:\", line.strip())"
      },
      {
        "title": "Dates",
        "code": "from datetime import date\nstart = date(2027, 1, 1)\nend = date(2027, 1, 31)\nprint((end - start).days, \"days\")"
      }
    ]
  },
  "classes": {
    "analogy": "A class is a cookie cutter. Each object is a cookie made with it.",
    "examples": [
      {
        "title": "Two objects, separate values",
        "code": "class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\na = Student(\"Asha\", 80)\nb = Student(\"Ravi\", 65)\nprint(a.name, a.marks)\nprint(b.name, b.marks)"
      },
      {
        "title": "A counter",
        "code": "class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def click(self):\n        self.count += 1\n\nc = Counter()\nc.click()\nc.click()\nprint(c.count)"
      }
    ]
  },
  "inheritance": {
    "analogy": "Children get traits from their parents, and can also do things their own way.",
    "examples": [
      {
        "title": "Reuse the parent with super()",
        "code": "class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Student(Person):\n    def __init__(self, name, course):\n        super().__init__(name)\n        self.course = course\n\ns = Student(\"Asha\", \"MCA\")\nprint(s.name, s.course)"
      },
      {
        "title": "Same method, different result",
        "code": "class Bird:\n    def move(self):\n        return \"flies\"\n\nclass Penguin(Bird):\n    def move(self):\n        return \"swims\"\n\nfor b in [Bird(), Penguin()]:\n    print(b.move())"
      }
    ]
  },
  "generators": {
    "analogy": "A generator is a ticket machine: it gives one ticket each time you ask.",
    "examples": [
      {
        "title": "Ask one at a time",
        "code": "def tickets():\n    yield 1\n    yield 2\n    yield 3\n\nt = tickets()\nprint(next(t))\nprint(next(t))"
      },
      {
        "title": "Decorator with arguments",
        "code": "def log(func):\n    def wrapper(a, b):\n        print(\"Adding\", a, b)\n        return func(a, b)\n    return wrapper\n\n@log\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))"
      }
    ]
  },
  "searching": {
    "analogy": "Binary search is like finding a word in a dictionary book: open the middle, then go left or right.",
    "examples": [
      {
        "title": "Linear search",
        "code": "nums = [8, 3, 9, 1]\ntarget = 9\nfor i in range(len(nums)):\n    if nums[i] == target:\n        print(\"Found at\", i)\n        break"
      },
      {
        "title": "Watch binary search",
        "code": "nums = [1, 3, 5, 7, 9, 11, 13]\ntarget = 11\nlow = 0\nhigh = len(nums) - 1\nwhile low <= high:\n    mid = (low + high) // 2\n    if nums[mid] == target:\n        print(\"Found at\", mid)\n        break\n    if nums[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1"
      },
      {
        "title": "Watch bubble sort",
        "code": "nums = [5, 2, 8, 1]\nfor i in range(len(nums)):\n    for j in range(len(nums) - 1 - i):\n        if nums[j] > nums[j + 1]:\n            nums[j], nums[j + 1] = nums[j + 1], nums[j]\nprint(nums)"
      }
    ]
  },
  "stack": {
    "analogy": "A pile of plates: the last plate you put on is the first one you take.",
    "examples": [
      {
        "title": "Undo button",
        "code": "history = []\nhistory.append(\"type A\")\nhistory.append(\"type B\")\nhistory.append(\"type C\")\nprint(\"Undo:\", history.pop())\nprint(\"Left:\", history)"
      }
    ]
  }
}
