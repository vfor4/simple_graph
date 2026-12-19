// Total order amount AND number of payments per customer

// BAD: joining two one-to-many tables multiplies the rows
SELECT c.id, SUM(o.total) AS order_total, COUNT(p.id) AS payments
FROM customers c
JOIN orders o   ON o.customer_id = c.id     // Ann: 2 orders
JOIN payments p ON p.customer_id = c.id     // Ann: 3 payments -> 2 x 3 = 6 rows
GROUP BY c.id;                              // order_total counted 3 times, payments 2 times

// GOOD: aggregate each child table first, then join one row per customer
SELECT c.id, o.order_total, p.payments
FROM customers c
LEFT JOIN (SELECT customer_id, SUM(total) AS order_total FROM orders GROUP BY customer_id) o
       ON o.customer_id = c.id
LEFT JOIN (SELECT customer_id, COUNT(*) AS payments FROM payments GROUP BY customer_id) p
       ON p.customer_id = c.id;
