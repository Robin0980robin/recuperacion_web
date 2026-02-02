#  GUÍA DE INSTALACIÓN - RabbitMQ en Windows

Esta guía te ayudará a instalar y configurar RabbitMQ en Windows para ejecutar la arquitectura de microservicios.

---

##  Prerequisito: Erlang/OTP

RabbitMQ requiere **Erlang/OTP** para funcionar.

### Paso 1: Descargar Erlang
1. Ir a: https://www.erlang.org/downloads
2. Descargar **OTP 26.x** o superior (Windows 64-bit)
3. Ejecutar el instalador y seguir el wizard

**Ruta de instalación por defecto**:
```
C:\Program Files\Erlang OTP
```

### Paso 2: Verificar Variable de Entorno
Asegúrate de que se creó la variable `ERLANG_HOME`:

```powershell
# Verificar en PowerShell
echo $env:ERLANG_HOME
# Debe mostrar: C:\Program Files\Erlang OTP
```

Si no existe, crearla manualmente:
1. Buscar "Variables de entorno" en el menú Inicio
2. Click en "Variables de entorno..."
3. Agregar nueva variable de sistema:
   - Nombre: `ERLANG_HOME`
   - Valor: `C:\Program Files\Erlang OTP`

---

##  PASO 2: Instalar RabbitMQ

### Opción A: Instalador oficial (Recomendado)

1. **Descargar RabbitMQ**
   - Ir a: https://www.rabbitmq.com/download.html
   - Descargar **RabbitMQ 3.13.x** o superior (Windows Installer)

2. **Ejecutar el instalador**
   - Doble click en `rabbitmq-server-x.x.x.exe`
   - Seguir el wizard (Next  Next  Install)
   - **Importante**: Marcar "Install as a service"

3. **Ruta de instalación por defecto**:
   ```
   C:\Program Files\RabbitMQ Server
   ```

### Opción B: Chocolatey
```powershell
# Si tienes Chocolatey instalado
choco install rabbitmq -y
```

---

##  PASO 3: Habilitar el Plugin de Management

El plugin de management proporciona la interfaz web de administración.

### Abrir PowerShell como Administrador
1. Presionar `Win + X`
2. Seleccionar "Windows PowerShell (Admin)" o "Terminal (Admin)"

### Habilitar el plugin
```powershell
cd "C:\Program Files\RabbitMQ Server\rabbitmq_server-x.x.x\sbin"
.\rabbitmq-plugins.bat enable rabbitmq_management
```

**Salida esperada**:
```
Enabling plugins on node rabbit@HOSTNAME:
rabbitmq_management
The following plugins have been configured:
  rabbitmq_management
  rabbitmq_management_agent
  rabbitmq_web_dispatch
Applying plugin configuration to rabbit@HOSTNAME...
The following plugins have been enabled:
  rabbitmq_management
  rabbitmq_management_agent
  rabbitmq_web_dispatch

started 3 plugins.
```

---

##  PASO 4: Iniciar RabbitMQ

### Opción 1: Como Servicio de Windows (Recomendado)
```powershell
# Iniciar servicio
net start RabbitMQ

# Detener servicio
net stop RabbitMQ

# Reiniciar servicio
net stop RabbitMQ ; net start RabbitMQ
```

### Opción 2: Manualmente
```powershell
cd "C:\Program Files\RabbitMQ Server\rabbitmq_server-x.x.x\sbin"
.\rabbitmq-server.bat
```

### Opción 3: Desde Servicios de Windows
1. Presionar `Win + R`
2. Escribir `services.msc`
3. Buscar "RabbitMQ"
4. Click derecho  "Iniciar"

---

##  PASO 5: Verificar la Instalación

### 5.1 Verificar el Servicio
```powershell
# Debe mostrar "Running"
Get-Service RabbitMQ
```

### 5.2 Verificar el Panel de Administración
Abrir en navegador:
```
http://localhost:15672
```

**Credenciales por defecto**:
- Usuario: `guest`
- Password: `guest`

** Deberías ver**: Dashboard de RabbitMQ con:
- Pestaña "Overview"
- Pestaña "Connections"
- Pestaña "Channels"
- Pestaña "Exchanges"
- Pestaña "Queues"

### 5.3 Verificar la API
```powershell
curl http://localhost:15672/api/overview
```

---

##  PASO 6: Configuración Opcional

### Habilitar Acceso Remoto (Opcional)
Por defecto, `guest` solo puede conectarse desde localhost. Para permitir acceso remoto:

```powershell
cd "C:\Program Files\RabbitMQ Server\rabbitmq_server-x.x.x\sbin"
.\rabbitmqctl.bat add_user admin admin123
.\rabbitmqctl.bat set_user_tags admin administrator
.\rabbitmqctl.bat set_permissions -p / admin ".*" ".*" ".*"
```

---

##  PASO 7: Probar RabbitMQ

### Crear una cola de prueba desde el panel web
1. Ir a http://localhost:15672
2. Login: guest / guest
3. Click en pestaña **"Queues"**
4. En "Add a new queue":
   - Name: `test_queue`
   - Click "Add queue"

### Publicar un mensaje
1. Click en `test_queue`
2. Expandir sección **"Publish message"**
3. En "Payload":
   ```json
   {"test": "Hello RabbitMQ"}
   ```
4. Click "Publish message"

### Consumir el mensaje
1. Expandir sección **"Get messages"**
2. Click "Get Message(s)"
3. Deberías ver el mensaje JSON

---

##  Troubleshooting

###  Error: "RabbitMQ failed to start"
**Causa**: Erlang no está instalado o `ERLANG_HOME` no está configurado

**Solución**:
1. Verificar que Erlang esté instalado:
   ```powershell
   erl -version
   ```
2. Verificar `ERLANG_HOME`:
   ```powershell
   echo $env:ERLANG_HOME
   ```
3. Reiniciar el servicio:
   ```powershell
   net stop RabbitMQ ; net start RabbitMQ
   ```

---

###  Error: "http://localhost:15672 no responde"
**Causa**: Plugin de management no está habilitado

**Solución**:
```powershell
cd "C:\Program Files\RabbitMQ Server\rabbitmq_server-x.x.x\sbin"
.\rabbitmq-plugins.bat enable rabbitmq_management
net stop RabbitMQ ; net start RabbitMQ
```

---

###  Error: "Cannot connect to AMQP port 5672"
**Causa**: Firewall bloqueando el puerto

**Solución**:
```powershell
# Abrir puerto en firewall de Windows
New-NetFirewallRule -DisplayName "RabbitMQ AMQP" -Direction Inbound -Protocol TCP -LocalPort 5672 -Action Allow
New-NetFirewallRule -DisplayName "RabbitMQ Management" -Direction Inbound -Protocol TCP -LocalPort 15672 -Action Allow
```

---

###  Error: "Login failed" en panel web
**Causa**: Credenciales incorrectas o usuario `guest` deshabilitado

**Solución**: Crear nuevo usuario admin:
```powershell
cd "C:\Program Files\RabbitMQ Server\rabbitmq_server-x.x.x\sbin"
.\rabbitmqctl.bat add_user admin admin123
.\rabbitmqctl.bat set_user_tags admin administrator
.\rabbitmqctl.bat set_permissions -p / admin ".*" ".*" ".*"
```

Luego login con: admin / admin123

---

##  Puertos Usados por RabbitMQ

| Puerto | Descripción |
|--------|-------------|
| 4369 | Erlang Port Mapper Daemon (epmd) |
| 5672 | AMQP (Protocolo de mensajería) |
| 15672 | Management UI (Panel web) |
| 25672 | Erlang distribution |

---

##  Verificación Final

Antes de ejecutar los microservicios, verificar:

- [ ] Erlang instalado (`erl -version`)
- [ ] Variable `ERLANG_HOME` configurada
- [ ] RabbitMQ instalado
- [ ] Servicio RabbitMQ ejecutándose (`Get-Service RabbitMQ`)
- [ ] Plugin management habilitado
- [ ] Panel web accesible: http://localhost:15672
- [ ] Login exitoso con guest/guest
- [ ] Puerto 5672 abierto

---

##  Recursos Adicionales

- **Documentación oficial**: https://www.rabbitmq.com/documentation.html
- **Guías de instalación**: https://www.rabbitmq.com/install-windows.html
- **Tutoriales**: https://www.rabbitmq.com/getstarted.html
- **Management Plugin**: https://www.rabbitmq.com/management.html

---

##  Siguiente Paso

Una vez RabbitMQ esté instalado y funcionando, proceder con:
1. Iniciar Backend Pilar 1
2. Iniciar Microservicio de Auditoría
3. Ejecutar pruebas según `TEST_MICROSERVICIO.md`
