#  GUÍA DE PRUEBAS - Arquitectura de Microservicios

Esta guía proporciona pasos detallados para probar la arquitectura de microservicios con RabbitMQ.

---

##  Prerequisitos

Antes de comenzar, asegúrate de tener:

1.  **RabbitMQ instalado y ejecutándose**
   - Windows: https://www.rabbitmq.com/download.html
   - Verificar: http://localhost:15672 (guest/guest)

2.  **Node.js 18+** instalado

3.  **Ambos proyectos con dependencias instaladas**

---

##  PASO 1: Preparar el Entorno

### 1.1 Verificar RabbitMQ
```powershell
# Abrir en navegador
Start-Process "http://localhost:15672"
# Usuario: guest
# Password: guest
```

Si no funciona, iniciar el servicio:
```powershell
net start RabbitMQ
```

### 1.2 Instalar Dependencias del Backend Pilar 1
```powershell
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_HISTORIAL_CITA
npm install --legacy-peer-deps
```

### 1.3 Instalar Dependencias del Microservicio
```powershell
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_MICROSERVICIO_AUDITORIA
npm install --legacy-peer-deps
```

---

##  PASO 2: Iniciar los Servicios

### Terminal 1: Backend Pilar 1
```powershell
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_HISTORIAL_CITA
npm run seed
npm run dev
```

** Verificar que aparezca**:
```
 Servidor ejecutándose en http://localhost:3002
 Base de datos SQLite: recuperacion_citas.db
```

---

### Terminal 2: Microservicio de Auditoría
```powershell
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_MICROSERVICIO_AUDITORIA
npm run dev
```

** Verificar que aparezca**:
```
 Microservicio de Auditoría escuchando eventos en RabbitMQ
 Cola: recup_auditoria_queue
 URL: amqp://localhost:5672
 Base de datos: auditoria_historial.db
```

---

##  PASO 3: Ejecutar Pruebas

### Prueba 1: Cambiar Estado de Cita (Debe Generar Evento)

#### 3.1 Consultar estado actual de la cita
```powershell
curl http://localhost:3002/recup-citas/1
```

**Respuesta esperada**:
```json
{
  "recup_citaid": 1,
  "recup_codigo": "CITA-2024-001",
  "recup_estado": "EN CURSO",
  ...
}
```

#### 3.2 Cambiar estado a COMPLETADA
```powershell
curl -X PATCH http://localhost:3002/recup-citas/1 \
  -H "Content-Type: application/json" \
  -d '{"recup_estado": "COMPLETADA"}'
```

#### 3.3 Verificar Evidencias

** Terminal 1 (Backend) debe mostrar**:
```
 Emitiendo evento recup_cita.estado.cambiado: {
  citaId: 1,
  estadoAnterior: 'EN CURSO',
  estadoNuevo: 'COMPLETADA',
  fechaCambio: '2026-02-02T...'
}
```

** Terminal 2 (Microservicio) debe mostrar**:
```
 Evento recibido: recup_cita.estado.cambiado {
  citaId: 1,
  estadoAnterior: 'EN CURSO',
  estadoNuevo: 'COMPLETADA',
  fechaCambio: '2026-02-02T...'
}
 Historial guardado en BD: RecupHistorialCita { ... }
```

#### 3.4 Verificar Base de Datos del Microservicio
```powershell
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_MICROSERVICIO_AUDITORIA

# Si tienes sqlite3 instalado:
sqlite3 auditoria_historial.db "SELECT * FROM recup_historial_cita;"

# Si no, usar DB Browser for SQLite para abrir auditoria_historial.db
```

** Debe existir un registro**:
```
1|1|EN CURSO|COMPLETADA|2026-02-02T...|2026-02-02 ...
```

---

### Prueba 2: Cambiar Estado Nuevamente (De COMPLETADA a CANCELADA)

```powershell
curl -X PATCH http://localhost:3002/recup-citas/1 \
  -H "Content-Type: application/json" \
  -d '{"recup_estado": "CANCELADA"}'
```

** Verificar**:
- Nuevo evento emitido en Terminal 1
- Evento recibido en Terminal 2
- **Segundo registro** en la base de datos:
  ```
  2|1|COMPLETADA|CANCELADA|2026-02-02T...|2026-02-02 ...
  ```

---

### Prueba 3: Actualizar SIN Cambiar Estado (NO Debe Generar Evento)

```powershell
curl -X PATCH http://localhost:3002/recup-citas/1 \
  -H "Content-Type: application/json" \
  -d '{"recup_diagnostico": "Paciente recuperado completamente"}'
```

** Verificar**:
-  **NO** debe aparecer mensaje de evento en Terminal 1
-  **NO** debe recibirse evento en Terminal 2
-  La cita se actualiza correctamente
-  **NO** se crea nuevo registro en `recup_historial_cita`

---

### Prueba 4: Verificar Cola en RabbitMQ

1. Abrir panel de administración: http://localhost:15672
2. Login: guest / guest
3. Click en pestaña **"Queues"**
4. Buscar cola `recup_auditoria_queue`

** Verificar**:
-  Cola existe
-  **Ready**: 0 (no hay mensajes pendientes)
-  **Total**: >= 2 (mensajes procesados)
-  **Consumer**: 1 (microservicio conectado)

---

##  PASO 4: Evidencias a Capturar

### Captura 1: Código del emit()
Abrir archivo:
```
c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_HISTORIAL_CITA\src\modules\cita\recup-cita.service.ts
```

Capturar líneas 67-74 (el `this.auditoriaClient.emit()`)

---

### Captura 2: Código del @EventPattern()
Abrir archivo:
```
c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_MICROSERVICIO_AUDITORIA\src\auditoria.controller.ts
```

Capturar líneas 21-36 (el método `handleCitaEstadoCambiado`)

---

### Captura 3: Panel de RabbitMQ
- Capturar pantalla de http://localhost:15672/#/queues
- Mostrar `recup_auditoria_queue` con mensajes procesados

---

### Captura 4: Consola del Backend
Capturar salida completa de Terminal 1 mostrando el evento emitido

---

### Captura 5: Consola del Microservicio
Capturar salida completa de Terminal 2 mostrando el evento recibido y guardado

---

### Captura 6: Query a la Base de Datos
Capturar resultado de:
```sql
SELECT * FROM recup_historial_cita;
```

---

##  Troubleshooting

### Error: Cannot connect to RabbitMQ
**Solución**:
```powershell
net start RabbitMQ
# O reiniciar el servicio desde Servicios de Windows
```

### Error: Module not found '@nestjs/microservices'
**Solución**:
```powershell
cd RECUPERACION_HISTORIAL_CITA
npm install --legacy-peer-deps @nestjs/microservices amqplib
```

### No se reciben eventos en el microservicio
**Verificar**:
1. RabbitMQ está ejecutándose (http://localhost:15672)
2. Ambos servicios usan la misma cola: `recup_auditoria_queue`
3. Reiniciar ambos servicios en orden: Backend primero, luego Microservicio

### Cola no aparece en RabbitMQ
**Solución**:
- La cola se crea automáticamente cuando el microservicio se conecta
- Reiniciar el microservicio para forzar la creación

---

##  Checklist de Verificación Final

- [ ] RabbitMQ ejecutándose y accesible en http://localhost:15672
- [ ] Backend Pilar 1 ejecutándose en puerto 3002
- [ ] Microservicio ejecutándose y conectado a RabbitMQ
- [ ] Cola `recup_auditoria_queue` visible en panel de RabbitMQ
- [ ] Evento emitido al cambiar estado de cita
- [ ] Evento recibido y procesado por microservicio
- [ ] Registro guardado en tabla `recup_historial_cita`
- [ ] NO se emiten eventos al actualizar otros campos
- [ ] 6 capturas de evidencia realizadas

---

##  Resultado Esperado

Al finalizar todas las pruebas, debes tener:

 2+ registros en `recup_historial_cita`  
 Logs de eventos en ambas terminales  
 Cola `recup_auditoria_queue` con mensajes procesados  
 Arquitectura de microservicios funcionando correctamente  
 Comunicación asincrónica mediante RabbitMQ verificada
