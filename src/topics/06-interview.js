// Object oriented theory, data structures and Python internals.
export default [
  {
    "id": "encapsulation",
    "stage": "Stage 5: Object oriented programming",
    "title": "Encapsulation and abstraction",
    "analogy": "An ATM: you press buttons (abstraction) but you cannot reach into the cash box (encapsulation).",
    "explain": [
      "Encapsulation keeps data and the methods that use it together, and protects the data.",
      "_name means 'please do not touch'. __name is renamed by Python so it is harder to reach.",
      "Abstraction shows what an object does and hides how. Use ABC and @abstractmethod."
    ],
    "examples": [
      {
        "title": "Encapsulation: bank balance",
        "code": "class Bank:\n    def __init__(self):\n        self.__balance = 0\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n\n    def show(self):\n        return self.__balance\n\nb = Bank()\nb.deposit(100)\nb.deposit(-50)\nprint(b.show())"
      },
      {
        "title": "Abstraction: every vehicle must start",
        "code": "from abc import ABC, abstractmethod\n\nclass Vehicle(ABC):\n    @abstractmethod\n    def start(self):\n        pass\n\nclass Bike(Vehicle):\n    def start(self):\n        return \"Kick start\"\n\nprint(Bike().start())"
      },
      {
        "title": "@property: a safe way to read",
        "code": "class Person:\n    def __init__(self, age):\n        self._age = age\n\n    @property\n    def age(self):\n        return self._age\n\nprint(Person(25).age)"
      }
    ],
    "quiz": [
      {
        "q": "Hiding data inside a class is called",
        "options": [
          "Encapsulation",
          "Iteration",
          "Recursion"
        ],
        "answer": 0
      },
      {
        "q": "Can you create an object of a class with an abstract method?",
        "options": [
          "Yes",
          "No"
        ],
        "answer": 1
      }
    ],
    "challenge": {
      "task": "Add a method get() that returns the private marks.",
      "starter": "class Student:\n    def __init__(self):\n        self.__marks = 90\n\n    # write get() here\n\nprint(Student().get())\n",
      "solution": "class Student:\n    def __init__(self):\n        self.__marks = 90\n\n    def get(self):\n        return self.__marks\n\nprint(Student().get())",
      "hint": "def get(self): return self.__marks",
      "tests": [
        {
          "expected": "90"
        }
      ]
    }
  },
  {
    "id": "bigo",
    "stage": "Stage 6: Data structures and algorithms",
    "title": "Time complexity (Big O)",
    "analogy": "Finding a friend: asking everyone one by one takes longer in a bigger crowd. Calling their number does not.",
    "explain": [
      "Big O says how the work grows when the data grows.",
      "O(1): same work every time. O(log n): halves each step. O(n): one look at each item. O(n log n): good sorting. O(n\u00b2): loop inside a loop.",
      "Space complexity is the extra memory used."
    ],
    "examples": [
      {
        "title": "O(1): take the first item",
        "code": "nums = list(range(1000))\nprint(nums[0])"
      },
      {
        "title": "O(n): count the steps of one loop",
        "code": "n = 10\nsteps = 0\nfor i in range(n):\n    steps += 1\nprint(steps)"
      },
      {
        "title": "O(n\u00b2): loop inside a loop",
        "code": "n = 10\nsteps = 0\nfor i in range(n):\n    for j in range(n):\n        steps += 1\nprint(steps)"
      },
      {
        "title": "O(log n): keep halving",
        "code": "n = 1000\nsteps = 0\nwhile n > 1:\n    n //= 2\n    steps += 1\nprint(steps)"
      }
    ],
    "quiz": [
      {
        "q": "A loop inside a loop over n items is",
        "options": [
          "O(n)",
          "O(n\u00b2)",
          "O(1)"
        ],
        "answer": 1
      },
      {
        "q": "Looking up a key in a dictionary is usually",
        "options": [
          "O(1)",
          "O(n)",
          "O(n\u00b2)"
        ],
        "answer": 0
      }
    ],
    "challenge": {
      "task": "Print how many times n=64 can be halved before it becomes 1.",
      "starter": "n = 64\n",
      "solution": "n = 64\nsteps = 0\nwhile n > 1:\n    n //= 2\n    steps += 1\nprint(steps)",
      "hint": "Use while n > 1 and n //= 2.",
      "tests": [
        {
          "expected": "6"
        }
      ]
    }
  },
  {
    "id": "recursion",
    "stage": "Stage 6: Data structures and algorithms",
    "title": "Recursion",
    "analogy": "Russian dolls: open one, find a smaller one, until the smallest.",
    "explain": [
      "Recursion is a function that calls itself.",
      "It needs a base case (when to stop) and a smaller step towards it.",
      "Without a base case you get RecursionError."
    ],
    "examples": [
      {
        "title": "Countdown",
        "code": "def countdown(n):\n    if n == 0:\n        print(\"Go!\")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)"
      },
      {
        "title": "Sum of a list",
        "code": "def total(nums):\n    if not nums:\n        return 0\n    return nums[0] + total(nums[1:])\n\nprint(total([1, 2, 3, 4]))"
      },
      {
        "title": "Fibonacci",
        "code": "def fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(6))"
      }
    ],
    "quiz": [
      {
        "q": "What stops a recursion?",
        "options": [
          "The base case",
          "break",
          "return 1 only"
        ],
        "answer": 0
      },
      {
        "q": "factorial(3) equals",
        "options": [
          "3",
          "6",
          "9"
        ],
        "answer": 1
      }
    ],
    "challenge": {
      "task": "Write power(a, b) using recursion (no ** operator).",
      "starter": "def power(a, b):\n    pass\n\nprint(power(2, 5))\n",
      "solution": "def power(a, b):\n    if b == 0:\n        return 1\n    return a * power(a, b - 1)\n\nprint(power(2, 5))",
      "hint": "power(a, 0) is 1.",
      "tests": [
        {
          "expected": "32"
        }
      ]
    }
  },
  {
    "id": "queue",
    "stage": "Stage 6: Data structures and algorithms",
    "title": "Queue",
    "analogy": "A line at a ticket counter: the person who came first is served first.",
    "explain": [
      "A queue is FIFO: First In, First Out.",
      "Add at the back: append(). Remove from the front: popleft(). Use deque from collections.",
      "list.pop(0) also works but is slow, O(n)."
    ],
    "examples": [
      {
        "title": "Queue: ticket counter",
        "code": "from collections import deque\n\nqueue = deque()\nqueue.append(\"Asha\")\nqueue.append(\"Ravi\")\nqueue.append(\"Neha\")\nprint(\"Served:\", queue.popleft())\nprint(\"Waiting:\", list(queue))"
      },
      {
        "title": "Queue: printer jobs",
        "code": "from collections import deque\n\njobs = deque([\"resume.pdf\", \"photo.jpg\"])\nwhile jobs:\n    print(\"Printing\", jobs.popleft())"
      },
      {
        "title": "Priority queue: hospital emergency",
        "code": "import heapq\n\npatients = []\nheapq.heappush(patients, (3, \"Cold\"))\nheapq.heappush(patients, (1, \"Accident\"))\nheapq.heappush(patients, (2, \"Fever\"))\nwhile patients:\n    print(heapq.heappop(patients)[1])"
      }
    ],
    "quiz": [
      {
        "q": "A queue is",
        "options": [
          "LIFO",
          "FIFO",
          "Random"
        ],
        "answer": 1
      },
      {
        "q": "Which removes from the front of a deque?",
        "options": [
          "pop()",
          "popleft()",
          "remove()"
        ],
        "answer": 1
      }
    ],
    "challenge": {
      "task": "Serve two people and print who is still waiting, as a list.",
      "starter": "from collections import deque\nq = deque([\"A\", \"B\", \"C\"])\n",
      "solution": "from collections import deque\nq = deque([\"A\", \"B\", \"C\"])\nq.popleft()\nq.popleft()\nprint(list(q))",
      "hint": "Call popleft() twice.",
      "tests": [
        {
          "expected": "['C']"
        }
      ]
    }
  },
  {
    "id": "linked-list",
    "stage": "Stage 6: Data structures and algorithms",
    "title": "Linked list",
    "analogy": "A treasure hunt: each clue tells you where the next clue is.",
    "explain": [
      "A linked list is a chain of nodes. Each node holds data and a link to the next node.",
      "The first node is the head. The last node links to None.",
      "Adding at the front is O(1). Finding an item is O(n). Python has no built-in one, so you write a class."
    ],
    "examples": [
      {
        "title": "Linked list: three clues",
        "code": "class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\nhead = Node(\"A\")\nhead.next = Node(\"B\")\nhead.next.next = Node(\"C\")\n\nnode = head\nwhile node:\n    print(node.data)\n    node = node.next"
      },
      {
        "title": "Add at the front",
        "code": "class Node:\n    def __init__(self, data, next=None):\n        self.data = data\n        self.next = next\n\nhead = None\nfor song in [\"song1\", \"song2\", \"song3\"]:\n    head = Node(song, head)\n\nwhile head:\n    print(head.data)\n    head = head.next"
      },
      {
        "title": "Reverse a linked list (very common question)",
        "code": "class Node:\n    def __init__(self, data, next=None):\n        self.data = data\n        self.next = next\n\nhead = Node(1, Node(2, Node(3)))\nprevious = None\nwhile head:\n    following = head.next\n    head.next = previous\n    previous = head\n    head = following\n\nwhile previous:\n    print(previous.data)\n    previous = previous.next"
      }
    ],
    "quiz": [
      {
        "q": "The last node's next is",
        "options": [
          "The head",
          "None",
          "0"
        ],
        "answer": 1
      },
      {
        "q": "The first node is called",
        "options": [
          "head",
          "tail",
          "root"
        ],
        "answer": 0
      }
    ],
    "challenge": {
      "task": "Count the nodes and print the number.",
      "starter": "class Node:\n    def __init__(self, data, next=None):\n        self.data = data\n        self.next = next\n\nhead = Node(5, Node(6, Node(7, Node(8))))\n",
      "solution": "class Node:\n    def __init__(self, data, next=None):\n        self.data = data\n        self.next = next\n\nhead = Node(5, Node(6, Node(7, Node(8))))\ncount = 0\nwhile head:\n    count += 1\n    head = head.next\nprint(count)",
      "hint": "Loop while head, and move head = head.next.",
      "tests": [
        {
          "expected": "4"
        }
      ]
    }
  },
  {
    "id": "tree",
    "stage": "Stage 6: Data structures and algorithms",
    "title": "Trees",
    "analogy": "A family tree: one person at the top, children below.",
    "explain": [
      "A tree is made of nodes. The top one is the root. A node with no children is a leaf.",
      "In a binary tree each node has at most 2 children. In a binary search tree (BST), smaller goes left and bigger goes right.",
      "Traversals: inorder (left, node, right), preorder (node, left, right), postorder (left, right, node)."
    ],
    "examples": [
      {
        "title": "Tree: visit in order",
        "code": "class Node:\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\ndef inorder(node):\n    if node:\n        inorder(node.left)\n        print(node.value)\n        inorder(node.right)\n\nroot = Node(5, Node(3), Node(8))\ninorder(root)"
      },
      {
        "title": "Graph: friends network (BFS)",
        "code": "from collections import deque\n\nfriends = {\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [\"D\"], \"D\": []}\nqueue = deque([\"A\"])\nseen = {\"A\"}\nwhile queue:\n    person = queue.popleft()\n    print(person)\n    for f in friends[person]:\n        if f not in seen:\n            seen.add(f)\n            queue.append(f)"
      }
    ],
    "quiz": [
      {
        "q": "In a BST, smaller values go",
        "options": [
          "left",
          "right"
        ],
        "answer": 0
      },
      {
        "q": "The top node is the",
        "options": [
          "leaf",
          "root",
          "head"
        ],
        "answer": 1
      }
    ],
    "challenge": {
      "task": "Write height(node): the number of levels in the tree.",
      "starter": "class Node:\n    def __init__(self, left=None, right=None):\n        self.left = left\n        self.right = right\n\ndef height(node):\n    pass\n\nprint(height(Node(Node(Node()), Node())))\n",
      "solution": "class Node:\n    def __init__(self, left=None, right=None):\n        self.left = left\n        self.right = right\n\ndef height(node):\n    if node is None:\n        return 0\n    return 1 + max(height(node.left), height(node.right))\n\nprint(height(Node(Node(Node()), Node())))",
      "hint": "An empty tree has height 0. Otherwise 1 + the taller side.",
      "tests": [
        {
          "expected": "3"
        }
      ]
    }
  },
  {
    "id": "patterns",
    "stage": "Stage 6: Data structures and algorithms",
    "title": "Interview patterns",
    "analogy": "Tools in a toolbox: once you know which tool fits, the question becomes easy.",
    "explain": [
      "Hashing: use a dictionary or set to remember what you have seen.",
      "Two pointers: start from both ends and move inwards.",
      "Sliding window: keep a moving group of items instead of adding them all again."
    ],
    "examples": [
      {
        "title": "Hashing: two numbers that make 9",
        "code": "nums = [2, 7, 11, 15]\ntarget = 9\nseen = {}\nfor i, n in enumerate(nums):\n    if target - n in seen:\n        print(seen[target - n], i)\n    seen[n] = i"
      },
      {
        "title": "Two pointers: palindrome",
        "code": "word = \"level\"\nleft, right = 0, len(word) - 1\nresult = True\nwhile left < right:\n    if word[left] != word[right]:\n        result = False\n    left += 1\n    right -= 1\nprint(result)"
      },
      {
        "title": "Sliding window: best 3 days of sales",
        "code": "sales = [2, 5, 1, 8, 3, 9]\nwindow = sum(sales[:3])\nbest = window\nfor i in range(3, len(sales)):\n    window += sales[i] - sales[i - 3]\n    best = max(best, window)\nprint(best)"
      }
    ],
    "quiz": [
      {
        "q": "To remember seen items quickly, use",
        "options": [
          "a set or dict",
          "a string",
          "a tuple"
        ],
        "answer": 0
      },
      {
        "q": "Two pointers often start at",
        "options": [
          "both ends",
          "the middle only"
        ],
        "answer": 0
      }
    ],
    "challenge": {
      "task": "Print the first repeated letter in the word.",
      "starter": "word = \"interview\"\n",
      "solution": "word = \"interview\"\nseen = set()\nfor ch in word:\n    if ch in seen:\n        print(ch)\n        break\n    seen.add(ch)",
      "hint": "Keep a set of letters already seen.",
      "tests": [
        {
          "expected": "i"
        }
      ]
    }
  },
  {
    "id": "mutability",
    "stage": "Stage 7: Python interview theory",
    "title": "Mutable, copy and ==",
    "analogy": "Sharing a document link (same object) is different from sending a photocopy (a copy).",
    "explain": [
      "Mutable objects can change: list, dict, set. Immutable ones cannot: int, float, str, tuple, bool.",
      "== checks equal values. 'is' checks that both names point to the same object.",
      "A shallow copy copies the outer list only. A deep copy copies everything inside too."
    ],
    "examples": [
      {
        "title": "Same object or a copy?",
        "code": "a = [1, 2]\nb = a\nc = a.copy()\na.append(3)\nprint(b)\nprint(c)\nprint(a is b, a is c)"
      },
      {
        "title": "Shallow and deep copy",
        "code": "import copy\n\na = [[1], [2]]\nshallow = copy.copy(a)\ndeep = copy.deepcopy(a)\na[0].append(99)\nprint(shallow)\nprint(deep)"
      },
      {
        "title": "The default list trap",
        "code": "def add(item, box=[]):\n    box.append(item)\n    return box\n\nprint(add(1))\nprint(add(2))"
      }
    ],
    "quiz": [
      {
        "q": "Which is immutable?",
        "options": [
          "list",
          "str",
          "dict"
        ],
        "answer": 1
      },
      {
        "q": "'is' checks",
        "options": [
          "same value",
          "same object"
        ],
        "answer": 1
      }
    ],
    "challenge": {
      "task": "Make b a copy of a, so that changing b does not change a. Print a.",
      "starter": "a = [1, 2]\nb = a\nb.append(3)\nprint(a)\n",
      "solution": "a = [1, 2]\nb = a.copy()\nb.append(3)\nprint(a)",
      "hint": "Use a.copy().",
      "tests": [
        {
          "expected": "[1, 2]"
        }
      ]
    }
  },
  {
    "id": "internals",
    "stage": "Stage 7: Python interview theory",
    "title": "How Python works",
    "analogy": "A cook who reads a recipe and cooks it line by line.",
    "explain": [
      "Python turns your code into bytecode, and the Python Virtual Machine runs it.",
      "Memory is freed automatically by reference counting and a garbage collector.",
      "GIL: in standard CPython only one thread runs Python code at a time. Use threads or asyncio for waiting tasks, and multiprocessing for heavy calculation. Newer versions also offer a free-threaded build without the GIL.",
      "LEGB: names are searched in Local, Enclosing, Global, then Built-in."
    ],
    "examples": [
      {
        "title": "LEGB scope",
        "code": "x = \"global\"\n\ndef outer():\n    x = \"enclosing\"\n    def inner():\n        x = \"local\"\n        print(x)\n    inner()\n    print(x)\n\nouter()\nprint(x)"
      },
      {
        "title": "Iterator: one at a time",
        "code": "colors = iter([\"red\", \"green\"])\nprint(next(colors))\nprint(next(colors))"
      },
      {
        "title": "map, filter and zip",
        "code": "nums = [1, 2, 3, 4]\nprint(list(map(lambda n: n * 2, nums)))\nprint(list(filter(lambda n: n % 2 == 0, nums)))\nprint(list(zip([\"a\", \"b\"], nums)))"
      }
    ],
    "quiz": [
      {
        "q": "GIL affects",
        "options": [
          "threads",
          "comments",
          "strings"
        ],
        "answer": 0
      },
      {
        "q": "The L in LEGB is",
        "options": [
          "List",
          "Local",
          "Loop"
        ],
        "answer": 1
      }
    ],
    "challenge": {
      "task": "Use map to print the lengths of the words as a list.",
      "starter": "words = [\"hi\", \"python\"]\n",
      "solution": "words = [\"hi\", \"python\"]\nprint(list(map(len, words)))",
      "hint": "list(map(len, words))",
      "tests": [
        {
          "expected": "[2, 6]"
        }
      ]
    }
  }
]
