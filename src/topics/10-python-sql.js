// Using a SQL database from Python.
export default [
  {
    "id": "db-connect",
    "track": "db",
    "stage": "Stage 1: Connect",
    "title": "Connect and create a table",
    "analogy": "Opening a notebook (connect), taking a pen (cursor) and drawing columns (create table).",
    "definition": "sqlite3 is a module built into Python that lets a program store and use data in a SQL database.",
    "explain": [
      "Step 1: import sqlite3.",
      "Step 2: connect() opens the database. \":memory:\" is a temporary one. A name like \"shop.db\" saves it in a file.",
      "Step 3: cursor() gives an object that runs SQL.",
      "Step 4: execute() runs one SQL command. commit() saves the changes. close() ends the connection."
    ],
    "mistake": "Forgetting commit(). Without it, inserted or changed data is not saved in a database file.",
    "examples": [
      {
        "title": "Create your first table",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, marks INTEGER)\")\nconn.commit()\nprint(\"Table created\")\nconn.close()"
      },
      {
        "title": "See which tables exist",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"SELECT name FROM sqlite_master WHERE type = 'table'\")\nprint(cur.fetchall())"
      },
      {
        "title": "Save in a file",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\"shop.db\")\nconn.execute(\"CREATE TABLE IF NOT EXISTS items (name TEXT)\")\nconn.commit()\nconn.close()\n\nagain = sqlite3.connect(\"shop.db\")\nprint(again.execute(\"SELECT name FROM sqlite_master\").fetchall())\nagain.close()"
      }
    ],
    "quiz": [
      {
        "q": "Which opens a database?",
        "options": [
          "sqlite3.connect()",
          "sqlite3.open()",
          "sqlite3.start()"
        ],
        "answer": 0
      },
      {
        "q": "What saves the changes?",
        "options": [
          "save()",
          "commit()",
          "print()"
        ],
        "answer": 1
      }
    ],
    "interview": [
      [
        "What is a cursor?",
        "An object used to run SQL commands and read the results."
      ],
      [
        "How do you connect Python to a database?",
        "Import a driver such as sqlite3, call connect(), run SQL with a cursor, commit, then close."
      ]
    ],
    "challenge": {
      "task": "Create a table named books with id and title. Then print: ready",
      "starter": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\n",
      "solution": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT)\")\nconn.commit()\nprint(\"ready\")",
      "hint": "Use conn.execute with CREATE TABLE books (...).",
      "tests": [
        {
          "expected": "ready"
        }
      ]
    }
  },
  {
    "id": "db-insert",
    "track": "db",
    "stage": "Stage 2: CRUD",
    "title": "Create: add rows",
    "analogy": "Filling a new line in a register.",
    "definition": "Create is the C in CRUD. In SQL it is done with INSERT.",
    "explain": [
      "CRUD means Create, Read, Update, Delete.",
      "Put ? where a value goes, and pass the values separately in a tuple.",
      "executemany() adds many rows from a list.",
      "cur.lastrowid gives the id of the new row."
    ],
    "mistake": "Writing (name) instead of (name,) for one value. A tuple with one item needs the comma.",
    "examples": [
      {
        "title": "Add one user",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"INSERT INTO users (name, age) VALUES (?, ?)\", (\"Meena\", 30))\nconn.commit()\nprint(\"New id:\", cur.lastrowid)"
      },
      {
        "title": "Add many users",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\npeople = [(\"Kiran\", 21), (\"Sana\", 27)]\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", people)\nconn.commit()\nprint(cur.rowcount, \"rows added\")"
      }
    ],
    "quiz": [
      {
        "q": "CRUD stands for",
        "options": [
          "Create, Read, Update, Delete",
          "Copy, Run, Undo, Drop",
          "Create, Remove, Use, Delete"
        ],
        "answer": 0
      },
      {
        "q": "A safe placeholder in sqlite3 is",
        "options": [
          "?",
          "#",
          "&"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "execute() vs executemany()?",
        "execute() runs the command once. executemany() runs it once for each item in a list."
      ],
      [
        "How do you get the id of the inserted row?",
        "cursor.lastrowid."
      ]
    ],
    "challenge": {
      "task": "Add the user Neha, age 24. Then print the number of users.",
      "starter": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\n",
      "solution": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"INSERT INTO users (name, age) VALUES (?, ?)\", (\"Neha\", 24))\nconn.commit()\nprint(cur.execute(\"SELECT COUNT(*) FROM users\").fetchone()[0])",
      "hint": "INSERT first, then SELECT COUNT(*) and use fetchone()[0].",
      "tests": [
        {
          "expected": "3"
        }
      ]
    }
  },
  {
    "id": "db-read",
    "track": "db",
    "stage": "Stage 2: CRUD",
    "title": "Read: get rows",
    "analogy": "Searching a contact list and reading what you find.",
    "definition": "Read is the R in CRUD. In SQL it is done with SELECT.",
    "explain": [
      "Run SELECT, then fetch the result.",
      "fetchall() gives a list of tuples.",
      "fetchone() gives one tuple, or None if nothing matched.",
      "Set conn.row_factory = sqlite3.Row to read columns by name."
    ],
    "mistake": "Using the result of fetchone() without checking for None.",
    "examples": [
      {
        "title": "All rows",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"SELECT * FROM users\")\nfor row in cur.fetchall():\n    print(row)"
      },
      {
        "title": "One user",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"SELECT name, age FROM users WHERE id = ?\", (2,))\nrow = cur.fetchone()\nif row:\n    print(row[0], \"is\", row[1])\nelse:\n    print(\"Not found\")"
      },
      {
        "title": "Columns by name",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\nconn.row_factory = sqlite3.Row\nfor user in conn.execute(\"SELECT * FROM users\"):\n    print(user[\"name\"], user[\"age\"])"
      }
    ],
    "quiz": [
      {
        "q": "fetchall() returns",
        "options": [
          "a list of rows",
          "only one row",
          "a number"
        ],
        "answer": 0
      },
      {
        "q": "If nothing matches, fetchone() returns",
        "options": [
          "0",
          "None",
          "an error"
        ],
        "answer": 1
      }
    ],
    "interview": [
      [
        "fetchone(), fetchmany() and fetchall()?",
        "One row, a chosen number of rows, and all remaining rows."
      ],
      [
        "How do you read columns by name?",
        "Set row_factory = sqlite3.Row."
      ]
    ],
    "challenge": {
      "task": "Print the name of every user older than 23, one per line.",
      "starter": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\n",
      "solution": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\nfor row in cur.execute(\"SELECT name FROM users WHERE age > ?\", (23,)):\n    print(row[0])",
      "hint": "SELECT name FROM users WHERE age > ?  and loop over the result.",
      "tests": [
        {
          "expected": "Ravi"
        }
      ]
    }
  },
  {
    "id": "db-update",
    "track": "db",
    "stage": "Stage 2: CRUD",
    "title": "Update: change rows",
    "analogy": "Correcting a phone number in your contacts.",
    "definition": "Update is the U in CRUD. It changes rows that already exist.",
    "explain": [
      "Write UPDATE table SET column = ? WHERE condition.",
      "rowcount tells how many rows changed.",
      "Commit after changing."
    ],
    "mistake": "Leaving out WHERE. Then every row is changed.",
    "examples": [
      {
        "title": "Change one age",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"UPDATE users SET age = ? WHERE name = ?\", (23, \"Asha\"))\nconn.commit()\nprint(cur.rowcount, \"row changed\")\nprint(cur.execute(\"SELECT * FROM users\").fetchall())"
      },
      {
        "title": "Danger: no WHERE",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"UPDATE users SET age = 99\")\nprint(cur.rowcount, \"rows changed\")\nprint(cur.execute(\"SELECT name, age FROM users\").fetchall())"
      }
    ],
    "quiz": [
      {
        "q": "Without WHERE, UPDATE changes",
        "options": [
          "no rows",
          "the first row",
          "all rows"
        ],
        "answer": 2
      },
      {
        "q": "Number of changed rows is in",
        "options": [
          "cur.rowcount",
          "cur.total",
          "len(cur)"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "How do you know an update worked?",
        "Check cursor.rowcount."
      ],
      [
        "What happens without WHERE?",
        "All rows in the table are updated."
      ]
    ],
    "challenge": {
      "task": "Change Ravi's age to 26, then print Ravi's age.",
      "starter": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\n",
      "solution": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"UPDATE users SET age = ? WHERE name = ?\", (26, \"Ravi\"))\nconn.commit()\nprint(cur.execute(\"SELECT age FROM users WHERE name = ?\", (\"Ravi\",)).fetchone()[0])",
      "hint": "UPDATE users SET age = ? WHERE name = ?",
      "tests": [
        {
          "expected": "26"
        }
      ]
    }
  },
  {
    "id": "db-delete",
    "track": "db",
    "stage": "Stage 2: CRUD",
    "title": "Delete: remove rows",
    "analogy": "Crossing a name off a guest list.",
    "definition": "Delete is the D in CRUD. It removes rows.",
    "explain": [
      "Write DELETE FROM table WHERE condition.",
      "DELETE removes rows. DROP TABLE removes the whole table.",
      "Commit after deleting."
    ],
    "mistake": "Leaving out WHERE. Then every row is deleted.",
    "examples": [
      {
        "title": "Delete one user",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"DELETE FROM users WHERE id = ?\", (1,))\nconn.commit()\nprint(cur.rowcount, \"row deleted\")\nprint(cur.execute(\"SELECT * FROM users\").fetchall())"
      },
      {
        "title": "DROP removes the table",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"DROP TABLE users\")\nprint(cur.execute(\"SELECT name FROM sqlite_master\").fetchall())"
      }
    ],
    "quiz": [
      {
        "q": "Which removes the table itself?",
        "options": [
          "DELETE",
          "DROP",
          "UPDATE"
        ],
        "answer": 1
      },
      {
        "q": "DELETE FROM users; removes",
        "options": [
          "all rows",
          "nothing",
          "one row"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "DELETE, TRUNCATE and DROP?",
        "DELETE removes chosen rows. TRUNCATE empties a table (SQLite has no TRUNCATE). DROP removes the table."
      ],
      [
        "What is a soft delete?",
        "Marking a row as deleted with a column, instead of removing it."
      ]
    ],
    "challenge": {
      "task": "Delete the user Asha, then print all the names left, one per line.",
      "starter": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\n",
      "solution": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"DELETE FROM users WHERE name = ?\", (\"Asha\",))\nconn.commit()\nfor row in cur.execute(\"SELECT name FROM users\"):\n    print(row[0])",
      "hint": "DELETE FROM users WHERE name = ?",
      "tests": [
        {
          "expected": "Ravi"
        }
      ]
    }
  },
  {
    "id": "db-safe",
    "track": "db",
    "stage": "Stage 3: Real projects",
    "title": "SQL injection and safe queries",
    "analogy": "Do not let a visitor write on your order slip. Give them only one blank to fill.",
    "definition": "SQL injection is an attack where typed text becomes part of the SQL command.",
    "explain": [
      "Never build SQL with f-strings or + using user input.",
      "With ? the database treats the input only as a value, never as a command.",
      "This is a very common interview question."
    ],
    "mistake": "Using f\"... WHERE name = '{name}'\" with text typed by a user.",
    "examples": [
      {
        "title": "Unsafe: see the problem",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ntyped = \"x' OR '1'='1\"\nsql = f\"SELECT * FROM users WHERE name = '{typed}'\"\nprint(sql)\nprint(cur.execute(sql).fetchall())"
      },
      {
        "title": "Safe: use ?",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ntyped = \"x' OR '1'='1\"\nprint(cur.execute(\"SELECT * FROM users WHERE name = ?\", (typed,)).fetchall())"
      }
    ],
    "quiz": [
      {
        "q": "Which is safe?",
        "options": [
          "f-string",
          "string +",
          "? placeholder"
        ],
        "answer": 2
      },
      {
        "q": "SQL injection happens when",
        "options": [
          "input becomes part of the command",
          "the table is empty",
          "commit is missing"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "How do you prevent SQL injection?",
        "Use parameterized queries, never join user input into SQL text. Also limit database permissions."
      ],
      [
        "Show an injection input.",
        "x' OR '1'='1 makes the condition always true."
      ]
    ],
    "challenge": {
      "task": "The name is in the variable typed. Safely print that user's age.",
      "starter": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ntyped = \"Asha\"\n",
      "solution": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ntyped = \"Asha\"\nprint(cur.execute(\"SELECT age FROM users WHERE name = ?\", (typed,)).fetchone()[0])",
      "hint": "Pass (typed,) as the second argument.",
      "tests": [
        {
          "expected": "22"
        }
      ]
    }
  },
  {
    "id": "db-transactions",
    "track": "db",
    "stage": "Stage 3: Real projects",
    "title": "Commit, rollback and errors",
    "analogy": "Sending money: taking it from one person and giving it to another must both happen, or neither.",
    "definition": "A transaction is a group of changes that succeed together or are all cancelled.",
    "explain": [
      "commit() saves the changes. rollback() cancels changes not yet saved.",
      "with conn: commits if the block works and rolls back if it fails. It does not close the connection.",
      "Catch sqlite3.Error to handle database errors."
    ],
    "mistake": "Thinking that with conn: closes the connection.",
    "examples": [
      {
        "title": "Rollback",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"DELETE FROM users\")\nprint(\"Before rollback:\", cur.execute(\"SELECT COUNT(*) FROM users\").fetchone()[0])\nconn.rollback()\nprint(\"After rollback:\", cur.execute(\"SELECT COUNT(*) FROM users\").fetchone()[0])"
      },
      {
        "title": "All or nothing",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ntry:\n    with conn:\n        conn.execute(\"UPDATE users SET age = age + 1\")\n        conn.execute(\"INSERT INTO users (id, name) VALUES (1, 'Copy')\")\nexcept sqlite3.IntegrityError as error:\n    print(\"Failed:\", error)\nprint(conn.execute(\"SELECT name, age FROM users\").fetchall())"
      }
    ],
    "quiz": [
      {
        "q": "rollback() does what?",
        "options": [
          "saves",
          "cancels unsaved changes",
          "deletes the database"
        ],
        "answer": 1
      },
      {
        "q": "A repeated primary key raises",
        "options": [
          "IntegrityError",
          "KeyError",
          "ValueError"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "What is ACID?",
        "Atomicity, Consistency, Isolation, Durability: the promises of a transaction."
      ],
      [
        "commit vs rollback?",
        "commit saves the transaction. rollback cancels it."
      ]
    ],
    "challenge": {
      "task": "Delete all users, cancel it with rollback, then print the number of users.",
      "starter": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\n",
      "solution": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ncur.execute(\"DELETE FROM users\")\nconn.rollback()\nprint(cur.execute(\"SELECT COUNT(*) FROM users\").fetchone()[0])",
      "hint": "DELETE, then conn.rollback(), then count.",
      "tests": [
        {
          "expected": "2"
        }
      ]
    }
  },
  {
    "id": "db-crud-app",
    "track": "db",
    "stage": "Stage 3: Real projects",
    "title": "Mini project: CRUD app",
    "analogy": "A small contact book: add, show, change and remove.",
    "definition": "A CRUD app gives one function for each action on the data.",
    "explain": [
      "Keep each action in its own function.",
      "Every function uses ? placeholders.",
      "Companies often use an ORM such as SQLAlchemy, where classes stand for tables. Learn plain SQL first.",
      "A web API (for example FastAPI) calls functions like these: POST, GET, PUT, DELETE."
    ],
    "mistake": "Putting all the code in one place, so it is hard to test or reuse.",
    "examples": [
      {
        "title": "Contact book",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE contacts (id INTEGER PRIMARY KEY, name TEXT, phone TEXT)\")\n\ndef add(name, phone):\n    with conn:\n        return conn.execute(\"INSERT INTO contacts (name, phone) VALUES (?, ?)\", (name, phone)).lastrowid\n\ndef show():\n    print(conn.execute(\"SELECT * FROM contacts\").fetchall())\n\ndef change(id, phone):\n    with conn:\n        conn.execute(\"UPDATE contacts SET phone = ? WHERE id = ?\", (phone, id))\n\ndef remove(id):\n    with conn:\n        conn.execute(\"DELETE FROM contacts WHERE id = ?\", (id,))\n\nfirst = add(\"Asha\", \"111\")\nadd(\"Ravi\", \"222\")\nshow()\nchange(first, \"999\")\nshow()\nremove(first)\nshow()"
      }
    ],
    "quiz": [
      {
        "q": "Which HTTP method usually means Create?",
        "options": [
          "GET",
          "POST",
          "DELETE"
        ],
        "answer": 1
      },
      {
        "q": "An ORM lets you use",
        "options": [
          "classes instead of writing SQL",
          "no database",
          "only text files"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "What is an ORM?",
        "Object Relational Mapper. It maps tables to classes, for example SQLAlchemy."
      ],
      [
        "How does CRUD map to HTTP?",
        "Create POST, Read GET, Update PUT or PATCH, Delete DELETE."
      ]
    ],
    "challenge": {
      "task": "Complete add_task and count. The program must print 2.",
      "starter": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT)\")\n\ndef add_task(title):\n    pass\n\ndef count():\n    pass\n\nadd_task(\"Study\")\nadd_task(\"Sleep\")\nprint(count())",
      "solution": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT)\")\n\ndef add_task(title):\n    with conn:\n        conn.execute(\"INSERT INTO tasks (title) VALUES (?)\", (title,))\n\ndef count():\n    return conn.execute(\"SELECT COUNT(*) FROM tasks\").fetchone()[0]\n\nadd_task(\"Study\")\nadd_task(\"Sleep\")\nprint(count())",
      "hint": "add_task inserts with ?. count returns SELECT COUNT(*).",
      "tests": [
        {
          "expected": "2"
        }
      ]
    }
  }
]
