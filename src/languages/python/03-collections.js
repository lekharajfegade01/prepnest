const stage = 'Stage 3: Collections'

export default [
  {
    id: 'lists',
    stage,
    title: 'Lists',
    explain: [
      'A list keeps many items in order, inside [ ]. You can change it.',
      'Get an item by index (starting at 0). -1 is the last item.',
      'append() and insert() add items. remove() and pop() take them out. len() counts them.',
    ],
    examples: [
      { title: 'Add and remove', code: 'flowers = ["Rose", "Lotus", "Jasmine"]\nflowers.append("Lily")\nflowers.insert(1, "Tulip")\nflowers.remove("Lotus")\nflowers.pop()\nprint(flowers)\nprint(flowers[0], flowers[-1], len(flowers))' },
    ],
    quiz: [
      { q: 'Which adds to the end of a list?', options: ['add()', 'append()', 'push()'], answer: 1 },
      { q: 'What is [10, 20, 30][-1]?', options: ['10', '30', 'An error'], answer: 1 },
    ],
    challenge: {
      task: 'For the list nums, print the largest number, then the sum of all numbers.',
      starter: 'nums = [4, 9, 2, 7]\n',
      tests: [{ expected: '9\n22' }],
      hint: 'Python has max() and sum().',
      solution: 'nums = [4, 9, 2, 7]\nprint(max(nums))\nprint(sum(nums))',
    },
  },
  {
    id: 'tuple-set',
    stage,
    title: 'Tuples and sets',
    explain: [
      'A tuple ( ) is like a list, but it cannot be changed.',
      'A set { } has no duplicates and no order, so you cannot use an index.',
      'Sets use add(), remove() and discard(). & gives common items and | joins two sets.',
    ],
    examples: [
      { title: 'Tuple', code: 'point = (10, 20)\nprint(point[0])\nx, y = point\nprint(x + y)' },
      { title: 'Set', code: 'a = {1, 2, 3, 3}\nb = {3, 4}\nprint(a)\nprint(a & b)\nprint(a | b)' },
    ],
    quiz: [
      { q: 'Which one cannot be changed?', options: ['list', 'tuple', 'set'], answer: 1 },
      { q: 'What is len({1, 1, 2})?', options: ['3', '2', '1'], answer: 1 },
    ],
    challenge: {
      task: 'Print how many different numbers are in the tuple.',
      starter: 'numbers = (1, 2, 3, 4, 5, 1, 3)\n',
      tests: [{ expected: '5' }],
      hint: 'Turn it into a set, then count.',
      solution: 'numbers = (1, 2, 3, 4, 5, 1, 3)\nprint(len(set(numbers)))',
    },
  },
  {
    id: 'dict',
    stage,
    title: 'Dictionaries',
    explain: [
      'A dictionary stores pairs of key and value: {"name": "Asha"}.',
      'Read with d["name"]. d.get("x", 0) gives 0 when the key is missing, with no error.',
      'Loop over d.items() to get both key and value.',
    ],
    examples: [
      { title: 'Use a dictionary', code: 'person = {"name": "Asha", "age": 25}\nperson["city"] = "Pune"\nfor key, value in person.items():\n    print(key, "=", value)\nprint(person.get("job", "none"))' },
    ],
    quiz: [
      { q: 'How do you read the value of key "a" in d?', options: ['d[0]', 'd["a"]', 'd.a'], answer: 1 },
      { q: 'What does d.get("z", 0) give if "z" is missing?', options: ['An error', '0', 'None'], answer: 1 },
    ],
    challenge: {
      task: 'Read a word and print how many times each letter appears, in the form letter:count, one per line, in the order the letters first appear.',
      starter: 'word = input()\ncounts = {}\n',
      tests: [{ stdin: 'apple', expected: 'a:1\np:2\nl:1\ne:1' }],
      hint: 'For each letter: counts[letter] = counts.get(letter, 0) + 1',
      solution: 'word = input()\ncounts = {}\nfor letter in word:\n    counts[letter] = counts.get(letter, 0) + 1\nfor letter, count in counts.items():\n    print(f"{letter}:{count}")',
    },
  },
]
