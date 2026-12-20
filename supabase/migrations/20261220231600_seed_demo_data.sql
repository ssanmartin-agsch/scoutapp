-- Seed realistic Chilean AGSCh catalog data for Mi Grupo (Grupo Arrayán, Distrito Cordillera, Zona Santiago Oriente)
-- Safe to run once after 20261220231500_init_mi_grupo_agsch.sql

insert into public.organizations (slug, name, level, parent_id, region_cl, commune_cl, active_members_count, adults_certified_pct)
values ('agsch-nacional', 'Asociación de Guías y Scouts de Chile', 'nacional', null, 'Metropolitana', 'Providencia', 54200, 86.5)
on conflict (slug) do nothing;

insert into public.organizations (slug, name, level, parent_id, region_cl, commune_cl, active_members_count, adults_certified_pct)
select 'zona-santiago-oriente', 'Zona Santiago Oriente', 'zona', id, 'Metropolitana', 'Ñuñoa', 4820, 89.2
from public.organizations where slug = 'agsch-nacional'
on conflict (slug) do nothing;

insert into public.organizations (slug, name, level, parent_id, region_cl, commune_cl, active_members_count, adults_certified_pct)
select 'distrito-cordillera', 'Distrito Cordillera', 'distrito', id, 'Metropolitana', 'La Reina', 980, 91.0
from public.organizations where slug = 'zona-santiago-oriente'
on conflict (slug) do nothing;

insert into public.organizations (slug, name, level, parent_id, region_cl, commune_cl, active_members_count, adults_certified_pct)
select 'grupo-arrayan', 'Grupo Arrayán', 'grupo', id, 'Metropolitana', 'La Reina', 124, 94.4
from public.organizations where slug = 'distrito-cordillera'
on conflict (slug) do nothing;

-- Units for all 6 AGSCh branches in Grupo Arrayán
with g as (select id from public.organizations where slug = 'grupo-arrayan' limit 1)
insert into public.units (organization_id, name, branch, meeting_schedule, meeting_location)
select g.id, v.name, v.branch, v.schedule, v.loc
from g,
(values
  ('Bandada Quillay', 'golondrinas', 'Sábados 10:00 a 12:30', 'Sede Grupo Arrayán · Patio Norte'),
  ('Manada Peumayén', 'lobatos', 'Sábados 10:00 a 12:30', 'Sede Grupo Arrayán · Prado Central'),
  ('Compañía Cóndor', 'guias', 'Sábados 10:00 a 13:00', 'Sede Grupo Arrayán · Salón Cordillera'),
  ('Tropa Araucaria', 'scouts', 'Sábados 10:00 a 13:00', 'Sede Grupo Arrayán · Bosquecillo'),
  ('Avanzada Fitz Roy', 'pioneros', 'Sábados 14:30 a 17:30', 'Sede Grupo Arrayán · Taller Pioneros'),
  ('Clan Antares', 'caminantes', 'Sábados 15:00 a 18:00', 'Sede Grupo Arrayán · Espacio Clan')
) as v(name, branch, schedule, loc);

-- Seed Activities across Unidad, Grupo, Distrito, Zona, Nacional, Internacional
with g as (select id from public.organizations where slug = 'grupo-arrayan' limit 1),
     u as (select id from public.units where branch = 'guias' limit 1)
insert into public.activities (
  organization_id, unit_id, title, scope, branch, starts_at, ends_at, location,
  description, cost_clp, rsvp_deadline, is_camp, is_featured, gear_template
)
select g.id, v.unit_id, v.title, v.scope, v.branch, v.starts_at, v.ends_at, v.location,
       v.description, v.cost_clp, v.rsvp_deadline, v.is_camp, v.is_featured, v.gear_template
from g, u,
(values
  (
    null::bigint,
    'Campamento de verano',
    'grupo',
    null::text,
    '2027-01-09 08:00:00-03'::timestamptz,
    '2027-01-11 18:00:00-03'::timestamptz,
    'Valle del Elqui, Coquimbo',
    'Salida el sábado a las 08:00 desde la sede (presentación 07:40). Regreso el lunes a las 18:00. Traslado en bus y alimentación incluidos. Aporte de ejemplo de $25.000. Responde antes del 3 de enero.',
    25000::numeric,
    '2027-01-03 23:59:00-03'::timestamptz,
    true,
    true,
    '["Saco de dormir y aislante","Linterna frontal y pilas de repuesto","Botella reutilizable (1L)","Sombrero y protector solar FPS 50+","Parka y ropa de recambio","Plato, taza y cubiertos reutilizables"]'::jsonb
  ),
  (
    (select id from public.units where branch = 'guias' limit 1),
    'Taller de orientación y cartografía',
    'unidad',
    'guias',
    '2027-01-16 10:00:00-03'::timestamptz,
    '2027-01-16 13:00:00-03'::timestamptz,
    'Sede del grupo · La Reina',
    'Trae una brújula si tienes. Practicaremos lectura de cartas topográficas IGM y trazado de rutas en patrullas. Actividad sin costo.',
    0::numeric,
    '2027-01-14 20:00:00-03'::timestamptz,
    false,
    false,
    '["Brújula (opcional)","Cuaderno de bitácora y lápiz","Botella con agua","Pañolin y uniforme de unidad"]'::jsonb
  ),
  (
    null::bigint,
    'Jornada de servicio y sendero',
    'distrito',
    null::text,
    '2027-01-23 09:00:00-03'::timestamptz,
    '2027-01-23 12:30:00-03'::timestamptz,
    'Parque Mahuida · La Reina',
    'Recuperaremos y señalizaremos el sendero interpretativo junto a otros grupos del Distrito Cordillera. Trae guantes de trabajo y agua. Actividad sin costo.',
    0::numeric,
    '2027-01-20 20:00:00-03'::timestamptz,
    false,
    false,
    '["Guantes de trabajo","Botella de agua","Zapatillas de trekking","Bloqueador solar y gorro"]'::jsonb
  ),
  (
    null::bigint,
    'Encuentro Zonal de Patrullas',
    'zona',
    'guias',
    '2027-02-06 09:30:00-03'::timestamptz,
    '2027-02-06 17:30:00-03'::timestamptz,
    'Parque Padre Hurtado · Santiago Oriente',
    'Jornada de juegos al aire libre, cocina sin utensilios y intercambio de proyectos comunitarios con unidades de toda la Zona Santiago Oriente.',
    4000::numeric,
    '2027-02-01 23:59:00-03'::timestamptz,
    false,
    false,
    '["Colación compartida","Pañolin institucional","Botella reutilizable"]'::jsonb
  ),
  (
    null::bigint,
    'Preparatorio Contingente Polonia 2027',
    'nacional',
    null::text,
    '2027-03-13 09:00:00-03'::timestamptz,
    '2027-03-14 17:00:00-03'::timestamptz,
    'Campo Escuela Callejones · Graneros',
    'Encuentro nacional de integración de patrullas y tropas del Contingente Chileno rumbo al 26° Jamboree Scout Mundial en Gdańsk, Polonia.',
    18000::numeric,
    '2027-03-05 23:59:00-03'::timestamptz,
    true,
    false,
    '["Credencial digital QR","Carpa de patrulla","Pasaporte vigente (copia)","Saco de dormir"]'::jsonb
  )
) as v(unit_id, title, scope, branch, starts_at, ends_at, location, description, cost_clp, rsvp_deadline, is_camp, is_featured, gear_template);

-- Seed Announcements & Official Circulars
with g as (select id from public.organizations where slug = 'grupo-arrayan' limit 1),
     u as (select id from public.units where branch = 'guias' limit 1)
insert into public.announcements (organization_id, unit_id, scope, category, title, body, published_at)
select g.id, v.unit_id, v.scope, v.category, v.title, v.body, v.published_at
from g, u,
(values
  (null::bigint, 'grupo', 'urgente', 'Cambió la hora de salida al Valle del Elqui', 'El bus saldrá de la sede a las 08:00 del sábado 9 de enero. Nos reuniremos a las 07:40 para cargar mochilas y revisar autorizaciones digitales.', '2026-12-19 18:30:00-03'::timestamptz),
  ((select id from public.units where branch = 'guias' limit 1), 'unidad', 'consejo', 'Consejo de patrulla · Propuestas febrero', 'Envía desde Mi Grupo tu propuesta de actividad para el ciclo de programa de febrero antes del próximo sábado.', '2026-12-17 14:00:00-03'::timestamptz),
  (null::bigint, 'distrito', 'circular', 'Circular N° 14 · Registro Institucional 2027', 'Recordamos a todos los grupos del Distrito Cordillera verificar la actualización de fichas médicas y vigencia del curso de Protección de la Niñez antes del 31 de enero.', '2026-12-15 11:00:00-03'::timestamptz),
  (null::bigint, 'nacional', 'aviso', 'Contingente Chileno Polonia 2027: nueva etapa documental', 'Ya está disponible la carga de pasaporte y ficha médica internacional en el módulo de Grandes Eventos.', '2026-12-12 09:00:00-03'::timestamptz)
) as v(unit_id, scope, category, title, body, published_at);

-- Seed Major Event: 26° Jamboree Scout Mundial Polonia 2027
insert into public.major_events (slug, name, subtitle, country, city, starts_on, ends_on, delegation_name, total_fee_clp, itinerary, required_documents)
values (
  'jamboree-polonia-2027',
  '26° Jamboree Scout Mundial · Polonia 2027',
  'Bravely · Contingente de la Asociación de Guías y Scouts de Chile',
  'Polonia',
  'Gdańsk (Isla Sobieszewo)',
  '2027-07-30',
  '2027-08-08',
  'Contingente Chileno AGSCh · Tropa Cordillera Sur',
  3450000,
  '[
    {"date": "27 Jul 2027", "title": "Despegue Santiago (SCL) → Varsovia", "detail": "Encuentro en Terminal Internacional 4 horas antes con uniforme oficial del contingente."},
    {"date": "28-29 Jul 2027", "title": "Pre-Tour cultural en Varsovia y Gdańsk", "detail": "Recorrido histórico, integración de patrullas y acreditación previa."},
    {"date": "30 Jul 2027", "title": "Ceremonia de Apertura en Isla Sobieszewo", "detail": "Armado de subcampo y bienvenida a más de 40.000 jóvenes del mundo."},
    {"date": "01-07 Ago 2027", "title": "Módulos de programa, Día Cultural y Servicio", "detail": "Navegación en el Báltico, Aldea Global de Desarrollo y Muestra Chilena."},
    {"date": "08 Ago 2027", "title": "Ceremonia de Clausura y retorno", "detail": "Entrega de certificado oficial de participación y regreso a Chile."}
  ]'::jsonb,
  '[
    {"key": "pasaporte", "label": "Pasaporte vigente (mín. feb 2028)", "required": true},
    {"key": "autorizacion_notarial", "label": "Autorización notarial de salida del país", "required": true},
    {"key": "ficha_medica_intl", "label": "Ficha médica internacional visada", "required": true},
    {"key": "seguro_viaje", "label": "Certificado de seguro médico internacional", "required": true},
    {"key": "curso_safe", "label": "Certificado Safe from Harm (WOSM)", "required": true}
  ]'::jsonb
)
on conflict (slug) do nothing;

-- Seed Field Library: Técnicas, Banco de Juegos, Cancionero, Medioambiente, Servicio y Beneficios
insert into public.field_library_items (slug, category, branch_target, title, subtitle, duration_minutes, content, tags, offline_ready)
values
  ('leer-el-terreno', 'tecnica', 'guias,scouts', 'Leer el terreno y la carta topográfica', 'Orientación · Lectura de curvas de nivel y referencias', 20, 'En la sede o terreno, dibujen un plano del patio y elijan tres referencias visibles. Intercambien planos entre patrullas e intenten identificar los puntos usando rumbo magnético y paso talonado. Comparen qué símbolos se entendieron mejor.', array['orientacion','brujula','mapas'], true),
  ('nudos-esenciales-campamento', 'tecnica', 'todas', 'Nudos esenciales de campismo', 'Pionería · As de guía, ballestrinque, llano y pescador', 25, 'Práctica guiada por estaciones: 1) Nudo Llano para unir cabos de igual mena; 2) Ballestrinque para iniciar amarres cuadrados; 3) As de Guía para lazos seguros que no se corren; 4) Tensor de carpa para vientos en terreno cordillerano.', array['nudos','campismo','pioneria'], true),
  ('campamento-menos-residuos', 'medioambiente', 'todas', 'Un campamento con menos residuos', 'Sostenibilidad · Regla No Deje Rastro', 15, 'Revisen el menú de la salida antes de comprar. Dibujen los envases que generaría cada comida y propongan dos sustituciones reutilizables o a granel. Al regreso, pesen y comparen la estimación con lo que trajeron de vuelta.', array['ecologia','campamento','rastro-cero'], true),
  ('mapa-de-necesidades', 'servicio', 'pioneros,caminantes', 'Mapa de necesidades del barrio', 'Servicio comunitario · Diagnóstico participativo', 30, 'Dibujen el entorno de la sede y señalen tres lugares que podrían mejorar. Elijan uno y preparen tres preguntas para escuchar a vecinos y usuarios antes de diseñar un proyecto de servicio con impacto real.', array['servicio','ciudadania','comunidad'], true),
  ('juego-codigo-morse-nocturno', 'juego', 'guias,scouts', 'Señales de la Cordillera (juego nocturno)', 'Juego educativo · Comunicación y trabajo en equipo', 35, 'Dos estaciones con linternas transmiten coordenadas breves en código Morse simple. Cada patrulla descifra el mensaje sin encender luces innecesarias y arma una brújula improvisada para encontrar el hito final.', array['juego','nocturno','patrulla'], true),
  ('cancion-anochecer', 'cancionero', 'todas', 'Canción del Anochecer', 'Fogón y cierre · Tradición Guía y Scout', 4, E'Anochecer, cae el sol sobre el mar,\nlas estrellas brillan ya en la inmensidad.\nGracias te doy por el día que pasó,\npor la amistad y la paz del corazón.\n\n(Coro suave alrededor del fogón antes del silencio de campamento.)', array['fogon','cierre','tradicion'], true),
  ('cancion-siempre-listos', 'cancionero', 'todas', 'Himno de la Promesa', 'Ceremonias · Cancionero oficial', 3, E'Ante ti, mi honor empeño,\npor servir con lealtad;\ncaminar junto a mi hermano\nen justicia y en verdad.\n\nCon la fuerza de la Ley,\nconstruiremos un mundo mejor,\nSiempre Listas, Siempre Listos\ncon alegría y con valor.', array['promesa','ceremonia','himno'], true),
  ('cancion-flor-de-lis', 'cancionero', 'golondrinas,lobatos', 'La ronda del campamento', 'Animación · Canción con mímica', 5, E'Sube a la montaña, mira el horizonte,\nsiente la brisa fría que baja del monte.\nArma tu mochila, canta con tu banda,\nque en cada sendero la alegría manda.\n\n(Acompañar con palmas en tiempo creciente.)', array['animacion','ronda','alegre'], true),
  ('beneficio-outdoor-chile', 'beneficio', 'todas', '20% dcto. en equipamiento Outdoor Chile', 'Beneficio membresía vigente AGSCh', null, 'Presenta tu Credencial Digital vigente con código QR temporal en tiendas adheridas a lo largo de Chile para obtener 20% de descuento en sacos de dormir, mochilas, linternas y calzado de trekking.', array['descuento','equipamiento','membresia'], false),
  ('beneficio-parques-conaf', 'beneficio', 'todas', 'Acceso preferencial Parques Nacionales y Reservas', 'Convenio institucional · Salidas educativas', null, 'Los grupos con registro vigente y carta de salida oficial pueden gestionar ingreso educativo coordinado a áreas silvestres protegidas a lo largo del país.', array['parques','naturaleza','convenio'], false)
on conflict (slug) do nothing;
