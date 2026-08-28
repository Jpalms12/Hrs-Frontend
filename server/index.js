import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import { getPool, sql } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

const asyncRoute = (handler) => (request, response) => handler(request, response).catch((error) => {
  console.error(error);
  response.status(500).json({ message: "Database request failed" });
});

app.post("/api/auth/login", asyncRoute(async (request, response) => {
  const { email, password } = request.body;
  const pool = await getPool();
  const result = await pool.request().input("email", sql.NVarChar(255), email).query("SELECT TOP 1 id, name, email, password_hash, role FROM users WHERE email = @email AND is_active = 1");
  const user = result.recordset[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash))) return response.status(401).json({ message: "Invalid email or password" });
  response.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}));

app.get("/api/employees", asyncRoute(async (_request, response) => {
  const result = await (await getPool()).request().query("SELECT id, employee_code AS employeeId, first_name AS firstName, last_name AS lastName, gender, birthday, address, phone, email, department, position, date_hired AS dateHired, salary, status, photo FROM employees ORDER BY first_name, last_name");
  response.json(result.recordset);
}));

app.post("/api/employees", asyncRoute(async (request, response) => {
  const employee = request.body;
  const result = await (await getPool()).request()
    .input("code", sql.NVarChar(30), employee.employeeId).input("firstName", sql.NVarChar(100), employee.firstName).input("lastName", sql.NVarChar(100), employee.lastName).input("gender", sql.NVarChar(30), employee.gender).input("birthday", sql.Date, employee.birthday || null).input("address", sql.NVarChar(500), employee.address).input("phone", sql.NVarChar(30), employee.phone).input("email", sql.NVarChar(255), employee.email).input("department", sql.NVarChar(100), employee.department).input("position", sql.NVarChar(100), employee.position).input("dateHired", sql.Date, employee.dateHired || null).input("salary", sql.Decimal(12, 2), employee.salary || 0).input("status", sql.NVarChar(30), employee.status || "Active").input("photo", sql.NVarChar(sql.MAX), employee.photo || null)
    .query("INSERT INTO employees (employee_code, first_name, last_name, gender, birthday, address, phone, email, department, position, date_hired, salary, status, photo) OUTPUT INSERTED.* VALUES (@code, @firstName, @lastName, @gender, @birthday, @address, @phone, @email, @department, @position, @dateHired, @salary, @status, @photo)");
  const inserted = result.recordset[0];
  response.status(201).json({
    id: inserted.id,
    employeeId: inserted.employee_code,
    firstName: inserted.first_name,
    lastName: inserted.last_name,
    gender: inserted.gender,
    birthday: inserted.birthday,
    address: inserted.address,
    phone: inserted.phone,
    email: inserted.email,
    department: inserted.department,
    position: inserted.position,
    dateHired: inserted.date_hired,
    salary: inserted.salary,
    status: inserted.status,
    photo: inserted.photo,
  });
}));

app.put("/api/employees/:id", asyncRoute(async (request, response) => {
  const employee = request.body;
  const pool = await getPool();
  await pool.request().input("id", sql.Int, request.params.id).input("code", sql.NVarChar(30), employee.employeeId).input("firstName", sql.NVarChar(100), employee.firstName).input("lastName", sql.NVarChar(100), employee.lastName).input("gender", sql.NVarChar(30), employee.gender).input("birthday", sql.Date, employee.birthday || null).input("address", sql.NVarChar(500), employee.address).input("phone", sql.NVarChar(30), employee.phone).input("email", sql.NVarChar(255), employee.email).input("department", sql.NVarChar(100), employee.department).input("position", sql.NVarChar(100), employee.position).input("dateHired", sql.Date, employee.dateHired || null).input("salary", sql.Decimal(12, 2), employee.salary || 0).input("status", sql.NVarChar(30), employee.status || "Active").input("photo", sql.NVarChar(sql.MAX), employee.photo || null).query("UPDATE employees SET employee_code=@code, first_name=@firstName, last_name=@lastName, gender=@gender, birthday=@birthday, address=@address, phone=@phone, email=@email, department=@department, position=@position, date_hired=@dateHired, salary=@salary, status=@status, photo=@photo WHERE id=@id");
  response.json({ ...employee, id: Number(request.params.id) });
}));
app.delete("/api/employees/:id", asyncRoute(async (request, response) => { await (await getPool()).request().input("id", sql.Int, request.params.id).query("DELETE FROM employees WHERE id=@id"); response.json({ ok: true }); }));

app.get("/api/attendance", asyncRoute(async (_request, response) => { response.json((await (await getPool()).request().query("SELECT a.id, e.employee_code AS employeeId, CONCAT(e.first_name, ' ', e.last_name) AS employeeName, a.attendance_date AS date, a.status FROM attendance a JOIN employees e ON e.id = a.employee_id ORDER BY a.attendance_date DESC")).recordset); }));
app.patch("/api/attendance/:id", asyncRoute(async (request, response) => { await (await getPool()).request().input("id", sql.Int, request.params.id).input("status", sql.NVarChar(30), request.body.status).query("UPDATE attendance SET status = @status WHERE id = @id"); response.json({ ok: true }); }));
app.get("/api/leave", asyncRoute(async (_request, response) => { response.json((await (await getPool()).request().query("SELECT l.id, CONCAT(e.first_name, ' ', e.last_name) AS employeeName, l.start_date AS startDate, l.end_date AS endDate, l.leave_type AS type, l.reason, l.status FROM leave_requests l JOIN employees e ON e.id = l.employee_id ORDER BY l.start_date DESC")).recordset); }));
app.patch("/api/leave/:id", asyncRoute(async (request, response) => { await (await getPool()).request().input("id", sql.Int, request.params.id).input("status", sql.NVarChar(30), request.body.status).query("UPDATE leave_requests SET status = @status WHERE id = @id"); response.json({ ok: true }); }));
app.get("/api/payroll", asyncRoute(async (_request, response) => { response.json((await (await getPool()).request().query("SELECT p.id, CONCAT(e.first_name, ' ', e.last_name) AS employeeName, p.pay_period AS month, p.net_pay AS netPay, p.status FROM payroll p JOIN employees e ON e.id = p.employee_id ORDER BY p.pay_period DESC")).recordset); }));
app.get("/api/recruitment", asyncRoute(async (_request, response) => { response.json((await (await getPool()).request().query("SELECT id, title, department, applicants, status FROM job_postings ORDER BY id DESC")).recordset); }));

app.listen(Number(process.env.API_PORT || 4000), () => console.log("HR API listening on port 4000"));