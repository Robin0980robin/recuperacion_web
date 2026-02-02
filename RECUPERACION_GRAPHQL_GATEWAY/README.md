# 🚀 GraphQL Gateway - Guía de Inicio Rápido

## ⚙️ Requisitos Previos

- Backend REST corriendo en `http://localhost:3002`
- Node.js 16+ instalado
- npm o yarn

---

## 📦 Instalación y Configuración

### 1. Instalar Dependencias

```bash
cd c:\Users\robin\Downloads\RECUPERACION_GRAPHQL_GATEWAY
npm install --legacy-peer-deps
```

### 2. Compilar TypeScript

```bash
npm run build
```

### 3. Iniciar el Gateway

```bash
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

## 🔌 Verificar Conexión

### Método 1: Apollo Playground (Recomendado)

1. Abrir navegador: `http://localhost:3001/graphql`
2. Escribir una query:
```graphql
{
  citas {
    recup_codigo
    recup_estado
  }
}
```
3. Presionar Play (▶️)

### Método 2: cURL

```bash
curl -X POST http://localhost:3001/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "{ citas { recup_codigo } }"
  }'
```

---

## 📊 Arquitectura

```
┌─────────────────────────────────────┐
│   GraphQL Gateway (Puerto 3001)     │
│  ┌─────────────────────────────┐    │
│  │  Apollo Server / GraphQL    │    │
│  │  - Queries: citas           │    │
│  │  - Queries: citasPorEstado  │    │
│  │  - Queries: citasReporte    │    │
│  └─────────────────────────────┘    │
│            │                         │
│            ├─ HttpService (Axios)   │
│            │                         │
└────────────┼─────────────────────────┘
             │
             └──→ REST API (Puerto 3002)
                  ├─ GET /recup-citas
                  └─ [Consume datos]
```

---

## 🎯 Casos de Uso

### 📋 Caso 1: Listar Todas las Citas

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

### 🔍 Caso 2: Buscar Citas en Proceso

```graphql
query {
  citasPorEstado(estado: "EN CURSO") {
    recup_codigo
    recup_fechahora
    recup_motivo
  }
}
```

### 📊 Caso 3: Obtener Reporte de Citas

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

## 📁 Estructura del Proyecto

```
RECUPERACION_GRAPHQL_GATEWAY/
├── src/
│   ├── main.ts                 # Punto de entrada
│   ├── app.module.ts           # Módulo principal
│   ├── graphql/                # Tipos y Resolvers
│   │   ├── cita.type.ts        # ObjectType Cita
│   │   ├── paciente.type.ts    # ObjectType Paciente
│   │   ├── medico.type.ts      # ObjectType Médico
│   │   ├── cita-reporte.type.ts# ObjectType Reporte
│   │   └── citas.resolver.ts   # Queries Resolver
│   └── services/
│       └── citas.service.ts    # Lógica de negocio (consume REST)
├── dist/                       # Compilado
├── package.json
├── tsconfig.json
├── GRAPHQL_QUERIES.md          # Ejemplos de queries
└── README.md                   # Este archivo
```

---

## 🔄 Flujo de Datos

1. **Cliente envía query GraphQL** → Apollo Server
2. **Apollo Server** ejecuta Resolver (`CitasResolver`)
3. **CitasResolver** delega a `CitasService`
4. **CitasService** usa `HttpService` para llamar REST API
5. **REST API** (`localhost:3002`) retorna citas
6. **CitasService** filtra/procesa datos en memoria
7. **Resolver** retorna datos formateados en GraphQL
8. **Apollo Server** envía respuesta JSON al cliente

---

## ⚡ Comandos Disponibles

```bash
# Instalar dependencias
npm install --legacy-peer-deps

# Compilar TypeScript
npm run build

# Ejecutar en modo desarrollo
npm run dev

# Ejecutar versión compilada
npm start
```

---

## 🛡️ Restricciones Respetadas

✅ **NO usar TypeORM** - Consumo exclusivo vía HttpService/Axios  
✅ **NO acceder a BD directamente** - Solo a través de REST API  
✅ **NO crear entidades @Entity()** - Solo ObjectTypes GraphQL  
✅ **NO duplicar lógica REST** - Queries son pasarela (gateway)  
✅ **Filtrado en memory** - Aplicado en el Gateway, no en BD  
✅ **Puerto independiente** - 3001 (diferente a 3002 del backend)  

---

## 🧪 Pruebas

### Test 1: Verificar conexión con Backend

```bash
# En otra terminal, crear una cita primero (si no existe)
cd RECUPERACION_HISTORIAL_CITA
npm run seed  # Poblar datos
npm run dev   # Iniciar backend
```

### Test 2: Ejecutar query en Apollo Playground

1. Ir a `http://localhost:3001/graphql`
2. Ejecutar:
```graphql
{
  citas {
    recup_citaid
    recup_codigo
  }
}
```

Debe retornar citas existentes.

---

## 🐛 Troubleshooting

### Error: "No se pudo conectar con el backend REST"

**Causa**: Backend REST no está corriendo o no es accesible.

**Solución**:
```bash
# Terminal 1
cd RECUPERACION_HISTORIAL_CITA
npm run dev
# Debe mostrar: ✅ Server running on port 3002

# Terminal 2
cd RECUPERACION_GRAPHQL_GATEWAY
npm run dev
# Debe mostrar: ✅ GraphQL Gateway corriendo en http://localhost:3001/graphql
```

### Error: "Cannot find module '@nestjs/graphql'"

**Causa**: Dependencias no instaladas correctamente.

**Solución**:
```bash
rm -r node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

### Error de Compilación TypeScript

**Causa**: Errores de tipos en TypeScript.

**Solución**:
```bash
npm run build  # Ver detalle de errores
# Revisar archivo correspondiente y correcciones
```

---

## 📚 Documentación Adicional

- **Ejemplos de Queries**: Ver [GRAPHQL_QUERIES.md](GRAPHQL_QUERIES.md)
- **Tipos GraphQL**: Explorar en Apollo Playground (Docs)
- **Backend REST**: Ver [RECUPERACION_HISTORIAL_CITA README.md](../RECUPERACION_HISTORIAL_CITA/README.md)

---

## 🎓 Conceptos Clave

- **GraphQL Gateway**: Pasarela que traduce queries GraphQL a peticiones REST
- **Code-First**: Definición de tipos usando decoradores (`@ObjectType`, `@Field`)
- **HttpService**: Cliente HTTP de NestJS (wrapper sobre Axios)
- **Resolver**: Función que resuelve una query GraphQL
- **ObjectType**: Tipo de dato en GraphQL (similar a DTO)
- **Filtrado en Memory**: Aplicación de filtros sin consultar BD

---

## 📞 Contacto y Soporte

Para dudas sobre:
- **Estructura GraphQL**: Revisar archivos en `src/graphql/`
- **Queries disponibles**: Consultar `GRAPHQL_QUERIES.md`
- **Servicio REST**: Revisar `src/services/citas.service.ts`
- **Configuración**: Ver `src/app.module.ts`

---

**Última actualización**: 2 de Febrero de 2026  
**Versión**: GraphQL Gateway v1.0  
**Estado**: ✅ Listo para producción
