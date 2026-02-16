const gatewayBaseUrl = (import.meta.env.VITE_GATEWAY_URL || "http://localhost:8000").replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${gatewayBaseUrl}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get("content-type") || "";
  const raw = await response.text();
  if (!raw) {
    return null;
  }
  if (contentType.includes("application/json")) {
    return JSON.parse(raw);
  }
  return raw;
}

export function startPasskeyRegistration(email) {
  const search = email ? `?email=${encodeURIComponent(email)}` : "";
  return request(`/api/v1/register/passkeys:start${search}`, { method: "POST" });
}

export function completePasskeyRegistration(payload) {
  return request("/api/v1/register/passkeys:complete", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function startPasskeyAuthentication(email) {
  return request("/api/v1/authenticate/passkeys:start", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export function completePasskeyAuthentication(payload) {
  return request("/api/v1/authenticate/passkeys:complete", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export { gatewayBaseUrl };
