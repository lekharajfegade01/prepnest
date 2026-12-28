// Questions used only in the certificate test, so they are new to the learner.
import { q } from '../../exam/question.js'

export const coding = [
  q('a1', 'Read numbers separated by spaces. Using a generator or comprehension, print the sum of the squares of the even ones.',
    'print(sum(n * n for n in map(int, input().split()) if n % 2 == 0))', ['1 2 3 4', '5 7 9', '10 11 2']),
  q('a2', 'Read a sentence. Print the 2 most common words with their counts, one per line, like: red 3. Ties keep the order of first appearance.',
    'from collections import Counter\nfor w, c in Counter(input().split()).most_common(2):\n    print(w, c)', ['red blue red green red blue', 'a b c b c c']),
  q('a3', 'Read words separated by spaces. Group them by length and print one line per length, smallest first, like: 2: at on',
    'from collections import defaultdict\ng = defaultdict(list)\nfor w in input().split():\n    g[len(w)].append(w)\nfor n in sorted(g):\n    print(str(n) + ":", *g[n])', ['at bat on cat a', 'hello hi hey']),
  q('a4', 'Read a text of brackets ()[]{}. Print yes if every bracket is closed in the right order, otherwise no.',
    'stack = []\nok = True\nfor c in input():\n    if c in "([{":\n        stack.append(c)\n    elif not stack or stack.pop() != {")": "(", "]": "[", "}": "{"}[c]:\n        ok = False\n        break\nprint("yes" if ok and not stack else "no")', ['{[()]}', '([)]', '((', '()[]']),
  q('a5', 'Read a number n. Print the first n square numbers separated by spaces, produced by a generator.',
    'def squares(n):\n    for i in range(1, n + 1):\n        yield i * i\n\nprint(*squares(int(input())))', ['4', '7']),
  q('a6', 'Read lines as name:score separated by spaces, like asha:80 ravi:92. Print the names from highest to lowest score, separated by spaces.',
    'pairs = [p.split(":") for p in input().split()]\nprint(*[n for n, s in sorted(pairs, key=lambda p: -int(p[1]))])', ['asha:80 ravi:92 neha:75', 'x:1 y:3 z:2']),
  q('a7', 'Read numbers separated by spaces. Print the running total, separated by spaces.',
    'from itertools import accumulate\nprint(*accumulate(map(int, input().split())))', ['1 2 3 4', '10 -5 7']),
  q('a8', 'Read two numbers a and b. Print a divided by b with 2 decimals, or Cannot divide by zero.',
    'a = int(input())\nb = int(input())\ntry:\n    print(format(a / b, ".2f"))\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")', ['10\n4', '5\n0', '7\n3']),
]
