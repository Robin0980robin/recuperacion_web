# 📊 GraphQL Gateway - Ejemplos de Queries

## 🚀 Introducción

Este documento contiene ejemplos de queries GraphQL para testear el Gateway en Apollo Playground.

**Acceso**: http://localhost:3001/graphql

---

## 📝 Query 1: Obtener Todas las Citas

Listar **todas las citas** con información del paciente y médico asignado.

```graphql
query {
  citas {
    recup_citaid
    recup_codigo
    recup_fechahora
    recup_motivo
    recup_estado
    recup_diagnostico
    recup_paciente {
      recup_pacienteid
      recup_cedula
      recup_nombreCompleto
      recup_email
      recup_telefono
    }
    recup_medico {
      recup_medicoid
      recup_matricula
      recup_nombre
      recup_especialidad
      recup_correo
      recup_disponible
    }
  }
}
```

### Respuesta Esperada:
```json
{
  "data": {
    "citas": [
      {
        "recup_citaid": 1,
        "recup_codigo": "CITA-2024-001",
        "recup_fechahora": "2026-02-15T10:00:00",
        "recup_motivo": "Consulta de rutina",
        "recup_estado": "EN CURSO",
        "recup_diagnostico": null,
        "recup_paciente": {
          "recup_pacienteid": 1,
          "recup_cedula": "1350666474",
          "recup_nombreCompleto": "Juan Carlos Pérez García",
          "recup_email": "juan.perez@email.com",
          "recup_telefono": "0999234567"
        },
        "recup_medico": {
          "recup_medicoid": 1,
          "recup_matricula": "MED-2024-001",
          "recup_nombre": "Dr. Roberto Sánchez",
          "recup_especialidad": "Medicina General",
          "recup_correo": "dr.sanchez@hospital.com",
          "recup_disponible": true
        }
      }
    ]
  }
}
```

---

## 📝 Query 2: Filtrar Citas por Estado (EN CURSO)

**Query con filtro**: Obtener solo citas en estado **EN CURSO**.

```graphql
query {
  citasPorEstado(estado: "EN CURSO") {
    recup_citaid
    recup_codigo
    recup_fechahora
    recup_motivo
    recup_estado
    recup_paciente {
      recup_nombreCompleto
      recup_cedula
    }
    recup_medico {
      recup_nombre
      recup_especialidad
    }
  }
}
```

### Respuesta Esperada:
```json
{
  "data": {
    "citasPorEstado": [
      {
        "recup_citaid": 1,
        "recup_codigo": "CITA-2024-001",
        "recup_fechahora": "2026-02-15T10:00:00",
        "recup_motivo": "Consulta de rutina",
        "recup_estado": "EN CURSO",
        "recup_paciente": {
          "recup_nombreCompleto": "Juan Carlos Pérez García",
          "recup_cedula": "1350666474"
        },
        "recup_medico": {
          "recup_nombre": "Dr. Roberto Sánchez",
          "recup_especialidad": "Medicina General"
        }
      }
    ]
  }
}
```

---

## 📝 Query 3: Filtrar Citas por Estado (COMPLETADA)

Obtener citas **completadas**.

```graphql
query {
  citasPorEstado(estado: "COMPLETADA") {
    recup_codigo
    recup_estado
    recup_diagnostico
    recup_paciente {
      recup_nombreCompleto
    }
    recup_medico {
      recup_nombre
    }
  }
}
```

---

## 📝 Query 4: Filtrar Citas por Estado (CANCELADA)

Obtener citas **canceladas**.

```graphql
query {
  citasPorEstado(estado: "CANCELADA") {
    recup_citaid
    recup_codigo
    recup_estado
    recup_fechahora
    recup_motivo
  }
}
```

---

## 📝 Query 5: Reporte de Agregación (Estadísticas Completas)

Obtener **reporte con agregaciones**: total de citas, citas por estado, y lista completa.

```graphql
query {
  citasReporte {
    totalCitas
    citasEnCurso
    citasCompletadas
    citasCanceladas
    citas {
      recup_citaid
      recup_codigo
      recup_fechahora
      recup_estado
      recup_paciente {
        recup_nombreCompleto
        recup_cedula
      }
      recup_medico {
        recup_nombre
        recup_especialidad
      }
    }
  }
}
```

### Respuesta Esperada:
```json
{
  "data": {
    "citasReporte": {
      "totalCitas": 2,
      "citasEnCurso": 1,
      "citasCompletadas": 0,
      "citasCanceladas": 0,
      "citas": [
        {
          "recup_citaid": 1,
          "recup_codigo": "CITA-2024-001",
          "recup_fechahora": "2026-02-15T10:00:00",
          "recup_estado": "EN CURSO",
          "recup_paciente": {
            "recup_nombreCompleto": "Juan Carlos Pérez García",
            "recup_cedula": "1350666474"
          },
          "recup_medico": {
            "recup_nombre": "Dr. Roberto Sánchez",
            "recup_especialidad": "Medicina General"
          }
        }
      ]
    }
  }
}
```

---

## 📝 Query 6: Reporte Simplificado (Solo Números)

Obtener solo las **estadísticas numéricas** sin detalles de citas.

```graphql
query {
  citasReporte {
    totalCitas
    citasEnCurso
    citasCompletadas
    citasCanceladas
  }
}
```

### Respuesta Esperada:
```json
{
  "data": {
    "citasReporte": {
      "totalCitas": 2,
      "citasEnCurso": 1,
      "citasCompletadas": 0,
      "citasCanceladas": 0
    }
  }
}
```

---

## 📝 Query 7: Obtener Solo Información de Pacientes en Citas

```graphql
query {
  citas {
    recup_codigo
    recup_paciente {
      recup_pacienteid
      recup_cedula
      recup_nombreCompleto
      recup_fechaNacimiento
      recup_email
      recup_telefono
    }
  }
}
```

---

## 📝 Query 8: Obtener Solo Información de Médicos en Citas

```graphql
query {
  citas {
    recup_codigo
    recup_medico {
      recup_medicoid
      recup_matricula
      recup_nombre
      recup_especialidad
      recup_correo
      recup_disponible
    }
  }
}
```

---

## 📝 Query 9: Citas con Diagnóstico (Campos Opcionales)

Listar citas incluyendo diagnóstico (si existe).

```graphql
query {
  citas {
    recup_citaid
    recup_codigo
    recup_motivo
    recup_estado
    recup_diagnostico
    recup_fechahora
  }
}
```

---

## 📝 Query 10: Citas Filtradas Minimalista

Obtener solo datos esenciales de citas filtradas.

```graphql
query {
  citasPorEstado(estado: "EN CURSO") {
    recup_codigo
    recup_motivo
    recup_paciente {
      recup_nombreCompleto
    }
    recup_medico {
      recup_nombre
    }
  }
}
```

---

## 🔗 Diferencias entre Queries

| Query | Propósito | Filtrado |
|-------|-----------|----------|
| `citas` | Listar todas las citas | No |
| `citasPorEstado` | Filtrar por estado | Sí (EN CURSO, COMPLETADA, CANCELADA) |
| `citasReporte` | Estadísticas y agregación | No (incluye análisis) |

---

## 🛠️ Notas de Uso

1. **Sin TypeORM**: El Gateway NO accede directamente a la base de datos
2. **Consume REST API**: Todas las queries consumen `http://localhost:3002/recup-citas`
3. **Filtrado en Memoria**: Los filtros se aplican en el Gateway, NO en la base de datos
4. **GraphQL Studio**: Abierto en `http://localhost:3001/graphql`
5. **Introspection**: Habilitado para explorar el esquema en tiempo real

---

## ⚡ Ejecución Rápida

### Paso 1: Asegurar que Backend REST está corriendo
```bash
cd RECUPERACION_HISTORIAL_CITA
npm run dev
```

### Paso 2: Iniciar Gateway GraphQL en otra terminal
```bash
cd RECUPERACION_GRAPHQL_GATEWAY
npm run dev
```

### Paso 3: Abrir Apollo Playground
```
http://localhost:3001/graphql
```

### Paso 4: Copiar una query del documento y ejecutar

---

## 📚 Esquema GraphQL Disponible

El esquema completo está disponible en Apollo Studio al ejecutar:
```
http://localhost:3001/graphql
```

Botón "Docs" → Explora tipos y queries disponibles.

---

**Última actualización**: 2 de Febrero de 2026  
**Versión**: GraphQL Gateway v1.0
