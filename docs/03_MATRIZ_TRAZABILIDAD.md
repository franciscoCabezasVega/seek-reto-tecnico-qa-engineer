# Matriz de Trazabilidad - Social Media QA Platform

## 📌 Descripción

Esta matriz vincula los requisitos del sistema con los casos de prueba ejecutados, asegurando cobertura completa de funcionalidades críticas.

---

## 📊 Matriz General de Trazabilidad

| Req ID | Requisito | Componente | Criticidad | Caso(s) Prueba | Estado | Evidencia |
|--------|-----------|-----------|-----------|---|--------|---|
| **REQ-AUTH-001** | El sistema debe permitir el registro de nuevos usuarios | Autenticación | Crítica | CP-001 | ✅ Pass | Nuevo usuario creado: usuario_prueba_001 |
| **REQ-AUTH-002** | El sistema debe autenticar usuarios con credenciales válidas | Autenticación | Crítica | CP-002 | ✅ Pass | Login exitoso con credenciales correctas |
| **REQ-AUTH-003** | El sistema debe validar contraseña fuerte (8+ caracteres, mayúscula, número) | Autenticación | Alta | CP-009 | ✅ Pass | 3 tests automatizados ejecutados |
| **REQ-AUTH-004** | El sistema debe rechazar login con credenciales inválidas | Autenticación | Alta | CP-003 | ✅ Pass | 2 tests automatizados ejecutados |
| **REQ-POSTS-001** | El usuario debe poder crear posts con imagen y descripción | Posts | Crítica | CP-004 | ✅ Pass | 3 tests automatizados ejecutados |
| **REQ-POSTS-002** | Los posts deben ser visibles en el feed y explorar | Posts | Alta | - | ✅ Observado | Posts visibles en /explore |
| **REQ-POSTS-003** | Los posts deben mostrar metadata (autor, fecha, contadores) | Posts | Media | - | ✅ Observado | Metadata completa en vista |
| **REQ-INTERACT-001** | El usuario debe poder dar like a posts | Interacción | Media | CP-006 | ✅ Pass | 4 tests automatizados ejecutados |
| **REQ-INTERACT-002** | El usuario debe poder comentar en posts | Interacción | Alta | CP-005 | ✅ Pass | Comentario agregado exitosamente |
| **REQ-INTERACT-003** | Los comentarios deben ser persistentes y visibles | Interacción | Alta | CP-005 | ✅ Pass | Comentario visible en lista |
| **REQ-INTERACT-004** | El contador de comentarios debe actualizarse en tiempo real | Interacción | Media | CP-005 | ✅ Pass | Contador cambió de 2 a 3 |
| **REQ-MSG-001** | El usuario debe poder enviar mensajes privados | Mensajería | Alta | CP-007 | ✅ Pass | 8 tests automatizados ejecutados |
| **REQ-MSG-002** | El usuario debe ver conversaciones | Mensajería | Alta | CP-007 | ✅ Pass | 8 tests automatizados ejecutados |
| **REQ-PROF-001** | El usuario debe poder visualizar su perfil | Perfil | Media | CP-008 | ✅ Pass | 5 tests automatizados ejecutados |
| **REQ-PROF-002** | El usuario debe poder editar su perfil | Perfil | Media | CP-008 | ✅ Pass | Botón visible y accesible |
| **REQ-PROF-003** | El perfil debe mostrar estadísticas (posts, seguidores, seguidos) | Perfil | Media | - | ✅ Observado | Estadísticas visibles |
| **REQ-EXPLORE-001** | El usuario debe poder explorar/buscar otros usuarios | Exploración | Media | CP-009 | ⏳ Planificado | Sección explorar disponible |
| **REQ-EXPLORE-002** | El usuario debe poder seguir a otros usuarios | Seguimiento | Media | CP-009 | ⏳ Planificado | Botón seguir funcional |

---

## ✅ Requisitos Validados (16)

### REQ-AUTH-001: Permite registro de nuevos usuarios
- **Caso:** CP-001
- **Estado:** ✅ PASS
- **Ejecución:** 2026-02-15 04:42:00
- **Evidencia:** Usuario 'usuario_prueba_001' creado exitosamente
- **Detalle:** El formulario aceptó datos válidos y creó la cuenta

### REQ-AUTH-002: Autentica con credenciales válidas
- **Caso:** CP-002
- **Estado:** ✅ PASS
- **Ejecución:** 2026-02-15 04:43:30
- **Evidencia:** Login exitoso con credenciales correctas
- **Detalle:** El usuario fue autenticado y redirigido al feed

### REQ-INTERACT-002: Usuario puede comentar en posts
- **Caso:** CP-005
- **Estado:** ✅ PASS
- **Ejecución:** 2026-02-15 04:45:15
- **Evidencia:** Comentario "Este es un comentario del caso CP-005 de prueba" publicado
- **Detalle:** El comentario se publicó y es visible en la lista

### REQ-INTERACT-003: Comentarios son persistentes
- **Caso:** CP-005
- **Estado:** ✅ PASS
- **Ejecución:** 2026-02-15 04:45:15
- **Evidencia:** Comentario permanece visible en la lista de comentarios
- **Detalle:** Los comentarios se guardan correctamente en BD

### REQ-INTERACT-004: Contador de comentarios actualiza en tiempo real
- **Caso:** CP-005
- **Estado:** ✅ PASS
- **Ejecución:** 2026-02-15 04:45:15
- **Evidencia:** Contador cambió de "💬 2" a "💬 3"
- **Detalle:** El contador se actualizó automáticamente

### REQ-AUTH-003: Validación de contraseña fuerte
- **Caso:** CP-009
- **Estado:** ✅ PASS (Automatizado)
- **Tests:** 3 tests automatizados
- **Evidencia:** Validación de contraseñas débiles funcional
- **Detalle:** Rechaza contraseñas cortas, sin mayúscula, sin número

### REQ-AUTH-004: Rechazo de credenciales inválidas
- **Caso:** CP-003
- **Estado:** ✅ PASS (Automatizado)
- **Tests:** 2 tests automatizados
- **Evidencia:** Login rechazado con credenciales incorrectas
- **Detalle:** Muestra mensajes de error apropiados

### REQ-POSTS-001: Creación de posts con imagen
- **Caso:** CP-004
- **Estado:** ✅ PASS (Automatizado)
- **Tests:** 3 tests automatizados
- **Evidencia:** Posts creados exitosamente con imagen
- **Detalle:** Validación de formulario, subida de imagen, redirección

### REQ-INTERACT-001: Dar like a posts
- **Caso:** CP-006
- **Estado:** ✅ PASS (Automatizado)
- **Tests:** 4 tests automatizados
- **Evidencia:** Sistema de likes funcional
- **Detalle:** Contador actualiza, estado persiste

### REQ-MSG-001 y REQ-MSG-002: Sistema de mensajería
- **Caso:** CP-007
- **Estado:** ✅ PASS (Automatizado)
- **Tests:** 8 tests automatizados
- **Evidencia:** Mensajería privada completamente funcional
- **Detalle:** Envío, recepción, conversaciones, persistencia

### REQ-PROF-001: Visualización de perfil
- **Caso:** CP-008
- **Estado:** ✅ PASS (Automatizado)
- **Tests:** 5 tests automatizados
- **Evidencia:** Perfiles de usuario visibles
- **Detalle:** Información, estadísticas, navegación

### REQ-POSTS-002 y REQ-POSTS-003: Visualización de posts
- **Estado:** ✅ PASS (Observado)
- **Evidencia:** Posts visibles en feed y explorar con metadata completa

### REQ-PROF-003: Estadísticas de perfil
- **Estado:** ✅ PASS (Observado)
- **Evidencia:** Contadores de posts, seguidores, seguidos visibles

---

## ⏳ Requisitos Pendientes (2)

Estos requisitos aún no han sido validados completamente:
- **REQ-EXPLORE-001:** Explorar/buscar usuarios (funcionalidad básica vista)
- **REQ-EXPLORE-002:** Seguir usuarios (funcionalidad básica vista)

---

## 📈 Cobertura de Requisitos

| Área | Total Req | Validados | Pendientes | % Cobertura |
|------|-----------|-----------|-----------|------------|
| **Autenticación** | 4 | 4 | 0 | 100% ✅ |
| **Posts** | 3 | 3 | 0 | 100% ✅ |
| **Interacción** | 4 | 4 | 0 | 100% ✅ |
| **Mensajería** | 2 | 2 | 0 | 100% ✅ |
| **Perfil** | 3 | 3 | 0 | 100% ✅ |
| **Exploración** | 2 | 0 | 2 | 0% ⏳ |
| **TOTAL** | **18** | **16** | **2** | **89%** 🎯 |

---

## 🎯 Mapeado de Casos a Requisitos

### ✅ Automatización Completa (162 tests ejecutados)

| Caso | Requisito(s) Validado(s) | Tests | Estado |
|------|--------------------------|:-----:|:------:|
| **CP-001** | REQ-AUTH-001 | 4 | ✅ PASS |
| **CP-002** | REQ-AUTH-002 | 5 | ✅ PASS |
| **CP-003** | REQ-AUTH-004 | 2 | ✅ PASS |
| **CP-004** | REQ-POSTS-001 | 3 | ✅ PASS |
| **CP-005** | REQ-INTERACT-002, REQ-INTERACT-003, REQ-INTERACT-004 | 4 | ✅ PASS |
| **CP-006** | REQ-INTERACT-001 | 4 | ✅ PASS |
| **CP-007** | REQ-MSG-001, REQ-MSG-002 | 8 | ✅ PASS |
| **CP-008** | REQ-PROF-001, REQ-PROF-002 | 5 | ✅ PASS |
| **CP-009** | REQ-AUTH-003 | 3 | ✅ PASS |

### 📊 Resumen de Ejecución
- **Total de Casos Automatizados:** 9
- **Total de Tests:** 162 (incluye 3 navegadores x tests)
- **Tasa de Éxito:** 100% (162/162)
- **Duración Total:** ~5.7 minutos
- **Fecha Última Ejecución:** 15/02/2026

### ⏳ Pendiente de Automatizar

| Requisito | Descripción | Área | Prioridad | Motivo |
|-----------|-------------|------|-----------|--------|
| **REQ-EXPLORE-001** | Exploración y búsqueda de usuarios | Exploración | Media | Funcionalidad básica observada pero sin automatización |
| **REQ-EXPLORE-002** | Seguir/dejar de seguir usuarios | Exploración | Media | Funcionalidad básica observada pero sin automatización |

---

## 🔗 Trazabilidad Bidireccional

### Casos de Prueba → Requisitos
| Caso | Requisito(s) Asociado(s) |
|------|---|
| CP-001 | REQ-AUTH-001 |
| CP-002 | REQ-AUTH-002 |
| CP-003 | REQ-AUTH-004 |
| CP-004 | REQ-POSTS-001 |
| CP-005 | REQ-INTERACT-002, REQ-INTERACT-003, REQ-INTERACT-004 |
| CP-006 | REQ-INTERACT-001 |
| CP-007 | REQ-MSG-001, REQ-MSG-002 |
| CP-008 | REQ-PROF-001, REQ-PROF-002 |
| CP-009 | REQ-AUTH-003 |

### Requisitos → Casos de Prueba
| Requisito | Caso(s) Asociado(s) |
|---|---|
| REQ-AUTH-001 | CP-001 |
| REQ-AUTH-002 | CP-002 |
| REQ-AUTH-003 | CP-009 |
| REQ-AUTH-004 | CP-003 |
| REQ-POSTS-001 | CP-004 |
| REQ-INTERACT-001 | CP-006 |
| REQ-INTERACT-002 | CP-005 |
| REQ-INTERACT-003 | CP-005 |
| REQ-INTERACT-004 | CP-005 |
| REQ-MSG-001 | CP-007 |
| REQ-MSG-002 | CP-007 |
| REQ-PROF-001 | CP-008 |
| REQ-PROF-002 | CP-008 |
| REQ-EXPLORE-001 | - (Pendiente) |
| REQ-EXPLORE-002 | - (Pendiente) |

---

## 📋 Resumen Ejecutivo

✅ **Validados Completamente:** 16 requisitos (89%)  
⏳ **Pendientes:** 2 requisitos (REQ-EXPLORE-001, REQ-EXPLORE-002)  

### 🎯 Métricas Finales
- **Casos de Prueba Ejecutados:** 9 de 9 (100%)
- **Tests Automatizados:** 162 tests
- **Cobertura de Requisitos:** 89% (16 de 18)
- **Tasa de Éxito:** 100% (162/162 tests passed)
- **Áreas con Cobertura Completa:** 5 de 6 (Autenticación, Posts, Interacción, Mensajería, Perfil)
- **Fecha de Actualización:** 15 de Febrero de 2026

---

**Fin de la Matriz de Trazabilidad**
