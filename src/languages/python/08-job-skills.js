// More data structures and the skills needed for a job.
export default [
  {
    "id": "heap",
    "stage": "Stage 6: Data structures and algorithms",
    "title": "Heaps",
    "analogy": "A hospital queue: the most urgent patient goes first, not the one who came first.",
    "definition": "A heap is a tree-like structure that always keeps the smallest item at the top.",
    "explain": [
      "Python's heapq module works on a normal list. heap[0] is always the smallest item.",
      "heappush() adds an item and heappop() removes the smallest. Both are O(log n).",
      "For biggest-first, push negative numbers. For 'top K' questions use nlargest() or nsmallest()."
    ],
    "examples": [
      {
        "title": "Smallest always comes out first",
        "code": "import heapq\n\nheap = []\nfor n in [5, 1, 4, 2]:\n    heapq.heappush(heap, n)\nwhile heap:\n    print(heapq.heappop(heap))"
      },
      {
        "title": "Top 3 scores",
        "code": "import heapq\n\nscores = [45, 90, 12, 77, 88]\nprint(heapq.nlargest(3, scores))"
      }
    ],
    "quiz": [
      {
        "q": "heap[0] is the",
        "options": [
          "smallest item",
          "largest item",
          "last item"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "When would you use a heap?",
        "Priority queues, top K items and shortest path algorithms."
      ]
    ],
    "track": "python",
    "challenge": {
      "task": "Print the 2 smallest numbers as a list.",
      "starter": "nums = [9, 3, 7, 1]\n",
      "solution": "import heapq\nprint(heapq.nsmallest(2, [9, 3, 7, 1]))",
      "hint": "Use heapq.nsmallest().",
      "tests": [
        {
          "expected": "[1, 3]"
        }
      ]
    }
  },
  {
    "id": "dp",
    "stage": "Stage 6: Data structures and algorithms",
    "title": "Dynamic programming",
    "analogy": "Writing answers in a notebook so you never solve the same sum twice.",
    "definition": "Dynamic programming solves a big problem by solving smaller ones once and remembering their answers.",
    "explain": [
      "Use it when the same small problem appears again and again.",
      "Top down (memoization): recursion plus a memory of answers.",
      "Bottom up (tabulation): start from the smallest case and build upwards.",
      "Steps: define what the answer for n means, find how it uses smaller answers, then set the starting values."
    ],
    "examples": [
      {
        "title": "Fibonacci with memory",
        "code": "from functools import lru_cache\n\n@lru_cache\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(40))"
      },
      {
        "title": "Climbing stairs: 1 or 2 steps at a time",
        "code": "n = 5\nways = [1, 1]\nfor i in range(2, n + 1):\n    ways.append(ways[i - 1] + ways[i - 2])\nprint(ways)\nprint(\"Ways:\", ways[n])"
      },
      {
        "title": "Fewest coins",
        "code": "coins = [1, 5, 10]\namount = 27\nbest = [0] + [999] * amount\nfor a in range(1, amount + 1):\n    for c in coins:\n        if c <= a:\n            best[a] = min(best[a], best[a - c] + 1)\nprint(best[amount])"
      }
    ],
    "quiz": [
      {
        "q": "Memoization means",
        "options": [
          "remembering answers",
          "sorting",
          "deleting"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "Memoization or tabulation?",
        "Memoization is top down with recursion. Tabulation is bottom up with a loop."
      ]
    ],
    "track": "python",
    "challenge": {
      "task": "Print the sum of the largest run of neighbouring numbers (maximum subarray).",
      "starter": "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\n",
      "solution": "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\nbest = current = nums[0]\nfor n in nums[1:]:\n    current = max(n, current + n)\n    best = max(best, current)\nprint(best)",
      "hint": "At each number: start again, or add it to the current run.",
      "tests": [
        {
          "expected": "6"
        }
      ]
    }
  },
  {
    "id": "coding-questions",
    "stage": "Stage 6: Data structures and algorithms",
    "title": "Common coding questions",
    "analogy": "Practice matches before the real match.",
    "definition": "These are short problems that interviewers often ask to see how you think.",
    "explain": [
      "Method: repeat the question, give an example, say your idea, write code, test it, then say its Big O.",
      "Also think about edge cases: empty input, one item, repeated items and negative numbers."
    ],
    "examples": [
      {
        "title": "FizzBuzz",
        "code": "for n in range(1, 16):\n    if n % 15 == 0:\n        print(\"FizzBuzz\")\n    elif n % 3 == 0:\n        print(\"Fizz\")\n    elif n % 5 == 0:\n        print(\"Buzz\")\n    else:\n        print(n)"
      },
      {
        "title": "First letter that does not repeat",
        "code": "from collections import Counter\nword = \"swiss\"\ncount = Counter(word)\nfor ch in word:\n    if count[ch] == 1:\n        print(ch)\n        break"
      },
      {
        "title": "Missing number",
        "code": "nums = [1, 2, 4, 5]\nn = 5\nprint(n * (n + 1) // 2 - sum(nums))"
      },
      {
        "title": "Move zeros to the end",
        "code": "nums = [0, 1, 0, 3, 12]\nresult = [n for n in nums if n != 0]\nresult += [0] * (len(nums) - len(result))\nprint(result)"
      },
      {
        "title": "Merge two sorted lists",
        "code": "a, b = [1, 4, 6], [2, 3, 7]\ni = j = 0\nmerged = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        merged.append(a[i])\n        i += 1\n    else:\n        merged.append(b[j])\n        j += 1\nprint(merged + a[i:] + b[j:])"
      }
    ],
    "quiz": [
      {
        "q": "Before coding you should",
        "options": [
          "understand the question with an example",
          "start typing at once"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "How do you check for an anagram?",
        "Compare sorted(a) == sorted(b), or compare two Counter objects."
      ]
    ],
    "track": "python",
    "challenge": {
      "task": "Print the numbers that appear in both lists, sorted.",
      "starter": "a = [1, 2, 3, 4]\nb = [4, 3, 9]\n",
      "solution": "a = [1, 2, 3, 4]\nb = [4, 3, 9]\nprint(sorted(set(a) & set(b)))",
      "hint": "Sets and &.",
      "tests": [
        {
          "expected": "[3, 4]"
        }
      ]
    }
  },
  {
    "id": "apis",
    "stage": "Stage 8: Job skills",
    "title": "APIs and JSON",
    "analogy": "A waiter: you order (request), the kitchen cooks, the waiter brings food (response).",
    "definition": "An API is a set of rules that lets one program talk to another. JSON is the text format they usually use.",
    "explain": [
      "A request has a method, a URL and sometimes data. GET reads, POST creates, PUT replaces, PATCH changes part, DELETE removes.",
      "Status codes: 200 OK, 201 created, 400 bad request, 401 not logged in, 403 not allowed, 404 not found, 500 server error.",
      "json.loads() turns JSON text into Python. json.dumps() turns Python into JSON text.",
      "On your computer you can call an API with the requests package. This website runs the JSON part only."
    ],
    "examples": [
      {
        "title": "Read JSON",
        "code": "import json\ntext = '{\"name\": \"Asha\", \"skills\": [\"Python\", \"SQL\"]}'\ndata = json.loads(text)\nprint(data[\"name\"])\nprint(data[\"skills\"][0])"
      },
      {
        "title": "Make JSON",
        "code": "import json\nuser = {\"id\": 1, \"active\": True, \"city\": None}\nprint(json.dumps(user, indent=2))"
      }
    ],
    "quiz": [
      {
        "q": "Which method reads data?",
        "options": [
          "GET",
          "POST",
          "DELETE"
        ],
        "answer": 0
      },
      {
        "q": "404 means",
        "options": [
          "server error",
          "not found",
          "OK"
        ],
        "answer": 1
      }
    ],
    "interview": [
      [
        "What is REST?",
        "A style of API where each URL is a resource and HTTP methods say what to do with it."
      ],
      [
        "PUT and PATCH?",
        "PUT replaces the whole item. PATCH changes part of it."
      ]
    ],
    "track": "python",
    "challenge": {
      "task": "Read the JSON and print the price.",
      "starter": "import json\ntext = '{\"item\": \"tea\", \"price\": 10}'\n",
      "solution": "import json\ntext = '{\"item\": \"tea\", \"price\": 10}'\nprint(json.loads(text)[\"price\"])",
      "hint": "json.loads then use the key.",
      "tests": [
        {
          "expected": "10"
        }
      ]
    }
  },
  {
    "id": "testing",
    "stage": "Stage 8: Job skills",
    "title": "Testing",
    "analogy": "Tasting the food before serving it.",
    "definition": "Testing is running code with known inputs to check that the results are correct.",
    "explain": [
      "assert condition, message stops the program if the condition is False.",
      "pytest is a popular tool: write functions whose names start with test_ in files named test_*.py, then run pytest.",
      "Test normal cases, edge cases and wrong input."
    ],
    "examples": [
      {
        "title": "assert",
        "code": "def add(a, b):\n    return a + b\n\nassert add(2, 3) == 5\nassert add(-1, 1) == 0\nprint(\"All tests passed\")"
      },
      {
        "title": "A test that fails",
        "code": "def double(n):\n    return n + 2\n\ntry:\n    assert double(5) == 10, \"double(5) should be 10\"\nexcept AssertionError as e:\n    print(\"Failed:\", e)"
      },
      {
        "title": "unittest (built into Python)",
        "code": "import unittest\nimport sys\n\nclass TestUpper(unittest.TestCase):\n    def test_upper(self):\n        self.assertEqual(\"a\".upper(), \"A\")\n\nsuite = unittest.TestLoader().loadTestsFromTestCase(TestUpper)\nresult = unittest.TextTestRunner(stream=sys.stdout, verbosity=2).run(suite)\nprint(result.wasSuccessful())"
      }
    ],
    "quiz": [
      {
        "q": "pytest finds functions that start with",
        "options": [
          "test_",
          "check_",
          "run_"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "Unit test and integration test?",
        "A unit test checks one small part. An integration test checks parts working together."
      ]
    ],
    "track": "python",
    "challenge": {
      "task": "Fix the function so that the assert passes, then print OK.",
      "starter": "def square(n):\n    return n + n\n\nassert square(4) == 16\nprint(\"OK\")\n",
      "solution": "def square(n):\n    return n * n\n\nassert square(4) == 16\nprint(\"OK\")",
      "hint": "Multiply, do not add.",
      "tests": [
        {
          "expected": "OK"
        }
      ]
    }
  },
  {
    "id": "git",
    "stage": "Stage 8: Job skills",
    "title": "Git and GitHub",
    "analogy": "Save points in a game: you can always go back.",
    "definition": "Git records versions of your code. GitHub is a website that stores Git projects online.",
    "explain": [
      "Repository: a project tracked by Git. Commit: one saved version. Branch: a separate line of work. Merge: bring branches together.",
      "Daily flow: change files, git add, git commit, git push.",
      "A pull request asks others to review your branch before it is merged.",
      "Type these in your computer's terminal, not in this website."
    ],
    "examples": [
      {
        "title": "Start a project",
        "code": "git init\ngit status\ngit add .\ngit commit -m \"First version\""
      },
      {
        "title": "Work on a branch",
        "code": "git switch -c add-login     # make a new branch\ngit add .\ngit commit -m \"Add login\"\ngit switch main\ngit merge add-login"
      },
      {
        "title": "Send to and get from GitHub",
        "code": "git clone <address>   # copy a project\ngit pull              # get new changes\ngit push              # send your commits\ngit log --oneline     # see history"
      }
    ],
    "quiz": [
      {
        "q": "Which saves a version?",
        "options": [
          "git commit",
          "git add",
          "git status"
        ],
        "answer": 0
      },
      {
        "q": "Which sends commits to GitHub?",
        "options": [
          "git pull",
          "git push"
        ],
        "answer": 1
      }
    ],
    "interview": [
      [
        "git pull and git fetch?",
        "fetch downloads changes. pull downloads them and merges them."
      ],
      [
        "What is a merge conflict?",
        "Two changes touch the same lines, so you must choose what to keep."
      ]
    ],
    "track": "python",
    "readOnly": true
  },
  {
    "id": "fastapi",
    "stage": "Stage 8: Job skills",
    "title": "FastAPI",
    "analogy": "A reception desk: each question goes to the right counter.",
    "definition": "FastAPI is a Python framework for building APIs.",
    "explain": [
      "Install: pip install \"fastapi[standard]\". Run: fastapi dev main.py. Then open http://127.0.0.1:8000/docs to try your API.",
      "A route connects a method and a URL to a function, for example @app.get(\"/hello\").",
      "Path parameters are part of the URL (/users/5). Query parameters come after ? (/search?word=tea).",
      "Pydantic models check the data sent to you and reject wrong types with status 422.",
      "The server can't run inside this website, so read these, then type them on your computer."
    ],
    "examples": [
      {
        "title": "1. Your first API (main.py)",
        "code": "from fastapi import FastAPI\n\napp = FastAPI()          # create the app\n\n@app.get(\"/\")            # when someone visits /\ndef home():\n    return {\"message\": \"Hello\"}   # sent back as JSON"
      },
      {
        "title": "2. Path and query parameters",
        "code": "@app.get(\"/users/{user_id}\")\ndef get_user(user_id: int):     # /users/5\n    return {\"id\": user_id}\n\n@app.get(\"/search\")\ndef search(word: str, limit: int = 10):   # /search?word=tea\n    return {\"word\": word, \"limit\": limit}"
      },
      {
        "title": "3. Receive data and handle errors",
        "code": "from fastapi import HTTPException\nfrom pydantic import BaseModel\n\nclass Item(BaseModel):\n    name: str\n    price: int\n\nitems: list[Item] = []\n\n@app.post(\"/items\", status_code=201)\ndef create(item: Item):\n    items.append(item)\n    return item\n\n@app.get(\"/items/{number}\")\ndef read(number: int):\n    if number < 0 or number >= len(items):\n        raise HTTPException(404, \"Item not found\")\n    return items[number]"
      }
    ],
    "quiz": [
      {
        "q": "@app.post is used to",
        "options": [
          "create data",
          "read data"
        ],
        "answer": 0
      },
      {
        "q": "Automatic API pages are at",
        "options": [
          "/docs",
          "/help"
        ],
        "answer": 0
      },
      {
        "q": "Who checks the data types?",
        "options": [
          "Pydantic",
          "Git"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "Why FastAPI?",
        "It is fast, checks data using type hints and creates documentation automatically."
      ],
      [
        "def or async def?",
        "Use async def when you await slow work such as network calls. Plain def is fine otherwise."
      ],
      [
        "What is dependency injection?",
        "Depends() lets FastAPI provide things a route needs, such as a database session."
      ]
    ],
    "track": "python",
    "readOnly": true
  }
]
