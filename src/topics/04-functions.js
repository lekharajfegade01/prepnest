const stage = 'Stage 4: Core Python'

export default [
  {
    id: 'functions',
    stage,
    title: 'Functions',
    explain: [
      'A function is a block of code with a name. Create it with def and use it as often as you like.',
      'Values you pass in are called arguments. return sends a result back.',
      '*args collects extra values into a tuple. **kwargs collects extra named values into a dictionary.',
      'lambda makes a tiny one-line function.',
    ],
    examples: [
      { title: 'Define and call', code: 'def greet(name, word="Hello"):\n    return f"{word}, {name}"\n\nprint(greet("Asha"))\nprint(greet("Ravi", "Hi"))' },
      { title: '*args, **kwargs and lambda', code: 'def show(*args, **kwargs):\n    print(args)\n    print(kwargs)\n\nshow(1, 2, city="Pune")\n\nsquare = lambda x: x * x\nprint(square(4))' },
    ],
    quiz: [
      { q: 'What does a function return without a return line?', options: ['0', 'None', 'An error'], answer: 1 },
      { q: '*args is a...', options: ['list', 'tuple', 'dictionary'], answer: 1 },
    ],
    challenge: {
      task: 'Write a function is_prime(n) that returns True or False. The last three lines test it.',
      starter: 'def is_prime(n):\n    pass\n\nprint(is_prime(7))\nprint(is_prime(10))\nprint(is_prime(1))\n',
      tests: [{ expected: 'True\nFalse\nFalse' }],
      hint: 'Numbers below 2 are not prime. Otherwise check every divisor from 2 to n - 1.',
      solution: 'def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\n\nprint(is_prime(7))\nprint(is_prime(10))\nprint(is_prime(1))',
    },
  },
  {
    id: 'comprehension',
    stage,
    title: 'Comprehensions',
    explain: [
      'A comprehension builds a new list in one line: [what for item in items if condition].',
      'It works for sets and dictionaries too.',
    ],
    examples: [
      { title: 'List and dictionary', code: 'squares = [n * n for n in range(1, 6)]\nprint(squares)\nprint({n: n * n for n in range(1, 4)})' },
    ],
    quiz: [
      { q: 'What is [x * 2 for x in [1, 2]]?', options: ['[1, 2, 1, 2]', '[2, 4]', '6'], answer: 1 },
      { q: 'Where does the filter go?', options: ['After the loop, with if', 'Before the [', 'It is not possible'], answer: 0 },
    ],
    challenge: {
      task: 'Using a comprehension, print a list of the even numbers from 1 to 10.',
      starter: '',
      tests: [{ expected: '[2, 4, 6, 8, 10]' }],
      hint: '[n for n in range(1, 11) if ...]',
      solution: 'print([n for n in range(1, 11) if n % 2 == 0])',
    },
  },
  {
    id: 'errors',
    stage,
    title: 'Errors: try and except',
    explain: [
      'An error stops your program. try and except let you handle it instead.',
      'Name the error you expect, such as ValueError or ZeroDivisionError.',
      'finally runs in every case.',
    ],
    examples: [
      { title: 'Handle bad input', code: 'try:\n    n = int(input("Number: "))\n    print(100 / n)\nexcept ValueError:\n    print("That is not a number")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")\nfinally:\n    print("Done")', stdin: '0' },
    ],
    quiz: [
      { q: 'Which error does int("abc") raise?', options: ['TypeError', 'ValueError', 'NameError'], answer: 1 },
      { q: 'When does finally run?', options: ['Only after an error', 'Only without an error', 'Always'], answer: 2 },
    ],
    challenge: {
      task: 'Read two numbers and print the first divided by the second. If the second is 0, print Cannot divide.',
      starter: 'a = int(input())\nb = int(input())\n',
      tests: [{ stdin: '10\n2', expected: '5.0' }, { stdin: '1\n0', expected: 'Cannot divide' }],
      hint: 'Catch ZeroDivisionError.',
      solution: 'a = int(input())\nb = int(input())\ntry:\n    print(a / b)\nexcept ZeroDivisionError:\n    print("Cannot divide")',
    },
  },
  {
    id: 'files',
    stage,
    title: 'Files and modules',
    explain: [
      'open() reads and writes files. "w" writes, "a" adds to the end and "r" reads. with closes the file for you.',
      'A module is ready-made code. Bring it in with import, for example math or random.',
      'In this website, files are temporary and exist only in the browser.',
    ],
    examples: [
      { title: 'Write and read', code: 'with open("notes.txt", "w") as f:\n    f.write("Python\\nis fun\\n")\n\nwith open("notes.txt") as f:\n    print(f.read())' },
      { title: 'Modules', code: 'import math\nimport random\n\nprint(math.sqrt(16))\nprint(random.randint(1, 6))' },
    ],
    quiz: [
      { q: 'Which mode adds to the end of a file?', options: ['"r"', '"w"', '"a"'], answer: 2 },
      { q: 'What closes the file automatically?', options: ['with', 'import', 'def'], answer: 0 },
    ],
    challenge: {
      task: 'Write the text "one two three" to a file, read it back, and print the number of words.',
      starter: '',
      tests: [{ expected: '3' }],
      hint: 'f.read().split() gives a list of words.',
      solution: 'with open("words.txt", "w") as f:\n    f.write("one two three")\nwith open("words.txt") as f:\n    print(len(f.read().split()))',
    },
  },
]
