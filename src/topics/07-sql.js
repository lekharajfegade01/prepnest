// The SQL track.
export default [
  {
    "id": "sql-select",
    "stage": "Stage 1: Reading data",
    "title": "SELECT",
    "analogy": "A school register: you choose which columns to read.",
    "explain": [
      "A database stores data in tables with rows and columns.",
      "SELECT chooses columns. FROM chooses the table. * means all columns.",
      "Practice tables: students(id, name, city, marks), courses(id, title, fee), enrollments(student_id, course_id)."
    ],
    "examples": [
      {
        "title": "All students",
        "code": "SELECT * FROM students;"
      },
      {
        "title": "Only names and marks",
        "code": "SELECT name, marks FROM students;"
      },
      {
        "title": "Different cities",
        "code": "SELECT DISTINCT city FROM students;"
      }
    ],
    "quiz": [
      {
        "q": "* means",
        "options": [
          "all columns",
          "multiply only",
          "no columns"
        ],
        "answer": 0
      },
      {
        "q": "DISTINCT removes",
        "options": [
          "columns",
          "duplicates",
          "tables"
        ],
        "answer": 1
      }
    ],
    "challenge": {
      "task": "Show the title and fee of all courses.",
      "starter": "",
      "solution": "SELECT title, fee FROM courses;",
      "hint": "SELECT col1, col2 FROM courses;",
      "tests": [
        {}
      ]
    },
    "track": "sql"
  },
  {
    "id": "sql-where",
    "stage": "Stage 1: Reading data",
    "title": "WHERE",
    "analogy": "A filter on a shopping app: show only what matches.",
    "explain": [
      "WHERE keeps only rows that match a condition.",
      "Use =, >, <, AND, OR, IN, BETWEEN and LIKE. % in LIKE means any text.",
      "Check for empty values with IS NULL, not = NULL."
    ],
    "examples": [
      {
        "title": "Marks above 70",
        "code": "SELECT name, marks FROM students WHERE marks > 70;"
      },
      {
        "title": "Pune or Mumbai",
        "code": "SELECT name, city FROM students WHERE city IN ('Pune', 'Mumbai');"
      },
      {
        "title": "Names starting with A",
        "code": "SELECT name FROM students WHERE name LIKE 'A%';"
      },
      {
        "title": "City not known",
        "code": "SELECT name FROM students WHERE city IS NULL;"
      }
    ],
    "quiz": [
      {
        "q": "Which finds names ending in a?",
        "options": [
          "LIKE 'a%'",
          "LIKE '%a'",
          "= 'a'"
        ],
        "answer": 1
      },
      {
        "q": "To find empty values use",
        "options": [
          "= NULL",
          "IS NULL"
        ],
        "answer": 1
      }
    ],
    "challenge": {
      "task": "Show the names of students from Pune.",
      "starter": "",
      "solution": "SELECT name FROM students WHERE city = 'Pune';",
      "hint": "Text goes in single quotes.",
      "tests": [
        {}
      ]
    },
    "track": "sql"
  },
  {
    "id": "sql-order",
    "stage": "Stage 1: Reading data",
    "title": "ORDER BY and LIMIT",
    "analogy": "A cricket scoreboard: highest score on top.",
    "explain": [
      "ORDER BY sorts. ASC is smallest first (default), DESC is biggest first.",
      "LIMIT keeps only the first few rows. OFFSET skips rows."
    ],
    "examples": [
      {
        "title": "Toppers first",
        "code": "SELECT name, marks FROM students ORDER BY marks DESC;"
      },
      {
        "title": "Top 3",
        "code": "SELECT name, marks FROM students ORDER BY marks DESC LIMIT 3;"
      },
      {
        "title": "Second highest marks (very common question)",
        "code": "SELECT name, marks FROM students ORDER BY marks DESC LIMIT 1 OFFSET 1;"
      }
    ],
    "quiz": [
      {
        "q": "Biggest first is",
        "options": [
          "ASC",
          "DESC"
        ],
        "answer": 1
      },
      {
        "q": "LIMIT 2 gives",
        "options": [
          "2 rows",
          "2 columns"
        ],
        "answer": 0
      }
    ],
    "challenge": {
      "task": "Show the name and marks of the student with the lowest marks.",
      "starter": "",
      "solution": "SELECT name, marks FROM students ORDER BY marks LIMIT 1;",
      "hint": "Sort ascending, then LIMIT 1.",
      "tests": [
        {}
      ]
    },
    "track": "sql"
  },
  {
    "id": "sql-group",
    "stage": "Stage 2: Summaries and joins",
    "title": "COUNT, SUM and GROUP BY",
    "analogy": "Counting students class by class instead of all together.",
    "explain": [
      "COUNT, SUM, AVG, MIN and MAX give one answer from many rows.",
      "GROUP BY makes one answer per group.",
      "WHERE filters rows before grouping. HAVING filters groups after."
    ],
    "examples": [
      {
        "title": "How many students and the average",
        "code": "SELECT COUNT(*), AVG(marks) FROM students;"
      },
      {
        "title": "Students per city",
        "code": "SELECT city, COUNT(*) FROM students GROUP BY city;"
      },
      {
        "title": "Only cities with 2 or more",
        "code": "SELECT city, COUNT(*) FROM students GROUP BY city HAVING COUNT(*) >= 2;"
      }
    ],
    "quiz": [
      {
        "q": "To filter groups use",
        "options": [
          "WHERE",
          "HAVING"
        ],
        "answer": 1
      },
      {
        "q": "COUNT(*) counts",
        "options": [
          "rows",
          "columns"
        ],
        "answer": 0
      }
    ],
    "challenge": {
      "task": "Show the highest marks in the students table.",
      "starter": "",
      "solution": "SELECT MAX(marks) FROM students;",
      "hint": "Use MAX().",
      "tests": [
        {}
      ]
    },
    "track": "sql"
  },
  {
    "id": "sql-join",
    "stage": "Stage 2: Summaries and joins",
    "title": "JOINs",
    "analogy": "Matching roll numbers from two lists to see who joined which course.",
    "explain": [
      "JOIN combines rows from tables using a matching column.",
      "INNER JOIN: only matches. LEFT JOIN: all rows from the left table, with NULL where there is no match.",
      "RIGHT JOIN keeps all right rows. FULL JOIN keeps all rows from both."
    ],
    "examples": [
      {
        "title": "INNER JOIN: who takes which course",
        "code": "SELECT s.name, c.title\nFROM students s\nJOIN enrollments e ON e.student_id = s.id\nJOIN courses c ON c.id = e.course_id;"
      },
      {
        "title": "LEFT JOIN: students with no course",
        "code": "SELECT s.name\nFROM students s\nLEFT JOIN enrollments e ON e.student_id = s.id\nWHERE e.course_id IS NULL;"
      }
    ],
    "quiz": [
      {
        "q": "Which keeps all left rows?",
        "options": [
          "INNER JOIN",
          "LEFT JOIN"
        ],
        "answer": 1
      },
      {
        "q": "ON says",
        "options": [
          "how rows match",
          "how to sort"
        ],
        "answer": 0
      }
    ],
    "challenge": {
      "task": "Show each course title with the number of students in it, ordered by title.",
      "starter": "",
      "solution": "SELECT c.title, COUNT(e.student_id)\nFROM courses c\nLEFT JOIN enrollments e ON e.course_id = c.id\nGROUP BY c.title\nORDER BY c.title;",
      "hint": "LEFT JOIN, then GROUP BY c.title.",
      "tests": [
        {}
      ]
    },
    "track": "sql"
  },
  {
    "id": "sql-subquery",
    "stage": "Stage 2: Summaries and joins",
    "title": "Subqueries and window functions",
    "analogy": "First find the average height, then see who is taller than it.",
    "explain": [
      "A subquery is a query inside another query.",
      "A window function such as RANK() calculates across rows without joining them into one.",
      "WITH creates a named temporary result (CTE)."
    ],
    "examples": [
      {
        "title": "Above average",
        "code": "SELECT name, marks FROM students\nWHERE marks > (SELECT AVG(marks) FROM students);"
      },
      {
        "title": "Rank the students",
        "code": "SELECT name, marks, RANK() OVER (ORDER BY marks DESC) AS place\nFROM students;"
      },
      {
        "title": "CTE",
        "code": "WITH toppers AS (\n    SELECT * FROM students WHERE marks >= 75\n)\nSELECT name FROM toppers;"
      }
    ],
    "quiz": [
      {
        "q": "A subquery is",
        "options": [
          "a query inside a query",
          "a small table file"
        ],
        "answer": 0
      },
      {
        "q": "RANK() is a",
        "options": [
          "window function",
          "join"
        ],
        "answer": 0
      }
    ],
    "challenge": {
      "task": "Show the name of the student with the highest marks, using a subquery.",
      "starter": "",
      "solution": "SELECT name FROM students WHERE marks = (SELECT MAX(marks) FROM students);",
      "hint": "WHERE marks = (SELECT MAX(marks) ...)",
      "tests": [
        {}
      ]
    },
    "track": "sql"
  },
  {
    "id": "sql-change",
    "stage": "Stage 3: Changing and designing",
    "title": "INSERT, UPDATE and DELETE",
    "analogy": "Adding, correcting and erasing lines in a register.",
    "explain": [
      "INSERT adds rows, UPDATE changes them and DELETE removes them.",
      "Always use WHERE with UPDATE and DELETE, or every row changes.",
      "The practice data resets on every run, so try anything."
    ],
    "examples": [
      {
        "title": "Add a student",
        "code": "INSERT INTO students VALUES (6, 'Sam', 'Nashik', 66);\nSELECT * FROM students;"
      },
      {
        "title": "Change marks",
        "code": "UPDATE students SET marks = 95 WHERE name = 'Ravi';\nSELECT * FROM students;"
      },
      {
        "title": "Delete a row",
        "code": "DELETE FROM students WHERE id = 1;\nSELECT * FROM students;"
      }
    ],
    "quiz": [
      {
        "q": "UPDATE without WHERE changes",
        "options": [
          "one row",
          "all rows"
        ],
        "answer": 1
      },
      {
        "q": "To add a row use",
        "options": [
          "INSERT",
          "ADD ROW"
        ],
        "answer": 0
      }
    ],
    "challenge": {
      "task": "Delete students with marks below 50, then show all names.",
      "starter": "",
      "solution": "DELETE FROM students WHERE marks < 50;\nSELECT name FROM students;",
      "hint": "Two statements, each ending with ;",
      "tests": [
        {}
      ]
    },
    "track": "sql"
  },
  {
    "id": "sql-design",
    "stage": "Stage 3: Changing and designing",
    "title": "Tables, keys and normalization",
    "analogy": "Each student has one unique roll number.",
    "explain": [
      "CREATE TABLE makes a table. A primary key identifies each row. A foreign key points to another table.",
      "Constraints: NOT NULL, UNIQUE, CHECK, DEFAULT.",
      "Normalization removes repeated data. 1NF: one value per cell. 2NF: no column depends on only part of the key. 3NF: no column depends on another non-key column.",
      "An index makes searching faster but writing a little slower."
    ],
    "examples": [
      {
        "title": "Create a table",
        "code": "CREATE TABLE books (\n    id INTEGER PRIMARY KEY,\n    title TEXT NOT NULL,\n    price INTEGER CHECK (price > 0)\n);\nINSERT INTO books VALUES (1, 'Python', 300);\nSELECT * FROM books;"
      },
      {
        "title": "Create an index",
        "code": "CREATE INDEX idx_city ON students(city);\nSELECT name FROM students WHERE city = 'Pune';"
      }
    ],
    "quiz": [
      {
        "q": "A primary key must be",
        "options": [
          "unique",
          "text",
          "repeated"
        ],
        "answer": 0
      },
      {
        "q": "Normalization reduces",
        "options": [
          "repeated data",
          "tables to one"
        ],
        "answer": 0
      }
    ],
    "challenge": {
      "task": "Create a table pets(name TEXT), add 'Tom', and show it.",
      "starter": "",
      "solution": "CREATE TABLE pets (name TEXT);\nINSERT INTO pets VALUES ('Tom');\nSELECT * FROM pets;",
      "hint": "CREATE TABLE, INSERT, SELECT.",
      "tests": [
        {}
      ]
    },
    "track": "sql"
  }
]
