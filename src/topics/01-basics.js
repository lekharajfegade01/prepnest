const stage = 'Stage 1: Basics'

export default [
  {
    id: 'print',
    stage,
    title: 'Print and variables',
    explain: [
      'print() shows something on the screen.',
      'A variable is a named box that holds a value. You create it with =, for example age = 25.',
      'Text goes inside quotes. Numbers do not need quotes.',
    ],
    examples: [
      { title: 'Print text and a variable', code: 'name = "Asha"\nprint("Hello")\nprint(name)\nprint("My name is", name)' },
    ],
    quiz: [
      { q: 'What does x = 5 do?', options: ['Checks if x is 5', 'Stores 5 in x', 'Prints 5'], answer: 1 },
      { q: 'Which one is text?', options: ['"25"', '25', '2.5'], answer: 0 },
    ],
    challenge: {
      task: 'Create a variable called city with the value Pune, then print it.',
      starter: '# write your code here\n',
      tests: [{ expected: 'Pune' }],
      hint: 'city = "..." and then print(city)',
      solution: 'city = "Pune"\nprint(city)',
    },
  },
  {
    id: 'types',
    stage,
    title: 'Data types and maths',
    explain: [
      'Every value has a type: int (10), float (5.3), str ("hello") and bool (True or False). type() tells you the type.',
      'Maths: + - * / work as usual. // divides and drops the decimal part, % gives the remainder, and ** means power.',
      '/ always gives a float: 10 / 2 is 5.0.',
    ],
    examples: [
      { title: 'Types', code: 'print(type(10))\nprint(type(5.3))\nprint(type("hi"))\nprint(type(True))' },
      { title: 'Maths', code: 'print(17 / 5)\nprint(17 // 5)\nprint(17 % 5)\nprint(2 ** 3)' },
    ],
    quiz: [
      { q: 'What is 10 % 3?', options: ['3', '1', '0'], answer: 1 },
      { q: 'What is the type of 10 / 2?', options: ['int', 'str', 'float'], answer: 2 },
    ],
    challenge: {
      task: 'a is 17 and b is 5. Print the quotient (using //) and then the remainder, on two lines.',
      starter: 'a = 17\nb = 5\n',
      tests: [{ expected: '3\n2' }],
      hint: 'Use a // b and a % b.',
      solution: 'a = 17\nb = 5\nprint(a // b)\nprint(a % b)',
    },
  },
  {
    id: 'input',
    stage,
    title: 'Input and type conversion',
    explain: [
      'input() reads what the user types. It always gives back text (str).',
      'To do maths with it, convert it: int() for whole numbers, float() for decimals.',
      'In this website, type the input in the "Input" box of the terminal, one line for each input().',
    ],
    examples: [
      { title: 'Ask for a name', code: 'name = input("Your name: ")\nprint("Hello", name)', stdin: 'Asha' },
      { title: 'Ask for a number', code: 'age = int(input("Your age: "))\nprint("Next year:", age + 1)', stdin: '25' },
    ],
    quiz: [
      { q: 'What type does input() return?', options: ['int', 'str', 'It depends'], answer: 1 },
      { q: 'What is "2" + "3"?', options: ['5', '"23"', 'An error'], answer: 1 },
    ],
    challenge: {
      task: 'Read two whole numbers with input() and print their sum.',
      starter: 'a = input()\nb = input()\n',
      tests: [{ stdin: '4\n6', expected: '10' }, { stdin: '100\n23', expected: '123' }],
      hint: 'Convert both values with int() before adding.',
      solution: 'a = int(input())\nb = int(input())\nprint(a + b)',
    },
  },
]
