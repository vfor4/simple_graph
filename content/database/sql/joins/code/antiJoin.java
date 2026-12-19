// Customers who never ordered

// 1. NOT EXISTS: clear, NULL-safe, planned as an anti-join. Prefer this.
SELECT c.* FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);

// 2. LEFT JOIN ... IS NULL: same result, same plan in PostgreSQL
SELECT c.* FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;

// 3. NOT IN: TRAP. If the subquery returns any NULL, the result is EMPTY.
SELECT c.* FROM customers c
WHERE c.id NOT IN (SELECT o.customer_id FROM orders o);   // order 12 has customer_id NULL -> 0 rows
// c.id NOT IN (1, 1, NULL)  =  c.id <> 1 AND c.id <> NULL  =  ... AND unknown  ->  never true

// Semi-join (customers WITH orders) without duplicates:
SELECT c.* FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);
// vs JOIN, which returns Ann twice (she has two orders) unless you add DISTINCT
