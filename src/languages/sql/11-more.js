// Indexes, CTEs, procedures and triggers.
export default [
  {
    "id": "sql-index",
    "stage": "Stage 4: Interview SQL",
    "title": "Indexes",
    "analogy": "The index at the back of a book: you jump to the page instead of reading everything.",
    "definition": "An index is an extra structure that helps the database find rows faster.",
    "explain": [
      "CREATE INDEX name ON table(column).",
      "Index columns that you often use in WHERE, JOIN or ORDER BY.",
      "Indexes make reading faster, but writing slower, and they use space.",
      "EXPLAIN QUERY PLAN shows whether an index is used."
    ],
    "mistake": "Adding an index to every column.",
    "examples": [
      {
        "title": "Create and use an index",
        "code": "CREATE INDEX idx_city ON students(city);\nSELECT name FROM students WHERE city = 'Pune';"
      },
      {
        "title": "Before and after",
        "code": "EXPLAIN QUERY PLAN SELECT * FROM students WHERE city = 'Pune';\nCREATE INDEX idx_city ON students(city);\nEXPLAIN QUERY PLAN SELECT * FROM students WHERE city = 'Pune';"
      },
      {
        "title": "Unique index",
        "code": "CREATE UNIQUE INDEX idx_name ON students(name);\nSELECT name FROM sqlite_master WHERE type = 'index';"
      }
    ],
    "quiz": [
      {
        "q": "An index mainly makes this faster",
        "options": [
          "reading",
          "inserting",
          "deleting tables"
        ],
        "answer": 0
      },
      {
        "q": "A cost of indexes is",
        "options": [
          "slower writes",
          "lost rows",
          "no joins"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "Clustered vs non-clustered index?",
        "A clustered index decides the order the rows are stored in, so there is one per table. A non-clustered index is a separate structure pointing to rows."
      ],
      [
        "When not to index?",
        "On small tables, or columns that change often or have very few different values."
      ]
    ],
    "track": "sql",
    "challenge": {
      "task": "Create an index named idx_marks on the marks column of students. Then show the names of all indexes.",
      "starter": "",
      "solution": "CREATE INDEX idx_marks ON students(marks);\nSELECT name FROM sqlite_master WHERE type = 'index';",
      "hint": "CREATE INDEX idx_marks ON students(marks); then SELECT from sqlite_master.",
      "tests": [
        {}
      ]
    }
  },
  {
    "id": "sql-cte",
    "stage": "Stage 4: Interview SQL",
    "title": "CTE: WITH",
    "analogy": "Writing a rough answer on a side paper first, then using it.",
    "definition": "A CTE (Common Table Expression) is a named temporary result that exists for one query.",
    "explain": [
      "Write WITH name AS (SELECT ...), then use name like a table.",
      "It makes long queries easier to read than nested subqueries.",
      "You can write several, separated by commas.",
      "A recursive CTE can repeat itself, for example to count or walk a tree."
    ],
    "mistake": "Trying to use the CTE again in the next statement. It lasts for one query only.",
    "examples": [
      {
        "title": "Above average",
        "code": "WITH average AS (SELECT AVG(marks) AS value FROM students)\nSELECT name, marks FROM students, average WHERE marks > value;"
      },
      {
        "title": "Two CTEs",
        "code": "WITH passed AS (SELECT * FROM students WHERE marks >= 50),\n     pune AS (SELECT * FROM passed WHERE city = 'Pune')\nSELECT name, marks FROM pune;"
      },
      {
        "title": "Recursive: 1 to 5",
        "code": "WITH RECURSIVE numbers(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM numbers WHERE n < 5\n)\nSELECT n FROM numbers;"
      }
    ],
    "quiz": [
      {
        "q": "A CTE starts with",
        "options": [
          "WITH",
          "FROM",
          "CREATE"
        ],
        "answer": 0
      },
      {
        "q": "A CTE lasts",
        "options": [
          "for one query",
          "forever",
          "until restart"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "CTE vs subquery?",
        "A CTE has a name, is easier to read and can be used more than once in the query."
      ],
      [
        "CTE vs view?",
        "A view is saved in the database. A CTE exists only in one query."
      ]
    ],
    "track": "sql",
    "challenge": {
      "task": "Using a CTE named top, show the name and marks of students with marks above 70.",
      "starter": "",
      "solution": "WITH top AS (SELECT name, marks FROM students WHERE marks > 70)\nSELECT name, marks FROM top;",
      "hint": "WITH top AS (SELECT ...) SELECT ... FROM top;",
      "tests": [
        {}
      ]
    }
  },
  {
    "id": "sql-procedures",
    "stage": "Stage 4: Interview SQL",
    "title": "Stored procedures and triggers",
    "analogy": "A procedure is a saved recipe you ask for. A trigger is an automatic door that opens by itself.",
    "definition": "A stored procedure is saved SQL that you call by name. A trigger is SQL that runs automatically when data changes.",
    "explain": [
      "Triggers run on INSERT, UPDATE or DELETE. You can try them here.",
      "NEW is the new row and OLD is the previous row.",
      "Stored procedures exist in MySQL, PostgreSQL and others. SQLite, used on this site, does not have them.",
      "MySQL example: CREATE PROCEDURE all_students() SELECT * FROM students;  then  CALL all_students();"
    ],
    "mistake": "Putting too much hidden logic in triggers, which makes problems hard to find.",
    "examples": [
      {
        "title": "Log every new student",
        "code": "CREATE TABLE log (message TEXT);\nCREATE TRIGGER new_student AFTER INSERT ON students\nBEGIN\n  INSERT INTO log VALUES ('Added ' || NEW.name);\nEND;\nINSERT INTO students (id, name, city, marks) VALUES (99, 'Neha', 'Pune', 80);\nSELECT * FROM log;"
      },
      {
        "title": "Remember old marks",
        "code": "CREATE TABLE history (name TEXT, old_marks INTEGER, new_marks INTEGER);\nCREATE TRIGGER marks_changed AFTER UPDATE OF marks ON students\nBEGIN\n  INSERT INTO history VALUES (OLD.name, OLD.marks, NEW.marks);\nEND;\nUPDATE students SET marks = marks + 1 WHERE city = 'Pune';\nSELECT * FROM history;"
      }
    ],
    "quiz": [
      {
        "q": "A trigger runs",
        "options": [
          "automatically",
          "only when called",
          "once a day"
        ],
        "answer": 0
      },
      {
        "q": "The new row in a trigger is",
        "options": [
          "NEW",
          "OLD",
          "LAST"
        ],
        "answer": 0
      }
    ],
    "interview": [
      [
        "Procedure vs function?",
        "A function returns a value and can be used inside a query. A procedure is called on its own and may return nothing or several results."
      ],
      [
        "Procedure vs trigger?",
        "You call a procedure. A trigger fires by itself on a data change."
      ]
    ],
    "track": "sql",
    "challenge": {
      "task": "Create a table log(name TEXT) and a trigger that saves the name of each new student in it. Add a student named Om with id 50, then show the log.",
      "starter": "",
      "solution": "CREATE TABLE log (name TEXT);\nCREATE TRIGGER t AFTER INSERT ON students\nBEGIN\n  INSERT INTO log VALUES (NEW.name);\nEND;\nINSERT INTO students (id, name, city, marks) VALUES (50, 'Om', 'Pune', 60);\nSELECT * FROM log;",
      "hint": "CREATE TRIGGER ... AFTER INSERT ON students BEGIN INSERT INTO log VALUES (NEW.name); END;",
      "tests": [
        {}
      ]
    }
  }
]
