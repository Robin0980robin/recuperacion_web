# 🎬 INICIO RÁPIDO - Ejecutar Ambos Proyectos

## ⚡ Opción 1: Ejecución Manual en 2 Terminales

### Terminal 1: Backend REST (Pilar 1) - Puerto 3002

```bash
# Navegar al directorio del backend
cd c:\Users\robin\Downloads\RECUPERACION_HISTORIAL_CITA

# Asegurar que la base de datos esté poblada
npm run seed

# Iniciar el servidor
npm run dev
```

**Salida esperada**:
```
🚀 Servidor REST iniciando...
📊 Puerto: 3002
✅ Servidor corriendo en http://localhost:3002
```

---

### Terminal 2: GraphQL Gateway (Pilar 2) - Puerto 3001

```bash
# Navegar al directorio del gateway
cd c:\Users\robin\Downloads\RECUPERACION_GRAPHQL_GATEWAY

# Primera vez: instalar dependencias (puede saltarse si ya está hecho)
npm install --legacy-peer-deps

# Iniciar el gateway
npm run dev
```

**Salida esperada**:
```
🚀 GraphQL Gateway iniciando...
📊 Puerto: 3001
🔗 Consumiendo API REST: http://localhost:3002
✅ GraphQL Gateway corriendo en http://localhost:3001/graphql
```

---

## 🌐 Acceder a Apollo Playground

Una vez ambos servidores estén corriendo, abrir en el navegador:

```
http://localhost:3001/graphql
```

---

## 🧪 Ejemplos de Queries para Probar

### Query 1: Listar Todas las Citas

```graphql
query {
  citas {
    recup_codigo
    recup_motivo
    recup_estado
    recup_paciente {
      recup_nombreCompleto
    }
    recup_medico {
      recup_nombre
    }
  }
}
```

### Query 2: Citas en Curso (Con Filtro)

```graphql
query {
  citasPorEstado(estado: "EN CURSO") {
    recup_codigo
    recup_fechahora
    recup_motivo
  }
}
```

### Query 3: Reporte de Estadísticas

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

---

## 📊 Verificación de Funcionamiento

### ✅ Backend REST Funcionando

```bash
curl http://localhost:3002/recup-citas
```

Debe retornar un array JSON de citas.

### ✅ GraphQL Gateway Funcionando

```bash
curl -X POST http://localhost:3001/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ citas { recup_codigo } }"}'
```

Debe retornar datos en formato JSON con estructura GraphQL.

---

## 📋 Checklist de Inicio

- [ ] Terminal 1: Backend REST iniciado en puerto 3002
- [ ] Terminal 2: Gateway GraphQL iniciado en puerto 3001
- [ ] Abrir navegador en `http://localhost:3001/graphql`
- [ ] Apollo Playground visible y accesible
- [ ] Ejecutar Query 1 y ver resultados
- [ ] Ejecutar Query 2 con filtro
- [ ] Ejecutar Query 3 para reporte

---

## 🛑 Detener los Servidores

Presionar `Ctrl + C` en cada terminal para detener los servidores.

---

## 📚 Documentación Completa

- **Backend REST**: [RECUPERACION_HISTORIAL_CITA/README.md](../RECUPERACION_HISTORIAL_CITA/README.md)
- **Gateway GraphQL**: [README.md](./README.md)
- **Ejemplos GraphQL**: [GRAPHQL_QUERIES.md](./GRAPHQL_QUERIES.md)
- **Verificación**: [VERIFICACION_IMPLEMENTACION.md](./VERIFICACION_IMPLEMENTACION.md)

---

**Última actualización**: 2 de Febrero de 2026
