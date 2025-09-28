export function getCSRFToken(): string | null {
  if (typeof document === "undefined" || !document.cookie) return null;

  const csrfCookie = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith("csrftoken="));

  return csrfCookie ? decodeURIComponent(csrfCookie.split("=")[1]) : null;
}
