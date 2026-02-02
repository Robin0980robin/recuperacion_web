#  QUICKSTART - Arquitectura de Microservicios

**5 minutos para tener el sistema funcionando**

---

##  Prerequisitos

 Node.js 18+  
 RabbitMQ instalado y ejecutándose  
 Si no tienes RabbitMQ: [INSTALACION_RABBITMQ.md](INSTALACION_RABBITMQ.md)

---

##  3 Pasos para Ejecutar

### Terminal 1: Backend Pilar 1
```powershell
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_HISTORIAL_CITA
npm run seed
npm run dev
```

### Terminal 2: Microservicio de Auditoría
```powershell
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_MICROSERVICIO_AUDITORIA
npm run dev
```

### Terminal 3: Probar
```powershell
# Cambiar estado de cita (emite evento)
curl -X PATCH http://localhost:3002/recup-citas/1 \
  -H "Content-Type: application/json" \
  -d '{"recup_estado": "COMPLETADA"}'

# Verificar historial guardado
cd c:\Users\robin\Downloads\RECUPERACION_CITAS_MEDICAS\RECUPERACION_MICROSERVICIO_AUDITORIA
sqlite3 auditoria_historial.db "SELECT * FROM recup_historial_cita;"
```

---

##  Verificación

** Terminal 1 debe mostrar**:
```
 Emitiendo evento recup_cita.estado.cambiado: { citaId: 1, ... }
```

** Terminal 2 debe mostrar**:
```
 Evento recibido: recup_cita.estado.cambiado
 Historial guardado en BD
```

** RabbitMQ (http://localhost:15672)**:
- Cola `recup_auditoria_queue` con mensajes procesados

---

##  Arquitectura Implementada

```
PATCH /recup-citas/:id (cambio estado)
    
Backend emite evento  RabbitMQ
    
Microservicio escucha evento
    
Guarda en BD independiente
```

---

##  Documentación Completa

- **Índice**: [INDICE_DOCUMENTACION.md](INDICE_DOCUMENTACION.md)
- **Arquitectura**: [ARQUITECTURA_MICROSERVICIOS_README.md](ARQUITECTURA_MICROSERVICIOS_README.md)
- **Pruebas**: [TEST_MICROSERVICIO.md](TEST_MICROSERVICIO.md)
- **Resumen**: [RESUMEN_IMPLEMENTACION_MICROSERVICIOS.md](RESUMEN_IMPLEMENTACION_MICROSERVICIOS.md)

---

##  Problemas Comunes

| Error | Solución |
|-------|----------|
| `ECONNREFUSED 5672` | `net start RabbitMQ` |
| `Module not found` | `npm install --legacy-peer-deps` |
| Puerto 3002 en uso | Cerrar proceso o cambiar puerto |

---

**¿Primera vez?**  Empieza por [INDICE_DOCUMENTACION.md](INDICE_DOCUMENTACION.md)
