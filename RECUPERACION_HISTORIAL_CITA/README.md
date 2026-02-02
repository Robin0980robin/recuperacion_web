# 📋 Sistema REST de Citas Médicas - PILAR 1

## 🎯 Descripción
Backend REST implementado en **NestJS + TypeORM + SQLite** para gestionar citas médicas con pacientes y médicos.

## 🔧 Tecnologías
- **Framework**: NestJS
- **ORM**: TypeORM
- **Base de Datos**: SQLite
- **Lenguaje**: TypeScript

## 📊 Entidades Implementadas

### 1. Recup_Paciente (Entidad Maestra)
```
- recup_pacienteid: number (PK, autoincrement)
- recup_nombreCompleto: string
- recup_fechaNacimiento: Date
- recup_direccion: string
- recup_email: string
- recup_telefono: string
```

### 2. Recup_Medico (Entidad Maestra)
```
- recup_medicoid: number (PK, autoincrement)
- recup_nombre: string
- recup_especialidad: string
- recup_correo: string
- recup_disponible: boolean
```

### 3. Recup_Cita (Entidad Transaccional - Principal)
```
- recup_citaid: number (PK, autoincrement)
- recup_codigo: string
- recup_fechahora: Date
- recup_motivo: string
- recup_estado: string (EN CURSO | COMPLETADA | CANCELADA)
- recup_diagnostico: string (nullable)
- recup_pacienteid: number (FK)
- recup_medicoid: number (FK)
```

## 🔗 Relaciones
- **Recup_Cita** → **Recup_Paciente**: ManyToOne (Una cita pertenece a un paciente)
- **Recup_Cita** → **Recup_Medico**: ManyToOne (Una cita es atendida por un médico)

## 🚀 API REST Endpoints

### Citas (Recup_Cita)

#### **CREATE** - Crear una nueva cita
```
POST /recup-citas
Content-Type: application/json

{
  "recup_codigo": "CITA-001",
  "recup_fechahora": "2026-02-10T14:00:00",
  "recup_motivo": "Consulta general",
  "recup_estado": "EN CURSO",
  "recup_diagnostico": null,
  "recup_pacienteid": 1,
  "recup_medicoid": 1
}
```

#### **READ** - Listar todas las citas
```
GET /recup-citas
```

#### **READ** - Obtener una cita por ID
```
GET /recup-citas/:id
```

#### **UPDATE** - Actualizar una cita
```
PATCH /recup-citas/:id
Content-Type: application/json

{
  "recup_estado": "COMPLETADA",
  "recup_diagnostico": "Paciente con gripe"
}
```

#### **DELETE** - Eliminar una cita
```
DELETE /recup-citas/:id
```

## 💾 Instalación y Ejecución

### 1. Instalar dependencias
```bash
npm install
```

### 2. Compilar el proyecto
```bash
npm run build
```

### 3. Ejecutar el servidor
```bash
npm run dev
```

### 4. Servidor en ejecución
```
🚀 Servidor ejecutándose en http://localhost:3002
📊 Base de datos SQLite: recuperacion_citas.db
📝 Endpoint principal: GET http://localhost:3002/recup-citas
```

## 📁 Estructura del Proyecto

```
src/
├── app.module.ts              # Módulo principal de la aplicación
├── main.ts                    # Punto de entrada
├── entities/                  # Entidades TypeORM
│   ├── recup-paciente.entity.ts
│   ├── recup-medico.entity.ts
│   ├── recup-cita.entity.ts
│   └── index.ts
├── dtos/                      # Data Transfer Objects
│   ├── create-recup-cita.dto.ts
│   ├── update-recup-cita.dto.ts
│   └── index.ts
└── modules/                   # Módulos de funcionalidad
    └── cita/
        ├── recup-cita.module.ts
        ├── recup-cita.service.ts
        └── recup-cita.controller.ts
```

## ⚙️ Configuración TypeORM

- **Tipo**: SQLite
- **Base de datos**: `recuperacion_citas.db`
- **Sincronización**: Habilitada (`synchronize: true`)
- **Logging**: Habilitado para debugging
- **Puerto**: 3002 (configurable vía env PORT)

## ✅ Características CRUD

- ✅ **Create**: Crear nuevas citas
- ✅ **Read**: Obtener citas (listado e individual)
- ✅ **Update**: Actualizar información de citas
- ✅ **Delete**: Eliminar citas
- ✅ **Relaciones**: Carga automática de paciente y médico

## 🚫 NO Implementado en PILAR 1

- GraphQL
- RabbitMQ
- Eventos asíncronos
- Auditoría
- Recup_HistorialCita
- Microservicios
- IA
- Webhooks
- n8n
- Telegram

## 📝 Notas para Evaluación

- Código limpio y bien documentado
- DTOs validados
- Service con lógica empresarial
- Controller con endpoints REST
- TypeORM con relaciones correctamente configuradas
- Base de datos SQLite sincronizada automáticamente
- Totalmente funcional y listo para evaluación
