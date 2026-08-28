export function getStoredUser() {
  if (typeof window === "undefined") return null;

  try {
    return JSON.parse(localStorage.getItem("hr-current-user") || "null");
  } catch {
    return null;
  }
}
