# PostgreSQL Fundamentals

Relational database basics using employee and department tables.

## Examples

| File | Description |
| --- | --- |
| [`01-create-tables.sql`](./examples/01-create-tables.sql) | Create tables with primary keys, foreign keys, and unique email addresses. |
| [`02-sql-queries.sql`](./examples/02-sql-queries.sql) | Insert, read, update, and delete sample records. |

## Run

1. Open pgAdmin, connect to the local PostgreSQL server, and create a database called `employee_db`.
2. Select `employee_db` and open **Query Tool**.
3. Run `01-create-tables.sql`, then run `02-sql-queries.sql`.

Both files can be rerun; the initial table and sample inserts avoid duplicate records.

## How it works

The `departments` table has a primary key. `training_employees.department_id` is a foreign key pointing to it. Each employee has a unique email. SQL statements add records and query them with a `JOIN`.

See [Questions and Answers](./QUESTIONS.md).
