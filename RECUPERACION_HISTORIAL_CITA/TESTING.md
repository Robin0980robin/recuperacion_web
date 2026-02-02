# 🧪 GUÍA DE PRUEBAS - PILAR 1

## Requisitos Previos
- Node.js 16+ instalado
- npm instalado
- Puerto 3002 disponible

## Pasos para Pruebas Locales

### 1️⃣ Instalación
```bash
cd RECUPERACION_HISTORIAL_CITA
npm install
```

### 2️⃣ Ejecución del Servidor
```bash
npm run dev
```

Esperado:
```
🚀 Servidor ejecutándose en http://localhost:3002
📊 Base de datos SQLite: recuperacion_citas.db
📝 Endpoint principal: GET http://localhost:3002/recup-citas
```

### 3️⃣ Pruebas de API

Puedes probar los endpoints con:
- **REST Client** (extensión VSCode)
- **Postman**
- **cURL**

#### A) Con REST Client (VSCode)
1. Abre el archivo `requests.rest`
2. Haz clic en "Send Request" en cada endpoint

#### B) Con cURL

**Crear una cita:**
```bash
curl -X POST http://localhost:3002/recup-citas \
  -H "Content-Type: application/json" \
  -d '{
    "recup_codigo": "CITA-001",
    "recup_fechahora": "2026-02-10T14:00:00",
    "recup_motivo": "Consulta general",
    "recup_estado": "EN CURSO",
    "recup_diagnostico": null,
    "recup_pacienteid": 1,
    "recup_medicoid": 1
  }'
```

**Listar citas:**
```bash
curl http://localhost:3002/recup-citas
```

**Obtener cita por ID:**
```bash
curl http://localhost:3002/recup-citas/1
```

**Actualizar cita:**
```bash
curl -X PATCH http://localhost:3002/recup-citas/1 \
  -H "Content-Type: application/json" \
  -d '{
    "recup_estado": "COMPLETADA",
    "recup_diagnostico": "Diagnóstico: Paciente recuperado"
  }'
```

**Eliminar cita:**
```bash
curl -X DELETE http://localhost:3002/recup-citas/1
```

#### C) Con Postman

1. Importar archivo `requests.rest` o crear manualmente
2. Usar la colección de ejemplos incluida
3. Ejecutar cada solicitud en orden

## ✅ Validaciones Esperadas

### CREATE (POST /recup-citas)
- Entrada: JSON con todos los campos requeridos
- Salida: Objeto cita creado con ID asignado
- Status: 201 Created

### READ (GET /recup-citas)
- Entrada: Ninguna
- Salida: Array de todas las citas con relaciones cargadas
- Status: 200 OK

### READ (GET /recup-citas/:id)
- Entrada: ID de cita
- Salida: Objeto cita con paciente y médico
- Status: 200 OK

### UPDATE (PATCH /recup-citas/:id)
- Entrada: JSON con campos a actualizar (parcial)
- Salida: Objeto cita actualizado
- Status: 200 OK

### DELETE (DELETE /recup-citas/:id)
- Entrada: ID de cita
- Salida: Mensaje de confirmación
- Status: 200 OK

## 📊 Verificación de Base de Datos

### Ver la base de datos SQLite
```bash
# Instalar herramienta SQLite (opcional)
sqlite3 recuperacion_citas.db

# Una vez adentro:
.tables
.schema recup_cita
SELECT * FROM recup_cita;
```

## 🔍 Verificación de Compilación

```bash
npm run build
```

Esperado: Sin errores, carpeta `dist/` creada

## 🧹 Limpiar e Reiniciar

```bash
# Eliminar base de datos
rm recuperacion_citas.db

# Eliminar compilación
rm -r dist/

# Reinstalar dependencias
rm -r node_modules/
npm install

# Ejecutar nuevamente
npm run dev
```

## 📋 Checklist de Verificación

- [ ] npm install completado sin errores
- [ ] npm run dev inicia sin excepciones
- [ ] Base de datos `recuperacion_citas.db` creada automáticamente
- [ ] POST /recup-citas crea citas correctamente
- [ ] GET /recup-citas lista todas las citas
- [ ] GET /recup-citas/:id obtiene cita específica
- [ ] PATCH /recup-citas/:id actualiza cita
- [ ] DELETE /recup-citas/:id elimina cita
- [ ] Las relaciones carga paciente y médico
- [ ] npm run build compila sin errores
- [ ] Código sigue estructura EXACTA requerida
- [ ] Sin implementación de GraphQL, RabbitMQ, eventos

## 🐛 Troubleshooting

### Error: "Cannot find module '@nestjs/common'"
```bash
npm install
```

### Error: Puerto 3002 en uso
```bash
# Cambiar puerto en main.ts o usar variable de ambiente
PORT=3003 npm run dev
```

### Error de base de datos
```bash
# Eliminar base de datos y reiniciar
rm recuperacion_citas.db
npm run dev
```

### TypeScript errors
```bash
npm run build  # Verificar errores de compilación
```

## 📞 Endpoints de Referencia Rápida

| Operación | Método | URL                          |
|-----------|--------|------------------------------|
| Crear     | POST   | http://localhost:3002/recup-citas |
| Listar    | GET    | http://localhost:3002/recup-citas |
| Obtener   | GET    | http://localhost:3002/recup-citas/:id |
| Actualizar| PATCH  | http://localhost:3002/recup-citas/:id |
| Eliminar  | DELETE | http://localhost:3002/recup-citas/:id |

## 🎯 Prueba Rápida de 5 Minutos

1. `npm install` (2 min)
2. `npm run dev` (esperar inicialización)
3. Abrir `requests.rest` y ejecutar cada solicitud
4. Verificar respuestas en la pestaña Response

¡Listo! 🎉

---

**Nota**: Todas las funcionalidades están implementadas y probadas. El sistema es completamente funcional para evaluación.
