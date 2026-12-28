// A definition and common interview questions for each topic.
export default {
  "sql-select": {
    "definition": "SQL is the language used to work with relational databases.",
    "interview": [
      [
        "What are DDL, DML, DCL and TCL?",
        "DDL: CREATE, ALTER, DROP. DML: INSERT, UPDATE, DELETE. DCL: GRANT, REVOKE. TCL: COMMIT, ROLLBACK."
      ]
    ]
  },
  "sql-where": {
    "definition": "WHERE filters rows by a condition.",
    "interview": [
      [
        "What is NULL?",
        "A missing or unknown value. It is not 0 or empty text."
      ]
    ]
  },
  "sql-order": {
    "definition": "ORDER BY sorts the result of a query.",
    "interview": [
      [
        "How to get the second highest value?",
        "SELECT MAX(marks) FROM students WHERE marks < (SELECT MAX(marks) FROM students);"
      ]
    ]
  },
  "sql-group": {
    "definition": "An aggregate function returns one value from many rows.",
    "interview": [
      [
        "WHERE and HAVING?",
        "WHERE filters rows before grouping. HAVING filters groups after."
      ],
      [
        "COUNT(*) and COUNT(column)?",
        "COUNT(column) skips NULL values."
      ]
    ]
  },
  "sql-join": {
    "definition": "A join combines rows from two or more tables using related columns.",
    "interview": [
      [
        "Types of joins?",
        "INNER, LEFT, RIGHT, FULL, CROSS and self join."
      ]
    ]
  },
  "sql-subquery": {
    "definition": "A subquery is a SELECT inside another statement.",
    "interview": [
      [
        "RANK, DENSE_RANK and ROW_NUMBER?",
        "RANK leaves gaps after ties, DENSE_RANK does not, ROW_NUMBER is always unique."
      ],
      [
        "UNION and UNION ALL?",
        "UNION removes duplicates. UNION ALL keeps them."
      ]
    ]
  },
  "sql-change": {
    "definition": "DML statements add, change and remove rows.",
    "interview": [
      [
        "DELETE, TRUNCATE and DROP?",
        "DELETE removes chosen rows. TRUNCATE empties the table. DROP removes the table itself."
      ],
      [
        "What is a transaction?",
        "A group of changes that all succeed or all fail. ACID: atomicity, consistency, isolation, durability."
      ]
    ]
  },
  "sql-design": {
    "definition": "Normalization organises tables to reduce repeated data.",
    "interview": [
      [
        "Primary key and foreign key?",
        "A primary key identifies a row. A foreign key refers to a key in another table."
      ],
      [
        "What is a view?",
        "A saved query that you can use like a table."
      ]
    ]
  }
}
