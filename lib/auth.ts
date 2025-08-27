import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';
import { query, queryOne } from './database';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';
const SALT_ROUNDS = 12;

export interface User {
  id: number;
  email: string;
  first_name?: string;
  last_name?: string;
  created_at: Date;
}

export interface JWTPayload {
  userId: number;
  email: string;
  iat?: number;
  exp?: number;
}

// Password utilities
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

// JWT utilities
export function generateToken(payload: Omit<JWTPayload, 'iat' | 'exp'>): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    return null;
  }
}

// User authentication
export async function authenticateUser(email: string, password: string): Promise<User | null> {
  try {
    const user = await queryOne(
      'SELECT id, email, password_hash, first_name, last_name, created_at FROM users WHERE email = ?',
      [email]
    ) as any;

    if (!user) {
      return null;
    }

    const isValidPassword = await verifyPassword(password, user.password_hash);
    if (!isValidPassword) {
      return null;
    }

    // Return user without password hash
    const { password_hash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  } catch (error) {
    console.error('Authentication error:', error);
    return null;
  }
}

// Create new user
export async function createUser(email: string, password: string, firstName?: string, lastName?: string): Promise<User | null> {
  try {
    // Check if user already exists
    const existingUser = await queryOne('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const hashedPassword = await hashPassword(password);
    const result = await query(
      'INSERT INTO users (email, password_hash, first_name, last_name) VALUES (?, ?, ?, ?)',
      [email, hashedPassword, firstName || null, lastName || null]
    ) as any;

    const userId = result.insertId;
    const newUser = await queryOne(
      'SELECT id, email, first_name, last_name, created_at FROM users WHERE id = ?',
      [userId]
    ) as User;

    return newUser;
  } catch (error) {
    console.error('Create user error:', error);
    throw error;
  }
}

// Get user from token
export async function getUserFromToken(token: string): Promise<User | null> {
  try {
    const payload = verifyToken(token);
    if (!payload) {
      return null;
    }

    const user = await queryOne(
      'SELECT id, email, first_name, last_name, created_at FROM users WHERE id = ?',
      [payload.userId]
    ) as User;

    return user;
  } catch (error) {
    console.error('Get user from token error:', error);
    return null;
  }
}

// Extract token from request
export function getTokenFromRequest(request: NextRequest): string | null {
  // Try Authorization header first
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  // Try cookie
  const tokenCookie = request.cookies.get('auth-token');
  if (tokenCookie) {
    return tokenCookie.value;
  }

  return null;
}

// Get current user from request
export async function getCurrentUser(request: NextRequest): Promise<User | null> {
  const token = getTokenFromRequest(request);
  if (!token) {
    return null;
  }

  return getUserFromToken(token);
}

export default {
  hashPassword,
  verifyPassword,
  generateToken,
  verifyToken,
  authenticateUser,
  createUser,
  getUserFromToken,
  getTokenFromRequest,
  getCurrentUser
};