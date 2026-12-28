// Questions used only in the certificate test, so they are new to the learner.
import { q } from '../../exam/question.js'

export const coding = [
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
