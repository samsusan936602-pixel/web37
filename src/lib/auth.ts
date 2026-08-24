export interface LocalAuthUser {
  id: string;
  name: string;
  email: string;
  passwordSalt: string;
  passwordHash: string;
}

export interface LocalAccount {
  id: string;
  name: string;
  email: string;
}

export interface LocalCredentials {
  email: string;
  password: string;
}

export interface LocalRegistration extends LocalCredentials {
  name: string;
}

export type LocalAuthResult =
  | { ok: true; user: LocalAuthUser }
  | { ok: false; error: string };

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password: string, salt: string) {
  const value = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", value);
  return bytesToHex(new Uint8Array(digest));
}

export function toAccount(user: LocalAuthUser): LocalAccount {
  return { id: user.id, name: user.name, email: user.email };
}

export async function registerLocalUser(
  users: LocalAuthUser[],
  registration: LocalRegistration,
): Promise<LocalAuthResult> {
  const name = registration.name.trim();
  const email = normalizeEmail(registration.email);

  if (!name) return { ok: false, error: "Please enter your name." };
  if (users.some((user) => user.email === email)) {
    return { ok: false, error: "An account already exists for this email." };
  }

  const passwordSalt = crypto.randomUUID();
  return {
    ok: true,
    user: {
      id: crypto.randomUUID(),
      name,
      email,
      passwordSalt,
      passwordHash: await hashPassword(registration.password, passwordSalt),
    },
  };
}

export async function authenticateLocalUser(
  users: LocalAuthUser[],
  credentials: LocalCredentials,
): Promise<LocalAuthResult> {
  const email = normalizeEmail(credentials.email);
  const user = users.find((candidate) => candidate.email === email);

  if (!user) return { ok: false, error: "Invalid email or password." };

  const passwordHash = await hashPassword(credentials.password, user.passwordSalt);
  return passwordHash === user.passwordHash
    ? { ok: true, user }
    : { ok: false, error: "Invalid email or password." };
}
