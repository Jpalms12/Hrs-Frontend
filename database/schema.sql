CREATE DATABASE HRDashboard;
GO
USE HRDashboard;
GO

CREATE TABLE users (
  id INT IDENTITY PRIMARY KEY,
  name NVARCHAR(150) NOT NULL,
  email NVARCHAR(255) NOT NULL UNIQUE,
  password_hash NVARCHAR(255) NOT NULL,
  role NVARCHAR(30) NOT NULL DEFAULT 'user',
  is_active BIT NOT NULL DEFAULT 1,
  created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE employees (
  id INT IDENTITY PRIMARY KEY,
  employee_code NVARCHAR(30) NOT NULL UNIQUE,
  first_name NVARCHAR(100) NOT NULL,
  last_name NVARCHAR(100) NOT NULL,
  gender NVARCHAR(30), birthday DATE, address NVARCHAR(500), phone NVARCHAR(30),
  email NVARCHAR(255), department NVARCHAR(100), position NVARCHAR(100),
  date_hired DATE, salary DECIMAL(12,2) NOT NULL DEFAULT 0,
  status NVARCHAR(30) NOT NULL DEFAULT 'Active', photo NVARCHAR(MAX),
  created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE attendance (
  id INT IDENTITY PRIMARY KEY, employee_id INT NOT NULL REFERENCES employees(id),
  attendance_date DATE NOT NULL, status NVARCHAR(30) NOT NULL,
  CONSTRAINT UQ_attendance UNIQUE(employee_id, attendance_date)
);
CREATE TABLE leave_requests (
  id INT IDENTITY PRIMARY KEY, employee_id INT NOT NULL REFERENCES employees(id),
  start_date DATE NOT NULL, end_date DATE NOT NULL, leave_type NVARCHAR(50) NOT NULL,
  reason NVARCHAR(500), status NVARCHAR(30) NOT NULL DEFAULT 'Pending'
);
CREATE TABLE payroll (
  id INT IDENTITY PRIMARY KEY, employee_id INT NOT NULL REFERENCES employees(id),
  pay_period NVARCHAR(30) NOT NULL, net_pay DECIMAL(12,2) NOT NULL, status NVARCHAR(30) NOT NULL
);
CREATE TABLE job_postings (
  id INT IDENTITY PRIMARY KEY, title NVARCHAR(150) NOT NULL, department NVARCHAR(100),
  applicants INT NOT NULL DEFAULT 0, status NVARCHAR(30) NOT NULL DEFAULT 'Open'
);
GO

-- Generate a bcrypt hash with: node -e "console.log(require('bcryptjs').hashSync('replace-me', 12))"
INSERT INTO users (name, email, password_hash, role) VALUES
('Administrator', 'replace-with-your-email@example.com', 'PASTE_BCRYPT_HASH_HERE', 'admin');
GO