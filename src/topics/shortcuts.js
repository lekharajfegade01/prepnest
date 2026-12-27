// Short Python tricks that are useful in interviews.
export default [
  {
    "group": "Text",
    "items": [
      {
        "title": "Reverse text or a list",
        "code": "print(\"python\"[::-1])\nprint([1, 2, 3][::-1])"
      },
      {
        "title": "Check palindrome",
        "code": "w = \"madam\"\nprint(w == w[::-1])"
      },
      {
        "title": "Reverse the word order",
        "code": "s = \"I love Python\"\nprint(\" \".join(s.split()[::-1]))"
      },
      {
        "title": "Count letters",
        "code": "from collections import Counter\nprint(Counter(\"banana\"))\nprint(Counter(\"banana\").most_common(1))"
      },
      {
        "title": "Check for anagram",
        "code": "print(sorted(\"listen\") == sorted(\"silent\"))"
      },
      {
        "title": "Count vowels",
        "code": "print(sum(ch in \"aeiou\" for ch in \"education\"))"
      }
    ]
  },
  {
    "group": "Lists",
    "items": [
      {
        "title": "Remove duplicates, keep order",
        "code": "nums = [3, 1, 3, 2, 1]\nprint(list(dict.fromkeys(nums)))"
      },
      {
        "title": "Largest, smallest, total",
        "code": "nums = [4, 9, 2]\nprint(max(nums), min(nums), sum(nums))"
      },
      {
        "title": "Second largest",
        "code": "nums = [4, 9, 2, 9, 7]\nprint(sorted(set(nums))[-2])"
      },
      {
        "title": "Flatten a nested list",
        "code": "nested = [[1, 2], [3], [4, 5]]\nprint([x for row in nested for x in row])"
      },
      {
        "title": "Index and value together",
        "code": "for i, name in enumerate([\"a\", \"b\"], start=1):\n    print(i, name)"
      },
      {
        "title": "Loop over two lists",
        "code": "for name, mark in zip([\"Asha\", \"Ravi\"], [80, 70]):\n    print(name, mark)"
      }
    ]
  },
  {
    "group": "Numbers and variables",
    "items": [
      {
        "title": "Swap without a third variable",
        "code": "a, b = 1, 2\na, b = b, a\nprint(a, b)"
      },
      {
        "title": "Sum of digits",
        "code": "print(sum(int(d) for d in str(4567)))"
      },
      {
        "title": "Reverse a number",
        "code": "print(int(str(1234)[::-1]))"
      },
      {
        "title": "One-line if",
        "code": "n = 7\nprint(\"Even\" if n % 2 == 0 else \"Odd\")"
      }
    ]
  },
  {
    "group": "Dictionaries",
    "items": [
      {
        "title": "Sort by value",
        "code": "marks = {\"A\": 70, \"B\": 90, \"C\": 60}\nprint(sorted(marks.items(), key=lambda x: x[1], reverse=True))"
      },
      {
        "title": "Key with the biggest value",
        "code": "marks = {\"A\": 70, \"B\": 90}\nprint(max(marks, key=marks.get))"
      },
      {
        "title": "Group items",
        "code": "from collections import defaultdict\ngroups = defaultdict(list)\nfor word in [\"ant\", \"bat\", \"axe\"]:\n    groups[word[0]].append(word)\nprint(dict(groups))"
      },
      {
        "title": "Merge two dictionaries",
        "code": "print({**{\"a\": 1}, **{\"b\": 2}})"
      }
    ]
  }
]
