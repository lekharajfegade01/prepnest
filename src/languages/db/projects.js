// Step-by-step projects. Format: see DEVELOPING.md.
import { runFile } from '../computer.js'

const py = String.raw

const start = py`import sqlite3

db = sqlite3.connect(":memory:")  # on your computer, use "bank.db" to keep the data

db.execute("CREATE TABLE IF NOT EXISTS accounts (name TEXT PRIMARY KEY, balance INTEGER NOT NULL)")
with db:
    db.execute("INSERT OR IGNORE INTO accounts VALUES (?, ?)", ("Asha", 1000))
    db.execute("INSERT OR IGNORE INTO accounts VALUES (?, ?)", ("Ravi", 500))
`
const balance = py`

def balance(name):
    return db.execute("SELECT balance FROM accounts WHERE name = ?", (name,)).fetchone()[0]
`
const showAll = py`
for name, money in db.execute("SELECT name, balance FROM accounts ORDER BY name"):
    print(f"{name}: {money}")
`
const deposit = py`

def deposit(name, amount):
    with db:
        db.execute("UPDATE accounts SET balance = balance + ? WHERE name = ?", (amount, name))
`
const withdraw = py`

def withdraw(name, amount):
    if amount > balance(name):
        print("Not enough money")
        return
    with db:
        db.execute("UPDATE accounts SET balance = balance - ? WHERE name = ?", (amount, name))
`
const depositDemo = py`
deposit("Asha", 200)
print(f"Asha: {balance('Asha')}")
`
const withdrawDemo = py`
withdraw("Ravi", 900)
withdraw("Ravi", 100)
print(f"Ravi: {balance('Ravi')}")
`
const transfer = py`

def transfer(sender, receiver, amount):
    try:
        with db:  # all of it happens, or nothing
            db.execute("UPDATE accounts SET balance = balance - ? WHERE name = ?", (amount, sender))
            added = db.execute("UPDATE accounts SET balance = balance + ? WHERE name = ?", (amount, receiver))
            if added.rowcount == 0 or balance(sender) < 0:
                raise ValueError
        print("Transfer done")
    except ValueError:
        print("Transfer failed")
`
const transferDemo = py`
transfer("Asha", "Ravi", 300)
print(f"Asha: {balance('Asha')}")
print(f"Ravi: {balance('Ravi')}")
transfer("Asha", "Neha", 100)
print(f"Asha: {balance('Asha')}")
`
const history = py`
db.execute("CREATE TABLE IF NOT EXISTS history (name TEXT, kind TEXT, amount INTEGER)")


def record(name, kind, amount):
    db.execute("INSERT INTO history VALUES (?, ?, ?)", (name, kind, amount))


def show_history():
    for name, kind, amount in db.execute("SELECT name, kind, amount FROM history"):
        print(name, kind, amount)
`
// The same three actions, now writing to the history too.
const actions = py`

def deposit(name, amount):
    with db:
        db.execute("UPDATE accounts SET balance = balance + ? WHERE name = ?", (amount, name))
        record(name, "deposit", amount)


def withdraw(name, amount):
    if amount > balance(name):
        print("Not enough money")
        return
    with db:
        db.execute("UPDATE accounts SET balance = balance - ? WHERE name = ?", (amount, name))
        record(name, "withdraw", amount)


def transfer(sender, receiver, amount):
    try:
        with db:  # all of it happens, or nothing
            db.execute("UPDATE accounts SET balance = balance - ? WHERE name = ?", (amount, sender))
            added = db.execute("UPDATE accounts SET balance = balance + ? WHERE name = ?", (amount, receiver))
            if added.rowcount == 0 or balance(sender) < 0:
                raise ValueError
            record(sender, "sent", amount)
            record(receiver, "received", amount)
        print("Transfer done")
    except ValueError:
        print("Transfer failed")
`
const withHistory = start + balance + history + showAll + actions + depositDemo + withdrawDemo + transferDemo + py`
print("History:")
show_history()
`
const menu = start + balance + history + actions + py`
while True:
    choice = input("deposit, withdraw, transfer, balance, history or quit: ")
    if choice == "quit":
        print("Bye")
        break
    if choice == "history":
        show_history()
        continue
    name = input("Name: ")
    if db.execute("SELECT 1 FROM accounts WHERE name = ?", (name,)).fetchone() is None:
        print("No account called", name)
        continue
    if choice == "balance":
        print(f"{name}: {balance(name)}")
    elif choice == "deposit":
        deposit(name, int(input("Amount: ")))
    elif choice == "withdraw":
        withdraw(name, int(input("Amount: ")))
    elif choice == "transfer":
        receiver = input("Send to: ")
        transfer(name, receiver, int(input("Amount: ")))
`

const bank = {
  id: 'bank-account',
  title: 'Bank account system',
  level: 'Medium',
  question: "A small bank keeps its money records in a database. Write a program to deposit, withdraw, send money and check a balance. Asha starts with 1000 and Ravi with 500.",
  must: [
    "Keep asking: deposit, withdraw, transfer, balance, history or quit.",
    "Ask for the name, and the amount when it is needed.",
    "Never let a balance go below zero. Print \"Not enough money\" instead.",
    "A transfer must move the money fully or not at all. Print \"Transfer done\" or \"Transfer failed\".",
    "For a name that does not exist, print \"No account called\" and the name.",
    "\"history\" shows what happened. \"quit\" prints Bye.",
  ],
  skills: "Python with SQL, safe queries and transactions",
  sample: "deposit, withdraw, transfer, balance, history or quit: deposit\nName: Asha\nAmount: 50\ndeposit, withdraw, transfer, balance, history or quit: balance\nName: Asha\nAsha: 1050\ndeposit, withdraw, transfer, balance, history or quit: withdraw\nName: Ravi\nAmount: 5000\nNot enough money\ndeposit, withdraw, transfer, balance, history or quit: transfer\nName: Asha\nSend to: Ravi\nAmount: 100\nTransfer done\ndeposit, withdraw, transfer, balance, history or quit: balance\nName: Ravi\nRavi: 600\ndeposit, withdraw, transfer, balance, history or quit: quit\nBye",
  file: 'bank.py',
  starter: 'import sqlite3\n\ndb = sqlite3.connect(":memory:")\n',
  steps: [
    {
      title: 'The accounts table',
      task: 'Create accounts (name TEXT PRIMARY KEY, balance). Add Asha with 1000 and Ravi with 500 using ? placeholders. Print each one like Asha: 1000, in name order.',
      hint: 'db.execute("INSERT OR IGNORE INTO accounts VALUES (?, ?)", ("Asha", 1000))',
      expect: 'Asha: 1000\nRavi: 500',
      code: start + showAll,
    },
    {
      title: 'Deposit',
      task: 'Write balance(name) and deposit(name, amount). Deposit 200 for Asha and print Asha like before.',
      hint: 'UPDATE accounts SET balance = balance + ? WHERE name = ?',
      expect: 'Asha: 1200',
      code: start + balance + showAll + deposit + depositDemo,
    },
    {
      title: 'Withdraw safely',
      task: 'Write withdraw(name, amount). If there is not enough, print "Not enough money" and change nothing. Try to take 900 from Ravi, then 100, and print Ravi.',
      hint: 'Check balance(name) before the UPDATE.',
      expect: 'Not enough money\nRavi: 400',
      code: start + balance + showAll + deposit + depositDemo + withdraw + withdrawDemo,
    },
    {
      title: 'Transfer, all or nothing',
      task: 'Write transfer(sender, receiver, amount) inside "with db:". Print "Transfer done", or "Transfer failed" if the receiver does not exist or the sender has too little. Right after the deposit and withdraw, send 300 from Asha to Ravi and print both. Then send 100 to Neha and print Asha.',
      hint: 'Raise ValueError inside the with block: everything in it is rolled back.',
      expect: 'Transfer done\nAsha: 900\nRavi: 700\nTransfer failed\nAsha: 900',
      code: start + balance + showAll + deposit + depositDemo + withdraw + withdrawDemo + transfer + transferDemo,
    },
    {
      title: 'Keep a history',
      task: 'Add a history table (name, kind, amount). Change deposit, withdraw and transfer so that each one that works also adds rows (kinds: deposit, withdraw, sent, received). At the end of your program, print "History:" and then each row.',
      hint: 'Call record() inside the same "with db:" block as the UPDATE.',
      expect: 'History:\nAsha deposit 200\nRavi withdraw 100\nAsha sent 300\nRavi received 300',
      code: withHistory,
    },
    {
      title: 'Make it a menu',
      task: 'Replace your test lines with a menu: deposit, withdraw, transfer, balance, history or quit. Ask for the name, and the amount when needed. For an unknown name, print "No account called" and the name. "balance" prints like Asha: 1050. "quit" prints Bye.',
      hint: 'while True, with if / elif for each choice.',
      stdin: 'deposit\nAsha\n50\nbalance\nAsha\nwithdraw\nRavi\n5000\ntransfer\nAsha\nRavi\n100\nbalance\nRavi\nquit',
      expect: 'Asha: 1050\nNot enough money\nTransfer done\nRavi: 600\nBye',
      code: menu,
    },
  ],
  computer: runFile('bank-system', 'bank.py', 'Run it. To keep the money between runs, first change ":memory:" to "bank.db" in the file.'),
}

export default [bank]
