# Runs the learner's code. With trace=True it also records every step for the simulation.
import builtins, io, sys, traceback

FILE = "<your code>"
MAX_STEPS = 300


class TooManySteps(BaseException):
    pass


def short(value):
    try:
        text = repr(value)
    except Exception:
        text = "..."
    return text if len(text) <= 60 else text[:57] + "..."


def describe(value):
    kind = type(value).__name__
    if kind in ("list", "tuple", "set", "deque"):
        return {"kind": kind, "items": [short(v) for v in list(value)[:30]]}
    if kind == "dict":
        return {"kind": kind, "pairs": [[short(k), short(v)] for k, v in list(value.items())[:30]]}
    if type(value).__module__ == "__main__" and hasattr(value, "__dict__") and not callable(value):
        return {"kind": kind + " object", "pairs": [[k, short(v)] for k, v in vars(value).items()]}
    return {"kind": kind, "text": short(value)}


def variables(scope):
    hidden = ("module", "function", "type")
    return [
        dict(describe(v), name=k)
        for k, v in list(scope.items())
        if not k.startswith(("__", ".")) and type(v).__name__ not in hidden
    ]


def use_browser_asyncio():
    # The browser's own asyncio.run cannot wait here, so it gets a small event loop
    # that sleeps between timers. It handles sleep and gather, but not real network calls.
    import asyncio, time
    from asyncio import events

    class Sleeper:
        def select(self, timeout=None):
            if timeout is None:
                raise RuntimeError("Nothing can wake this program up. Is it waiting for something that never happens?")
            time.sleep(timeout)
            return []

    class Loop(asyncio.BaseEventLoop):
        def __init__(self):
            super().__init__()
            self._selector = Sleeper()

        def _process_events(self, event_list):
            pass

        def _write_to_self(self):
            pass

    def run_it(main, *, debug=None, loop_factory=None):
        previous = events._get_running_loop()
        events._set_running_loop(None)
        try:
            with asyncio.Runner(debug=debug, loop_factory=Loop) as runner:
                return runner.run(main)
        finally:
            events._set_running_loop(previous)

    asyncio.run = run_it


def run(code, stdin, echo, trace):
    if sys.platform == "emscripten" and "asyncio" in code:
        use_browser_asyncio()
    lines = stdin.split("\n") if stdin else []
    steps = []
    screen = io.StringIO()
    real_stdout = sys.stdout

    def fake_input(prompt=""):
        if not lines:
            raise EOFError("Your program asked for more input. Add one line in the Input box for each input().")
        value = lines.pop(0)
        if echo:
            print(str(prompt) + value)
        return value

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != FILE:
            return None
        if event in ("line", "return"):
            if len(steps) >= MAX_STEPS:
                raise TooManySteps
            top = frame.f_code.co_name == "<module>"
            # A "return" from the main program means it has finished.
            steps.append({
                "line": None if top and event == "return" else frame.f_lineno,
                "where": None if top else frame.f_code.co_name,
                "returns": short(arg) if event == "return" and not top else None,
                "globals": variables(frame.f_globals),
                "locals": [] if top else variables(frame.f_locals),
                "output": screen.getvalue()[:4000],
            })
        return tracer

    builtins.input = fake_input
    ok = True
    error = ""
    try:
        program = compile(code, FILE, "exec")
        if trace:
            sys.stdout = screen
            sys.settrace(tracer)
        exec(program, {"__name__": "__main__"})
    except TooManySteps:
        error = f"The simulation shows the first {MAX_STEPS} steps only."
    except BaseException:
        kind, value, tb = sys.exc_info()
        error = "".join(traceback.format_exception(kind, value, tb.tb_next))
        ok = False
    finally:
        sys.settrace(None)
        sys.stdout = real_stdout
    if error and not trace:
        sys.stdout.write(error)
    return ok, steps, error


SAMPLE = """
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, city TEXT, marks INTEGER);
INSERT INTO students VALUES (1,'Asha','Pune',82),(2,'Ravi','Mumbai',74),(3,'Neha','Pune',91),(4,'Amit','Nagpur',45),(5,'Sara',NULL,68);
CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT, fee INTEGER);
INSERT INTO courses VALUES (1,'Python',5000),(2,'SQL',3000),(3,'Java',6000);
CREATE TABLE enrollments (student_id INTEGER, course_id INTEGER);
INSERT INTO enrollments VALUES (1,1),(1,2),(2,1),(3,2),(4,1);
"""


def table(cursor, found):
    rows = [["NULL" if v is None else str(v) for v in row] for row in found]
    names = [d[0] for d in cursor.description]
    widths = [max(len(r[i]) for r in rows + [names]) for i in range(len(names))]

    def line(cells):
        return " | ".join(c.ljust(w) for c, w in zip(cells, widths)).rstrip()

    return "\n".join([line(names), "-+-".join("-" * w for w in widths)] + [line(r) for r in rows])


def grid(cursor, rows):
    # The same result as data, so the page can draw a real table.
    return {
        "columns": [d[0] for d in cursor.description],
        "rows": [[v if v is None or isinstance(v, (int, float)) else str(v) for v in row] for row in rows[:200]],
        "total": len(rows),
    }


def run_sql(code, bare, mode="fresh", blocks=None):
    # mode="keep" remembers tables between runs, "reset" forgets them.
    # bare=True leaves out column names, which is used to compare answers.
    import sqlite3

    database = getattr(sys, "learner_database", None) if mode == "keep" else None
    if database is None:
        database = sqlite3.connect(":memory:", isolation_level=None)
        database.executescript(SAMPLE)
    if mode != "fresh":
        sys.learner_database = database
    results = []
    statement = ""
    try:
        parts = code.split(";")
        for i, part in enumerate(parts):
            statement += part + (";" if i < len(parts) - 1 else "")
            if not sqlite3.complete_statement(statement) and i < len(parts) - 1:
                continue
            if statement.strip(" ;\n\t"):
                cursor = database.execute(statement)
                if cursor.description:
                    found = cursor.fetchall()
                    text = table(cursor, found)
                    if blocks is not None:
                        blocks.append(grid(cursor, found))
                    results.append("\n".join(text.split("\n")[2:]) if bare else text)
            statement = ""
        ok = True
    except sqlite3.Error as error:
        results.append("SQL error: " + str(error))
        if blocks is not None:
            blocks.append({"text": results[-1]})
        ok = False
    return ok, "\n\n".join(results) or ("" if bare else "Done. Add a SELECT to see the data.")
