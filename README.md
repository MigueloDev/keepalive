# keepalive

El cron ejecuta los pings cada 10 minutos. `BACKEND_URL` es la URL completa del endpoint `/health` de VictoriaLeads. La petición HTTP al Worker comprueba solo VictoriaLeads.

Para activar el ping de BCV, confirma primero que `GET /health` en Render devuelve `204` sin credenciales. Añade `BCV_HEALTH_URL` bajo `[vars]` en `wrangler.toml` con la URL HTTPS completa de ese endpoint y ejecuta `pnpm deploy`. Con `pnpm logs`, verifica que ambos servicios respondan correctamente durante dos ejecuciones del cron.
