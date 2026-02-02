#  Microservicio de Auditoría - Historial de Citas

Microservicio NestJS que escucha eventos de cambio de estado de citas médicas vía RabbitMQ y persiste automáticamente el historial en una base de datos SQLite independiente.

---

##  Estructura del Proyecto

```
RECUPERACION_MICROSERVICIO_AUDITORIA/
 src/
    entities/
       recup-historial-cita.entity.ts   # Entidad TypeORM
    auditoria.controller.ts              # @EventPattern listener
    app.module.ts                         # Módulo principal
    main.ts                               # Bootstrap con RabbitMQ
 package.json
 tsconfig.json
 auditoria_historial.db                    # Base de datos SQLite (generada automáticamente)
```

---

##  Instalación y Ejecución

### 1. Instalar dependencias
```bash
npm install --legacy-peer-deps
```

### 2. Ejecutar microservicio
```bash
npm run dev
```

### 3. Verificar ejecución
Deberías ver:
```
 Microservicio de Auditoría escuchando eventos en RabbitMQ
 Cola: recup_auditoria_queue
 URL: amqp://localhost:5672
 Base de datos: auditoria_historial.db
```

---

##  Evento Escuchado

### Patrón del Evento
```typescript
@EventPattern('recup_cita.estado.cambiado')
```

### Payload Esperado
```typescript
{
  citaId: number;
  estadoAnterior: string;
  estadoNuevo: string;
  fechaCambio: string;
}
```

### Ejemplo de Evento
```json
{
  "citaId": 1,
  "estadoAnterior": "EN CURSO",
  "estadoNuevo": "COMPLETADA",
  "fechaCambio": "2026-02-02T12:30:00.000Z"
}
```

---

##  Base de Datos

### Entidad: Recup_HistorialCita

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `recup_historialid` | int (PK) | ID autoincremental |
| `citaId` | int | ID de la cita modificada |
| `estadoAnterior` | varchar(50) | Estado previo |
| `estadoNuevo` | varchar(50) | Nuevo estado |
| `fechaCambio` | varchar(100) | Timestamp del cambio |
| `recup_fechaRegistro` | datetime | Fecha de registro en auditoría |

### Consultar Historial
```bash
# Desde la raíz del proyecto
sqlite3 auditoria_historial.db "SELECT * FROM recup_historial_cita;"
```

---

##  Configuración RabbitMQ

El microservicio se conecta automáticamente a:
- **URL**: `amqp://localhost:5672`
- **Cola**: `recup_auditoria_queue`
- **Durable**: `true`

---

##  Requisitos

- Node.js 18+
- RabbitMQ ejecutándose en `localhost:5672`
- Backend Pilar 1 emitiendo eventos

---

##  Probar el Microservicio

1. Asegúrate de que RabbitMQ esté ejecutándose
2. Inicia el Backend Pilar 1 (puerto 3002)
3. Inicia este microservicio
4. Cambia el estado de una cita desde el Backend:
   ```bash
   curl -X PATCH http://localhost:3002/recup-citas/1 \
     -H "Content-Type: application/json" \
     -d "{\"recup_estado\": \"COMPLETADA\"}"
   ```
5. Verifica la consola del microservicio (debe mostrar el evento recibido)
6. Consulta la base de datos para ver el registro guardado

---

##  Características Clave

 **Desacoplamiento total**: No consume API REST del Backend  
 **Base de datos independiente**: No comparte BD con otros servicios  
 **Persistencia automática**: Guarda cada cambio de estado sin intervención  
 **Escalable**: Puede procesar múltiples eventos en paralelo  
 **Auditoría completa**: Registra quién, cuándo y qué cambió
