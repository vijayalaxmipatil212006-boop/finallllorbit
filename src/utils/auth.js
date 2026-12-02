const USERS_STORAGE_KEY = 'orbitsplit_users_v1';
const SESSION_STORAGE_KEY = 'orbitsplit_session_v1';

export const DEMO_CREDENTIALS = {
  email: 'demo@orbitsplit.app',
  password: 'demo123',
  name: 'Santosh',
  upiId: 'santosh@okaxis',
};

/**
 * Hash a password string using Web Crypto SHA-256.
 */
export async function hashPassword(password) {
  const data = new TextEncoder().encode(String(password || ''));
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback deterministic encoding if subtle crypto is unavailable in non-secure context
  let h = 0;
  for (let i = 0; i < data.length; i += 1) {
    h = (Math.imul(31, h) + data[i]) | 0;
  }
  return `fb_${Math.abs(h).toString(16)}`;
}

async function ensureDemoUser() {
  const users = readUsers();
  const exists = users.some(
    (u) => u.email.toLowerCase() === DEMO_CREDENTIALS.email.toLowerCase()
  );
  if (exists) return users;

  const passwordHash = await hashPassword(DEMO_CREDENTIALS.password);
  const demoUser = {
    id: 'u_demo',
    name: DEMO_CREDENTIALS.name,
    email: DEMO_CREDENTIALS.email,
    upiId: DEMO_CREDENTIALS.upiId,
    passwordHash,
    createdAt: '2026-11-24T09:00:00.000Z',
  };
  const next = [demoUser, ...users];
  writeUsers(next);
  return next;
}

function readUsers() {
  try {
    const raw = window.localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  try {
    window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage quota errors
  }
}

export function getSavedSession() {
  try {
    const localRaw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (localRaw) {
      const parsed = JSON.parse(localRaw);
      if (parsed?.email) return { ...parsed, remember: true };
    }
    const sessionRaw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (sessionRaw) {
      const parsed = JSON.parse(sessionRaw);
      if (parsed?.email) return { ...parsed, remember: false };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveSession(user, remember = true) {
  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    upiId: user.upiId || '',
  };
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    if (remember) {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(safeUser));
    } else {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(safeUser));
    }
  } catch {
    // Ignore storage quota errors
  }
  return safeUser;
}

export function clearSession() {
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export async function authenticateUser({ email, password, remember = true }) {
  const users = await ensureDemoUser();
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const found = users.find((u) => u.email.toLowerCase() === normalizedEmail);
  if (!found) {
    return { ok: false, error: 'No account found with this email.' };
  }
  const candidateHash = await hashPassword(password);
  if (candidateHash !== found.passwordHash) {
    return { ok: false, error: 'Incorrect password. Please try again.' };
  }
  const sessionUser = saveSession(found, remember);
  return { ok: true, user: sessionUser };
}

export async function registerUser({ name, email, password, upiId = '' }) {
  const users = await ensureDemoUser();
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const trimmedName = String(name || '').trim();
  const trimmedUpi = String(upiId || '').trim();

  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return { ok: false, error: 'An account with this email already exists.' };
  }

  const passwordHash = await hashPassword(password);
  const newUser = {
    id: `u_${Date.now()}`,
    name: trimmedName,
    email: normalizedEmail,
    upiId: trimmedUpi,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  writeUsers([newUser, ...users]);
  const sessionUser = saveSession(newUser, true);
  return { ok: true, user: sessionUser };
}

export function updateStoredUserProfile({ email, name, upiId }) {
  const users = readUsers();
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const updated = users.map((u) =>
    u.email.toLowerCase() === normalizedEmail
      ? { ...u, name: String(name || '').trim() || u.name, upiId: String(upiId || '').trim() }
      : u
  );
  writeUsers(updated);
  const currentSession = getSavedSession();
  if (currentSession && currentSession.email.toLowerCase() === normalizedEmail) {
    saveSession(
      { ...currentSession, name: String(name || '').trim() || currentSession.name, upiId: String(upiId || '').trim() },
      currentSession.remember
    );
  }
}
