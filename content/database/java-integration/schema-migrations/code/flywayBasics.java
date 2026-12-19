// pom.xml: org.flywaydb:flyway-core + flyway-database-postgresql
// Spring Boot runs pending migrations at startup, before the app serves traffic.

// src/main/resources/db/migration/
//   V1__create_customers.sql
//   V2__create_orders.sql
//   V3__add_orders_status.sql
//   R__report_views.sql           repeatable: re-run whenever its checksum changes

// V3__add_orders_status.sql
ALTER TABLE orders ADD COLUMN status text NOT NULL DEFAULT 'NEW';

// Flyway records each applied migration in flyway_schema_history:
//  installed_rank | version | description        | checksum   | success
//  3              | 3       | add orders status  | 1849302211 | t

// Rules:
// - never edit an applied migration: the checksum changes and validation fails at startup
//   ("Migration checksum mismatch for migration version 3")
// - fix mistakes with a NEW migration (V4__fix_...)
// - spring.jpa.hibernate.ddl-auto=validate (or none): Hibernate must not change the schema
