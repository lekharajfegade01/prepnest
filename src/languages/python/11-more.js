// Regex, dates and environments.
export default [
  {
    "id": "regex",
    "stage": "Stage 4: Core Python",
    "title": "Regular expressions",
    "analogy": "Using Find in a document, but you can say 'any digit' or 'any word'.",
    "definition": "A regular expression (regex) is a pattern used to search, check or change text.",
    "explain": [
      "Import the re module.",
      "\\d is a digit, \\w is a letter, digit or _, \\s is a space. + means one or more.",
      "findall() gives all matches, search() gives the first one, sub() replaces, fullmatch() checks the whole text.",
      "Write patterns as raw strings: r\"...\"."
    ],
    "mistake": "Forgetting that search() returns None when nothing matches.",
    "examples": [
      {
        "title": "Find all numbers",
        "code": "import re\n\ntext = \"Order 45 has 3 items costing 250\"\nprint(re.findall(r\"\\d+\", text))"
      },
      {
        "title": "Check a mobile number",
        "code": "import re\n\nfor number in [\"9876543210\", \"12345\", \"98765abcde\"]:\n    print(number, bool(re.fullmatch(r\"\\d{10}\", number)))"
      },
      {
        "title": "Replace and split",
        "code": "import re\n\nprint(re.sub(r\"\\s+\", \" \", \"too    many     spaces\"))\nprint(re.split(r\"[,;]\", \"a,b;c\"))"
      }
    ],
    "quiz": [
      {
        "q": "\\d matches",
        "options": [
          "a digit",
          "a letter",
          "a space"
        ],
        "answer": 0
      },
      {
        "q": "Which returns all matches?",
        "options": [
          "search",
          "findall",
          "fullmatch"
        ],
        "answer": 1
      }
    ],
    "interview": [
      [
        "Difference between match() and search()?",
        "match() looks only at the start. search() looks anywhere."
      ],
      [
        "What does + mean?",
        "One or more of the thing before it. * means zero or more."
      ]
    ],
    "challenge": {
      "task": "Print all numbers in text as a list.",
      "starter": "import re\n\ntext = \"a1b22c333\"\n",
      "solution": "import re\n\ntext = \"a1b22c333\"\nprint(re.findall(r\"\\d+\", text))",
      "hint": "re.findall with \\d+",
      "tests": [
        {
          "expected": "['1', '22', '333']"
        }
      ]
    }
  },
  {
    "id": "dates",
    "stage": "Stage 4: Core Python",
    "title": "Dates and times",
    "analogy": "A calendar that can count the days between two dates for you.",
    "definition": "The datetime module is used to work with dates and times.",
    "explain": [
      "date is a day. datetime is a day with a time. timedelta is a length of time.",
      "Subtract two dates to get a timedelta.",
      "strftime() turns a date into text. strptime() turns text into a date."
    ],
    "mistake": "Mixing up %m (month) and %M (minutes).",
    "examples": [
      {
        "title": "Days between two dates",
        "code": "from datetime import date\n\nstart = date(2026, 1, 1)\nexam = date(2026, 3, 15)\nprint((exam - start).days, \"days\")"
      },
      {
        "title": "Add days",
        "code": "from datetime import date, timedelta\n\nd = date(2026, 1, 30)\nprint(d + timedelta(days=5))"
      },
      {
        "title": "Text and dates",
        "code": "from datetime import datetime\n\nd = datetime.strptime(\"25-12-2026\", \"%d-%m-%Y\")\nprint(d.strftime(\"%A, %d %B %Y\"))"
      }
    ],
    "quiz": [
      {
        "q": "Date minus date gives",
        "options": [
          "timedelta",
          "int",
          "str"
        ],
        "answer": 0
      },
      {
        "q": "Which turns text into a date?",
        "options": [
          "strftime",
          "strptime",
          "today"
        ],
        "answer": 1
      }
    ],
    "interview": [
      [
        "strftime vs strptime?",
        "strftime formats a date as text. strptime parses text into a date."
      ],
      [
        "How do you get today's date?",
        "date.today()."
      ]
    ],
    "challenge": {
      "task": "Print the number of days from 1 March 2026 to 1 April 2026.",
      "starter": "from datetime import date\n",
      "solution": "from datetime import date\n\nprint((date(2026, 4, 1) - date(2026, 3, 1)).days)",
      "hint": "Subtract the dates and use .days",
      "tests": [
        {
          "expected": "31"
        }
      ]
    }
  },
  {
    "id": "venv",
    "stage": "Stage 8: Job skills",
    "title": "Virtual environments and pip",
    "analogy": "A separate toolbox for each job, so tools never get mixed up.",
    "definition": "A virtual environment is a separate folder of installed packages for one project.",
    "explain": [
      "pip installs packages made by other people.",
      "Create an environment with python3 -m venv .venv, then activate it.",
      "requirements.txt lists the packages so others can install the same ones.",
      "These commands run in your computer's terminal, not on this site."
    ],
    "mistake": "Installing every package globally, so projects break each other.",
    "examples": [
      {
        "title": "Create and activate (Mac or Linux)",
        "code": "python3 -m venv .venv\nsource .venv/bin/activate"
      },
      {
        "title": "Create and activate (Windows)",
        "code": "python -m venv .venv\n.venv\\Scripts\\activate"
      },
      {
        "title": "Install and save packages",
        "code": "pip install requests\npip freeze > requirements.txt\npip install -r requirements.txt\ndeactivate"
      }
    ],
    "quiz": [
      {
        "q": "pip is used to",
        "options": [
          "install packages",
          "run tests",
          "edit code"
        ],
        "answer": 0
      },
      {
        "q": "The list of packages is usually in",
        "options": [
          "packages.py",
          "requirements.txt",
          "setup.log"
        ],
        "answer": 1
      }
    ],
    "interview": [
      [
        "Why use a virtual environment?",
        "Each project gets its own package versions, so they do not clash."
      ],
      [
        "What does pip freeze do?",
        "Lists installed packages with their versions."
      ]
    ],
    "readOnly": true
  }
]
