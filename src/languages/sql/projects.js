// Step-by-step projects. Format: see DEVELOPING.md.
import { downloaded, guide, newFile, project } from '../computer.js'

const sql = String.raw

const products = sql`CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER);
INSERT INTO products VALUES (1, 'Pen', 10), (2, 'Book', 250), (3, 'Bag', 900);
`
const customers = products + sql`
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
INSERT INTO customers VALUES (1, 'Asha', 'Pune'), (2, 'Ravi', 'Mumbai'), (3, 'Neha', 'Pune');
`
const orders = customers + sql`
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, product_id INTEGER, quantity INTEGER);
INSERT INTO orders VALUES (1, 1, 1, 5), (2, 1, 2, 1), (3, 2, 3, 1), (4, 2, 1, 2);
`

// Runs a .sql file with Python, so no database server has to be installed.
const RUNNER = `import sqlite3

db = sqlite3.connect(":memory:")
statement = ""

for part in open("shop.sql", encoding="utf-8").read().split(";"):
    statement += part + ";"
    if sqlite3.complete_statement(statement):
        if statement.strip(" ;\\n"):
            cursor = db.execute(statement)
            if cursor.description:
                for row in cursor:
                    print(*row, sep=" | ")
                print()
        statement = ""
`

const QUERIES = {
  prices: 'SELECT name, price FROM products ORDER BY price;\n',
  pune: "SELECT name FROM customers WHERE city = 'Pune' ORDER BY name;\n",
  lines: sql`SELECT c.name, p.name, o.quantity
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN products p ON p.id = o.product_id
ORDER BY o.id;
`,
  spent: sql`SELECT c.name, SUM(p.price * o.quantity) AS total
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN products p ON p.id = o.product_id
GROUP BY c.id
ORDER BY total DESC;
`,
  best: sql`SELECT p.name, SUM(o.quantity) AS sold
FROM orders o
JOIN products p ON p.id = o.product_id
GROUP BY p.id
ORDER BY sold DESC
LIMIT 1;
`,
  none: sql`SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
`,
}

const shop = {
  id: 'online-shop',
  title: 'Online shop database',
  level: 'Medium',
  question: "The owner of a small shop wants to store products, customers and orders, and ask questions about them. Create the tables, then write one query for each question.",
  must: [
    "What are the products and their prices, cheapest first?",
    "Which customers are from Pune?",
    "For each order, who bought what, and how many?",
    "How much money did each customer spend, biggest first?",
    "Which product sold the most pieces?",
    "Which customers have not ordered anything?",
  ],
  skills: "CREATE, INSERT, JOIN, GROUP BY and LEFT JOIN",
  sample: "name | price\n-----+------\nPen  | 10\nBook | 250\nBag  | 900\n\nname\n----\nAsha\nNeha\n\nname | name | quantity\n-----+------+---------\nAsha | Pen  | 5\nAsha | Book | 1\nRavi | Bag  | 1\nRavi | Pen  | 2\n\nname | total\n-----+------\nRavi | 920\nAsha | 300\n\nname | sold\n-----+-----\nPen  | 7\n\nname\n----\nNeha",
  file: 'shop.sql',
  starter: '-- Online shop\n',
  demo: orders + '\n' + Object.values(QUERIES).join('\n'), // the finished file
  steps: [
    {
      title: 'The products table',
      task: 'Create products (id, name, price). Add Pen 10, Book 250 and Bag 900. Select name and price, cheapest first.',
      hint: 'INSERT INTO products VALUES (1, \'Pen\', 10), ... then ORDER BY price.',
      expect: 'Pen | 10\nBook | 250\nBag | 900',
      code: products + QUERIES.prices,
    },
    {
      title: 'The customers table',
      task: 'Keep your code. Create customers (id, name, city): 1 Asha Pune, 2 Ravi Mumbai, 3 Neha Pune. Select the names of the Pune customers, in ABC order.',
      hint: 'WHERE city = \'Pune\' ORDER BY name',
      expect: 'Asha\nNeha',
      code: customers + QUERIES.pune,
    },
    {
      title: 'Orders',
      task: 'Create orders (id, customer_id, product_id, quantity) with rows (1,1,1,5), (2,1,2,1), (3,2,3,1), (4,2,1,2). Show the customer name, product name and quantity of every order, by order id.',
      hint: 'JOIN customers and products to orders using the id columns.',
      expect: 'Asha | Pen | 5\nAsha | Book | 1\nRavi | Bag | 1\nRavi | Pen | 2',
      code: orders + QUERIES.lines,
    },
    {
      title: 'Who spent the most?',
      task: 'Show each buying customer and their total money spent, biggest first.',
      hint: 'SUM(p.price * o.quantity) with GROUP BY c.id',
      expect: 'Ravi | 920\nAsha | 300',
      code: orders + QUERIES.spent,
    },
    {
      title: 'Best seller',
      task: 'Show the product with the most pieces sold, and that number.',
      hint: 'GROUP BY the product, order by SUM(quantity) DESC, then LIMIT 1.',
      expect: 'Pen | 7',
      code: orders + QUERIES.best,
    },
    {
      title: 'Customers with no order',
      task: 'Show the names of customers who have not ordered anything.',
      hint: 'LEFT JOIN orders, then keep the rows WHERE o.id IS NULL.',
      expect: 'Neha',
      code: orders + QUERIES.none,
    },
  ],
  computer: guide((system) => [
    project(system, 'shop-database'),
    downloaded(system, 'shop.sql'),
    newFile(system, 'run_sql.py'),
    ['Code for run_sql.py. It runs your SQL file with the database that comes with Python.', RUNNER],
    ['Run it. You see the answer of every SELECT.', 'python run_sql.py'],
  ]),
}

export default [shop]
