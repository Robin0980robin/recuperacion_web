# 🌱 GUÍA DE SEEDERS - PILAR 1

## ✅ Implementación Completada

Los seeders han sido implementados exitosamente para poblar la base de datos con datos iniciales de **Pacientes** y **Médicos**.

---

## 📦 ¿Qué son los Seeders?

Los seeders son scripts que insertan datos iniciales en la base de datos de forma automática. Esto permite:

- ✅ Tener datos de prueba listos para demostrar el CRUD de citas
- ✅ Evitar errores de claves foráneas al crear citas
- ✅ Facilitar pruebas en Postman sin crear manualmente pacientes y médicos
- ✅ Mantener consistencia en los datos de prueba

---

## 🗂️ Archivos Creados

### 1. `src/seeders/database.seeder.ts`
**Propósito**: Contiene la lógica para poblar Pacientes y Médicos

**Datos insertados**:
- **4 Pacientes** con cédulas, nombres, fechas de nacimiento, direcciones, emails y teléfonos
- **4 Médicos** con matrículas, nombres, especialidades, correos y disponibilidad

**Características**:
- ✅ Verificación de datos existentes (no duplica si ya existen)
- ✅ Mensajes informativos durante el proceso
- ✅ Datos realistas y coherentes

### 2. `src/seed.ts`
**Propósito**: Script ejecutable que inicializa la conexión a la base de datos y ejecuta el seeder

**Funcionalidad**:
- Configura DataSource de TypeORM
- Conecta a `recuperacion_citas.db`
- Ejecuta el seeder
- Cierra la conexión automáticamente

---

## 🚀 Cómo Ejecutar los Seeders

### Opción 1: Comando NPM (Recomendado)

```bash
npm run seed
```

**Salida esperada**:
```
🔌 Conectando a la base de datos...
✅ Conexión establecida
🌱 Iniciando seeders...
✅ Paciente creado: Juan Carlos Pérez García (Cédula: 1350666474)
✅ Paciente creado: María Fernanda López Ruiz (Cédula: 0987654321)
✅ Paciente creado: Carlos Eduardo Mendoza Torres (Cédula: 1234567890)
✅ Paciente creado: Ana Lucía Ramírez Vega (Cédula: 0912345678)
📊 Total de pacientes creados: 4
✅ Médico creado: Dr. Roberto Sánchez (Matrícula: MED-2024-001)
✅ Médico creado: Dra. Sandra Morales (Matrícula: MED-2024-002)
✅ Médico creado: Dr. Miguel Ángel Herrera (Matrícula: MED-2024-003)
✅ Médico creado: Dra. Patricia Gómez (Matrícula: MED-2024-004)
📊 Total de médicos creados: 4
✅ Seeders completados exitosamente
🎉 Proceso de seeding completado
🔌 Conexión cerrada
```

### Opción 2: Comando Directo

```bash
ts-node src/seed.ts
```

---

## 📊 Datos Poblados

### Pacientes Creados (4)

| ID | Cédula | Nombre | Fecha Nacimiento | Email |
|----|--------|--------|------------------|-------|
| 1 | 1350666474 | Juan Carlos Pérez García | 1985-05-15 | juan.perez@email.com |
| 2 | 0987654321 | María Fernanda López Ruiz | 1992-08-22 | maria.lopez@email.com |
| 3 | 1234567890 | Carlos Eduardo Mendoza Torres | 1978-11-30 | carlos.mendoza@email.com |
| 4 | 0912345678 | Ana Lucía Ramírez Vega | 1995-03-18 | ana.ramirez@email.com |

### Médicos Creados (4)

| ID | Matrícula | Nombre | Especialidad | Disponible |
|----|-----------|--------|--------------|------------|
| 1 | MED-2024-001 | Dr. Roberto Sánchez | Medicina General | ✅ Sí |
| 2 | MED-2024-002 | Dra. Sandra Morales | Cardiología | ✅ Sí |
| 3 | MED-2024-003 | Dr. Miguel Ángel Herrera | Pediatría | ✅ Sí |
| 4 | MED-2024-004 | Dra. Patricia Gómez | Dermatología | ❌ No |

---

## 🔄 Flujo de Trabajo Completo

### 1. Ejecutar Seeders (Primera vez)

```bash
npm run seed
```

### 2. Iniciar la Aplicación

```bash
npm run dev
```

### 3. Probar en Postman

Ahora puedes crear citas usando los IDs de los pacientes y médicos creados:

**Ejemplo de Body para Crear Cita**:
```json
{
  "recup_codigo": "CITA-2024-001",
  "recup_fechahora": "2026-02-15T10:00:00",
  "recup_motivo": "Consulta de rutina",
  "recup_estado": "EN CURSO",
  "recup_diagnostico": null,
  "recup_pacienteid": 1,
  "recup_medicoid": 1
}
```

**IDs válidos disponibles**:
- `recup_pacienteid`: 1, 2, 3, 4
- `recup_medicoid`: 1, 2, 3, 4

---

## ⚠️ Comportamiento del Seeder

### Si Ejecutas el Seeder Múltiples Veces

El seeder **NO duplicará** datos. Verificará si ya existen registros y mostrará:

```
⚠️  Ya existen pacientes en la base de datos. Saltando seed de pacientes.
⚠️  Ya existen médicos en la base de datos. Saltando seed de médicos.
```

### Para Resetear la Base de Datos

Si deseas limpiar y volver a poblar desde cero:

1. **Detener la aplicación** (Ctrl + C si está corriendo)
2. **Eliminar la base de datos**:
   ```bash
   rm recuperacion_citas.db
   ```
3. **Ejecutar el seeder nuevamente**:
   ```bash
   npm run seed
   ```

---

## 🎯 Ventajas de esta Implementación

✅ **Sin endpoints adicionales**: No se crearon rutas REST para Paciente ni Médico  
✅ **CRUD intacto**: El CRUD de recup_cita permanece sin modificaciones  
✅ **Datos realistas**: Cédulas, matrículas, nombres y datos coherentes  
✅ **Fácil ejecución**: Un solo comando (`npm run seed`)  
✅ **Idempotente**: Se puede ejecutar múltiples veces sin duplicar datos  
✅ **Mensajes informativos**: Retroalimentación clara durante la ejecución  
✅ **Claves foráneas funcionales**: IDs correctos para crear citas sin errores  

---

## 📝 Notas Importantes

1. **El seeder NO crea endpoints**: Solo inserta datos en la base de datos
2. **Los IDs son autoincrementales**: Comienzan desde 1, 2, 3, 4...
3. **La base de datos debe existir**: TypeORM la crea automáticamente con `synchronize: true`
4. **Compatible con SQLite**: Configurado para `recuperacion_citas.db`
5. **No afecta al CRUD**: El módulo de recup-cita sigue funcionando igual

---

## 🧪 Prueba Rápida en Postman

Después de ejecutar `npm run seed` y `npm run dev`, puedes probar:

### 1. Crear una Cita

**POST** `http://localhost:3002/recup-citas`

```json
{
  "recup_codigo": "CITA-2024-001",
  "recup_fechahora": "2026-02-15T10:00:00",
  "recup_motivo": "Consulta de rutina",
  "recup_estado": "EN CURSO",
  "recup_diagnostico": null,
  "recup_pacienteid": 1,
  "recup_medicoid": 1
}
```

### 2. Listar Todas las Citas

**GET** `http://localhost:3002/recup-citas`

Verás la cita con los datos completos del paciente y médico incluidos en la respuesta.

---

## 🔧 Troubleshooting

### Error: "SQLITE_CONSTRAINT: FOREIGN KEY constraint failed"

**Causa**: Los IDs de paciente o médico no existen.

**Solución**:
1. Verifica que ejecutaste `npm run seed`
2. Usa IDs válidos: 1, 2, 3, 4

### Error: "Cannot find module"

**Causa**: Dependencias no instaladas.

**Solución**:
```bash
npm install
```

### Base de Datos Vacía

**Causa**: El seeder no se ejecutó correctamente.

**Solución**:
```bash
npm run seed
```

---

## 📚 Referencias

- Archivo seeder: [src/seeders/database.seeder.ts](src/seeders/database.seeder.ts)
- Script ejecutable: [src/seed.ts](src/seed.ts)
- Comando NPM: `npm run seed`
- Ejemplos Postman: [POSTMAN_EXAMPLES.md](POSTMAN_EXAMPLES.md)

---

**Última actualización**: 2 de Febrero de 2026  
**Versión**: PILAR 1 v1.2 (Con seeders implementados)
