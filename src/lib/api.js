export const API_BASE_URL = "https://localhost:7148/api";
const API_URL = import.meta.env.VITE_API_URL || API_BASE_URL;

async function request(path, options = {}) {
  let storedAuth = null;
  try {
    storedAuth = JSON.parse(localStorage.getItem("hr-auth") || "null");
  } catch {
    storedAuth = null;
  }
  const token = storedAuth?.token || localStorage.getItem("hr-token");
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });
  const body = response.status === 204 ? {} : await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || "Request failed");
  return body;
}

export const api = {
  login: async (email, password) => {
    const result = await request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    if (result.token) localStorage.setItem("hr-token", result.token);
    if (result.accessToken) localStorage.setItem("hr-token", result.accessToken);
    if (result.user && (result.user.token || result.user.accessToken)) localStorage.setItem("hr-token", result.user.token || result.user.accessToken);
    return result;
  },
  employees: () => request("/employees"),
  saveEmployee: (employee) => request(employee.id ? `/employees/${employee.id}` : "/employees", { method: employee.id ? "PUT" : "POST", body: JSON.stringify(employee) }),
  deleteEmployee: (id) => request(`/employees/${id}`, { method: "DELETE" }),
  attendance: () => request("/attendance"),
  updateAttendance: (id, status) => request(`/attendance/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
  leave: () => request("/leave"),
  updateLeave: (id, status) => request(`/leave/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
  payroll: () => request("/payroll"),
  recruitment: () => request("/recruitment"),
};