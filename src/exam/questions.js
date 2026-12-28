// Questions used only in the certificate test, so they are new to the learner.
// A coding answer is right when it prints what the solution prints, for every input in `inputs`.
const q = (id, task, solution, inputs = [''], starter = '') => ({ id, task, solution, inputs, starter })

const python = [
  q('p1', 'Read one line of numbers separated by spaces. Print the second largest different number.',
    'n = sorted(set(map(int, input().split())))\nprint(n[-2])', ['4 9 1 9 7', '10 10 3 2']),
  q('p2', 'Read a word. Print yes if it is a palindrome (ignore capital letters), otherwise no.',
    'w = input().lower()\nprint("yes" if w == w[::-1] else "no")', ['Madam', 'python', 'Level']),
  q('p3', 'Read a sentence. Print how many vowels (a, e, i, o, u) it has, counting capitals too.',
    'print(sum(c in "aeiou" for c in input().lower()))', ['Python is Awesome', 'rhythm', 'AEIOU bcd']),
  q('p4', 'Read a number n. Print the sum of its digits.',
    'print(sum(int(d) for d in input()))', ['4825', '1000007']),
  q('p5', 'Read a sentence. Print the word that appears most often.',
    'w = input().split()\nprint(max(w, key=w.count))', ['red blue red green red', 'a b b c b a']),
  q('p6', 'Read numbers separated by spaces. Print them without repeats, keeping the first order, separated by spaces.',
    'print(*dict.fromkeys(input().split()))', ['3 1 3 2 1', '5 5 5 4']),
  q('p7', 'Read a number n. Print the first n Fibonacci numbers (starting 0 1), separated by spaces.',
    'a, b = 0, 1\nr = []\nfor _ in range(int(input())):\n    r.append(a)\n    a, b = b, a + b\nprint(*r)', ['7', '10']),
  q('p8', 'Read two words. Print yes if they are anagrams (same letters), otherwise no.',
    'a = input()\nb = input()\nprint("yes" if sorted(a) == sorted(b) else "no")', ['listen\nsilent', 'apple\npale']),
  q('p9', 'Read a number n. Print yes if it is prime, otherwise no.',
    'n = int(input())\nprint("yes" if n > 1 and all(n % i for i in range(2, int(n ** 0.5) + 1)) else "no")', ['13', '1', '49', '2']),
]

const sql = [
  q('s1', 'Show the name and marks of the 2 students with the highest marks, highest first.',
    'SELECT name, marks FROM students ORDER BY marks DESC LIMIT 2;'),
  q('s2', 'Show each city and its number of students, only for known cities (not NULL), ordered by city.',
    'SELECT city, COUNT(*) FROM students WHERE city IS NOT NULL GROUP BY city ORDER BY city;'),
  q('s3', 'Show the names of students who scored above the average marks, ordered by name.',
    'SELECT name FROM students WHERE marks > (SELECT AVG(marks) FROM students) ORDER BY name;'),
  q('s4', 'Show each course title with its number of enrollments, ordered by title.',
    'SELECT c.title, COUNT(e.student_id) FROM courses c LEFT JOIN enrollments e ON e.course_id = c.id GROUP BY c.id ORDER BY c.title;'),
  q('s5', 'Show the names of students who have no enrollment, ordered by name.',
    'SELECT name FROM students WHERE id NOT IN (SELECT student_id FROM enrollments) ORDER BY name;'),
  q('s6', 'Show the total fee paid by each enrolled student: name and total, ordered by name.',
    'SELECT s.name, SUM(c.fee) FROM students s JOIN enrollments e ON e.student_id = s.id JOIN courses c ON c.id = e.course_id GROUP BY s.id ORDER BY s.name;'),
  q('s7', 'Show cities that have more than 1 student.',
    'SELECT city FROM students WHERE city IS NOT NULL GROUP BY city HAVING COUNT(*) > 1;'),
  q('s8', 'Show name and city of all students, writing Unknown when the city is NULL. Order by name.',
    "SELECT name, COALESCE(city, 'Unknown') FROM students ORDER BY name;"),
  q('s9', "Show each student's name and Pass if marks are 50 or more, otherwise Fail. Order by name.",
    "SELECT name, CASE WHEN marks >= 50 THEN 'Pass' ELSE 'Fail' END FROM students ORDER BY name;"),
]

// Python + SQL questions share one table, made by the starter code.
const SHOP = `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER, qty INTEGER)")
conn.executemany("INSERT INTO items (name, price, qty) VALUES (?, ?, ?)",
                 [("pen", 10, 50), ("book", 80, 5), ("bag", 500, 2), ("pencil", 5, 100)])
`
const db = (id, task, rest, inputs) => q(id, task, SHOP + rest, inputs, SHOP)

const crud = [
  db('d1', 'Read a price. Print the names of items costing more than it, one per line, in name order.',
    'for r in conn.execute("SELECT name FROM items WHERE price > ? ORDER BY name", (int(input()),)):\n    print(r[0])', ['9', '50']),
  db('d2', 'Read an item name. Print its quantity, or Not found.',
    'r = conn.execute("SELECT qty FROM items WHERE name = ?", (input(),)).fetchone()\nprint(r[0] if r else "Not found")', ['book', 'ruler', 'pen']),
  db('d3', 'Read a name and then a new price (two inputs). Update the item and print its new price.',
    'n = input()\nconn.execute("UPDATE items SET price = ? WHERE name = ?", (int(input()), n))\nprint(conn.execute("SELECT price FROM items WHERE name = ?", (n,)).fetchone()[0])', ['pen\n12', 'bag\n450']),
  db('d4', 'Read a name. Delete that item and print how many items are left.',
    'conn.execute("DELETE FROM items WHERE name = ?", (input(),))\nprint(conn.execute("SELECT COUNT(*) FROM items").fetchone()[0])', ['pen', 'ruler']),
  db('d5', 'Read a name, price and quantity (three inputs). Add the item and print its new id.',
    'cur = conn.execute("INSERT INTO items (name, price, qty) VALUES (?, ?, ?)", (input(), int(input()), int(input())))\nprint(cur.lastrowid)', ['glue\n20\n8', 'file\n30\n3']),
  db('d6', 'Read a quantity. Print the total value (price × qty) of items whose quantity is at least that number.',
    'print(conn.execute("SELECT COALESCE(SUM(price * qty), 0) FROM items WHERE qty >= ?", (int(input()),)).fetchone()[0])', ['5', '60', '1000']),
  db('d7', 'Read a letter. Print how many item names start with it.',
    'print(conn.execute("SELECT COUNT(*) FROM items WHERE name LIKE ?", (input() + "%",)).fetchone()[0])', ['b', 'p', 'z']),
  db('d8', 'Read a number n. Print the names of the n most expensive items, most expensive first.',
    'for r in conn.execute("SELECT name FROM items ORDER BY price DESC LIMIT ?", (int(input()),)):\n    print(r[0])', ['2', '3']),
  db('d9', 'Read a number. Add it to the quantity of every item, then print the total quantity.',
    'conn.execute("UPDATE items SET qty = qty + ?", (int(input()),))\nprint(conn.execute("SELECT SUM(qty) FROM items").fetchone()[0])', ['1', '10']),
]

export const coding = { python, sql, db: crud }

// Extra theory questions for Python + SQL, which has fewer lesson quizzes. The first option is right.
export const dbTheory = [
  ['Why use ? placeholders?', 'To stop SQL injection', 'To make the table bigger', 'To skip commit()'],
  ['Which call undoes changes not yet saved?', 'rollback()', 'commit()', 'fetchone()'],
  ['UPDATE without WHERE changes', 'every row', 'only the first row', 'no rows'],
  ['What does a PRIMARY KEY do?', 'Identifies each row uniquely', 'Sorts the database file', 'Encrypts the row'],
  ['Which tells how many rows an UPDATE changed?', 'cursor.rowcount', 'cursor.lastrowid', 'cursor.fetchall()'],
  ['Which removes the whole table?', 'DROP TABLE', 'DELETE FROM', 'CLEAR TABLE'],
  ['A transaction is', 'changes that succeed or fail together', 'one row of a table', 'a Python module'],
  ['What is sqlite3 ":memory:"?', 'A temporary database in RAM', 'A file called memory', 'A cloud database'],
].map(([question, right, ...wrong], i) => ({ id: `dbx:${i}`, topic: 'Python + SQL basics', q: question, options: [right, ...wrong], answer: 0 }))

// The final project of Python + SQL. It reads commands, so it can be tested.
export const project = {
  task: `Build a Student Manager with sqlite3. Make a table of students (name, marks), then read commands until "quit":

add NAME MARKS     add a student, print: added NAME
update NAME MARKS  change marks, print: updated NAME   (or: not found)
delete NAME        remove,       print: deleted NAME   (or: not found)
show NAME          print: NAME MARKS                   (or: not found)
report             print: COUNT AVERAGE   (average with 1 decimal, 0 0.0 when empty)
list               print every NAME MARKS in name order
quit               stop

Always use ? placeholders.`,
  starter: `import sqlite3

conn = sqlite3.connect(":memory:")
# 1. Create the table

while True:
    parts = input().split()
    command = parts[0]
    if command == "quit":
        break
    # 2. Handle add, update, delete, show, report and list
`,
  solution: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (name TEXT PRIMARY KEY, marks INTEGER)")

while True:
    parts = input().split()
    command = parts[0]
    if command == "quit":
        break
    if command == "add":
        conn.execute("INSERT INTO students VALUES (?, ?)", (parts[1], int(parts[2])))
        print("added", parts[1])
    elif command == "update":
        cur = conn.execute("UPDATE students SET marks = ? WHERE name = ?", (int(parts[2]), parts[1]))
        print(f"updated {parts[1]}" if cur.rowcount else "not found")
    elif command == "delete":
        cur = conn.execute("DELETE FROM students WHERE name = ?", (parts[1],))
        print(f"deleted {parts[1]}" if cur.rowcount else "not found")
    elif command == "show":
        row = conn.execute("SELECT name, marks FROM students WHERE name = ?", (parts[1],)).fetchone()
        print(*(row or ["not found"]))
    elif command == "report":
        count, average = conn.execute("SELECT COUNT(*), AVG(marks) FROM students").fetchone()
        print(count, f"{average or 0:.1f}")
    elif command == "list":
        for row in conn.execute("SELECT name, marks FROM students ORDER BY name"):
            print(*row)
`,
  inputs: [
    'report\nadd Ravi 70\nadd Asha 91\nshow Asha\nupdate Ravi 80\nreport\nlist\nquit',
    'add Sara 55\nupdate Tom 10\ndelete Tom\nshow Tom\ndelete Sara\nlist\nreport\nquit',
  ],
}
