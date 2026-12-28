// Short ways to use a database from Python.
export default [
  {
    "group": "Short ways",
    "items": [
      {
        "title": "Skip the cursor",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\nprint(conn.execute(\"SELECT name FROM users\").fetchall())"
      },
      {
        "title": "Rows to a plain list",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\nnames = [row[0] for row in conn.execute(\"SELECT name FROM users\")]\nprint(names)"
      },
      {
        "title": "Rows to dictionaries",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\nconn.row_factory = sqlite3.Row\nprint([dict(row) for row in conn.execute(\"SELECT * FROM users\")])"
      },
      {
        "title": "Get one number",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\ntotal, = conn.execute(\"SELECT COUNT(*) FROM users\").fetchone()\nprint(total)"
      },
      {
        "title": "Auto commit or rollback",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\ncur.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Asha\", 22), (\"Ravi\", 25)])\nconn.commit()\nwith conn:\n    conn.execute(\"UPDATE users SET age = age + 1\")\nprint(conn.execute(\"SELECT age FROM users\").fetchall())"
      }
    ]
  }
]
