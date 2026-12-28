// Questions used only in the certificate test, so they are new to the learner.
import { q } from '../../exam/question.js'

export const coding = [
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
