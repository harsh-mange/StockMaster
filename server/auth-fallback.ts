// Fallback in-memory auth for when database is unavailable
// This allows the app to work during database connectivity issues

import { hashPassword, verifyPassword, generateToken } from "./auth";

export interface FallbackUser {
  id: string;
  email: string;
  password: string;
  fullName: string;
  role: string;
}

// In-memory user store with plaintext for fallback (development only)
const fallbackUsers: Map<string, FallbackUser> = new Map([
  [
    "admin@warehouse.local",
    {
      id: "admin-id",
      email: "admin@warehouse.local",
      password: "Admin123!", // Plaintext for fallback/development
      fullName: "Admin User",
      role: "ADMIN",
    },
  ],
]);

export async function fallbackLogin(email: string, password: string) {
  const user = fallbackUsers.get(email);
  if (!user) {
    throw new Error("User not found");
  }

  // For fallback auth, check if password is plaintext or hashed
  let isValid = false;
  if (user.password.startsWith("$2b$")) {
    // Hashed password - use bcrypt verify
    isValid = await verifyPassword(password, user.password);
  } else {
    // Plaintext password - direct comparison (development fallback only)
    isValid = password === user.password;
  }

  if (!isValid) {
    throw new Error("Invalid password");
  }

  const token = generateToken(user);
  return { token, user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role } };
}

export async function fallbackSignup(email: string, password: string, fullName: string, role: string) {
  if (fallbackUsers.has(email)) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(password);
  const newUser: FallbackUser = {
    id: "user-" + Date.now(),
    email,
    password: hashedPassword,
    fullName,
    role,
  };

  fallbackUsers.set(email, newUser);
  const token = generateToken(newUser);
  return { token, user: { id: newUser.id, email: newUser.email, fullName: newUser.fullName, role: newUser.role } };
}
