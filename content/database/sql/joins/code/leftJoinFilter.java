// Goal: every customer with their PAID orders (customers without any must stay)

// BAD: the WHERE runs after the join and removes the NULL rows -> it became an INNER JOIN
SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.status = 'PAID';            // Bob and Cid disappear: NULL = 'PAID' is not true

// GOOD: filter the right side inside the ON clause
SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'PAID';

// WHERE on the LEFT table is fine:
SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE c.country = 'VN';
