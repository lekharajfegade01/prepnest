// A definition and common interview questions for each topic.
export default {
  "print": {
    "definition": "A variable is a name that refers to a value stored in memory.",
    "interview": [
      [
        "Is Python compiled or interpreted?",
        "It is compiled to bytecode, which is then interpreted."
      ],
      [
        "Is Python dynamically typed?",
        "Yes. You do not declare types, and a name can later refer to another type."
      ]
    ]
  },
  "types": {
    "definition": "A data type says what kind of value something is and what you can do with it.",
    "interview": [
      [
        "Name the built-in data types.",
        "int, float, complex, bool, str, list, tuple, set, dict, NoneType."
      ],
      [
        "Difference between / and //?",
        "/ gives a float. // is floor division."
      ]
    ]
  },
  "input": {
    "definition": "Type conversion (casting) changes a value from one type to another.",
    "interview": [
      [
        "What does input() return?",
        "Always a str."
      ],
      [
        "Implicit and explicit conversion?",
        "Implicit is done by Python (1 + 2.0). Explicit is done by you (int('5'))."
      ]
    ]
  },
  "if": {
    "definition": "A conditional statement runs code depending on whether a condition is true.",
    "interview": [
      [
        "What values count as False?",
        "False, None, 0, empty text and empty collections."
      ],
      [
        "What is a ternary expression?",
        "x = 'Yes' if ok else 'No'"
      ]
    ]
  },
  "loops": {
    "definition": "A loop runs a block of code repeatedly.",
    "interview": [
      [
        "Difference between break, continue and pass?",
        "break leaves the loop, continue skips to the next round, pass does nothing."
      ],
      [
        "What does else on a loop do?",
        "It runs when the loop ends without break."
      ]
    ]
  },
  "strings": {
    "definition": "A string is an immutable sequence of characters.",
    "interview": [
      [
        "Can you change one letter of a string?",
        "No. Strings are immutable, so make a new one."
      ],
      [
        "split() and join()?",
        "split() makes a list from text. join() makes text from a list."
      ]
    ]
  },
  "lists": {
    "definition": "A list is an ordered, mutable collection that allows duplicates.",
    "interview": [
      [
        "append() and extend()?",
        "append adds one item. extend adds each item of another collection."
      ],
      [
        "remove() and pop()?",
        "remove takes a value. pop takes an index and returns the item."
      ]
    ]
  },
  "tuple-set": {
    "definition": "A tuple is ordered and immutable. A set is unordered and holds unique items.",
    "interview": [
      [
        "Why use a tuple?",
        "It is safe from changes and can be a dictionary key."
      ],
      [
        "Why is searching a set fast?",
        "It uses hashing, O(1) on average."
      ]
    ]
  },
  "dict": {
    "definition": "A dictionary is a mutable mapping of unique keys to values.",
    "interview": [
      [
        "Can a list be a key?",
        "No. Keys must be hashable."
      ],
      [
        "Do dictionaries keep order?",
        "Yes, insertion order since Python 3.7."
      ]
    ]
  },
  "functions": {
    "definition": "A function is a reusable named block that may take arguments and return a value.",
    "interview": [
      [
        "Parameter and argument?",
        "A parameter is in the definition. An argument is the value passed."
      ],
      [
        "What is a lambda?",
        "A small anonymous function with one expression."
      ]
    ]
  },
  "comprehension": {
    "definition": "A comprehension is a short way to build a collection from another one.",
    "interview": [
      [
        "Comprehension or generator expression?",
        "[..] builds everything now. (..) gives items one at a time."
      ]
    ]
  },
  "errors": {
    "definition": "An exception is an error that happens while the program runs.",
    "interview": [
      [
        "Syntax error and exception?",
        "A syntax error stops the program before it runs. An exception happens while running."
      ],
      [
        "What does raise do?",
        "It creates an exception on purpose."
      ]
    ]
  },
  "files": {
    "definition": "File handling is reading and writing data that is stored in files.",
    "interview": [
      [
        "Why use with?",
        "It closes the file even if an error happens."
      ],
      [
        "Module and package?",
        "A module is one .py file. A package is a folder of modules."
      ]
    ]
  },
  "classes": {
    "definition": "A class is a blueprint. An object is an instance of a class.",
    "interview": [
      [
        "What are the four pillars of OOP?",
        "Encapsulation, abstraction, inheritance and polymorphism."
      ],
      [
        "Class variable and instance variable?",
        "A class variable is shared by all objects. An instance variable belongs to one."
      ]
    ]
  },
  "inheritance": {
    "definition": "Inheritance lets a class reuse the code of another class. Polymorphism lets the same method name behave differently.",
    "interview": [
      [
        "Types of inheritance?",
        "Single, multiple, multilevel, hierarchical and hybrid."
      ],
      [
        "What is MRO?",
        "Method Resolution Order: the order Python searches classes for a method."
      ]
    ]
  },
  "encapsulation": {
    "definition": "Encapsulation bundles and protects data. Abstraction hides the details.",
    "interview": [
      [
        "@staticmethod and @classmethod?",
        "A static method gets no automatic argument. A class method gets the class (cls)."
      ],
      [
        "What are dunder methods?",
        "Special methods such as __init__, __str__ and __len__."
      ]
    ]
  },
  "generators": {
    "definition": "A generator returns values lazily with yield. A decorator extends a function without changing it.",
    "interview": [
      [
        "yield and return?",
        "return ends the function. yield pauses it and continues later."
      ],
      [
        "Iterable and iterator?",
        "An iterable can be looped over. An iterator gives the next item with next()."
      ]
    ]
  },
  "bigo": {
    "definition": "Time complexity describes how running time grows with input size.",
    "interview": [
      [
        "Complexity of x in list and x in set?",
        "List O(n), set O(1) on average."
      ],
      [
        "Complexity of binary search?",
        "O(log n)."
      ]
    ]
  },
  "recursion": {
    "definition": "Recursion solves a problem by calling the same function on a smaller input.",
    "interview": [
      [
        "Recursion or loop?",
        "Recursion is often clearer for trees. Loops use less memory."
      ],
      [
        "What is the default recursion limit?",
        "Usually 1000."
      ]
    ]
  },
  "stack": {
    "definition": "A stack is a LIFO (Last In, First Out) structure.",
    "interview": [
      [
        "Where are stacks used?",
        "Undo, browser back, function calls, matching brackets."
      ],
      [
        "Push and pop complexity?",
        "O(1)."
      ]
    ]
  },
  "queue": {
    "definition": "A queue is a FIFO (First In, First Out) structure.",
    "interview": [
      [
        "Why deque and not list?",
        "popleft() is O(1). list.pop(0) is O(n)."
      ],
      [
        "Where are queues used?",
        "Printing, task scheduling, BFS."
      ]
    ]
  },
  "linked-list": {
    "definition": "A linked list is a sequence of nodes where each node points to the next.",
    "interview": [
      [
        "Array or linked list?",
        "Arrays give fast access by index. Linked lists give fast insert at the front."
      ],
      [
        "How to find a loop in a linked list?",
        "Move one pointer 1 step and another 2 steps. If they meet, there is a loop."
      ]
    ]
  },
  "tree": {
    "definition": "A tree is a hierarchy of nodes with one root. A graph is nodes joined by edges.",
    "interview": [
      [
        "BFS and DFS?",
        "BFS goes level by level with a queue. DFS goes deep using a stack or recursion."
      ],
      [
        "What does inorder give on a BST?",
        "The values in sorted order."
      ]
    ]
  },
  "searching": {
    "definition": "Searching finds an item. Sorting puts items in order.",
    "interview": [
      [
        "Which sort does Python use?",
        "Timsort based, O(n log n) in the worst case."
      ],
      [
        "Is Python's sort stable?",
        "Yes: equal items keep their order."
      ]
    ]
  },
  "patterns": {
    "definition": "A pattern is a reusable way to solve a family of problems.",
    "interview": [
      [
        "When to use a sliding window?",
        "For questions about a continuous part of a list or string."
      ]
    ]
  },
  "mutability": {
    "definition": "A mutable object can change after it is created. An immutable one cannot.",
    "interview": [
      [
        "== and is?",
        "== compares values. is compares identity."
      ],
      [
        "Why is a default list argument risky?",
        "It is created once and shared by all calls. Use None instead."
      ]
    ]
  },
  "internals": {
    "definition": "CPython compiles source code to bytecode and runs it on a virtual machine.",
    "interview": [
      [
        "What is PEP 8?",
        "The style guide for Python code."
      ],
      [
        "What is a virtual environment?",
        "A separate set of packages for one project: python -m venv env."
      ],
      [
        "Threading or multiprocessing?",
        "Threads for waiting (I/O). Processes for heavy calculation."
      ]
    ]
  },
  "sql-select": {
    "definition": "SQL is the language used to work with relational databases.",
    "interview": [
      [
        "What are DDL, DML, DCL and TCL?",
        "DDL: CREATE, ALTER, DROP. DML: INSERT, UPDATE, DELETE. DCL: GRANT, REVOKE. TCL: COMMIT, ROLLBACK."
      ]
    ]
  },
  "sql-where": {
    "definition": "WHERE filters rows by a condition.",
    "interview": [
      [
        "What is NULL?",
        "A missing or unknown value. It is not 0 or empty text."
      ]
    ]
  },
  "sql-order": {
    "definition": "ORDER BY sorts the result of a query.",
    "interview": [
      [
        "How to get the second highest value?",
        "SELECT MAX(marks) FROM students WHERE marks < (SELECT MAX(marks) FROM students);"
      ]
    ]
  },
  "sql-group": {
    "definition": "An aggregate function returns one value from many rows.",
    "interview": [
      [
        "WHERE and HAVING?",
        "WHERE filters rows before grouping. HAVING filters groups after."
      ],
      [
        "COUNT(*) and COUNT(column)?",
        "COUNT(column) skips NULL values."
      ]
    ]
  },
  "sql-join": {
    "definition": "A join combines rows from two or more tables using related columns.",
    "interview": [
      [
        "Types of joins?",
        "INNER, LEFT, RIGHT, FULL, CROSS and self join."
      ]
    ]
  },
  "sql-subquery": {
    "definition": "A subquery is a SELECT inside another statement.",
    "interview": [
      [
        "RANK, DENSE_RANK and ROW_NUMBER?",
        "RANK leaves gaps after ties, DENSE_RANK does not, ROW_NUMBER is always unique."
      ],
      [
        "UNION and UNION ALL?",
        "UNION removes duplicates. UNION ALL keeps them."
      ]
    ]
  },
  "sql-change": {
    "definition": "DML statements add, change and remove rows.",
    "interview": [
      [
        "DELETE, TRUNCATE and DROP?",
        "DELETE removes chosen rows. TRUNCATE empties the table. DROP removes the table itself."
      ],
      [
        "What is a transaction?",
        "A group of changes that all succeed or all fail. ACID: atomicity, consistency, isolation, durability."
      ]
    ]
  },
  "sql-design": {
    "definition": "Normalization organises tables to reduce repeated data.",
    "interview": [
      [
        "Primary key and foreign key?",
        "A primary key identifies a row. A foreign key refers to a key in another table."
      ],
      [
        "What is a view?",
        "A saved query that you can use like a table."
      ]
    ]
  }
}
