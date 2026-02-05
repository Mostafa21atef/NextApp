const BASE_URL = "https://tinytales.trendline.marketing/api";

export async function registerRequest(form: FormData) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    body: form,
  });

  return res.json();
}

export async function loginRequest(form: FormData) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    body: form,
  });

  return res.json();
}

export async function verifyRequest(token: string, code: string) {
  const form = new FormData();
  form.append("code", code);

  const res = await fetch(`${BASE_URL}/auth/verify-email`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  });

  return res.json();
}

export async function getUserData(token: string) {
  const res = await fetch(`${BASE_URL}/auth/user-data`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}
