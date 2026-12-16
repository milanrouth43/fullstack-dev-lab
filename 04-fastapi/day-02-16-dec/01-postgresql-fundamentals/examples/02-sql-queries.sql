-- Run 01-create-tables.sql before running this file.

-- INSERT: add departments if they do not exist.
INSERT INTO departments (name) VALUES ('Engineering'), ('HR')
ON CONFLICT (name) DO NOTHING;

-- INSERT: connect a sample employee to the Engineering department.
INSERT INTO training_employees (name, email, department_id)
VALUES ('Alex', 'alex.training@example.com',
        (SELECT id FROM departments WHERE name = 'Engineering'))
ON CONFLICT (email) DO NOTHING;

-- SELECT: show employee names alongside their department names.
SELECT e.id, e.name, e.email, d.name AS department
FROM training_employees AS e
JOIN departments AS d ON d.id = e.department_id;

-- UPDATE: change the employee's name.
UPDATE training_employees
SET name = 'Alex Smith'
WHERE email = 'alex.training@example.com';

-- DELETE example: remove only this example record.
DELETE FROM training_employees
WHERE email = 'alex.training@example.com';
