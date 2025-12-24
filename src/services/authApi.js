const BASE_URL = import.meta.env.VITE_BASE_URL;

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    credentials: "include", // IMPORTANT for cookie auth
  });

  let data = null;
  const text = await res.text();
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text || null;
  }

  if (!res.ok) {
    const msg =
      (data && (data.detail || data.message)) ||
      `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

export async function login({ email, password }) {
  // adjust endpoint if yours differs
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function startGoogleOAuth() {
  window.location.assign(`${BASE_URL}/auth/google/login`);
}

export async function register({
  email,
  password,
  date_of_birth,
  first_name,
  last_name,
}) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      email,
      password,
      date_of_birth,
      first_name,
      last_name,
    }),
  });
}

export async function me() {
  return request("/court/user/information/me", { method: "GET" });
}

export async function logout() {
  // optional, if you add it backend-side
  return request("/auth/logout", { method: "POST" });
}
