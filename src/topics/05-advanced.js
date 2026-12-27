const stage = 'Stage 5: Advanced and interviews'

export default [
  {
    id: 'classes',
    stage,
    title: 'Classes and objects',
    explain: [
      'A class is a plan. An object is a thing made from that plan.',
      '__init__ runs when the object is created. self means "this object".',
      'Functions inside a class are called methods.',
    ],
    examples: [
      { title: 'A dog class', code: 'class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def bark(self):\n        print(self.name, "says woof")\n\nd = Dog("Tommy")\nd.bark()' },
    ],
    quiz: [
      { q: 'What is __init__ for?', options: ['Deleting an object', 'Setting up a new object', 'Printing'], answer: 1 },
      { q: 'What is self?', options: ['The current object', 'The class name', 'A module'], answer: 0 },
    ],
    challenge: {
      task: 'Make a class Account with a balance that starts at 0, and a method deposit(amount). The last lines test it.',
      starter: 'class Account:\n    pass\n\na = Account()\na.deposit(500)\na.deposit(250)\nprint(a.balance)\n',
      tests: [{ expected: '750' }],
      hint: 'Set self.balance = 0 in __init__.',
      solution: 'class Account:\n    def __init__(self):\n        self.balance = 0\n\n    def deposit(self, amount):\n        self.balance += amount\n\na = Account()\na.deposit(500)\na.deposit(250)\nprint(a.balance)',
    },
  },
  {
    id: 'inheritance',
    stage,
    title: 'Inheritance',
    explain: [
      'A child class gets everything from its parent class: class Dog(Animal).',
      'The child can replace a method. This is called overriding, and it is how polymorphism works.',
      'super() calls the parent. A name starting with _ means "for internal use" (encapsulation).',
    ],
    examples: [
      { title: 'Parent and child', code: 'class Animal:\n    def sound(self):\n        return "..."\n\nclass Cat(Animal):\n    def sound(self):\n        return "Meow"\n\nfor a in [Animal(), Cat()]:\n    print(a.sound())' },
    ],
    quiz: [
      { q: 'In class B(A), which is the parent?', options: ['A', 'B', 'Neither'], answer: 0 },
      { q: 'What does super() call?', options: ['The child', 'The parent', 'The module'], answer: 1 },
    ],
    challenge: {
      task: 'Make a class Square that is a child of Shape and overrides area().',
      starter: 'class Shape:\n    def area(self):\n        return 0\n\n# write class Square here\n\nprint(Square(4).area())\n',
      tests: [{ expected: '16' }],
      hint: 'Square needs __init__(self, side) and area().',
      solution: 'class Shape:\n    def area(self):\n        return 0\n\nclass Square(Shape):\n    def __init__(self, side):\n        self.side = side\n\n    def area(self):\n        return self.side * self.side\n\nprint(Square(4).area())',
    },
  },
  {
    id: 'generators',
    stage,
    title: 'Generators and decorators',
    explain: [
      'A generator uses yield to give one value at a time, so it saves memory.',
      'A decorator is a function that wraps another function to add behaviour. You apply it with @name.',
    ],
    examples: [
      { title: 'Generator', code: 'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor x in countdown(3):\n    print(x)' },
      { title: 'Decorator', code: 'def announce(func):\n    def wrapper():\n        print("Start")\n        func()\n        print("End")\n    return wrapper\n\n@announce\ndef hello():\n    print("Hello")\n\nhello()' },
    ],
    quiz: [
      { q: 'Which word makes a generator?', options: ['return', 'yield', 'give'], answer: 1 },
      { q: 'A decorator takes a...', options: ['function', 'file', 'loop'], answer: 0 },
    ],
    challenge: {
      task: 'Write a generator evens(limit) that yields the even numbers from 2 up to limit.',
      starter: 'def evens(limit):\n    pass\n\nprint(list(evens(8)))\n',
      tests: [{ expected: '[2, 4, 6, 8]' }],
      hint: 'Loop with range(2, limit + 1, 2) and yield each number.',
      solution: 'def evens(limit):\n    for n in range(2, limit + 1, 2):\n        yield n\n\nprint(list(evens(8)))',
    },
  },
  {
    id: 'searching',
    stage,
    title: 'Searching and sorting',
    explain: [
      'sorted() returns a new sorted list. list.sort() changes the list itself.',
      'Linear search checks items one by one.',
      'Binary search works on a sorted list. It looks at the middle and throws away half each time, so it is much faster.',
    ],
    examples: [
      { title: 'Sorting', code: 'nums = [5, 2, 8, 1]\nprint(sorted(nums))\nprint(sorted(nums, reverse=True))\nprint(nums)' },
    ],
    quiz: [
      { q: 'Binary search needs the list to be...', options: ['sorted', 'short', 'unique text'], answer: 0 },
      { q: 'Which changes the original list?', options: ['sorted(x)', 'x.sort()', 'Both'], answer: 1 },
    ],
    challenge: {
      task: 'Write binary_search(nums, target) that returns the index of target, or -1 if it is not there.',
      starter: 'def binary_search(nums, target):\n    pass\n\nnums = [1, 3, 5, 7, 9]\nprint(binary_search(nums, 7))\nprint(binary_search(nums, 4))\n',
      tests: [{ expected: '3\n-1' }],
      hint: 'Keep low and high, and check mid = (low + high) // 2 while low <= high.',
      solution: 'def binary_search(nums, target):\n    low, high = 0, len(nums) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n\nnums = [1, 3, 5, 7, 9]\nprint(binary_search(nums, 7))\nprint(binary_search(nums, 4))',
    },
  },
  {
    id: 'stack',
    stage,
    title: 'Stack',
    explain: [
      'A stack is LIFO: Last In, First Out. Only the top item can be taken.',
      'Push with append(). Take the top with pop(). Look at the top with stack[-1].',
    ],
    examples: [
      { title: 'Stack: pile of plates', code: 'plates = []\nplates.append("plate 1")\nplates.append("plate 2")\nplates.append("plate 3")\nprint("Took:", plates.pop())\nprint("Top now:", plates[-1])' },
      { title: 'Stack: browser Back button', code: 'history = ["google", "youtube", "github"]\nhistory.pop()\nprint("Back to", history[-1])' },
    ],
    quiz: [
      { q: 'A stack removes...', options: ['the first item added', 'the last item added', 'a random item'], answer: 1 },
      { q: 'Which puts an item on a stack?', options: ['append()', 'popleft()', 'add()'], answer: 0 },
    ],
    challenge: {
      task: 'Classic interview question: read a string of brackets and print Valid or Invalid.',
      starter: 's = input()\n',
      tests: [{ stdin: '([]{})', expected: 'Valid' }, { stdin: '(]', expected: 'Invalid' }, { stdin: '((', expected: 'Invalid' }, { stdin: ')', expected: 'Invalid' }],
      hint: 'Push opening brackets on a stack. For a closing bracket, pop and check that they match. At the end the stack must be empty.',
      solution: 's = input()\npairs = {")": "(", "]": "[", "}": "{"}\nstack = []\nvalid = True\nfor ch in s:\n    if ch in "([{":\n        stack.append(ch)\n    elif not stack or stack.pop() != pairs[ch]:\n        valid = False\n        break\nprint("Valid" if valid and not stack else "Invalid")',
    },
  },
]
