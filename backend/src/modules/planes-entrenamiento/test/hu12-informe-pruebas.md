# Informe de Pruebas Unitarias — HU-12: Inactivar plan de entrenamiento

**Módulo:** `planes-entrenamiento`  
**Archivo de pruebas:** `backend/src/modules/planes-entrenamiento/test/hu12.spec.ts`  
**Metodología:** Testing unitario real con ciclo TDD (Red → Green), repositorio en memoria (`InMemoryPlanEntrenamientoRepository`), agregados reales (`PlanEntrenamiento`, `Rutina`, `ItemRutina`, Value Objects) y verificación de consulta TypeORM (`PlanTypeOrmRepository`).

---

## 1. Resumen de Resultados (Antes vs. Después)

### 1.1 Línea base global del backend (Fase 0 — antes de escribir HU-12)
Comando ejecutado: `npx jest --no-cache`

| Métrica | Valor inicial | Observaciones |
| --- | --- | --- |
| Suites totales | 10 | 7 pasaron, 3 fallaron (`70.0%`) |
| Tests totales | 46 | 43 pasaron, 1 falló, 2 skipped (`93.5%`) |
| Fallas preexistentes | 3 suites | `hu12.spec.ts` (vacío), `app.controller.spec.ts` (vacío) y `hu06-registrar-ejercicio.spec.ts` (`CP-006-03`) |

### 1.2 Ciclo TDD de HU-12 (`hu12.spec.ts`)
Comando ejecutado: `npx jest src/modules/planes-entrenamiento/test/hu12.spec.ts --no-cache`

| Fase | Suites | Tests HU-12 | Casos CP-012 (01 al 07) | Porcentaje |
| --- | --- | --- | --- | --- |
| **Fase 1 (Red — código sin modificar)** | 0 / 1 | 4 / 8 pasaron (4 fallaron) | 3 / 7 pasaron (`CP-012-01..03`) | `50.0%` tests (`42.9%` CP) |
| **Fase 3 (Green — tras correcciones)** | **1 / 1** | **8 / 8 pasaron (0 fallaron)** | **7 / 7 pasaron** | **`100%`** |

### 1.3 Regresión global y compilación (Fase 3 — después de los cambios)
- `npx tsc --noEmit`: **0 errores de compilación** en todo el backend.
- `npx jest --no-cache`: **8 / 10 suites pasaron (`80.0%`)**, **51 / 54 tests pasaron (`94.4%`)**, 1 falló (preexistente `CP-006-03` en `ejercicios`), 2 skipped (preexistentes). **Cero regresiones** provocadas por los cambios de `planes-entrenamiento`.

---

## 2. Matriz de Trazabilidad (`CP-012` ↔ `CA-12`)

| Caso | Criterio | Escenario probado | Estado Red (Fase 1) | Estado Green (Fase 3) | Evidencia principal verificada |
| --- | --- | --- | --- | --- | --- |
| `CP-012-01` | `CA-12.1` | Inactivación de un plan activo y persistencia | PASS | **PASS** | `PlanEntrenamiento.getEstado() === 'INACTIVO'` y `guardarCalls === 1` |
| `CP-012-02` | `CA-12.1` | Cancelación de la inactivación en confirmación | PASS | **PASS** | Sin llamada a `InactivarPlanEntrenamientoUseCase`, estado `ACTIVO`, `guardarCalls === 0` |
| `CP-012-03` | `CA-12.1` | Ocultamiento de planes inactivos al alumno | PASS | **PASS** | `ObtenerPlanActivoUseCase` devuelve `null` si el plan está `INACTIVO` |
| `CP-012-04` | `CA-12.2` | Consulta de planes inactivos por el profesor | **FAIL** (`buscarTodosInactivos` inexistente) | **PASS** | `ObtenerPlanesInactivosUseCase` devuelve únicamente los planes `INACTIVO` |
| `CP-012-05` | `CA-12.2` | Exclusión de planes activos en sección de inactivos | **FAIL** (`buscarTodosInactivos` inexistente) | **PASS** | Mezcla `ACTIVO` + `INACTIVO`: excluye los `ACTIVO` de la respuesta |
| `CP-012-06` | `CA-12.1` | Validación de re-inactivación de un plan ya inactivo | **FAIL** (resolvía sin error) | **PASS** | Lanza `PlanYaInactivoException` y `guardarCalls === 0` |
| `CP-012-07` | `CA-12.3` | Consulta de rutinas asociadas a planes inactivos | **FAIL** (`buscarTodosInactivos` inexistente) | **PASS** | `PlanResponse` incluye 3 rutinas con ítems; `PlanTypeOrmRepository.buscarTodosInactivos()` invoca `relations: { rutinas: { items: true } }` |
| `CP-012-Error` | Borde | Inactivar un plan inexistente | PASS | **PASS** | Lanza `PlanNoEncontradoException` |

---

## 3. Defectos Reales Detectados y Correcciones Aplicadas

Durante la fase **Red** se detectaron dos defectos reales respecto a los criterios de aceptación de HU-12:

1. **Re-inactivación silenciosa en dominio (`CP-012-06`):**
   - **Problema:** `PlanEntrenamiento.inactivar()` sobrescribía `this.props.estado = EstadoPlan.INACTIVO` sin validar el estado previo.
   - **Solución (DDD — Domain):** Se creó la excepción de dominio `PlanYaInactivoException` en `backend/src/modules/planes-entrenamiento/domain/exceptions/plan-ya-inactivo.exception.ts` (hereda de `DomainException`) y se validó `if (this.props.estado === EstadoPlan.INACTIVO)` dentro de `PlanEntrenamiento.inactivar()` en `backend/src/modules/planes-entrenamiento/domain/entities/plan-entrenamiento.entity.ts`.

2. **Falta de caso de uso y consulta de planes inactivos con sus rutinas (`CP-012-04`, `CP-012-05`, `CP-012-07`):**
   - **Problema:** No existía un método en `PlanEntrenamientoRepository` ni en `PlanTypeOrmRepository` ni un Use Case para obtener planes inactivos junto con sus rutinas e ítems.
   - **Solución (Hexagonal + Use Case único `execute`):**
     - Puerto de repositorio (`backend/src/modules/planes-entrenamiento/domain/repositories/plan-entrenamiento.repository.ts`): agregado `buscarTodosInactivos(): Promise<PlanEntrenamiento[]>` al final de la interfaz.
     - Adaptador TypeORM (`backend/src/modules/planes-entrenamiento/infrastructure/adapters/out/persistence/plan-entrenamiento.typeorm.repository.ts`): agregado `buscarTodosInactivos()` al final de la clase usando `where: { estado: 'INACTIVO' }` y `relations: { rutinas: { items: true } }`.
     - Nuevo Use Case (`backend/src/modules/planes-entrenamiento/application/use-cases/obtener-planes-inactivos/obtener-planes-inactivos.use-case.ts` + `obtener-planes-inactivos.query.ts`): inyecta `PLAN_ENTRENAMIENTO_REPOSITORY` y `RELOJ_PORT`, y mapea mediante `PlanResponse.desdeDominio(...)` incluyendo `rutinas` e `items`.
     - Adaptador HTTP y Módulo (`planes-entrenamiento.controller.ts` y `planes-entrenamiento.module.ts`): agregado endpoint `GET /planes-entrenamiento/inactivos` al final del controlador y registrado `ObtenerPlanesInactivosUseCase` al final de `providers`.

---

## 4. Deuda Técnica Observada (Fuera de Alcance de esta Entrega)

- **Relaciones en `PlanTypeOrmFinder` (`backend/src/modules/planes-entrenamiento/infrastructure/adapters/out/persistence/plan.typeorm.finder.ts`):**
  Se observó que `buscarPorId` y `listarPorAlumno` consultan `PlanEntrenamientoOrmEntity` sin especificar `relations: { rutinas: { items: true } }` (y la relación `rutinas` en `PlanEntrenamientoOrmEntity` no es `eager`). No se modificó este archivo por estar fuera del alcance acordado, pero conviene corregirlo si se utiliza `GET /planes-entrenamiento/alumno/:alumnoId` esperando las rutinas cargadas.
- **Suites preexistentes fuera de `planes-entrenamiento`:**
  `src/app.controller.spec.ts` está vacío y `src/modules/ejercicios/test/hu06-registrar-ejercicio.spec.ts` presenta una falla en `CP-006-03`.

---

## 5. Próximo Paso: Integración y Carga (k6 + TiDB de Prueba)

Las pruebas de integración con **k6** quedan pendientes para una etapa posterior. Cuando se implementen contra la base de datos de prueba en TiDB Cloud:
- Utilizar exclusivamente variables de entorno (`TIDB_HOST`, `TIDB_PORT`, `TIDB_USER`, `TIDB_PASSWORD`, `TIDB_DATABASE`, `TIDB_ENABLE_SSL`) en el entorno de ejecución del backend, sin versionar credenciales en código ni documentos.
- Cubrir el flujo HTTP completo sobre `/planes-entrenamiento`:
  1. `PATCH /planes-entrenamiento/:id/inactivar` → `200` y segunda llamada `400/422` por `PlanYaInactivoException`.
  2. `GET /planes-entrenamiento/alumno/:alumnoId/activo` → `null`/sin plan activo tras inactivar.
  3. `GET /planes-entrenamiento/inactivos` → devuelve los planes `INACTIVO` con `rutinas` e `items` persistidos en TiDB.
