/**
 * Test Data for Social Media QA Platform
 * Contains all test users and data used throughout test execution
 * 
 * SEGURIDAD: Las credenciales se cargan desde variables de entorno (.env)
 * NUNCA hardcodear credenciales en el código fuente
 * Integración con Faker.js para generar datos dinámicos
 * y evitar la paradoja del pesticida
 */

import {
  FakerUserGenerator,
  FakerContentGenerator,
  FakerInteractionGenerator,
} from './fakerGenerators';
import { config } from '../config/config';

/**
 * Usuarios de prueba predefinidos
 * ⚠️ validUser se carga desde variables de entorno desde config.ts
 */
export const testUsers = {
  validUser: {
    email: config.testUser.email,
    password: config.testUser.password,
    fullName: config.testUser.fullName,
    username: config.testUser.username,
  },
  invalidCredentials: {
    email: 'invalid@test.com',
    password: 'WrongPassword123',
  },
  weakPassword: {
    email: `weakpass_${Date.now()}@test.com`,
    fullName: 'Weak Pass User',
    username: `weakpass_user_${Date.now()}`,
    password: 'abc123', // Less than 8 characters
  },
  newUser: {
    email: `newuser_${Date.now()}@test.com`,
    password: 'NewUserQA123',
    fullName: 'New User Test',
    username: `newuser_test_${Date.now()}`,
  },
};

export const testComments = {
  validComment: 'Este es un comentario de prueba válido',
  secondComment: 'Otro comentario para validar el sistema',
  longComment:
    'Este es un comentario más largo que contiene múltiples palabras para asegurar que el sistema maneja correctamente textos de diferentes longitudes sin perder funcionalidad.',
};

export const testPosts = {
  exploringPost: 'Pruebas qa',
};

/**
 * Get test user by type
 * @param userType - Type of user (validUser, invalidCredentials, etc)
 */
export function getTestUser(userType: keyof typeof testUsers) {
  return testUsers[userType];
}

/**
 * Generate unique email for test
 * DEPRECATED: Usar FakerUserGenerator.generateUniqueEmail() en su lugar
 * @param prefix - Email prefix
 */
export function generateUniqueEmail(prefix: string = 'test'): string {
  return FakerUserGenerator.generateUniqueEmail(prefix);
}

/**
 * Generate unique username for test
 * DEPRECATED: Usar FakerUserGenerator.generateUniqueUsername() en su lugar
 * @param prefix - Username prefix
 */
export function generateUniqueUsername(prefix: string = 'testuser'): string {
  return FakerUserGenerator.generateUniqueUsername(prefix);
}

/**
 * ============================================
 * FAKER GENERATORS - Datos Dinámicos
 * ============================================
 */

/**
 * Generar usuario aleatorio con Faker
 * Recomendado: Usar en lugar de usuarios fijos
 */
export function generateRandomUser() {
  return FakerUserGenerator.generateRandomUser();
}

/**
 * Generar múltiples usuarios aleatorios con Faker
 */
export function generateRandomUsers(count: number) {
  return FakerUserGenerator.generateRandomUsers(count);
}

/**
 * Generar contraseña fuerte aleatoria
 */
export function generateStrongPassword(): string {
  return FakerUserGenerator.generateStrongPassword();
}

/**
 * Generar descripción de post aleatoria
 */
export function generatePostDescription(): string {
  return FakerContentGenerator.generatePostDescription();
}

/**
 * Generar comentario aleatorio
 */
export function generateRandomComment(): string {
  return FakerContentGenerator.generateComment();
}

/**
 * Generar múltiples comentarios aleatorios
 */
export function generateRandomComments(count: number): string[] {
  return FakerContentGenerator.generateComments(count);
}

/**
 * Generar bio para perfil
 */
export function generateBio(): string {
  return FakerContentGenerator.generateBio();
}

/**
 * Generar mensaje privado
 */
export function generateMessage(): string {
  return FakerContentGenerator.generateMessage();
}

/**
 * Generar número aleatorio de likes
 */
export function generateRandomLikeCount(): number {
  return FakerInteractionGenerator.generateLikeCount();
}

/**
 * Generar número aleatorio de comentarios
 */
export function generateRandomCommentCount(): number {
  return FakerInteractionGenerator.generateCommentCount();
}

/**
 * Generar número aleatorio de seguidores
 */
export function generateRandomFollowerCount(): number {
  return FakerInteractionGenerator.generateFollowerCount();
}

/**
 * Generar fecha aleatoria para post
 */
export function generateRandomPostDate(): Date {
  return FakerInteractionGenerator.generatePostDate();
}

/**
 * Generar ubicación aleatoria
 */
export function generateRandomLocation(): string {
  return FakerInteractionGenerator.generateLocation();
}

// Exportar clases de Faker directamente
export {
  FakerUserGenerator,
  FakerContentGenerator,
  FakerInteractionGenerator,
} from './fakerGenerators';
