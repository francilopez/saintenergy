# Configuración de EmailJS para el Formulario de Contacto

## 📧 Pasos para configurar EmailJS:

### 1. Crear cuenta en EmailJS
- Ve a https://www.emailjs.com/
- Crea una cuenta gratuita (permite 200 emails/mes)

### 2. Crear un Email Service
- En el dashboard, ve a **"Email Services"**
- Haz clic en **"Add New Service"**
- Selecciona tu proveedor de email (Gmail recomendado)
- Conecta tu cuenta de email (franncvj@gmail.com)
- Autoriza el acceso
- **Copia el Service ID** (ejemplo: `service_abc123`)

### 3. Crear un Email Template
- Ve a **"Email Templates"**
- Haz clic en **"Create New Template"**
- Configura el template así:

**Asunto:**
```
Nuevo mensaje de contacto - Sant Energy Group
```

**Contenido del Email:**
```
Nuevo mensaje recibido desde el formulario de contacto:

Nombre: {{from_name}}
Email: {{from_email}}
Teléfono: {{phone}}

Mensaje:
{{message}}

---
Este email fue enviado desde el sitio web de Sant Energy Group.
```

**Configuración:**
- **To Email:** franncvj@gmail.com
- **From Name:** Sant Energy Group
- **Reply To:** {{from_email}} (para poder responder directamente)

- Guarda el template
- **Copia el Template ID** (ejemplo: `template_xyz789`)

### 4. Obtener Public Key
- Ve a **"Account"** > **"General"**
- En la sección **"API Keys"**, copia tu **Public Key** (ejemplo: `abc123xyz`)

### 5. Actualizar el código
- Abre el archivo `script.js`
- Busca la sección `EMAILJS_CONFIG` (alrededor de la línea 70)
- Reemplaza los valores:

```javascript
const EMAILJS_CONFIG = {
    PUBLIC_KEY: "tu_public_key_aqui",        // Tu Public Key
    SERVICE_ID: "tu_service_id_aqui",        // Tu Service ID
    TEMPLATE_ID: "tu_template_id_aqui",      // Tu Template ID
    TO_EMAIL: "franncvj@gmail.com"           // Ya está configurado
};
```

### 6. Probar el formulario
- Abre el sitio web
- Completa y envía el formulario de contacto
- Verifica que recibas el email en franncvj@gmail.com

## ✅ ¡Listo!

El formulario ahora enviará emails automáticamente a **franncvj@gmail.com** cada vez que alguien complete y envíe el formulario.

## 🔧 Solución de problemas

- **Error "EmailJS no está configurado":** Verifica que hayas reemplazado todos los valores en `EMAILJS_CONFIG`
- **No recibes emails:** Verifica que el Service esté conectado correctamente y que el Template tenga el "To Email" configurado
- **Error 400/401:** Verifica que las credenciales (Public Key, Service ID, Template ID) sean correctas

