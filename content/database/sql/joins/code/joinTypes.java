// customers                  orders
// id | name                  id | customer_id | total
//  1 | Ann                   10 |      1      |  50
//  2 | Bob                   11 |      1      |  20
//  3 | Cid                   12 |     NULL    |  99    (guest order)

SELECT c.name, o.id FROM customers c JOIN orders o ON o.customer_id = c.id;
// Ann 10, Ann 11                       INNER: only rows that match on both sides

SELECT c.name, o.id FROM customers c LEFT JOIN orders o ON o.customer_id = c.id;
// Ann 10, Ann 11, Bob NULL, Cid NULL   LEFT: every customer, NULLs where no order

SELECT c.name, o.id FROM customers c RIGHT JOIN orders o ON o.customer_id = c.id;
// Ann 10, Ann 11, NULL 12              RIGHT: every order (rarely used: swap and use LEFT)

SELECT c.name, o.id FROM customers c FULL JOIN orders o ON o.customer_id = c.id;
// Ann 10, Ann 11, Bob NULL, Cid NULL, NULL 12   FULL: everything from both sides

SELECT c.name, o.id FROM customers c CROSS JOIN orders o;
// 3 x 3 = 9 rows                       CROSS: every combination
