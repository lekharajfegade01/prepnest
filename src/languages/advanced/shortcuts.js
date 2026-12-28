// Short advanced tricks that are useful in interviews.
const py = String.raw

export default [
  {
    group: 'Data',
    items: [
      { title: 'Sort a dictionary by value', code: py`d = {"a": 3, "b": 1, "c": 2}
print(dict(sorted(d.items(), key=lambda kv: kv[1])))` },
      { title: 'Join two dictionaries', code: py`a = {"x": 1}
b = {"y": 2}
print({**a, **b})` },
      { title: 'Flatten a list of lists', code: py`from itertools import chain
print(list(chain.from_iterable([[1, 2], [3], [4, 5]])))` },
      { title: 'Turn a table sideways', code: py`rows = [[1, 2, 3], [4, 5, 6]]
print([list(column) for column in zip(*rows)])` },
    ],
  },
  {
    group: 'Functions',
    items: [
      { title: 'Cache results', code: py`from functools import lru_cache

@lru_cache(maxsize=None)
def ways(n):
    return 1 if n < 2 else ways(n - 1) + ways(n - 2)

print(ways(40))` },
      { title: 'Unpack the rest', code: py`first, *middle, last = [1, 2, 3, 4, 5]
print(first, middle, last)` },
      { title: 'any and all', code: py`marks = [80, 45, 91]
print(any(m < 50 for m in marks), all(m > 30 for m in marks))` },
    ],
  },
]
