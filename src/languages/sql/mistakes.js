// A common mistake for each topic.
export default {
  "sql-select": "Using SELECT * when you need only a few columns.",
  "sql-where": "Writing = NULL instead of IS NULL.",
  "sql-order": "Expecting an order without ORDER BY.",
  "sql-group": "Using an aggregate such as COUNT inside WHERE. Use HAVING.",
  "sql-join": "Forgetting ON, which pairs every row with every row.",
  "sql-subquery": "Using = with a subquery that returns many rows. Use IN.",
  "sql-change": "UPDATE or DELETE without WHERE.",
  "sql-design": "Storing several values in one cell, such as 'Python, SQL'."
}
