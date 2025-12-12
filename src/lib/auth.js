export const SESSION_KEY = 'ticketapp_session';

// Example test credential
export const TEST_CREDENTIALS = { email: 'test@ticketapp.com', password: 'Password123!' };

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  try { return raw ? JSON.parse(raw) : null; } catch { return null; }
}

export function setSession(sessionObj) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

// Simple login mock
export function loginMock(email, password) {
  if (email === TEST_CREDENTIALS.email && password === TEST_CREDENTIALS.password) {
    const session = { token: 'mock-token', user: { name: 'Test User', email } };
    setSession(session);
    return { ok: true, session };
  }
  return { ok: false, message: 'Invalid credentials' };
}
