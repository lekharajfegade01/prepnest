// Step-by-step projects. Format: see DEVELOPING.md.
import { runFile } from '../computer.js'

const py = String.raw

// ---------- Expense tracker ----------
const list = py`expenses = [
    {"item": "Tea", "amount": 20},
    {"item": "Lunch", "amount": 120},
    {"item": "Bus", "amount": 30},
]

for e in expenses:
    print(e["item"], "-", e["amount"])
`
const total = list + py`
total = 0
for e in expenses:
    total += e["amount"]
print("Total:", total)
`
const biggest = total + py`
big = expenses[0]
for e in expenses:
    if e["amount"] > big["amount"]:
        big = e
print("Biggest:", big["item"])
`
const categories = biggest + py`
expenses[0]["category"] = "food"
expenses[1]["category"] = "food"
expenses[2]["category"] = "travel"

totals = {}
for e in expenses:
    totals[e["category"]] = totals.get(e["category"], 0) + e["amount"]

for name, amount in totals.items():
    print(name + ":", amount)
`
const adding = categories + py`
item = input("Item: ")
amount = int(input("Amount: "))
category = input("Category: ")
expenses.append({"item": item, "amount": amount, "category": category})

total = 0
for e in expenses:
    total += e["amount"]
print("New total:", total)
`
const menu = py`expenses = []

while True:
    choice = input("add, total, list or quit: ")
    if choice == "add":
        item = input("Item: ")
        amount = int(input("Amount: "))
        category = input("Category: ")
        expenses.append({"item": item, "amount": amount, "category": category})
    elif choice == "total":
        total = 0
        for e in expenses:
            total += e["amount"]
        print("Total:", total)
    elif choice == "list":
        for e in expenses:
            print(e["item"], "-", e["amount"])
    elif choice == "quit":
        print("Bye")
        break
    else:
        print("Please type add, total, list or quit")
`

const expenses = {
  id: 'expense-tracker', // saved work uses this, so never change it
  title: 'Expense tracker',
  level: 'Easy',
  after: 'Stage 3: Collections',
  question: "You spend money every day and want to know where it goes. Write a program that saves your expenses and answers questions about them.",
  must: [
    "Keep asking: add, total, list or quit.",
    "\"add\": ask for the item, the amount and the category, and save them.",
    "\"total\": print all the money spent, like Total: 50.",
    "\"list\": print each expense, like Tea - 20.",
    "\"quit\": print Bye and stop.",
  ],
  skills: "lists, dictionaries, loops and input()",
  sample: "add, total, list or quit: add\nItem: Tea\nAmount: 20\nCategory: food\nadd, total, list or quit: add\nItem: Bus\nAmount: 30\nCategory: travel\nadd, total, list or quit: list\nTea - 20\nBus - 30\nadd, total, list or quit: total\nTotal: 50\nadd, total, list or quit: quit\nBye",
  file: 'expense_tracker.py',
  starter: '# Expense tracker\n',
  steps: [
    {
      title: 'Store your expenses',
      task: 'Make a list called expenses with three dictionaries: Tea 20, Lunch 120, Bus 30. Each has the keys "item" and "amount". Print one line for each.',
      hint: 'for e in expenses: print(e["item"], "-", e["amount"])',
      expect: 'Tea - 20\nLunch - 120\nBus - 30',
      code: list,
    },
    {
      title: 'Add them up',
      task: 'Keep your code. Below it, add all the amounts with a loop and print the total.',
      hint: 'Start with total = 0, then add e["amount"] inside a for loop.',
      expect: 'Total: 170',
      code: total,
    },
    {
      title: 'Find the biggest',
      task: 'Find the expense with the biggest amount and print its name.',
      hint: 'Remember the biggest one so far, and replace it when you see a bigger one.',
      expect: 'Biggest: Lunch',
      code: biggest,
    },
    {
      title: 'Totals by category',
      task: 'Give each expense a "category": Tea and Lunch are food, Bus is travel. Print the total of each category.',
      hint: 'Use a dictionary: totals[category] = totals.get(category, 0) + amount',
      expect: 'food: 140\ntravel: 30',
      code: categories,
    },
    {
      title: 'Add a new expense',
      task: 'Ask for an item, an amount and a category with input(), add it to the list and print the new total.',
      hint: 'amount = int(input("Amount: ")) turns the text into a number.',
      stdin: 'Book\n50\nstudy',
      expect: 'New total: 220',
      code: adding,
    },
    {
      title: 'Make it a menu',
      task: 'Now write the real program: replace your old code. Start with an empty list. Keep asking: add, total, list or quit. "add" asks for item, amount and category. "total" prints like Total: 50. "list" prints like Tea - 20. "quit" prints Bye and stops.',
      hint: 'while True: read the choice, use if / elif, and break on quit.',
      stdin: 'add\nTea\n20\nfood\nadd\nBus\n30\ntravel\nlist\ntotal\nquit',
      expect: 'Tea - 20\nBus - 30\nTotal: 50\nBye',
      code: menu,
    },
  ],
  computer: runFile('expense-tracker', 'expense_tracker.py', 'Run it. Type your answers when it asks.'),
}

// ---------- Library manager ----------
const book = py`class Book:
    def __init__(self, title, author, available=True):
        self.title = title
        self.author = author
        self.available = available

    def __str__(self):
        status = "available" if self.available else "borrowed"
        return f"{self.title} by {self.author} ({status})"
`
const bookDemo = book + py`
print(Book("Dune", "Herbert"))
print(Book("Emma", "Austen"))
`
const shelf = py`

class Library:
    def __init__(self):
        self.books = []

    def add(self, book):
        self.books.append(book)

    def show(self):
        for book in self.books:
            print(book)
`
const shelfDemo = bookDemo + shelf + py`
library = Library()
library.add(Book("Dune", "Herbert"))
library.add(Book("Emma", "Austen"))
print("Books:", len(library.books))
`
const find = py`
    def find(self, title):
        for book in self.books:
            if book.title == title:
                return book
        return None

    def borrow(self, title):
        self.find(title).available = False

    def give_back(self, title):
        self.find(title).available = True
`
const borrowing = bookDemo + shelf + find + py`
library = Library()
library.add(Book("Dune", "Herbert"))
library.add(Book("Emma", "Austen"))
print("Books:", len(library.books))

library.borrow("Dune")
library.show()
library.give_back("Dune")
library.show()
`
const errors = py`class NotFound(Exception):
    pass


class NotAvailable(Exception):
    pass


`
const safe = py`
    def find(self, title):
        for book in self.books:
            if book.title == title:
                return book
        raise NotFound(f"No book called {title}")

    def borrow(self, title):
        book = self.find(title)
        if not book.available:
            raise NotAvailable(f"{title} is already borrowed")
        book.available = False

    def give_back(self, title):
        self.find(title).available = True
`
const tries = py`
library = Library()
library.add(Book("Dune", "Herbert"))

for title in ["Dune", "Dune", "Solaris"]:
    try:
        library.borrow(title)
        print("Borrowed", title)
    except (NotFound, NotAvailable) as error:
        print(error)
`
const guarded = errors + book + shelf + safe + tries
const files = py`
    def save(self, path):
        data = [[b.title, b.author, b.available] for b in self.books]
        with open(path, "w") as f:
            json.dump(data, f)

    def load(self, path):
        with open(path) as f:
            self.books = [Book(*row) for row in json.load(f)]
`
const saving = 'import json\n\n\n' + errors + book + shelf + safe + files + tries + py`
library.save("library.json")
print("Books saved:", len(library.books))

other = Library()
other.load("library.json")
print("Loaded:")
other.show()
`
const desk = 'import json\n\n\n' + errors + book + shelf + safe + files + py`
library = Library()

while True:
    choice = input("add, borrow, return, list or quit: ")
    try:
        if choice == "add":
            title = input("Title: ")
            library.add(Book(title, input("Author: ")))
            print("Added", title)
        elif choice == "borrow":
            title = input("Title: ")
            library.borrow(title)
            print("Borrowed", title)
        elif choice == "return":
            title = input("Title: ")
            library.give_back(title)
            print("Returned", title)
        elif choice == "list":
            library.show()
        elif choice == "quit":
            library.save("library.json")
            print("Books saved:", len(library.books))
            break
    except (NotFound, NotAvailable) as error:
        print(error)
`

const library = {
  id: 'library-manager',
  title: 'Library manager',
  level: 'Hard',
  question: "A small library wants to keep track of its books. Write a program that can add, lend and take back books, and save them to a file.",
  must: [
    "Keep asking: add, borrow, return, list or quit.",
    "\"add\": ask for the title and the author.",
    "\"borrow\" and \"return\": ask for the title.",
    "Show a message when a book cannot be borrowed, like Dune is already borrowed.",
    "\"list\": show each book with (available) or (borrowed).",
    "\"quit\": save the books and print how many, like Books saved: 1.",
  ],
  skills: "classes, errors, files and JSON",
  sample: "add, borrow, return, list or quit: add\nTitle: Dune\nAuthor: Herbert\nAdded Dune\nadd, borrow, return, list or quit: borrow\nTitle: Dune\nBorrowed Dune\nadd, borrow, return, list or quit: borrow\nTitle: Dune\nDune is already borrowed\nadd, borrow, return, list or quit: list\nDune by Herbert (borrowed)\nadd, borrow, return, list or quit: return\nTitle: Dune\nReturned Dune\nadd, borrow, return, list or quit: list\nDune by Herbert (available)\nadd, borrow, return, list or quit: quit\nBooks saved: 1",
  file: 'library.py',
  starter: '# Library manager\n',
  steps: [
    {
      title: 'A Book class',
      task: 'Make a class Book with title, author and available (True at the start). print(book) must show: Dune by Herbert (available), or (borrowed). Print Dune by Herbert and Emma by Austen.',
      hint: 'Write __init__ and __str__.',
      expect: 'Dune by Herbert (available)\nEmma by Austen (available)',
      code: bookDemo,
    },
    {
      title: 'A Library class',
      task: 'Make a class Library with a list of books and the methods add(book) and show(). Add the two books and print how many there are.',
      hint: 'show() loops over self.books and prints each one.',
      expect: 'Books: 2',
      code: shelfDemo,
    },
    {
      title: 'Borrow and return',
      task: 'Add find(title), borrow(title) and give_back(title). Borrow Dune, show all books, return Dune, show all again.',
      hint: 'find() loops over the books and returns the one with that title.',
      expect: 'Dune by Herbert (borrowed)\nEmma by Austen (available)\nDune by Herbert (available)\nEmma by Austen (available)',
      code: borrowing,
    },
    {
      title: 'Handle mistakes',
      task: 'Make two errors, NotFound and NotAvailable. With a library that has only Dune, try to borrow Dune, Dune again, then Solaris. Print "Borrowed Dune" on success, otherwise print the error message.',
      hint: 'raise NotFound(f"No book called {title}") and raise NotAvailable(f"{title} is already borrowed"). Catch them with try / except.',
      expect: 'Borrowed Dune\nDune is already borrowed\nNo book called Solaris',
      code: guarded,
    },
    {
      title: 'Save and load',
      task: 'Add save(path) and load(path) using json. Save your library to library.json, print "Books saved: 1", load it into a new Library, print "Loaded:" and show it.',
      hint: 'Save a list like [[title, author, available]]. Load with Book(*row).',
      expect: 'Books saved: 1\nLoaded:\nDune by Herbert (borrowed)',
      code: saving,
    },
    {
      title: 'Make it a menu',
      task: 'Replace your test lines. Start with an empty library and keep asking: add, borrow, return, list or quit. Print "Added Dune", "Borrowed Dune" or "Returned Dune", or the error message. On quit, save and print like Books saved: 1.',
      hint: 'Put the whole if / elif inside try, so one except handles every mistake.',
      stdin: 'add\nDune\nHerbert\nborrow\nDune\nborrow\nDune\nlist\nreturn\nDune\nlist\nquit',
      expect: 'Added Dune\nBorrowed Dune\nDune is already borrowed\nDune by Herbert (borrowed)\nReturned Dune\nDune by Herbert (available)\nBooks saved: 1',
      code: desk,
    },
  ],
  computer: runFile('library-manager', 'library.py', 'Run it. Type your answers when it asks. After quit, open library.json to see the saved books.'),
}

export default [expenses, library]
