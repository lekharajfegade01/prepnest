// Short SQL tricks.
export default [
  {
    "group": "Find",
    "items": [
      {
        "title": "Second highest",
        "code": "SELECT DISTINCT marks FROM students ORDER BY marks DESC LIMIT 1 OFFSET 1;"
      },
      {
        "title": "Text search",
        "code": "SELECT name FROM students WHERE name LIKE '%a';"
      },
      {
        "title": "A range",
        "code": "SELECT name FROM students WHERE marks BETWEEN 60 AND 80;"
      },
      {
        "title": "In a list",
        "code": "SELECT name FROM students WHERE city IN ('Pune', 'Nagpur');"
      }
    ]
  },
  {
    "group": "Count and replace",
    "items": [
      {
        "title": "Count with a condition",
        "code": "SELECT SUM(marks >= 50) AS passed, SUM(marks < 50) AS failed FROM students;"
      },
      {
        "title": "Replace NULL",
        "code": "SELECT name, COALESCE(city, 'Unknown') FROM students;"
      },
      {
        "title": "Join text",
        "code": "SELECT name || ' from ' || COALESCE(city, '?') FROM students;"
      },
      {
        "title": "Copy into a new table",
        "code": "CREATE TABLE backup AS SELECT * FROM students;\nSELECT COUNT(*) FROM backup;"
      }
    ]
  }
]
