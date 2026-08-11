# Restaurante Sendra · web y panel de reservas

Web pública y panel de gestión para el **Restaurante Sendra**, arroces y pescado
de lonja en Les Rotes (Carrer Fènix, 15 · 03700 Dénia, Alicante).

- **Sitio público** (`/`): portada, historia, carta por categorías, galería,
  opiniones, formulario de reserva, contacto, horarios y mapa.
- **Panel del dueño** (`/admin`): reservas del día, filtros, acciones de
  aceptar / rechazar / marcar como servida y resumen de cubiertos.

---

## Puesta en marcha

Requisitos: **Node.js 20 o superior** (probado con 22) y npm.

```bash
git clone <url-del-repositorio>
cd Paginba-web-para-el-sendra
npm install

cp .env.example .env.local     # rellene ADMIN_PASSWORD y AUTH_SECRET
npm run dev                    # http://localhost:3000
```

El panel queda en `http://localhost:3000/admin`. En desarrollo, si no define
`ADMIN_PASSWORD`, la contraseña por defecto es `sendra2024`.

### Comandos

| Comando             | Qué hace                                        |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo con recarga en caliente  |
| `npm run build`     | Compilación de producción                       |
| `npm start`         | Sirve la compilación de producción              |
| `npm run typecheck` | Comprueba los tipos sin compilar                |
| `npm run lint`      | Linter de Next.js                               |

---

## Variables de entorno

Todas se documentan en `.env.example`.

| Variable               | Obligatoria      | Para qué sirve                                                        |
| ---------------------- | ---------------- | --------------------------------------------------------------------- |
| `ADMIN_PASSWORD`       | Sí en producción | Contraseña del panel. Si falta en producción, el panel queda cerrado.  |
| `AUTH_SECRET`          | Recomendada      | Firma las cookies de sesión. `openssl rand -base64 32`.                |
| `NEXT_PUBLIC_SITE_URL` | Recomendada      | URL pública, para SEO y datos estructurados. Sin barra final.          |

Si no define `AUTH_SECRET`, la firma se deriva de `ADMIN_PASSWORD`: funciona,
pero cambiar la contraseña invalidará las sesiones abiertas.

---

## Personalizar el contenido

Casi todo el contenido editable vive en `lib/data/`. No hace falta tocar
componentes para poner la web al día.

| Archivo                   | Qué contiene                                                       |
| ------------------------- | ------------------------------------------------------------------ |
| `lib/data/restaurant.ts`  | Dirección, teléfono, email, redes, **horarios** y franjas de reserva |
| `lib/data/menu.ts`        | La carta: categorías, platos, precios y alérgenos                   |
| `lib/data/reviews.ts`     | Reseñas destacadas y puntos fuertes                                 |
| `lib/data/images.ts`      | Registro de imágenes (ver abajo)                                    |

Cambiar el teléfono en `restaurant.ts` actualiza a la vez la cabecera, el pie,
el botón de WhatsApp, los enlaces de llamada y los datos estructurados de Google.

### Horarios y disponibilidad

`OPENING_HOURS` define qué días abre y con qué servicios. El formulario de
reserva lee de ahí: un día sin servicios aparece como cerrado y el servidor
rechaza cualquier intento de reservar en él. `TIME_SLOTS` controla las horas
concretas que se ofrecen y `MAX_GUESTS_ONLINE` el tamaño máximo de grupo
(por encima, se invita a llamar).

### Sustituir las imágenes de marcador de posición

El sitio se entrega **sin fotografías**: cada imagen se dibuja como un
marcador vectorial con la paleta de la casa, de modo que todo se ve terminado
desde el primer despliegue.

Para poner las fotos reales, añada `src` a la entrada correspondiente en
`lib/data/images.ts`:

```ts
hero: {
  alt: "Terraza del Restaurante Sendra frente al mar en Les Rotes, Dénia",
  src: "/images/terraza-atardecer.jpg",   // ← archivo en /public/images/
  motif: "horizonte",
  tone: "mar",
},
```

También admite URLs remotas de Google Maps o Instagram; los dominios ya están
autorizados en `next.config.ts`. Para otro CDN, añádalo a `remotePatterns`.

Mantenga siempre el texto `alt`: es lo que leen los buscadores y los lectores
de pantalla.

### Reseñas en vivo

`lib/data/reviews.ts` contiene testimonios de muestra para maquetar. Antes de
publicar, sustitúyalos por reseñas reales (con permiso de sus autores) o
conecte la **Google Places API** (campo `reviews` del endpoint *Place Details*)
y alimente el mismo tipo `Review` desde un componente de servidor.

---

## Panel de reservas

`/admin` está protegido por contraseña. El acceso se resuelve en dos capas:

1. `proxy.ts` (lo que antes se llamaba *middleware*) redirige al login a quien
   no tenga una cookie de sesión válida.
2. **Cada ruta de API vuelve a comprobar la sesión.** El proxy es comodidad de
   navegación, no la barrera de seguridad.

La sesión es una cookie `httpOnly` firmada con HMAC-SHA256 que caduca a las 12
horas. El login limita los intentos por IP para frenar la fuerza bruta.

### Qué se puede hacer

- Ver las reservas agrupadas por día, con teléfono, correo, zona y peticiones.
- Filtrar por **hoy**, **mañana**, **próximos 7 días**, **todas las futuras**,
  **historial completo** o un rango de fechas concreto.
- Filtrar por estado y buscar por nombre, teléfono, correo o referencia.
- Aceptar, rechazar/anular, marcar como servida o reabrir una reserva.
- Consultar el resumen: reservas de hoy, comensales de hoy, pendientes de
  confirmar y carga de la semana.

---

## Persistencia de las reservas

Por defecto las reservas se guardan en **`.data/reservations.json`** (escritura
atómica y cola de operaciones para evitar carreras). Esto es suficiente para:

- desarrollo local, y
- un despliegue en servidor propio con `npm start` (VPS, Docker, un equipo en
  el propio restaurante).

> **Aviso importante para Vercel y Netlify.** En serverless el sistema de
> ficheros es de sólo lectura y efímero. El almacén lo detecta, avisa por
> consola y sigue funcionando **en memoria** para no tumbar la web — pero las
> reservas se perderían al reiniciar. El propio panel muestra un aviso rojo
> cuando esto ocurre.

### Cambiar a una base de datos

Sustituya las funciones `readAll` y `writeAll` de
`lib/reservations/store.ts`. Es el único punto que toca el disco; el resto de
la aplicación trabaja contra `listReservations`, `createReservation`,
`updateReservationStatus` y `deleteReservation`, que no cambian.

Opciones habituales, de menos a más trabajo: Vercel Postgres o Neon (SQL
gestionado), Supabase, o Upstash Redis si sólo quiere persistencia sencilla.

El limitador de peticiones de `lib/api.ts` es igualmente por instancia; con
varias instancias conviene moverlo a un contador compartido (Redis).

---

## Despliegue

### Vercel (lo más directo)

1. Suba el repositorio a GitHub y en Vercel elija **Add New → Project**.
2. Vercel detecta Next.js solo; no hay que tocar la configuración de build.
3. En **Settings → Environment Variables** añada `ADMIN_PASSWORD`,
   `AUTH_SECRET` y `NEXT_PUBLIC_SITE_URL`.
4. Despliegue y, en **Settings → Domains**, apunte el dominio del restaurante.
5. **Antes de dar la web a clientes reales**, conecte una base de datos (ver
   arriba): sin ella las reservas no sobreviven a un reinicio.

O desde la terminal:

```bash
npm i -g vercel
vercel          # despliegue de prueba
vercel --prod   # producción
```

### Netlify

Necesita el plugin oficial de Next.js:

```bash
npm i -D @netlify/plugin-nextjs
```

`netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

Las variables de entorno se configuran en **Site settings → Environment
variables**. Aplica el mismo aviso sobre la persistencia.

### Servidor propio (recomendado si quiere el JSON como almacén)

```bash
npm ci
npm run build
ADMIN_PASSWORD='…' AUTH_SECRET='…' npm start   # escucha en el puerto 3000
```

Póngale delante Nginx o Caddy con HTTPS y manténgalo vivo con `pm2` o una
unidad de systemd. Incluya `.data/` en su copia de seguridad.

---

## Estructura del proyecto

```
app/
  layout.tsx              Tipografías, metadatos y datos estructurados (SEO)
  page.tsx                Composición de la página pública
  globals.css             Sistema de diseño: paleta, tipografía, utilidades
  privacidad/             Aviso de privacidad (plantilla a completar)
  admin/                  Panel: login y tablero
  api/
    reservations/         Alta pública (POST) y listado privado (GET)
    reservations/[id]/    Cambio de estado (PATCH) y borrado (DELETE)
    admin/session/        Iniciar (POST) y cerrar (DELETE) sesión
components/
  site/                   Secciones del sitio público
  admin/                  Interfaz del panel
  ui/                     Piezas compartidas: Figure, Section, Reveal, iconos
lib/
  data/                   Contenido editable (negocio, carta, reseñas, imágenes)
  reservations/           Tipos, validación, almacén y lógica del panel
  auth.ts                 Sesión firmada y verificación de contraseña
  api.ts                  Guardas de sesión y limitador de peticiones
proxy.ts                  Protección de rutas /admin
```

---

## Decisiones de diseño y accesibilidad

- **Móvil primero.** Barra fija inferior con *Llamar* y *Reservar* que se
  aparta al llegar al formulario para no taparlo.
- **Paleta mediterránea:** azul profundo del mar de Les Rotes, arena cálida y
  terracota como acento; definida como tokens en `globals.css`.
- **Tipografía:** Cormorant Garamond para titulares e Inter para el texto
  corrido, ambas servidas desde el propio dominio por `next/font`.
- **Desplazamiento suave** en los enlaces del menú, con `scroll-padding` para
  que la cabecera fija no tape los títulos.
- Se respeta `prefers-reduced-motion`: quien pide menos movimiento en su
  sistema no ve animaciones.
- Foco visible en todo el sitio, etiquetas asociadas a cada campo, mensajes de
  error con `role="alert"` y textos alternativos en todas las imágenes.
- **La validación se repite en el servidor.** El navegador ayuda, pero
  `lib/reservations/validation.ts` es la que decide.

---

## Antes de publicar

- [ ] Revisar teléfono, correo y horarios reales en `lib/data/restaurant.ts`.
- [ ] Confirmar precios y alérgenos de la carta con la cocina.
- [ ] Sustituir las reseñas de muestra por reseñas reales.
- [ ] Añadir la fotografía definitiva en `lib/data/images.ts`.
- [ ] Completar `app/privacidad/page.tsx` con razón social, NIF y domicilio
      fiscal, y revisarlo con un asesor legal.
- [ ] Definir `ADMIN_PASSWORD` y `AUTH_SECRET` en el entorno de producción.
- [ ] Conectar una base de datos si despliega en Vercel o Netlify.
