#  ARQUITECTURA DE MICROSERVICIOS CON RABBITMQ

##  Descripción

Sistema de microservicios basado en eventos que audita automáticamente los cambios de estado de citas médicas usando **RabbitMQ** como broker de mensajería.

---

##  ARQUITECTURA IMPLEMENTADA

```

  BACKEND PILAR 1 (Puerto 3002)                    
   API REST (NestJS + TypeORM + SQLite)          
   PATCH /recup-citas/:id                        
   ClientProxy.emit()                            

                  emit('recup_cita.estado.cambiado')
                 

  RABBITMQ (amqp://localhost:5672)                 
   Cola: recup_auditoria_queue                   
   Exchange: Default                             

                  @EventPattern()
                 

  MICROSERVICIO AUDITORÍA                          
   Escucha eventos vía RabbitMQ                  
   BD Independiente: auditoria_historial.db      
   Entidad: Recup_HistorialCita                  

```

---

##  PROYECTOS

### 1 Backend Pilar 1 (EMISOR)
**Ubicación**: `c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_HISTORIAL_CITA`

**Modificaciones realizadas**:
-  Instalado `@nestjs/microservices` y `amqplib`
-  Configurado `ClientsModule` en `recup-cita.module.ts`
-  Implementado `emit()` en `recup-cita.service.ts`
-  Evento emitido **SOLO** al cambiar `recup_estado`

**Payload del evento**:
```json
{
  "citaId": 1,
  "estadoAnterior": "EN CURSO",
  "estadoNuevo": "COMPLETADA",
  "fechaCambio": "2026-02-02T12:30:00.000Z"
}
```

---

### 2 Microservicio de Auditoría (RECEPTOR)
**Ubicación**: `c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_MICROSERVICIO_AUDITORIA`

**Características**:
-  Proyecto NestJS **independiente**
-  Base de datos **SQLite propia**: `auditoria_historial.db`
-  Escucha eventos con `@EventPattern('recup_cita.estado.cambiado')`
-  Persiste automáticamente en tabla `recup_historial_cita`

**Entidad implementada**:
```typescript
@Entity('recup_historial_cita')
export class RecupHistorialCita {
  @PrimaryGeneratedColumn()
  recup_historialid: number;

  @Column({ type: 'int' })
  citaId: number;

  @Column({ type: 'varchar', length: 50 })
  estadoAnterior: string;

  @Column({ type: 'varchar', length: 50 })
  estadoNuevo: string;

  @Column({ type: 'varchar', length: 100 })
  fechaCambio: string;

  @CreateDateColumn()
  recup_fechaRegistro: Date;
}
```

---

##  GUÍA DE EJECUCIÓN

### Prerequisitos
1. **RabbitMQ** debe estar instalado y ejecutándose:
   - Windows: Descargar de https://www.rabbitmq.com/download.html
   - Verificar: Abrir `http://localhost:15672` (usuario: guest, password: guest)

### Paso 1: Iniciar Backend Pilar 1
```bash
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_HISTORIAL_CITA
npm run seed
npm run dev
```
**Resultado esperado**:
```
 Servidor ejecutándose en http://localhost:3002
 Base de datos SQLite: recuperacion_citas.db
```

---

### Paso 2: Iniciar Microservicio de Auditoría
Abrir **nueva terminal**:
```bash
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_MICROSERVICIO_AUDITORIA
npm run dev
```
**Resultado esperado**:
```
 Microservicio de Auditoría escuchando eventos en RabbitMQ
 Cola: recup_auditoria_queue
 URL: amqp://localhost:5672
 Base de datos: auditoria_historial.db
```

---

##  PRUEBAS Y EVIDENCIAS

###  Prueba 1: Cambiar Estado de Cita (Genera Evento)

**Request**:
```bash
curl -X PATCH http://localhost:3002/recup-citas/1 \
  -H "Content-Type: application/json" \
  -d "{\"recup_estado\": \"COMPLETADA\"}"
```

**Evidencias esperadas**:

1 **Terminal del Backend Pilar 1**:
```
 Emitiendo evento recup_cita.estado.cambiado: {
  citaId: 1,
  estadoAnterior: 'EN CURSO',
  estadoNuevo: 'COMPLETADA',
  fechaCambio: '2026-02-02T12:30:00.000Z'
}
```

2 **Terminal del Microservicio de Auditoría**:
```
 Evento recibido: recup_cita.estado.cambiado {
  citaId: 1,
  estadoAnterior: 'EN CURSO',
  estadoNuevo: 'COMPLETADA',
  fechaCambio: '2026-02-02T12:30:00.000Z'
}
 Historial guardado en BD: RecupHistorialCita { ... }
```

3 **Panel de RabbitMQ** (`http://localhost:15672`):
- Navegar a **Queues**  `recup_auditoria_queue`
- Verificar mensajes procesados (**Message rates**)

4 **Base de datos del Microservicio**:
```bash
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_MICROSERVICIO_AUDITORIA
sqlite3 auditoria_historial.db "SELECT * FROM recup_historial_cita;"
```
**Resultado esperado**:
```
1|1|EN CURSO|COMPLETADA|2026-02-02T12:30:00.000Z|2026-02-02 12:30:01
```

---

###  Prueba 2: Actualizar SIN Cambiar Estado (NO Genera Evento)

**Request**:
```bash
curl -X PATCH http://localhost:3002/recup-citas/1 \
  -H "Content-Type: application/json" \
  -d "{\"recup_diagnostico\": \"Paciente mejorado\"}"
```

**Evidencia esperada**:
-  **NO debe aparecer** mensaje de evento en ninguna terminal
-  La cita se actualiza correctamente
-  **NO se crea** registro en `recup_historial_cita`

---

##  CONFIGURACIÓN RABBITMQ

| Parámetro | Valor |
|-----------|-------|
| URL | `amqp://localhost:5672` |
| Cola | `recup_auditoria_queue` |
| Durable | `true` |
| Exchange | Default |
| Patrón de Evento | `recup_cita.estado.cambiado` |

---

##  VERIFICACIÓN DE CUMPLIMIENTO

###  PARTE A  Backend Pilar 1
- [x] `ClientsModule` configurado con `Transport.RMQ`
- [x] Evento emitido **SOLO** al cambiar `recup_estado`
- [x] Nombre exacto: `recup_cita.estado.cambiado`
- [x] Payload exacto: `{citaId, estadoAnterior, estadoNuevo, fechaCambio}`
- [x] `emit()` ejecutado en el **service**, no en controller

###  PARTE B  Microservicio de Auditoría
- [x] Proyecto NestJS **independiente** (carpeta separada)
- [x] Base de datos SQLite **propia** (`auditoria_historial.db`)
- [x] Entidad `Recup_HistorialCita` **SOLO** en el microservicio
- [x] TypeORM configurado correctamente
- [x] `@EventPattern('recup_cita.estado.cambiado')` implementado
- [x] Registro guardado automáticamente al recibir evento

###  Restricciones Cumplidas
- [x] **NO** se comparte base de datos entre proyectos
- [x] **NO** hay consumo REST entre microservicios
- [x] **NO** se creó entidad de historial en Backend Pilar 1
- [x] **NO** se emiten eventos en operaciones distintas al cambio de estado

---

##  TROUBLESHOOTING

###  Error: `ECONNREFUSED 127.0.0.1:5672`
**Causa**: RabbitMQ no está ejecutándose  
**Solución**:
```bash
# Windows (si instalaste con installer)
net start RabbitMQ

# O ejecutar RabbitMQ Server desde el menú Inicio
```

###  Error: `Cannot find module '@nestjs/microservices'`
**Solución**:
```bash
cd RECUPERACION_HISTORIAL_CITA
npm install --legacy-peer-deps @nestjs/microservices amqplib
```

###  No se reciben eventos en el microservicio
**Verificaciones**:
1. Revisar que RabbitMQ esté ejecutándose (`http://localhost:15672`)
2. Verificar que ambos servicios usen la **misma cola**: `recup_auditoria_queue`
3. Reiniciar ambos servicios

---

##  CAPTURAS DE EVIDENCIA REQUERIDAS

1. **Código del `client.emit()`** en `recup-cita.service.ts`
2. **Código del `@EventPattern()`** en `auditoria.controller.ts`
3. **Panel de RabbitMQ** mostrando la cola `recup_auditoria_queue`
4. **Consola del Backend** emitiendo el evento
5. **Consola del Microservicio** recibiendo el evento
6. **Query a la BD** del microservicio mostrando el registro insertado

---

##  ARQUITECTURA LOGRADA

 **Comunicación asincrónica** mediante eventos RabbitMQ  
 **Desacoplamiento total** entre Backend y Microservicio  
 **Persistencia automática** del historial de cambios  
 **Base de datos independiente** para auditoría  
 **Escalabilidad** mediante patrón pub/sub

---

##  AUTOR
Sistema de citas médicas - Arquitectura de Microservicios  
Fecha: Febrero 2026
