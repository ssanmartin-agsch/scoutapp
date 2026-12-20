-- Mi Grupo · Asociación de Guías y Scouts de Chile (AGSCh)
-- Initial PostgreSQL 17 Schema + Row Level Security (RLS)
-- Covers Stages 1-4 + Differentiators (Adventure Passport, Camp Mode, Major Events / Jamboree 2027, Safeguarding)

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

-- 1. ORGANIZATIONAL HIERARCHY (Nacional -> Zona -> Distrito -> Grupo)
create table public.organizations (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  level text not null check (level in ('nacional', 'zona', 'distrito', 'grupo')),
  parent_id bigint references public.organizations(id) on delete set null,
  region_cl text,
  commune_cl text,
  active_members_count integer not null default 0,
  adults_certified_pct numeric(5,2) not null default 0,
  created_at timestamptz not null default now()
);

create index organizations_parent_id_idx on public.organizations (parent_id);
create index organizations_level_idx on public.organizations (level);

-- 2. UNITS & BRANCHES (Ramas oficiales AGSCh)
create table public.units (
  id bigint generated always as identity primary key,
  organization_id bigint not null references public.organizations(id) on delete cascade,
  name text not null,
  branch text not null check (branch in ('golondrinas', 'lobatos', 'guias', 'scouts', 'pioneros', 'caminantes')),
  meeting_schedule text,
  meeting_location text,
  created_at timestamptz not null default now()
);

create index units_organization_id_idx on public.units (organization_id);
create index units_branch_idx on public.units (branch);

-- 3. MEMBER PROFILES (Linked to Supabase Auth users; RUT is never exposed publicly)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  member_code text not null unique,
  display_name text not null,
  avatar_initials text not null default 'GS',
  organization_id bigint references public.organizations(id) on delete set null,
  unit_id bigint references public.units(id) on delete set null,
  branch text not null default 'guias' check (branch in ('golondrinas', 'lobatos', 'guias', 'scouts', 'pioneros', 'caminantes')),
  patrol_name text,
  active_role text not null default 'joven' check (active_role in ('joven', 'familia', 'dirigente', 'responsable')),
  membership_status text not null default 'vigente' check (membership_status in ('vigente', 'pendiente', 'en_renovacion')),
  membership_year integer not null default 2027,
  joined_year integer not null default 2022,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index profiles_organization_id_idx on public.profiles (organization_id);
create index profiles_unit_id_idx on public.profiles (unit_id);

-- 4. MULTI-ROLE ASSIGNMENTS (Allows one member to switch roles without signing out)
create table public.member_roles (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('joven', 'familia', 'dirigente', 'responsable')),
  scope_organization_id bigint references public.organizations(id) on delete set null,
  scope_unit_id bigint references public.units(id) on delete set null,
  granted_at timestamptz not null default now(),
  unique (user_id, role)
);

create index member_roles_user_id_idx on public.member_roles (user_id);
create index member_roles_scope_org_idx on public.member_roles (scope_organization_id);
create index member_roles_scope_unit_idx on public.member_roles (scope_unit_id);

-- 5. FAMILY LINKS (Guardian -> Youth)
create table public.family_links (
  id bigint generated always as identity primary key,
  guardian_id uuid not null references public.profiles(id) on delete cascade,
  youth_id uuid not null references public.profiles(id) on delete cascade,
  relationship text not null default 'Apoderado/a',
  created_at timestamptz not null default now(),
  unique (guardian_id, youth_id)
);

create index family_links_guardian_id_idx on public.family_links (guardian_id);
create index family_links_youth_id_idx on public.family_links (youth_id);

-- 6. ACTIVITIES & CALENDAR (Unidad, Grupo, Distrito, Zona, Nacional, Internacional)
create table public.activities (
  id bigint generated always as identity primary key,
  organization_id bigint not null references public.organizations(id) on delete cascade,
  unit_id bigint references public.units(id) on delete set null,
  title text not null,
  scope text not null check (scope in ('unidad', 'grupo', 'distrito', 'zona', 'nacional', 'internacional')),
  branch text check (branch in ('golondrinas', 'lobatos', 'guias', 'scouts', 'pioneros', 'caminantes')),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  location text not null,
  description text not null,
  cost_clp numeric(10,0) not null default 0,
  rsvp_deadline timestamptz,
  is_camp boolean not null default false,
  is_featured boolean not null default false,
  gear_template jsonb not null default '[]'::jsonb,
  offline_pack_version integer not null default 1,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index activities_organization_id_idx on public.activities (organization_id);
create index activities_unit_id_idx on public.activities (unit_id);
create index activities_starts_at_idx on public.activities (starts_at);
create index activities_scope_idx on public.activities (scope);
create index activities_created_by_idx on public.activities (created_by);

-- 7. ACTIVITY PARTICIPATIONS (Youth RSVP + Guardian Digital Authorization + Leader Attendance)
create table public.activity_participations (
  id bigint generated always as identity primary key,
  activity_id bigint not null references public.activities(id) on delete cascade,
  member_id uuid not null references public.profiles(id) on delete cascade,
  rsvp_status text not null default 'sin_respuesta' check (rsvp_status in ('sin_respuesta', 'asistire', 'no_asistire')),
  rsvp_updated_at timestamptz,
  guardian_auth_status text not null default 'pendiente' check (guardian_auth_status in ('pendiente', 'autorizada', 'no_autorizada')),
  guardian_authorized_by uuid references public.profiles(id) on delete set null,
  guardian_authorized_at timestamptz,
  attended boolean not null default false,
  attendance_marked_by uuid references public.profiles(id) on delete set null,
  attendance_marked_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (activity_id, member_id)
);

create index activity_participations_activity_id_idx on public.activity_participations (activity_id);
create index activity_participations_member_id_idx on public.activity_participations (member_id);
create index activity_participations_guardian_idx on public.activity_participations (guardian_authorized_by);
create index activity_participations_marked_by_idx on public.activity_participations (attendance_marked_by);

-- 8. GEAR CHECKLISTS ("Mi Mochila")
create table public.gear_checklists (
  id bigint generated always as identity primary key,
  activity_id bigint not null references public.activities(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  items jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique (activity_id, user_id)
);

create index gear_checklists_activity_id_idx on public.gear_checklists (activity_id);
create index gear_checklists_user_id_idx on public.gear_checklists (user_id);

-- 9. OFFICIAL ANNOUNCEMENTS & CIRCULARS
create table public.announcements (
  id bigint generated always as identity primary key,
  organization_id bigint not null references public.organizations(id) on delete cascade,
  unit_id bigint references public.units(id) on delete set null,
  scope text not null check (scope in ('unidad', 'grupo', 'distrito', 'zona', 'nacional')),
  category text not null default 'aviso' check (category in ('aviso', 'circular', 'urgente', 'consejo')),
  title text not null,
  body text not null,
  published_at timestamptz not null default now(),
  created_by uuid references public.profiles(id) on delete set null
);

create index announcements_organization_id_idx on public.announcements (organization_id);
create index announcements_unit_id_idx on public.announcements (unit_id);
create index announcements_created_by_idx on public.announcements (created_by);
create index announcements_published_at_idx on public.announcements (published_at desc);

-- 10. PATROL COUNCIL PROPOSALS (Youth participation)
create table public.patrol_proposals (
  id bigint generated always as identity primary key,
  unit_id bigint not null references public.units(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  patrol_name text not null,
  title text not null,
  proposal text not null,
  votes_count integer not null default 1,
  status text not null default 'en_revision' check (status in ('en_revision', 'aprobada', 'planificada')),
  created_at timestamptz not null default now()
);

create index patrol_proposals_unit_id_idx on public.patrol_proposals (unit_id);
create index patrol_proposals_author_id_idx on public.patrol_proposals (author_id);

-- 11. PROGRESSION, CHALLENGES & SPECIALTIES (Stage 2: Educational Program)
create table public.progression_items (
  id bigint generated always as identity primary key,
  member_id uuid not null references public.profiles(id) on delete cascade,
  branch text not null check (branch in ('golondrinas', 'lobatos', 'guias', 'scouts', 'pioneros', 'caminantes')),
  area text not null check (area in ('corporalidad', 'creatividad', 'caracter', 'afectividad', 'sociabilidad', 'espiritualidad', 'especialidad')),
  item_type text not null default 'desafio' check (item_type in ('desafio', 'etapa', 'especialidad', 'insignia')),
  title text not null,
  description text not null,
  progress_pct integer not null default 0 check (progress_pct between 0 and 100),
  status text not null default 'en_curso' check (status in ('propuesto', 'en_curso', 'logrado')),
  validated_by uuid references public.profiles(id) on delete set null,
  achieved_at timestamptz,
  updated_at timestamptz not null default now()
);

create index progression_items_member_id_idx on public.progression_items (member_id);
create index progression_items_validated_by_idx on public.progression_items (validated_by);

-- 12. PRIVATE YOUTH JOURNAL ("Bitácora personal")
create table public.journal_entries (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  activity_id bigint references public.activities(id) on delete set null,
  title text not null,
  reflection text not null,
  mood text,
  shared_with_leader boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index journal_entries_user_id_idx on public.journal_entries (user_id);
create index journal_entries_activity_id_idx on public.journal_entries (activity_id);

-- 13. SERVICE LOGS (Registro de experiencias de servicio)
create table public.service_logs (
  id bigint generated always as identity primary key,
  member_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  organization_partner text,
  hours numeric(5,1) not null check (hours > 0),
  service_date date not null,
  summary text,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

create index service_logs_member_id_idx on public.service_logs (member_id);

-- 14. ADVENTURE PASSPORT (Pasaporte de aventuras — lifelong scouting story)
create table public.adventure_passport_entries (
  id bigint generated always as identity primary key,
  member_id uuid not null references public.profiles(id) on delete cascade,
  entry_type text not null check (entry_type in ('promesa', 'campamento', 'travesia', 'servicio', 'evento_nacional', 'evento_internacional', 'insignia', 'cambio_unidad')),
  title text not null,
  location text,
  event_date date not null,
  nights_camped integer not null default 0 check (nights_camped >= 0),
  kilometers_hiked numeric(6,1) not null default 0 check (kilometers_hiked >= 0),
  service_hours numeric(5,1) not null default 0 check (service_hours >= 0),
  notes text,
  created_at timestamptz not null default now()
);

create index adventure_passport_member_id_idx on public.adventure_passport_entries (member_id);
create index adventure_passport_date_idx on public.adventure_passport_entries (event_date desc);

-- 15. EMERGENCY MEDICAL RECORDS (Restricted access + Audit Trail)
create table public.medical_records (
  id bigint generated always as identity primary key,
  member_id uuid not null unique references public.profiles(id) on delete cascade,
  blood_type text,
  allergies text not null default 'Sin alergias registradas',
  medications text not null default 'Sin medicamentos permanentes',
  dietary_notes text not null default 'Alimentación general',
  health_insurance text not null default 'FONASA',
  emergency_contact_name text not null,
  emergency_contact_phone text not null,
  emergency_contact_relation text not null default 'Apoderado/a',
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index medical_records_updated_by_idx on public.medical_records (updated_by);

-- 16. MEDICAL ACCESS AUDIT LOGS (Safeguarding & traceability)
create table public.medical_access_logs (
  id bigint generated always as identity primary key,
  medical_record_id bigint not null references public.medical_records(id) on delete cascade,
  accessed_by uuid not null references public.profiles(id) on delete cascade,
  reason text not null,
  accessed_at timestamptz not null default now()
);

create index medical_access_logs_record_id_idx on public.medical_access_logs (medical_record_id);
create index medical_access_logs_accessed_by_idx on public.medical_access_logs (accessed_by);

-- 17. ADULT TRAINING & CERTIFICATES (Stage 3: Formación de adultos)
create table public.adult_training_records (
  id bigint generated always as identity primary key,
  member_id uuid not null references public.profiles(id) on delete cascade,
  course_name text not null,
  level text not null check (level in ('inicial', 'medio', 'avanzado', 'especializacion', 'proteccion')),
  certificate_code text,
  status text not null default 'en_curso' check (status in ('pendiente', 'en_curso', 'completado', 'vigente')),
  completed_at date,
  expires_at date,
  created_at timestamptz not null default now()
);

create index adult_training_member_id_idx on public.adult_training_records (member_id);

-- 18. MEMBERSHIP DUES & FEES (Stage 3: Gestión de cuotas)
create table public.membership_dues (
  id bigint generated always as identity primary key,
  member_id uuid not null references public.profiles(id) on delete cascade,
  organization_id bigint not null references public.organizations(id) on delete cascade,
  concept text not null,
  period_label text not null,
  amount_clp numeric(10,0) not null check (amount_clp >= 0),
  due_date date not null,
  status text not null default 'pendiente' check (status in ('pendiente', 'pagada', 'exenta')),
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index membership_dues_member_id_idx on public.membership_dues (member_id);
create index membership_dues_org_id_idx on public.membership_dues (organization_id);

-- 19. MAJOR NATIONAL & INTERNATIONAL EVENTS (e.g., Jamboree Mundial Polonia 2027)
create table public.major_events (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  subtitle text not null,
  country text not null,
  city text not null,
  starts_on date not null,
  ends_on date not null,
  delegation_name text not null,
  total_fee_clp numeric(10,0) not null default 0,
  itinerary jsonb not null default '[]'::jsonb,
  required_documents jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table public.major_event_registrations (
  id bigint generated always as identity primary key,
  major_event_id bigint not null references public.major_events(id) on delete cascade,
  member_id uuid not null references public.profiles(id) on delete cascade,
  role_in_event text not null default 'participante' check (role_in_event in ('participante', 'ist', 'dirigente_tropa', 'cmt')),
  subcamp_name text,
  patrol_delegation text,
  paid_clp numeric(10,0) not null default 0,
  documents_status jsonb not null default '[]'::jsonb,
  qr_token text not null unique,
  status text not null default 'inscrito' check (status in ('postulando', 'inscrito', 'acreditado')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (major_event_id, member_id)
);

create index major_event_reg_event_id_idx on public.major_event_registrations (major_event_id);
create index major_event_reg_member_id_idx on public.major_event_registrations (member_id);

-- 20. FIELD LIBRARY, ACTIVITY BANK & SONGBOOK (Offline-ready for Camp Mode)
create table public.field_library_items (
  id bigint generated always as identity primary key,
  slug text not null unique,
  category text not null check (category in ('tecnica', 'juego', 'cancionero', 'medioambiente', 'servicio', 'beneficio')),
  branch_target text not null default 'todas',
  title text not null,
  subtitle text not null,
  duration_minutes integer,
  content text not null,
  tags text[] not null default '{}',
  offline_ready boolean not null default true,
  created_at timestamptz not null default now()
);

create index field_library_category_idx on public.field_library_items (category);

-- 21. SAFEGUARDING & WELLBEING CHANNEL ("Protección y buen trato")
-- Independent from group hierarchy: users can submit reports confidentially; nobody in the unit can read them via Data API.
create table public.safeguarding_reports (
  id bigint generated always as identity primary key,
  reporter_id uuid references public.profiles(id) on delete set null,
  is_anonymous boolean not null default false,
  channel text not null default 'orientacion' check (channel in ('orientacion', 'alerta_buen_trato', 'emergencia')),
  summary text not null,
  contact_preference text,
  status text not null default 'recibido' check (status in ('recibido', 'en_atencion', 'cerrado')),
  created_at timestamptz not null default now()
);

create index safeguarding_reports_reporter_id_idx on public.safeguarding_reports (reporter_id);

-- ============================================================================
-- SECURITY HELPER FUNCTIONS (private schema, never exposed to PostgREST API)
-- ============================================================================

create or replace function private.has_role(target_role text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.member_roles mr
    where mr.user_id = (select auth.uid())
      and mr.role = target_role
  );
$$;

create or replace function private.is_guardian_of(target_youth uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.family_links fl
    where fl.guardian_id = (select auth.uid())
      and fl.youth_id = target_youth
  );
$$;

create or replace function private.is_same_organization(target_org_id bigint)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = (select auth.uid())
      and p.organization_id = target_org_id
  );
$$;

revoke execute on function private.has_role(text) from public, anon;
grant execute on function private.has_role(text) to authenticated;

revoke execute on function private.is_guardian_of(uuid) from public, anon;
grant execute on function private.is_guardian_of(uuid) to authenticated;

revoke execute on function private.is_same_organization(bigint) from public, anon;
grant execute on function private.is_same_organization(bigint) to authenticated;

-- Auto-provision profile + default 'joven' role when a user signs up via Supabase Auth
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  default_org_id bigint;
  default_unit_id bigint;
  clean_name text;
  initials text;
  code text;
begin
  select id into default_org_id from public.organizations where slug = 'grupo-arrayan' limit 1;
  select id into default_unit_id from public.units where organization_id = default_org_id and branch = 'guias' limit 1;

  clean_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), split_part(new.email, '@', 1), 'Miembro AGSCh');
  initials := upper(left(clean_name, 2));
  code := 'AGSCH-2027-' || upper(substr(replace(new.id::text, '-', ''), 1, 6));

  insert into public.profiles (id, member_code, display_name, avatar_initials, organization_id, unit_id, branch, patrol_name, active_role)
  values (new.id, code, clean_name, initials, default_org_id, default_unit_id, 'guias', 'Patrulla Cóndor', 'joven')
  on conflict (id) do nothing;

  -- Default non-privileged role; never trust user_metadata for elevated permissions
  insert into public.member_roles (user_id, role, scope_organization_id, scope_unit_id)
  values (new.id, 'joven', default_org_id, default_unit_id)
  on conflict (user_id, role) do nothing;

  return new;
end;
$$;

revoke execute on function private.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- ============================================================================
-- EXPLICIT GRANTS & ROW LEVEL SECURITY (RLS ON EVERY TABLE IN PUBLIC)
-- ============================================================================

grant usage on schema public to anon, authenticated;

-- Public/catalog read access for anon (supports Demo Mode & offline pre-caching of public items)
grant select on
  public.organizations,
  public.units,
  public.activities,
  public.announcements,
  public.major_events,
  public.field_library_items
to anon, authenticated;

-- Authenticated operational grants (restricted by RLS below)
grant select, insert, update on
  public.profiles,
  public.activity_participations,
  public.gear_checklists,
  public.patrol_proposals,
  public.progression_items,
  public.journal_entries,
  public.service_logs,
  public.adventure_passport_entries,
  public.medical_records,
  public.major_event_registrations
to authenticated;

grant select, insert on
  public.medical_access_logs,
  public.safeguarding_reports
to authenticated;

grant select on
  public.member_roles,
  public.family_links,
  public.adult_training_records,
  public.membership_dues
to authenticated;

grant update on public.membership_dues to authenticated;
grant insert, update on public.activities, public.announcements to authenticated;
grant delete on public.journal_entries, public.patrol_proposals to authenticated;

-- Enable RLS on ALL 22 public tables
alter table public.organizations enable row level security;
alter table public.units enable row level security;
alter table public.profiles enable row level security;
alter table public.member_roles enable row level security;
alter table public.family_links enable row level security;
alter table public.activities enable row level security;
alter table public.activity_participations enable row level security;
alter table public.gear_checklists enable row level security;
alter table public.announcements enable row level security;
alter table public.patrol_proposals enable row level security;
alter table public.progression_items enable row level security;
alter table public.journal_entries enable row level security;
alter table public.service_logs enable row level security;
alter table public.adventure_passport_entries enable row level security;
alter table public.medical_records enable row level security;
alter table public.medical_access_logs enable row level security;
alter table public.adult_training_records enable row level security;
alter table public.membership_dues enable row level security;
alter table public.major_events enable row level security;
alter table public.major_event_registrations enable row level security;
alter table public.field_library_items enable row level security;
alter table public.safeguarding_reports enable row level security;

-- Policies: organizations, units, activities, announcements, major_events, field_library_items
create policy "organizations_public_read" on public.organizations
  for select to anon, authenticated using (true);

create policy "units_public_read" on public.units
  for select to anon, authenticated using (true);

create policy "activities_public_read" on public.activities
  for select to anon, authenticated using (true);

create policy "activities_leader_insert" on public.activities
  for insert to authenticated
  with check (
    (select private.has_role('dirigente')) or (select private.has_role('responsable'))
  );

create policy "activities_leader_update" on public.activities
  for update to authenticated
  using ((select private.has_role('dirigente')) or (select private.has_role('responsable')))
  with check ((select private.has_role('dirigente')) or (select private.has_role('responsable')));

create policy "announcements_public_read" on public.announcements
  for select to anon, authenticated using (true);

create policy "announcements_leader_insert" on public.announcements
  for insert to authenticated
  with check ((select private.has_role('dirigente')) or (select private.has_role('responsable')));

create policy "major_events_public_read" on public.major_events
  for select to anon, authenticated using (true);

create policy "field_library_public_read" on public.field_library_items
  for select to anon, authenticated using (true);

-- Policies: profiles (self, guardian of youth, or same-org dirigente/responsable)
create policy "profiles_select" on public.profiles
  for select to authenticated
  using (
    id = (select auth.uid())
    or (select private.is_guardian_of(id))
    or (
      ((select private.has_role('dirigente')) or (select private.has_role('responsable')))
      and (select private.is_same_organization(organization_id))
    )
  );

create policy "profiles_update_self" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- Policies: member_roles (users can read their own assigned roles)
create policy "member_roles_select_self" on public.member_roles
  for select to authenticated
  using (user_id = (select auth.uid()) or (select private.has_role('responsable')));

-- Policies: family_links
create policy "family_links_select" on public.family_links
  for select to authenticated
  using (
    guardian_id = (select auth.uid())
    or youth_id = (select auth.uid())
    or (select private.has_role('dirigente'))
    or (select private.has_role('responsable'))
  );

-- Policies: activity_participations (member, their guardian, or leader/responsable)
create policy "participations_select" on public.activity_participations
  for select to authenticated
  using (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('dirigente'))
    or (select private.has_role('responsable'))
  );

create policy "participations_insert" on public.activity_participations
  for insert to authenticated
  with check (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('dirigente'))
  );

create policy "participations_update" on public.activity_participations
  for update to authenticated
  using (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('dirigente'))
  )
  with check (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('dirigente'))
  );

-- Policies: gear_checklists (private per user)
create policy "gear_select_self" on public.gear_checklists
  for select to authenticated using (user_id = (select auth.uid()));

create policy "gear_insert_self" on public.gear_checklists
  for insert to authenticated with check (user_id = (select auth.uid()));

create policy "gear_update_self" on public.gear_checklists
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Policies: patrol_proposals
create policy "proposals_select" on public.patrol_proposals
  for select to authenticated using (true);

create policy "proposals_insert_self" on public.patrol_proposals
  for insert to authenticated with check (author_id = (select auth.uid()));

create policy "proposals_update_own_or_leader" on public.patrol_proposals
  for update to authenticated
  using (author_id = (select auth.uid()) or (select private.has_role('dirigente')))
  with check (author_id = (select auth.uid()) or (select private.has_role('dirigente')));

create policy "proposals_delete_own" on public.patrol_proposals
  for delete to authenticated using (author_id = (select auth.uid()));

-- Policies: progression_items
create policy "progression_select" on public.progression_items
  for select to authenticated
  using (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('dirigente'))
    or (select private.has_role('responsable'))
  );

create policy "progression_insert" on public.progression_items
  for insert to authenticated
  with check (member_id = (select auth.uid()) or (select private.has_role('dirigente')));

create policy "progression_update" on public.progression_items
  for update to authenticated
  using (member_id = (select auth.uid()) or (select private.has_role('dirigente')))
  with check (member_id = (select auth.uid()) or (select private.has_role('dirigente')));

-- Policies: journal_entries (strictly private to owner unless explicitly shared_with_leader)
create policy "journal_select" on public.journal_entries
  for select to authenticated
  using (
    user_id = (select auth.uid())
    or (shared_with_leader = true and (select private.has_role('dirigente')))
  );

create policy "journal_insert_self" on public.journal_entries
  for insert to authenticated with check (user_id = (select auth.uid()));

create policy "journal_update_self" on public.journal_entries
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "journal_delete_self" on public.journal_entries
  for delete to authenticated using (user_id = (select auth.uid()));

-- Policies: service_logs
create policy "service_logs_select" on public.service_logs
  for select to authenticated
  using (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('dirigente'))
    or (select private.has_role('responsable'))
  );

create policy "service_logs_insert" on public.service_logs
  for insert to authenticated with check (member_id = (select auth.uid()));

create policy "service_logs_update" on public.service_logs
  for update to authenticated
  using (member_id = (select auth.uid()) or (select private.has_role('dirigente')))
  with check (member_id = (select auth.uid()) or (select private.has_role('dirigente')));

-- Policies: adventure_passport_entries
create policy "passport_select" on public.adventure_passport_entries
  for select to authenticated
  using (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('dirigente'))
    or (select private.has_role('responsable'))
  );

create policy "passport_insert" on public.adventure_passport_entries
  for insert to authenticated
  with check (member_id = (select auth.uid()) or (select private.has_role('dirigente')));

create policy "passport_update" on public.adventure_passport_entries
  for update to authenticated
  using (member_id = (select auth.uid()) or (select private.has_role('dirigente')))
  with check (member_id = (select auth.uid()) or (select private.has_role('dirigente')));

-- Policies: medical_records (highly sensitive: self, guardian, or authorized leader)
create policy "medical_records_select" on public.medical_records
  for select to authenticated
  using (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('dirigente'))
  );

create policy "medical_records_insert" on public.medical_records
  for insert to authenticated
  with check (member_id = (select auth.uid()) or (select private.is_guardian_of(member_id)));

create policy "medical_records_update" on public.medical_records
  for update to authenticated
  using (member_id = (select auth.uid()) or (select private.is_guardian_of(member_id)))
  with check (member_id = (select auth.uid()) or (select private.is_guardian_of(member_id)));

-- Policies: medical_access_logs (insert audit trace; visible to owner, guardian, responsable, or accessing leader)
create policy "medical_logs_select" on public.medical_access_logs
  for select to authenticated
  using (
    accessed_by = (select auth.uid())
    or (select private.has_role('responsable'))
    or exists (
      select 1 from public.medical_records mr
      where mr.id = medical_record_id
        and (mr.member_id = (select auth.uid()) or (select private.is_guardian_of(mr.member_id)))
    )
  );

create policy "medical_logs_insert" on public.medical_access_logs
  for insert to authenticated
  with check (accessed_by = (select auth.uid()));

-- Policies: adult_training_records
create policy "training_select" on public.adult_training_records
  for select to authenticated
  using (
    member_id = (select auth.uid())
    or (select private.has_role('responsable'))
  );

-- Policies: membership_dues
create policy "dues_select" on public.membership_dues
  for select to authenticated
  using (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('responsable'))
  );

create policy "dues_update" on public.membership_dues
  for update to authenticated
  using ((select private.is_guardian_of(member_id)) or (select private.has_role('responsable')))
  with check ((select private.is_guardian_of(member_id)) or (select private.has_role('responsable')));

-- Policies: major_event_registrations (Jamboree Polonia 2027, etc.)
create policy "major_event_reg_select" on public.major_event_registrations
  for select to authenticated
  using (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('responsable'))
  );

create policy "major_event_reg_insert" on public.major_event_registrations
  for insert to authenticated
  with check (member_id = (select auth.uid()) or (select private.is_guardian_of(member_id)));

create policy "major_event_reg_update" on public.major_event_registrations
  for update to authenticated
  using (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('responsable'))
  )
  with check (
    member_id = (select auth.uid())
    or (select private.is_guardian_of(member_id))
    or (select private.has_role('responsable'))
  );

-- Policies: safeguarding_reports (independent from group hierarchy: only reporter can see their own non-anonymous receipt)
create policy "safeguarding_insert" on public.safeguarding_reports
  for insert to authenticated
  with check (reporter_id is null or reporter_id = (select auth.uid()));

create policy "safeguarding_select_own" on public.safeguarding_reports
  for select to authenticated
  using (reporter_id = (select auth.uid()));
