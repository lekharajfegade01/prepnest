const stage = 'Stage 2: Decisions and loops'

export default [
  {
    id: 'if',
    stage,
    title: 'if, elif, else',
    explain: [
      'if runs code only when a condition is True. elif checks another condition, and else runs when nothing else matched.',
      'Compare with == (equal), != (not equal), >, <, >= and <=.',
      'Put a colon : after the condition and indent the next line with 4 spaces.',
    ],
    examples: [
      { title: 'Grade', code: 'marks = int(input("Marks: "))\n\nif marks >= 75:\n    print("Distinction")\nelif marks >= 35:\n    print("Pass")\nelse:\n    print("Fail")', stdin: '80' },
    ],
    quiz: [
      { q: 'Which checks if x equals 5?', options: ['x = 5', 'x == 5', 'x != 5'], answer: 1 },
      { q: 'When does else run?', options: ['Always', 'When no condition above was True', 'Before if'], answer: 1 },
    ],
    challenge: {
      task: 'Read a number. Print Positive, Negative or Zero.',
      starter: 'n = int(input())\n',
      tests: [{ stdin: '7', expected: 'Positive' }, { stdin: '-3', expected: 'Negative' }, { stdin: '0', expected: 'Zero' }],
      hint: 'Use if n > 0, elif n < 0, else.',
      solution: 'n = int(input())\nif n > 0:\n    print("Positive")\nelif n < 0:\n    print("Negative")\nelse:\n    print("Zero")',
    },
  },
  {
    id: 'loops',
    stage,
    title: 'for and while loops',
    explain: [
      'A loop repeats code.',
      'for is used when you know what to go through. range(1, 6) gives 1, 2, 3, 4, 5. The last number is not included.',
      'while repeats as long as a condition is True. Change something inside it, or it never ends.',
      'break stops a loop. continue jumps to the next round.',
    ],
    examples: [
      { title: 'for loop', code: 'for i in range(1, 6):\n    print(i)' },
      { title: 'while loop', code: 'count = 3\nwhile count > 0:\n    print(count)\n    count -= 1\nprint("Go!")' },
    ],
    quiz: [
      { q: 'What does range(3) give?', options: ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3'], answer: 1 },
      { q: 'What does break do?', options: ['Stops the loop', 'Skips one round', 'Restarts the loop'], answer: 0 },
    ],
    challenge: {
      task: 'Read a number n and print its multiplication table from 1 to 5, only the results.\nFor 3 the output is 3, 6, 9, 12, 15 on separate lines.',
      starter: 'n = int(input())\n',
      tests: [{ stdin: '3', expected: '3\n6\n9\n12\n15' }, { stdin: '10', expected: '10\n20\n30\n40\n50' }],
      hint: 'Loop with range(1, 6) and print n * i.',
      solution: 'n = int(input())\nfor i in range(1, 6):\n    print(n * i)',
    },
  },
  {
    id: 'strings',
    stage,
    title: 'Strings',
    explain: [
      'A string is text. Each character has a position that starts at 0.',
      'Slicing takes a part: word[0:3]. word[::-1] reverses the word.',
      'Useful methods: upper(), lower(), strip(), split(), replace() and count().',
      'An f-string puts values inside text: f"Age: {age}".',
    ],
    examples: [
      { title: 'Index and slice', code: 'word = "Python"\nprint(word[0])\nprint(word[-1])\nprint(word[0:3])\nprint(word[::-1])' },
      { title: 'Methods and f-strings', code: 'text = "i like python"\nprint(text.upper())\nprint(text.split())\nprint(f"Length is {len(text)}")' },
    ],
    quiz: [
      { q: 'What is "Code"[1]?', options: ['C', 'o', 'd'], answer: 1 },
      { q: 'What does "abc"[::-1] give?', options: ['cba', 'abc', 'c'], answer: 0 },
    ],
    challenge: {
      task: 'Read a word. Print Yes if it is a palindrome (same backwards), otherwise No.',
      starter: 'word = input()\n',
      tests: [{ stdin: 'madam', expected: 'Yes' }, { stdin: 'python', expected: 'No' }],
      hint: 'Compare word with word[::-1].',
      solution: 'word = input()\nif word == word[::-1]:\n    print("Yes")\nelse:\n    print("No")',
    },
  },
]
