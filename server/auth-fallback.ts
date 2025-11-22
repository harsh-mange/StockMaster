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

// In-memory user store
const fallbackUsers: Map<string, FallbackUser> = new Map([
  [
    "admin@warehouse.local",
    {
      id: "admin-id",
      email: "admin@warehouse.local",
      password: "$2b$10$nOUIs5kJ7naTuTFkWK1Be.mk4xFbWK5/isL4cUWqdO5R7bPLhYPQi", // Admin123! hashed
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

  const isValid = await verifyPassword(password, user.password);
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
