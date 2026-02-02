## 📋 EJEMPLOS DE REQUESTS PARA POSTMAN

### 1️⃣ CREAR PACIENTE

**Método**: `POST`  
**URL**: `http://localhost:3002/recup-pacientes`  
**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Body (raw - JSON)**:
```json
{
  "recup_cedula": "1350666474",
  "recup_nombreCompleto": "Juan Carlos Pérez García",
  "recup_fechaNacimiento": "1985-05-15",
  "recup_direccion": "Av. Principal 123, Manta",
  "recup_email": "juan.perez@email.com",
  "recup_telefono": "0999234567"
}
```

**Respuesta esperada** (201 Created):
```json
{
  "recup_pacienteid": 1,
  "recup_cedula": "1350666474",
  "recup_nombreCompleto": "Juan Carlos Pérez García",
  "recup_fechaNacimiento": "1985-05-15",
  "recup_direccion": "Av. Principal 123, Manta",
  "recup_email": "juan.perez@email.com",
  "recup_telefono": "0999234567"
}
```

---

### 2️⃣ CREAR OTRO PACIENTE

**Método**: `POST`  
**URL**: `http://localhost:3002/recup-pacientes`  
**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Body (raw - JSON)**:
```json
{
  "recup_cedula": "0987654321",
  "recup_nombreCompleto": "María Fernanda López Ruiz",
  "recup_fechaNacimiento": "1992-08-22",
  "recup_direccion": "Calle 10 # 45-67, Portoviejo",
  "recup_email": "maria.lopez@email.com",
  "recup_telefono": "0998765432"
}
```

---

### 3️⃣ CREAR MÉDICO

**Método**: `POST`  
**URL**: `http://localhost:3002/recup-medicos`  
**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Body (raw - JSON)**:
```json
{
  "recup_matricula": "MED-2024-001",
  "recup_nombre": "Dr. Roberto Sánchez",
  "recup_especialidad": "Medicina General",
  "recup_correo": "dr.sanchez@hospital.com",
  "recup_disponible": true
}
```

**Respuesta esperada** (201 Created):
```json
{
  "recup_medicoid": 1,
  "recup_matricula": "MED-2024-001",
  "recup_nombre": "Dr. Roberto Sánchez",
  "recup_especialidad": "Medicina General",
  "recup_correo": "dr.sanchez@hospital.com",
  "recup_disponible": true
}
```

---

### 4️⃣ CREAR OTRO MÉDICO

**Método**: `POST`  
**URL**: `http://localhost:3002/recup-medicos`  
**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Body (raw - JSON)**:
```json
{
  "recup_matricula": "MED-2024-002",
  "recup_nombre": "Dra. Sandra Morales",
  "recup_especialidad": "Cardiología",
  "recup_correo": "dra.morales@hospital.com",
  "recup_disponible": true
}
```

---

### 5️⃣ CREAR CITA

**Método**: `POST`  
**URL**: `http://localhost:3002/recup-citas`  
**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Body (raw - JSON)**:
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

**Respuesta esperada** (201 Created):
```json
{
  "recup_citaid": 1,
  "recup_codigo": "CITA-2024-001",
  "recup_fechahora": "2026-02-15T10:00:00",
  "recup_motivo": "Consulta de rutina",
  "recup_estado": "EN CURSO",
  "recup_diagnostico": null,
  "recup_pacienteid": 1,
  "recup_medicoid": 1
}
```

---

### 6️⃣ CREAR OTRA CITA

**Método**: `POST`  
**URL**: `http://localhost:3002/recup-citas`  
**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Body (raw - JSON)**:
```json
{
  "recup_codigo": "CITA-2024-002",
  "recup_fechahora": "2026-02-16T14:30:00",
  "recup_motivo": "Evaluación cardíaca",
  "recup_estado": "EN CURSO",
  "recup_diagnostico": null,
  "recup_pacienteid": 2,
  "recup_medicoid": 2
}
```

### 6️⃣ CREAR OTRA CITA
```json
{
  "recup_codigo": "CITA-2024-003",
  "recup_fechahora": "2026-02-17T15:20:00",
  "recup_motivo": "Consulta de rutina",
  "recup_estado": "EN CURSO",
  "recup_diagnostico": null,
  "recup_pacienteid": 3,
  "recup_medicoid": 3
}
```
---

### 7️⃣ LISTAR TODAS LAS CITAS (OBLIGATORIO)

**Método**: `GET`  
**URL**: `http://localhost:3002/recup-citas`  
**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Body**: Ninguno

**Respuesta esperada** (200 OK):
```json
[
  {
    "recup_citaid": 1,
    "recup_codigo": "CITA-2024-001",
    "recup_fechahora": "2026-02-15T10:00:00",
    "recup_motivo": "Consulta de rutina",
    "recup_estado": "EN CURSO",
    "recup_diagnostico": null,
    "recup_pacienteid": 1,
    "recup_medicoid": 1,
    "recup_paciente": {
      "recup_pacienteid": 1,
      "recup_cedula": "1350666474",
      "recup_nombreCompleto": "Juan Carlos Pérez García",
      "recup_fechaNacimiento": "1985-05-15",
      "recup_direccion": "Av. Principal 123, Manta",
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
  },
  {
    "recup_citaid": 2,
    "recup_codigo": "CITA-2024-002",
    "recup_fechahora": "2026-02-16T14:30:00",
    "recup_motivo": "Evaluación cardíaca",
    "recup_estado": "EN CURSO",
    "recup_diagnostico": null,
    "recup_pacienteid": 2,
    "recup_medicoid": 2,
    "recup_paciente": {
      "recup_pacienteid": 2,
      "recup_cedula": "0987654321",
      "recup_nombreCompleto": "María Fernanda López Ruiz",
      "recup_fechaNacimiento": "1992-08-22",
      "recup_direccion": "Calle 10 # 45-67, Portoviejo",
      "recup_email": "maria.lopez@email.com",
      "recup_telefono": "0998765432"
    },
    "recup_medico": {
      "recup_medicoid": 2,
      "recup_matricula": "MED-2024-002",
      "recup_nombre": "Dra. Sandra Morales",
      "recup_especialidad": "Cardiología",
      "recup_correo": "dra.morales@hospital.com",
      "recup_disponible": true
    }
  }
]
```

---

### 8️⃣ OBTENER CITA POR ID

**Método**: `GET`  
**URL**: `http://localhost:3002/recup-citas/1`  
**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Body**: Ninguno

**Respuesta esperada** (200 OK):
```json
{
  "recup_citaid": 1,
  "recup_codigo": "CITA-2024-001",
  "recup_fechahora": "2026-02-15T10:00:00",
  "recup_motivo": "Consulta de rutina",
  "recup_estado": "EN CURSO",
  "recup_diagnostico": null,
  "recup_pacienteid": 1,
  "recup_medicoid": 1,
  "recup_paciente": {
    "recup_pacienteid": 1,
    "recup_cedula": "1350666474",
    "recup_nombreCompleto": "Juan Carlos Pérez García",
    "recup_fechaNacimiento": "1985-05-15",
    "recup_direccion": "Av. Principal 123, Manta",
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
```

---

### 9️⃣ ACTUALIZAR CITA

**Método**: `PATCH`  
**URL**: `http://localhost:3002/recup-citas/1`  
**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Body (raw - JSON)**:
```json
{
  "recup_estado": "COMPLETADA",
  "recup_diagnostico": "Paciente en buen estado. Se recomienda control en 3 meses."
}
```

**Respuesta esperada** (200 OK):
```json
{
  "recup_citaid": 1,
  "recup_codigo": "CITA-2024-001",
  "recup_fechahora": "2026-02-15T10:00:00",
  "recup_motivo": "Consulta de rutina",
  "recup_estado": "COMPLETADA",
  "recup_diagnostico": "Paciente en buen estado. Se recomienda control en 3 meses.",
  "recup_pacienteid": 1,
  "recup_medicoid": 1,
  "recup_paciente": {
    "recup_pacienteid": 1,
    "recup_cedula": "1350666474",
    "recup_nombreCompleto": "Juan Carlos Pérez García",
    "recup_fechaNacimiento": "1985-05-15",
    "recup_direccion": "Av. Principal 123, Manta",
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
```

---

### 🔟 CANCELAR CITA

**Método**: `PATCH`  
**URL**: `http://localhost:3002/recup-citas/2`  
**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Body (raw - JSON)**:
```json
{
  "recup_estado": "CANCELADA"
}
```

**Respuesta esperada** (200 OK):
```json
{
  "recup_citaid": 2,
  "recup_codigo": "CITA-2024-002",
  "recup_fechahora": "2026-02-16T14:30:00",
  "recup_motivo": "Evaluación cardíaca",
  "recup_estado": "CANCELADA",
  "recup_diagnostico": null,
  "recup_pacienteid": 2,
  "recup_medicoid": 2,
  "recup_paciente": {
    "recup_pacienteid": 2,
    "recup_cedula": "0987654321",
    "recup_nombreCompleto": "María Fernanda López Ruiz",
    "recup_fechaNacimiento": "1992-08-22",
    "recup_direccion": "Calle 10 # 45-67, Portoviejo",
    "recup_email": "maria.lopez@email.com",
    "recup_telefono": "0998765432"
  },
  "recup_medico": {
    "recup_medicoid": 2,
    "recup_matricula": "MED-2024-002",
    "recup_nombre": "Dra. Sandra Morales",
    "recup_especialidad": "Cardiología",
    "recup_correo": "dra.morales@hospital.com",
    "recup_disponible": true
  }
}
```

---

### 1️⃣1️⃣ ELIMINAR CITA

**Método**: `DELETE`  
**URL**: `http://localhost:3002/recup-citas/2`  
**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Body**: Ninguno

**Respuesta esperada** (200 OK):
```json
{
  "message": "Cita con ID 2 eliminada exitosamente"
}
```

---

## 📝 NOTAS IMPORTANTES

1. **IDs**: En los ejemplos usamos IDs 1 y 2, pero estos pueden cambiar según el orden de creación.
2. **Cédula**: Es OBLIGATORIA en Recup_Paciente (nuevo campo).
3. **Matrícula**: Es OBLIGATORIA en Recup_Medico (nuevo campo).
4. **Estado de Cita**: Valores válidos: `EN CURSO`, `COMPLETADA`, `CANCELADA`
5. **Fechas**: Usar formato ISO 8601: `YYYY-MM-DDTHH:mm:ss`
6. **Base de datos**: Se sincroniza automáticamente con SQLite.

---

## 🔄 ORDEN RECOMENDADO DE PRUEBAS

1. Crear Paciente 1
2. Crear Paciente 2
3. Crear Médico 1
4. Crear Médico 2
5. Crear Cita 1 (Paciente 1 + Médico 1)
6. Crear Cita 2 (Paciente 2 + Médico 2)
7. Listar todas las citas
8. Obtener cita por ID
9. Actualizar cita
10. Cancelar cita
11. Eliminar cita

---

## ⚙️ CONFIGURACIÓN EN POSTMAN

### Crear una colección:

1. **Nuevo** → **Colección**
2. Nombre: `Citas Médicas - PILAR 1`
3. Añadir cada request arriba manualmente

### O importar como JSON:

Si Postman soporta import de raw requests, puede copiar cada Body y Headers desde aquí.

---

**Último actualizado**: 2 de Febrero de 2026  
**Versión**: 1.1 (Con atributos recup_cedula y recup_matricula)
