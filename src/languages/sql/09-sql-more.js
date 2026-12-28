// More SQL: creating tables and interview queries.
export default [
  {
    "id": "sql-create",
    "stage": "Stage 3: Creating your own tables",
    "title": "CREATE TABLE",
    "analogy": "Drawing the columns in a new register before writing names.",
    "definition": "CREATE TABLE makes a new, empty table with named columns and types.",
    "explain": [
      "Write: CREATE TABLE name (column type, column type, ...);",
      "Common types: INTEGER (whole number), REAL (decimal), TEXT, DATE. Bigger databases also use VARCHAR(50).",
      "Rules: PRIMARY KEY (unique id), NOT NULL (must be filled), UNIQUE (no repeats), CHECK (condition), DEFAULT (value if none is given), REFERENCES (foreign key).",
      "In the SQL terminal (press ⌨️ Try code to open it), your tables stay until you press Reset data or reload the page."
    ],
    "examples": [
      {
        "title": "A simple table",
        "code": "CREATE TABLE employees (\n    id INTEGER,\n    name TEXT,\n    salary INTEGER\n);\nINSERT INTO employees VALUES (1, 'Kiran', 40000);\nSELECT * FROM employees;"
      },
      {
        "title": "A table with rules",
        "code": "CREATE TABLE products (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    price INTEGER CHECK (price > 0),\n    stock INTEGER DEFAULT 0\n);\nINSERT INTO products (name, price) VALUES ('Pen', 10);\nSELECT * FROM products;"
      },
      {
        "title": "Two connected tables",
        "code": "CREATE TABLE teams (id INTEGER PRIMARY KEY, team TEXT);\nCREATE TABLE players (\n    name TEXT,\n    team_id INTEGER REFERENCES teams(id)\n);\nINSERT INTO teams VALUES (1, 'Red');\nINSERT INTO players VALUES ('Asha', 1);\nSELECT name, team FROM players JOIN teams ON teams.id = players.team_id;"
      }
    ],
    "quiz": [
      {
        "q": "Which makes a value compulsory?",
        "options": [
          "NOT NULL",
          "UNIQUE",
          "DEFAULT"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "PRIMARY KEY and UNIQUE?",
        "A table has one primary key and it identifies the row. It can have many UNIQUE columns."
      ]
    ],
    "track": "sql",
    "challenge": {
      "task": "Create a table cars(name TEXT, price INTEGER), add ('Swift', 600000) and show it.",
      "starter": "",
      "solution": "CREATE TABLE cars (name TEXT, price INTEGER);\nINSERT INTO cars VALUES ('Swift', 600000);\nSELECT * FROM cars;",
      "hint": "CREATE TABLE, INSERT INTO, SELECT.",
      "tests": [
        {}
      ]
    }
  },
  {
    "id": "sql-alter",
    "stage": "Stage 3: Creating your own tables",
    "title": "ALTER and DROP",
    "analogy": "Adding a column to your register, or throwing the register away.",
    "definition": "ALTER TABLE changes the structure of a table. DROP TABLE removes the table completely.",
    "explain": [
      "ADD COLUMN adds a column. RENAME COLUMN and RENAME TO change names. DROP COLUMN removes a column.",
      "DELETE removes rows, DROP removes the whole table."
    ],
    "examples": [
      {
        "title": "Add and fill a column",
        "code": "ALTER TABLE students ADD COLUMN age INTEGER DEFAULT 20;\nSELECT * FROM students;"
      },
      {
        "title": "Rename",
        "code": "ALTER TABLE students RENAME COLUMN marks TO score;\nSELECT name, score FROM students;"
      },
      {
        "title": "Drop a table",
        "code": "CREATE TABLE temp_data (x INTEGER);\nDROP TABLE temp_data;\nSELECT name FROM sqlite_master WHERE type = 'table';"
      }
    ],
    "quiz": [
      {
        "q": "Which removes the whole table?",
        "options": [
          "DELETE",
          "DROP"
        ],
        "answer": 1
      }
    ],
    "interview": [
      [
        "Is DROP reversible?",
        "Usually not after it is committed, so keep backups."
      ]
    ],
    "track": "sql",
    "challenge": {
      "task": "Add a column country with the default 'India' to students, then show name and country of the student with id 1.",
      "starter": "",
      "solution": "ALTER TABLE students ADD COLUMN country TEXT DEFAULT 'India';\nSELECT name, country FROM students WHERE id = 1;",
      "hint": "ALTER TABLE ... ADD COLUMN ... DEFAULT",
      "tests": [
        {}
      ]
    }
  },
  {
    "id": "sql-case",
    "stage": "Stage 4: Interview SQL",
    "title": "CASE and functions",
    "analogy": "Giving grades from marks.",
    "definition": "CASE is the if-else of SQL. Functions work on a value and return a new one.",
    "explain": [
      "CASE WHEN condition THEN value ELSE other END.",
      "Text: UPPER, LOWER, LENGTH, SUBSTR. Numbers: ROUND. COALESCE gives the first value that is not NULL."
    ],
    "examples": [
      {
        "title": "Grades",
        "code": "SELECT name,\n    CASE WHEN marks >= 75 THEN 'A'\n         WHEN marks >= 50 THEN 'B'\n         ELSE 'C' END AS grade\nFROM students;"
      },
      {
        "title": "Text functions and NULL",
        "code": "SELECT UPPER(name), LENGTH(name), COALESCE(city, 'Unknown') FROM students;"
      }
    ],
    "quiz": [
      {
        "q": "COALESCE replaces",
        "options": [
          "NULL",
          "zero"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "Where can CASE be used?",
        "In SELECT, ORDER BY, WHERE and inside functions such as SUM."
      ]
    ],
    "track": "sql",
    "challenge": {
      "task": "Show each name with Pass (marks 50 or more) or Fail, ordered by id.",
      "starter": "",
      "solution": "SELECT name, CASE WHEN marks >= 50 THEN 'Pass' ELSE 'Fail' END FROM students ORDER BY id;",
      "hint": "CASE WHEN ... THEN ... ELSE ... END",
      "tests": [
        {}
      ]
    }
  },
  {
    "id": "sql-union",
    "stage": "Stage 4: Interview SQL",
    "title": "UNION and self join",
    "analogy": "Joining two guest lists, or comparing classmates with each other.",
    "definition": "UNION stacks the results of two queries. A self join joins a table to itself.",
    "explain": [
      "Both sides of UNION need the same number of columns. UNION removes duplicates, UNION ALL keeps them.",
      "In a self join give the table two short names (aliases)."
    ],
    "examples": [
      {
        "title": "UNION",
        "code": "SELECT name FROM students WHERE city = 'Pune'\nUNION\nSELECT name FROM students WHERE marks > 70;"
      },
      {
        "title": "Self join: pairs from the same city",
        "code": "SELECT a.name, b.name, a.city\nFROM students a\nJOIN students b ON a.city = b.city AND a.id < b.id;"
      },
      {
        "title": "Employees and their managers",
        "code": "CREATE TABLE staff (id INTEGER, name TEXT, manager_id INTEGER);\nINSERT INTO staff VALUES (1,'Meera',NULL),(2,'Raj',1),(3,'Tina',1);\nSELECT e.name, m.name AS manager\nFROM staff e LEFT JOIN staff m ON e.manager_id = m.id;"
      }
    ],
    "quiz": [
      {
        "q": "UNION ALL",
        "options": [
          "keeps duplicates",
          "removes duplicates"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "When is a self join useful?",
        "For rows related to other rows of the same table, such as employee and manager."
      ]
    ],
    "track": "sql",
    "challenge": {
      "task": "Show all different names from students and titles from courses that start with S, ordered by name.",
      "starter": "",
      "solution": "SELECT name FROM students WHERE name LIKE 'S%'\nUNION\nSELECT title FROM courses WHERE title LIKE 'S%'\nORDER BY 1;",
      "hint": "Two SELECTs with UNION, then ORDER BY 1.",
      "tests": [
        {}
      ]
    }
  },
  {
    "id": "sql-views",
    "stage": "Stage 4: Interview SQL",
    "title": "Views and transactions",
    "analogy": "A view is a saved search. A transaction is a bank transfer: both steps happen or neither.",
    "definition": "A view is a saved query. A transaction is a group of changes treated as one.",
    "explain": [
      "CREATE VIEW name AS SELECT ... then query it like a table.",
      "BEGIN starts a transaction, COMMIT saves it and ROLLBACK cancels it.",
      "ACID: Atomicity (all or nothing), Consistency (rules stay true), Isolation (transactions don't disturb each other), Durability (saved data stays)."
    ],
    "examples": [
      {
        "title": "A view",
        "code": "CREATE VIEW toppers AS\nSELECT name, marks FROM students WHERE marks >= 75;\nSELECT * FROM toppers;"
      },
      {
        "title": "ROLLBACK undoes changes",
        "code": "BEGIN;\nDELETE FROM students;\nSELECT COUNT(*) FROM students;\nROLLBACK;\nSELECT COUNT(*) FROM students;"
      }
    ],
    "quiz": [
      {
        "q": "ROLLBACK",
        "options": [
          "saves",
          "cancels"
        ],
        "answer": 1
      }
    ],
    "interview": [
      [
        "Does a view store data?",
        "A normal view does not. It runs its query each time."
      ]
    ],
    "track": "sql",
    "challenge": {
      "task": "Create a view pune for students from Pune and show their names.",
      "starter": "",
      "solution": "CREATE VIEW pune AS SELECT name FROM students WHERE city = 'Pune';\nSELECT * FROM pune;",
      "hint": "CREATE VIEW ... AS SELECT ...",
      "tests": [
        {}
      ]
    }
  },
  {
    "id": "sql-interview",
    "stage": "Stage 4: Interview SQL",
    "title": "Common SQL interview queries",
    "analogy": "Practice matches before the real match.",
    "definition": "These queries are asked often in SQL interviews.",
    "explain": [
      "For 'Nth highest' use DENSE_RANK. For duplicates use GROUP BY with HAVING. For 'best in each group' use PARTITION BY."
    ],
    "examples": [
      {
        "title": "Second highest marks",
        "code": "SELECT MAX(marks) FROM students\nWHERE marks < (SELECT MAX(marks) FROM students);"
      },
      {
        "title": "Find duplicates",
        "code": "CREATE TABLE mails (email TEXT);\nINSERT INTO mails VALUES ('a@x.com'),('b@x.com'),('a@x.com');\nSELECT email, COUNT(*) FROM mails GROUP BY email HAVING COUNT(*) > 1;"
      },
      {
        "title": "Topper of each city",
        "code": "SELECT city, name, marks FROM (\n    SELECT *, RANK() OVER (PARTITION BY city ORDER BY marks DESC) AS place\n    FROM students WHERE city IS NOT NULL\n) WHERE place = 1;"
      },
      {
        "title": "Third highest with DENSE_RANK",
        "code": "SELECT name, marks FROM (\n    SELECT *, DENSE_RANK() OVER (ORDER BY marks DESC) AS place FROM students\n) WHERE place = 3;"
      }
    ],
    "quiz": [
      {
        "q": "To find duplicates use",
        "options": [
          "GROUP BY and HAVING",
          "ORDER BY"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "In what order does SQL run a query?",
        "FROM, JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT."
      ]
    ],
    "track": "sql",
    "challenge": {
      "task": "Show names of students with marks above the average, highest first.",
      "starter": "",
      "solution": "SELECT name FROM students WHERE marks > (SELECT AVG(marks) FROM students) ORDER BY marks DESC;",
      "hint": "Subquery with AVG, then ORDER BY.",
      "tests": [
        {}
      ]
    }
  }
]
