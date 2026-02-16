/**
 * Faker Data Generators
 * 
 * Generadores de datos dinámicos usando Faker.js
 * para evitar la paradoja del pesticida en automatización
 * 
 * El uso de datos dinámicos previene que los tests siempre
 * pasen con los mismos datos, mejorando la detección de bugs.
 */

import { faker } from '@faker-js/faker';

/**
 * Clase para generar datos de usuario válidos
 */
export class FakerUserGenerator {
  /**
   * Generar un usuario completo aleatorio
   */
  static generateRandomUser() {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    return {
      email: faker.internet.email({ provider: 'example.com' }),
      fullName: `${firstName} ${lastName}`,
      username: faker.internet.username(),
      password: this.generateStrongPassword(),
    };
  }

  /**
   * Generar múltiples usuarios aleatorios
   */
  static generateRandomUsers(count: number) {
    return Array.from({ length: count }, () =>
      this.generateRandomUser()
    );
  }

  /**
   * Generar contraseña fuerte y aleatoria
   * Requisitos: Mayúscula, minúscula, número, carácter especial
   */
  static generateStrongPassword(): string {
    const uppercase = faker.string.alpha({ length: 1, casing: 'upper' });
    const lowercase = faker.string.alpha({ length: 5, casing: 'lower' });
    const number = faker.string.numeric(2);
    const specialChar = faker.helpers.arrayElement([
      '!',
      '@',
      '#',
      '$',
      '%',
      '&',
    ]);

    const password = [uppercase, lowercase, number, specialChar].join('');
    return faker.helpers.shuffle(password.split('')).join('');
  }

  /**
   * Generar email único con timestamp
   */
  static generateUniqueEmail(prefix: string = ''): string {
    const timestamp = Date.now();
    const randomStr = faker.string.alphanumeric(5);
    return `${prefix}_${timestamp}_${randomStr}@test.example.com`;
  }

  /**
   * Generar username único
   */
  static generateUniqueUsername(prefix: string = ''): string {
    const timestamp = Date.now();
    const randomStr = faker.string.alphanumeric(4);
    return `${prefix}_${timestamp}_${randomStr}`.toLowerCase();
  }
}

/**
 * Clase para generar datos de contenido (posts, comentarios)
 */
export class FakerContentGenerator {
  /**
   * Generar descripción de post aleatoria
   */
  static generatePostDescription(): string {
    const adjectives = [
      'Increíble',
      'Asombroso',
      'Fantástico',
      'Hermoso',
      'Interesante',
    ];
    const nouns = [
      'experiencia',
      'momento',
      'viaje',
      'día',
      'noche',
      'aventura',
    ];
    const adjective = faker.helpers.arrayElement(adjectives);
    const noun = faker.helpers.arrayElement(nouns);
    const emoji = faker.helpers.arrayElement(['✨', '🎉', '😍', '🔥', '💯']);

    return `${adjective} ${noun} ${emoji} ${faker.lorem.sentence()}`;
  }

  /**
   * Generar comentario aleatorio
   */
  static generateComment(): string {
    return faker.lorem.sentence();
  }

  /**
   * Generar bio para perfil
   */
  static generateBio(): string {
    return faker.person.bio();
  }

  /**
   * Generar múltiples comentarios
   */
  static generateComments(count: number): string[] {
    return Array.from({ length: count }, () =>
      this.generateComment()
    );
  }

  /**
   * Generar mensaje privado
   */
  static generateMessage(): string {
    return faker.lorem.paragraphs(1);
  }
}

/**
 * Clase para generar datos de interacción
 */
export class FakerInteractionGenerator {
  /**
   * Genera un número aleatorio de likes (0-100)
   */
  static generateLikeCount(): number {
    return faker.number.int({ min: 0, max: 100 });
  }

  /**
   * Genera un número aleatorio de comentarios (0-50)
   */
  static generateCommentCount(): number {
    return faker.number.int({ min: 0, max: 50 });
  }

  /**
   * Genera un número aleatorio de seguidores (0-1000)
   */
  static generateFollowerCount(): number {
    return faker.number.int({ min: 0, max: 1000 });
  }

  /**
   * Genera timestamps aleatorios para posts
   */
  static generatePostDate(): Date {
    return faker.date.past({ years: 1 });
  }

  /**
   * Genera un nombre de ubicación aleatorio
   */
  static generateLocation(): string {
    return faker.location.city();
  }
}

/**
 * Exportar instancias singleton para uso en tests
 */
export const userGen = FakerUserGenerator;
export const contentGen = FakerContentGenerator;
export const interactionGen = FakerInteractionGenerator;
