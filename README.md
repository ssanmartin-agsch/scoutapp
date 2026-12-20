# Mi Grupo · Asociación de Guías y Scouts de Chile (AGSCh)

Aplicación web progresiva (PWA) diseñada como puerta de entrada digital para niñas, niños, jóvenes, familias, guiadoras, dirigentes y responsables de la **Asociación de Guías y Scouts de Chile**, construida con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** y **Supabase (PostgreSQL 17 + Auth + RLS)**.

## Características implementadas (Etapas 1 a 4 + Diferenciadores)

### Identidad gráfica oficial y personalización por rama
- Paleta institucional **Azul AGSCh (`#001558`)** y **Amarillo AGSCh (`#FEB135`)**, tipografía oficial **Nunito Sans** y logotipo horizontal del Kit Digital AGSCh con respaldo offline.
- Personalización secundaria para las **6 ramas oficiales**: Golondrinas, Lobatos, Guías, Scouts, Pioneros y Caminantes.
- Navegación permanente de **5 botones** (`Inicio`, `Agenda`, `Mi grupo`, `Mi camino`, `Explorar`) adaptable a barra superior en escritorio y barra inferior móvil.
- **Cambio de perfil sin cerrar sesión** entre **Joven**, **Familia**, **Dirigente** y **Responsable (Grupo / Distrito / Zona)**.

### Etapas 1 a 4
1. **Membresía y utilidad cotidiana**: Credencial digital con código QR temporal (sin exponer RUT), agenda multi-ámbito (unidad, grupo, distrito, zona y nacional), avisos y circulares, confirmación de asistencia, autorizaciones digitales familiares, lista de asistencia en terreno y **Mi mochila**.
2. **Programa educativo**: Progresión personal y desafíos, especialidades e insignias, bitácora privada (con opción de compartir con guiadora/dirigente), Consejo de Patrulla con votación de propuestas, cancionero y biblioteca de técnicas y banco de juegos.
3. **Gestión institucional**: Fichas médicas de emergencia con acceso restringido y **auditoría de accesos**, seguimiento de formación adulta y certificados, estado de cuotas y aportes, planificador de actividades e indicadores de membresía territorial.
4. **Comunidad y pertenencia**: **Pasaporte de aventuras** (años de pertenencia, promesas, noches acampadas, kilómetros recorridos, horas de servicio e hitos), beneficios y convenios vigentes.

### Elementos diferenciadores
- **Modo campamento (PWA Offline)**: Service Worker (`/sw.js`) y descarga de paquete local (programa, participantes, asistencia, emergencia autorizada, técnicas, cancionero y materiales) para operar sin señal en cordillera o campamento.
- **Grandes eventos (Jamboree Mundial Polonia 2027)**: Módulo reutilizable para el Contingente Chileno con cuotas, documentación requerida, acreditación QR, subcampo/delegación e itinerario.
- **Protección y buen trato (Safe from Harm)**: Acceso permanente desde el encabezado, pie y Explorar, independiente de la jerarquía del grupo; restricción de mensajería privada 1-a-1 adulto–menor y canal confidencial con opción anónima.

## Configuración y ejecución local

1. Copia el archivo de variables de entorno:
   ```bash
   cp .env.example .env.local
   ```
2. Completa `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` con las credenciales de tu proyecto Supabase (`ifvctzfjchzepjkepzro`).
3. Las migraciones SQL y datos semilla están versionados en:
   - `supabase/migrations/20261220231500_init_mi_grupo_agsch.sql` (22 tablas con RLS habilitado al 100%)
   - `supabase/migrations/20261220231600_seed_demo_data.sql`
4. Instala dependencias y levanta el servidor de desarrollo:
   ```bash
   npm install
   npm run dev
   ```
