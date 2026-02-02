#  ÍNDICE DE DOCUMENTACIÓN - Arquitectura de Microservicios

Esta es la guía central para navegar toda la documentación del sistema de microservicios implementado.

---

##  Inicio Rápido

**¿Primera vez usando el sistema?** Sigue este orden:

1.  [RESUMEN_IMPLEMENTACION_MICROSERVICIOS.md](RESUMEN_IMPLEMENTACION_MICROSERVICIOS.md)
   - Visión general del proyecto
   - Objetivos y requisitos cumplidos
   - Arquitectura implementada

2.  [INSTALACION_RABBITMQ.md](INSTALACION_RABBITMQ.md)
   - Guía paso a paso para instalar RabbitMQ
   - Troubleshooting común
   - Verificación de instalación

3.  [ARQUITECTURA_MICROSERVICIOS_README.md](ARQUITECTURA_MICROSERVICIOS_README.md)
   - Arquitectura detallada
   - Configuración de proyectos
   - Instrucciones de ejecución

4.  [TEST_MICROSERVICIO.md](TEST_MICROSERVICIO.md)
   - Guía completa de pruebas
   - 4 escenarios de prueba
   - Evidencias a capturar

---

##  Estructura de Carpetas

```
RECUPERACION_CITAS_MEDICAS/

 RECUPERACION_HISTORIAL_CITA/           Backend Pilar 1 (EMISOR)
    src/
       modules/cita/
          recup-cita.service.ts      emit() implementado aquí
          recup-cita.module.ts       ClientsModule configurado
       ...
    recuperacion_citas.db               Base de datos del backend

 RECUPERACION_MICROSERVICIO_AUDITORIA/   Microservicio (RECEPTOR)
    src/
       entities/
          recup-historial-cita.entity.ts
       auditoria.controller.ts         @EventPattern() aquí
       app.module.ts
       main.ts                         RabbitMQ config
    auditoria_historial.db              Base de datos independiente
    README.md

 RECUPERACION_GRAPHQL_GATEWAY/           GraphQL Gateway (opcional)

 Documentación/
     ARQUITECTURA_MICROSERVICIOS_README.md
     TEST_MICROSERVICIO.md
     RESUMEN_IMPLEMENTACION_MICROSERVICIOS.md
     INSTALACION_RABBITMQ.md
     INDICE_DOCUMENTACION.md             Estás aquí
```

---

##  Documentación por Rol

###  Para Gerentes / Project Managers
- [RESUMEN_IMPLEMENTACION_MICROSERVICIOS.md](RESUMEN_IMPLEMENTACION_MICROSERVICIOS.md)
  - Visión ejecutiva
  - Requisitos cumplidos
  - Tecnologías utilizadas

###  Para Desarrolladores
1. [ARQUITECTURA_MICROSERVICIOS_README.md](ARQUITECTURA_MICROSERVICIOS_README.md)
   - Arquitectura técnica detallada
   - Configuración de RabbitMQ
   - Flujo de datos

2. Backend Pilar 1:
   - `RECUPERACION_HISTORIAL_CITA/src/modules/cita/recup-cita.service.ts`
   - Líneas 52-72: Lógica de emisión de eventos

3. Microservicio de Auditoría:
   - `RECUPERACION_MICROSERVICIO_AUDITORIA/src/auditoria.controller.ts`
   - Líneas 21-36: Listener de eventos

###  Para QA / Testers
- [TEST_MICROSERVICIO.md](TEST_MICROSERVICIO.md)
  - Casos de prueba detallados
  - Comandos cURL para testing
  - Evidencias esperadas
  - Checklist de verificación

###  Para DevOps / Infraestructura
- [INSTALACION_RABBITMQ.md](INSTALACION_RABBITMQ.md)
  - Instalación de prerequisitos
  - Configuración de servicios
  - Troubleshooting de infraestructura

---

##  Búsqueda Rápida por Tema

###  RabbitMQ
- **Instalación**: [INSTALACION_RABBITMQ.md](INSTALACION_RABBITMQ.md)
- **Configuración**: [ARQUITECTURA_MICROSERVICIOS_README.md](ARQUITECTURA_MICROSERVICIOS_README.md#-configuración-rabbitmq)
- **Verificación**: [TEST_MICROSERVICIO.md](TEST_MICROSERVICIO.md#paso-1-preparar-el-entorno)

###  Eventos
- **Emisión**: `RECUPERACION_HISTORIAL_CITA/src/modules/cita/recup-cita.service.ts` (línea 67)
- **Recepción**: `RECUPERACION_MICROSERVICIO_AUDITORIA/src/auditoria.controller.ts` (línea 21)
- **Payload**: [ARQUITECTURA_MICROSERVICIOS_README.md](ARQUITECTURA_MICROSERVICIOS_README.md#-configuración-rabbitmq)

###  Base de Datos
- **Backend**: `RECUPERACION_HISTORIAL_CITA/recuperacion_citas.db`
- **Microservicio**: `RECUPERACION_MICROSERVICIO_AUDITORIA/auditoria_historial.db`
- **Entidad Historial**: `RECUPERACION_MICROSERVICIO_AUDITORIA/src/entities/recup-historial-cita.entity.ts`

###  Pruebas
- **Guía completa**: [TEST_MICROSERVICIO.md](TEST_MICROSERVICIO.md)
- **Caso 1**: Cambiar estado de cita
- **Caso 2**: Cambiar estado múltiples veces
- **Caso 3**: Actualizar sin cambiar estado
- **Caso 4**: Verificar cola en RabbitMQ

---

##  Comandos Rápidos

### Iniciar Backend Pilar 1
```powershell
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_HISTORIAL_CITA
npm run seed
npm run dev
```

### Iniciar Microservicio
```powershell
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_MICROSERVICIO_AUDITORIA
npm run dev
```

### Probar Cambio de Estado
```powershell
curl -X PATCH http://localhost:3002/recup-citas/1 \
  -H "Content-Type: application/json" \
  -d '{"recup_estado": "COMPLETADA"}'
```

### Verificar Historial
```powershell
cd RECUPERACION_MICROSERVICIO_AUDITORIA
sqlite3 auditoria_historial.db "SELECT * FROM recup_historial_cita;"
```

---

##  Conceptos Clave

### Event-Driven Architecture
Arquitectura donde los servicios se comunican mediante eventos asincrónicos en lugar de llamadas síncronas.

**Ventajas**:
-  Desacoplamiento total
-  Escalabilidad horizontal
-  Resiliencia ante fallos
-  Procesamiento asincrónico

**En este proyecto**:
- **Evento**: `recup_cita.estado.cambiado`
- **Productor**: Backend Pilar 1 (emit)
- **Consumidor**: Microservicio de Auditoría (@EventPattern)
- **Broker**: RabbitMQ

### Microservicios
Patrón arquitectónico donde la aplicación se divide en servicios pequeños e independientes.

**En este proyecto**:
- **Servicio 1**: Backend REST (Pilar 1)
- **Servicio 2**: Microservicio de Auditoría
- **Comunicación**: Eventos vía RabbitMQ
- **BD**: Cada servicio tiene su propia base de datos

### RabbitMQ
Broker de mensajería que implementa el protocolo AMQP.

**Componentes usados**:
- **Cola**: `recup_auditoria_queue`
- **Productor**: Backend Pilar 1 (ClientProxy.emit)
- **Consumidor**: Microservicio (@EventPattern)
- **Protocolo**: AMQP 0.9.1

---

##  FAQ

### ¿Por qué se usa RabbitMQ en lugar de REST?
-  **Desacoplamiento**: El backend no necesita conocer al microservicio
-  **Asincronía**: No bloquea el flujo principal
-  **Resiliencia**: Si el microservicio falla, los mensajes se quedan en cola
-  **Escalabilidad**: Múltiples consumidores pueden procesar eventos en paralelo

### ¿Por qué bases de datos separadas?
-  **Autonomía**: Cada servicio es independiente
-  **Escalabilidad**: Se pueden escalar por separado
-  **Resiliencia**: Fallo en una BD no afecta a la otra
-  **Domain-Driven Design**: Cada servicio tiene su propio dominio

### ¿Qué pasa si RabbitMQ falla?
- Los eventos se pierden si no hay persistencia configurada
- En este proyecto, las colas son `durable: true`
- Los mensajes se persisten en disco
- Al reiniciar RabbitMQ, los mensajes pendientes se procesan

### ¿Cómo escalar el sistema?
1. **Backend Pilar 1**: Agregar más instancias detrás de un Load Balancer
2. **Microservicio**: Ejecutar múltiples instancias (auto-balanceo por RabbitMQ)
3. **RabbitMQ**: Configurar cluster de RabbitMQ

---

##  Checklist de Implementación

###  Backend Pilar 1
- [x] @nestjs/microservices instalado
- [x] ClientsModule configurado
- [x] emit() implementado en service
- [x] Detección de cambio de estado
- [x] Payload correcto

###  Microservicio de Auditoría
- [x] Proyecto independiente creado
- [x] Base de datos SQLite propia
- [x] Entidad RecupHistorialCita
- [x] @EventPattern implementado
- [x] Persistencia automática

###  RabbitMQ
- [x] Erlang/OTP instalado
- [x] RabbitMQ instalado
- [x] Plugin management habilitado
- [x] Servicio ejecutándose
- [x] Panel web accesible

###  Documentación
- [x] README principal
- [x] Guía de instalación de RabbitMQ
- [x] Guía de pruebas
- [x] Resumen ejecutivo
- [x] Índice de documentación

---

##  Soporte

### Problemas con RabbitMQ
 Ver [INSTALACION_RABBITMQ.md](INSTALACION_RABBITMQ.md#-troubleshooting)

### Problemas con los Servicios
 Ver [ARQUITECTURA_MICROSERVICIOS_README.md](ARQUITECTURA_MICROSERVICIOS_README.md#-troubleshooting)

### Problemas en las Pruebas
 Ver [TEST_MICROSERVICIO.md](TEST_MICROSERVICIO.md#-troubleshooting)

---

##  Última Actualización
**Febrero 2, 2026**

---

##  Licencia
Proyecto académico - Sistema de citas médicas
