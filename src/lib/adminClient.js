async function readResponse(response) {
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("Máy chủ trả về phản hồi không hợp lệ.");
  }

  if (!response.ok) {
    throw new Error(data.error || "Yêu cầu không thành công.");
  }
  return data;
}

export async function checkAdminSession() {
  const response = await fetch("/api/admin/session", { cache: "no-store" });
  const data = await readResponse(response);
  return data.authenticated === true;
}

export async function loginAdmin(pin) {
  const response = await fetch("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pin }),
  });
  return readResponse(response);
}

export async function logoutAdmin() {
  const response = await fetch("/api/admin/logout", { method: "POST" });
  return readResponse(response);
}
