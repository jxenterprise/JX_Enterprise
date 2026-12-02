# basedatos/ — reservada para el futuro

Hoy la web **no usa base de datos**. Esta carpeta queda lista para cuando se necesite.

## Plan recomendado: Cloudflare D1

D1 es la base de datos (SQLite) de Cloudflare. Vive en la misma cuenta que la web, tiene un
plan gratis generoso y se usa desde `functions/` sin servidores extra.

Usos posibles para JX Enterprise:
- Guardar cada mensaje del formulario de contacto (además del correo).
- Llevar el registro de PQR con número de radicado y fecha (obligación de responder en 15 días hábiles).
- Seguimiento de pedidos o cotizaciones de clientes.

## Cómo se organiza

```
basedatos/
├── README.md          este archivo
└── migraciones/       un archivo .sql por cada cambio a la base, numerados:
                       0001_crear_mensajes.sql, 0002_crear_pqr.sql, …
```

Reglas:
- Las migraciones **nunca se editan** una vez aplicadas: un cambio nuevo = un archivo nuevo.
- **Nunca** subir aquí datos reales de clientes, copias de la base ni claves.
  Los datos personales se rigen por la Ley 1581 de 2012 (ver `sitio/privacidad.html`).
- La conexión (binding) se configura en Cloudflare → Pages → Settings → Bindings → D1.
