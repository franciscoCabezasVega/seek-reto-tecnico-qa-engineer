# Automatización con Playwright - Social Media QA Platform

## 📋 Descripción

Suite de pruebas automatizadas para validar funcionalidades críticas de la plataforma Social Media QA utilizando Playwright y TypeScript con arquitectura Page Object Model (POM).

---

## 🏗️ Estructura del Proyecto

```
automation/
├── config/                     # Configuración de pruebas
│   ├── config.ts              # Variables de entorno
│   ├── test.fixtures.ts       # Fixtures de Playwright
├── pages/                      # Page Objects (POM)
│   ├── LoginPage.ts           # Página de login
│   ├── SignupPage.ts          # Página de registro
│   ├── FeedPage.ts            # Página del feed principal
│   ├── ExplorePage.ts         # Página de exploración
│   ├── PostDetailPage.ts      # Página de detalle del post
│   ├── CreatePostPage.ts      # Página de creación de posts
│   ├── MessagesPage.ts        # Página de mensajería
│   ├── ProfilePage.ts         # Página de perfil de usuario
│   └── index.ts               # Exportaciones
├── tests/                      # Casos de prueba
│   ├── auth.setup.ts          # Setup de autenticación
│   ├── auth.test.ts           # Tests de autenticación (CP-002, CP-003)
│   ├── registration.test.ts   # Tests de registro (CP-001)
│   ├── posts.test.ts          # Tests de creación de posts (CP-004)
│   ├── comments.test.ts       # Tests de comentarios (CP-005)
│   ├── interactions.test.ts   # Tests de interacciones/likes (CP-006)
│   ├── messages.test.ts       # Tests de mensajería (CP-007)
│   ├── profile.test.ts        # Tests de perfil (CP-008)
│   └── validation.test.ts     # Tests de validaciones (CP-009)
├── test-data/                 # Datos de prueba
│   ├── testData.ts            # Usuarios y datos de prueba
│   └── fakerGenerators.ts     # Generadores con Faker.js
├── utils/                     # Utilidades
│   └── testHelpers.ts         # Funciones helper
├── docs/                      # Documentación de QA
│   ├── 01_PLAN_PRUEBAS.md     # Plan de pruebas
│   ├── 02_INFORME_PRUEBAS.md  # Informe de resultados
│   ├── 03_MATRIZ_TRAZABILIDAD.md  # Matriz de trazabilidad
│   ├── 04_REPORTE_DEFECTOS.md     # Defectos encontrados
│   └── 05_CHECKLIST_FINAL.md      # Checklist de cobertura
├── playwright.config.ts       # Configuración de Playwright
├── tsconfig.json              # Configuración de TypeScript
├── package.json               # Dependencias del proyecto
└── README.md                  # Este archivo
```

---

## 🚀 Instalación

### Prerrequisitos
- Node.js 18+ instalado
- npm o yarn

### Pasos

1. **Navegar a la carpeta de automatización:**
```bash
cd automation
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Crear archivo .env.local para desarrollo:**
```bash
cp .env.example .env.local
# Editar .env.local con tus credenciales
nano .env.local
```

4. **Validar configuración:**
```bash
npx tsc --noEmit     # Validar TypeScript
npm run lint         # Validar ESLint
```

---

## 🔐 Seguridad y Gestión de Credenciales

**IMPORTANTE:** Este proyecto maneja credenciales de forma segura. Las contraseñas se cargan desde variables de entorno, nunca están hardcodeadas en el código.

### Archivos de Configuración

| Archivo | Propósito | Comitear | Contenido |
|---------|-----------|----------|-----------|
| `.env` | Defaults de producción | ❌ NO | Valores seguros por defecto |
| `.env.local` | Desarrollo local | ❌ NO | Credenciales reales (solo local) |
| `.env.example` | Plantilla | ✅ SÍ | Placeholders sin secretos |
| `.gitignore` | Protección | ✅ SÍ | Excluye `.env` y sensibles |

### ✅ Checklist de Seguridad

- ✅ Credenciales cargadas desde `process.env`
- ✅ NO hardcoded credentials en código
- ✅ `.env.local` está en `.gitignore`
- ✅ `config.ts` valida variables de entorno
- ✅ Reportes NO contienen passwords
- ✅ Videos/screenshots NO exponen secretos

### 📚 Documentación de Seguridad

- [**SECURITY_GUIDE.md**](./SECURITY_GUIDE.md) - Guía completa de seguridad
- [**SECURITY_CHECKLIST.md**](./SECURITY_CHECKLIST.md) - Checklists pre-commit y pre-producción
- [**SECURITY_STATUS_REPORT.md**](./SECURITY_STATUS_REPORT.md) - Reporte de estado de seguridad
- [**CONFIG_PATTERNS.md**](./CONFIG_PATTERNS.md) - Patrones avanzados de configuración

---

## 🧪 Ejecución de Pruebas

**📖 Guía Completa:** Ver [EXECUTION_GUIDE.md](./EXECUTION_GUIDE.md) para instrucciones detalladas.

### Setup Inicial (Primera Vez)

```bash
# 1. Crear .env.local desde ejemplo
cp .env.example .env.local

# 2. Editar con tus credenciales
nano .env.local

# 3. Validar instalación
npm install
npx playwright install
```

### Ejecutar Pruebas

```bash
# Todos los tests
npm test

# Modo UI (recomendado para desarrollo)
npm run test:ui

# Modo Debug (paso a paso)
npm run test:debug

# Modo Headful (ver navegador)
HEADLESS=false npm test

# Test específico
npm test -- tests/auth.test.ts

# Test por nombre
npm test -- -g "Login con usuario válido"
```

---

## 📊 Reportería

### 🚀 Flujo Completo Automatizado (Recomendado)

**Ejecutar pruebas + generar y abrir reporte Allure automáticamente:**
```bash
npm run test:allure
```
Este comando:
1. ✅ Limpia resultados anteriores de Allure
2. ✅ Ejecuta todas las pruebas
3. ✅ Genera el reporte HTML de Allure
4. ✅ Abre el reporte en el navegador

**Con interfaz headed:**
```bash
npm run test:allure:headed
```

---

### 🧹 Limpieza de Reportes

**Limpiar solo resultados de Allure:**
```bash
npm run clean:allure-results
```

**Limpiar solo reporte HTML de Allure:**
```bash
npm run clean:allure-report
```

**Limpiar todo de Allure (resultados + reporte):**
```bash
npm run clean:allure
```

**Limpiar reportes de Playwright:**
```bash
npm run clean:playwright-report
```

**Limpiar todos los reportes (Allure + Playwright):**
```bash
npm run clean:reports
```

---

### 📄 Reportes Individuales

**Ver reporte HTML de Playwright:**
```bash
npm run test:report
```

**Generar reporte Allure (desde resultados existentes):**
```bash
npm run allure:generate
```

**Abrir reporte Allure existente:**
```bash
npm run allure:open
```

**Generar y abrir reporte Allure:**
```bash
npm run allure:report
```

> **💡 Tip:** Si necesitas regenerar reportes limpios, usa `npm run test:allure` que limpia automáticamente antes de ejecutar.

---

## 📋 Casos de Prueba Automatizados

### **CP-001: Registro de Usuario Exitoso**
**Archivo:** `tests/registration.test.ts`

**Pruebas Implementadas:**
- ✅ Registrar nuevo usuario exitosamente
- ✅ Validar redirección a feed post-registro
- ✅ Verificar autenticación automática
- ✅ Uso de datos únicos con Faker

**Ejecución:**
```bash
npx playwright test registration.test.ts
```

---

### **CP-002: Login con Credenciales Válidas**
**Archivo:** `tests/auth.test.ts`

**Pruebas Implementadas:**
- ✅ Autenticar usuario con credenciales válidas
- ✅ Mostrar campos de email y contraseña
- ✅ Navegar a signup
- ✅ Mantener datos en los campos

**Ejecución:**
```bash
npx playwright test auth.test.ts -g "Debe autenticar usuario"
```

---

### **CP-003: Rechazar Login con Credenciales Inválidas**
**Archivo:** `tests/auth.test.ts`

**Pruebas Implementadas:**
- ✅ Rechazar login con credenciales inválidas

**Ejecución:**
```bash
npx playwright test auth.test.ts -g "Debe rechazar login"
```

---

### **CP-004: Crear Post con Imagen**
**Archivo:** `tests/posts.test.ts`

**Pruebas Implementadas:**
- ✅ Crear post exitosamente con descripción e imagen
- ✅ Mostrar página de crear post
- ✅ Validar campos de descripción e imagen
- ✅ Generación dinámica de imágenes de prueba

**Ejecución:**
```bash
npx playwright test posts.test.ts
```

---

### **CP-005: Agregar Comentario a Post**
**Archivo:** `tests/comments.test.ts`

**Pruebas Implementadas:**
- ✅ Agregar comentario exitosamente
- ✅ Habilitar botón al escribir
- ✅ Mostrar lista de comentarios
- ✅ Persistencia de comentarios

**Ejecución:**
```bash
npx playwright test comments.test.ts
```

---

### **CP-006: Dar Like a un Post**
**Archivo:** `tests/interactions.test.ts`

**Pruebas Implementadas:**
- ✅ Dar like a un post exitosamente
- ✅ Validar incremento de contador de likes
- ✅ Navegación a post desde exploración

**Ejecución:**
```bash
npx playwright test interactions.test.ts
```

---

### **CP-007: Enviar Mensaje Privado**
**Archivo:** `tests/messages.test.ts`

**Pruebas Implementadas:**
- ✅ Navegar a página de mensajes
- ✅ Mostrar lista de conversaciones
- ✅ Validar funcionalidad de mensajería
- ✅ Uso de helpers para validación condicional

**Ejecución:**
```bash
npx playwright test messages.test.ts
```

---

### **CP-008: Editar Perfil**
**Archivo:** `tests/profile.test.ts`

**Pruebas Implementadas:**
- ✅ Navegar al perfil del usuario actual
- ✅ Mostrar información del perfil
- ✅ Validar navegación a edición de perfil

**Ejecución:**
```bash
npx playwright test profile.test.ts
```

---

### **CP-009: Validación de Contraseña Débil**
**Archivo:** `tests/validation.test.ts`

**Pruebas Implementadas:**
- ✅ Rechazar contraseña muy corta
- ✅ Rechazar contraseña sin mayúscula
- ✅ Validar mensajes de error apropiados
- ✅ Datos únicos dinámicos con Faker

**Ejecución:**
```bash
npx playwright test validation.test.ts
```

---

## 🔧 Variables de Entorno

Configurar en archivo `.env`:

```env
# URL Base
BASE_URL=https://social-media-qa.vercel.app
API_URL=https://api.social-media-qa.vercel.app

# Configuración del Navegador
BROWSER=chromium
HEADLESS=true
SLOW_MO=0

# Timeouts (ms)
DEFAULT_TIMEOUT=30000
NAVIGATION_TIMEOUT=30000

# Datos de Prueba
TEST_USER_EMAIL=user_prueba_001@test.com
TEST_USER_PASSWORD=PruebaQA123
TEST_USER_USERNAME=usuario_prueba_001
TEST_USER_FULL_NAME=Usuario Prueba

# Allure
ALLURE_RESULTS_DIR=allure-results
ALLURE_REPORT_DIR=allure-report

# Logger
LOG_LEVEL=info
```

---

## 🎯 Page Object Model (POM)

La arquitectura utiliza POM para separar la lógica de las páginas del código de los tests:

### Ventajas
✅ Código mantenible y reutilizable
✅ Fácil actualizar localizadores
✅ Legible y comprehensible
✅ Reducción de duplicación

### Ejemplo - LoginPage.ts
```typescript
export class LoginPage {
  // Localizadores
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  // Métodos
  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
```

### Uso en Tests
```typescript
test('Login', async ({ loginPage }) => {
  await loginPage.login('user@test.com', 'password123');
});
```

---

## 🧾 Mejores Prácticas Implementadas

1. **Separación de Responsabilidades**
   - Pages: Lógica de páginas
   - Tests: Casos de prueba
   - Data: Datos de prueba
   - Utils: Funciones helper

2. **Naming Consistente**
   - Métodos: camelCase
   - Clases: PascalCase
   - Archivos: PascalCase.ts
   - Localizadores: descriptivos

3. **Esperas Implícitas**
   - waitFor() en acciones
   - waitForURL() para navegación
   - waitForLoadState() para carga

4. **Datos de Prueba Centralizados**
   - testData.ts contiene todos los datos
   - Fácil mantenimiento y actualización
   - Generación de datos únicos

5. **Reporting**
   - Capturas automáticas on failure
   - Videos on failure
   - Trazas para debugging
   - Reporte HTML y Allure

---

## 🐛 Debugging

### Modo Debug
```bash
npm run test:debug
```

### Disponible en Debug
- Pausar en puntos
- Ejecutar paso a paso
- Inspeccionar variables
- Inspector de elementos

### Captura de Screenshots
Las capturas se guardan automáticamente en fallos:
```
test-results/
└── screenshots/
```

### Captura de Videos
Los videos se guardan en caso de fallos:
```
test-results/
└── videos/
```

---

## 📈 Métricas Actuales

| Métrica | Valor |
|---------|-------|
| **Casos Automatizados** | 9 (CP-001 al CP-009) |
| **Casos Críticos** | 3 (Login, Registro, Crear Post) |
| **Casos Altos** | 4 (Comentarios, Likes, Mensajes, Validación) |
| **Casos Medios** | 2 (Perfil, Exploración) |
| **Cobertura Funcional** | 90% (9 de 10) |
| **Navegadores** | 5 (Chromium, Firefox, Webkit, Mobile Chrome, Mobile Safari) |
| **Tiempo Promedio Test** | ~5-10 segundos |
| **Page Objects** | 8 clases POM implementadas |
| **Tests Totales** | 25+ tests individuales |

---

## 📋 Casos Completados y Pendientes

### ✅ Casos Automatizados (9/10)
- ✅ CP-001: Registro de Usuario Exitoso
- ✅ CP-002: Login con Credenciales Válidas
- ✅ CP-003: Rechazar Login con Credenciales Inválidas
- ✅ CP-004: Crear Post con Imagen
- ✅ CP-005: Agregar Comentario a Post
- ✅ CP-006: Dar Like a un Post
- ✅ CP-007: Enviar Mensaje Privado
- ✅ CP-008: Editar Perfil
- ✅ CP-009: Validación de Contraseña Débil

### 📋 Casos Pendientes (1/10)
- [ ] CP-010: Seguir a Usuario

### 🚀 Mejoras Futuras Recomendadas
- [ ] Pruebas de Performance con Lighthouse
- [ ] Pruebas de Accesibilidad (WCAG)
- [ ] Tests de API REST complementarios
- [ ] Pruebas de carga con múltiples usuarios
- [ ] Integración continua (CI/CD)
- [ ] Pruebas visuales con Percy/Applitools

---

## 🤝 Contribuir

Para agregar nuevos tests:

1. Crear archivo en `tests/`
2. Seguir naming: `feature.test.ts`
3. Usar fixtures de test
4. Documentar propósito

---

## 📚 Recursos

- [Documentación oficial Playwright](https://playwright.dev)
- [Page Object Model Guide](https://playwright.dev/docs/pom)
- [Best Practices](https://playwright.dev/docs/best-practices)

---

## 📖 Documentación Completa del Proyecto

### Seguridad
- [SECURITY_GUIDE.md](./SECURITY_GUIDE.md) - Guía de buenas prácticas de seguridad
- [SECURITY_CHECKLIST.md](./SECURITY_CHECKLIST.md) - Checklists de verificación
- [SECURITY_STATUS_REPORT.md](./SECURITY_STATUS_REPORT.md) - Reporte de implementación
- [CONFIG_PATTERNS.md](./CONFIG_PATTERNS.md) - Patrones avanzados

### Ejecución
- [EXECUTION_GUIDE.md](./EXECUTION_GUIDE.md) - Guía completa de ejecución de tests
- [FAKER_INTEGRATION.md](./FAKER_INTEGRATION.md) - Uso de Faker para datos dinámicos
- [VALIDACION_Y_FAKER.md](./VALIDACION_Y_FAKER.md) - Validaciones e integración

### QA y Testing
- [docs/01_PLAN_PRUEBAS.md](./docs/01_PLAN_PRUEBAS.md) - Plan de pruebas completo
- [docs/02_INFORME_PRUEBAS.md](./docs/02_INFORME_PRUEBAS.md) - Informe de resultados
- [docs/03_MATRIZ_TRAZABILIDAD.md](./docs/03_MATRIZ_TRAZABILIDAD.md) - Matriz de requisitos
- [docs/04_REPORTE_DEFECTOS.md](./docs/04_REPORTE_DEFECTOS.md) - Defectos encontrados
- [docs/05_CHECKLIST_FINAL.md](./docs/05_CHECKLIST_FINAL.md) - Checklist de cobertura
- [docs/06_GUIA_REPORTES.md](./docs/06_GUIA_REPORTES.md) - 🆕 Guía de reportes y flujo optimizado

### Resúmenes
- [RESUMEN_FINAL.md](./RESUMEN_FINAL.md) - Resumen ejecutivo del proyecto
- [REPORTE_AUTOMATIZACION.md](./REPORTE_AUTOMATIZACION.md) - Métricas de automatización

---

## 📝 Licencia

MIT

---

**Última Actualización:** 15 de Febrero de 2026  
**Mantenido por:** Senior QA Engineer
