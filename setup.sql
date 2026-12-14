-- Ângela Alves Personal Trainer — estrutura do banco de dados
-- Cole TUDO isto no Supabase > SQL Editor > New query e clique em "Run" (uma vez só).
-- Cria as tabelas vazias, com as mesmas regras de segurança do app original:
-- cada aluno só vê os próprios dados; só a profissional vê todos.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'student' check (role in ('professional','student')),
  nome text,
  ativo boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.records (
  student_id uuid primary key references public.profiles(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.entries (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null,
  data jsonb not null,
  created_at timestamptz not null default now(),
  constraint entries_kind_check check (kind = any (array['checkin','log','photo','perfil','anamnese','sessao','pse','treino','cardio']::text[]))
);
create index entries_student_kind on public.entries (student_id, kind);

create table public.prereg (
  email text primary key,
  nome text not null,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  claimed_at timestamptz,
  claimed_by uuid references public.profiles(id) on delete set null
);

create or replace function public.is_pro()
returns boolean language sql stable security definer set search_path to 'public' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'professional')
$$;

alter table public.profiles enable row level security;
alter table public.records  enable row level security;
alter table public.entries  enable row level security;
alter table public.prereg   enable row level security;

create policy profiles_select on public.profiles for select using (id = auth.uid() or public.is_pro());
create policy profiles_update_pro on public.profiles for update using (public.is_pro()) with check (public.is_pro());

create policy records_select on public.records for select using (student_id = auth.uid() or public.is_pro());
create policy records_insert on public.records for insert with check (public.is_pro());
create policy records_update on public.records for update using (public.is_pro()) with check (public.is_pro());
create policy records_delete on public.records for delete using (public.is_pro());

create policy entries_select on public.entries for select using (student_id = auth.uid() or public.is_pro());
create policy entries_insert on public.entries for insert with check (student_id = auth.uid() or public.is_pro());
create policy entries_delete on public.entries for delete using (student_id = auth.uid() or public.is_pro());

create policy prereg_pro_all on public.prereg for all to authenticated using (public.is_pro()) with check (public.is_pro());

-- cria o perfil automaticamente quando alguém se cadastra (e puxa o pré-cadastro, se houver)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path to 'public' as $$
declare pr public.prereg%rowtype;
begin
  select * into pr from public.prereg where email = lower(new.email) and claimed_at is null;
  insert into public.profiles (id, nome)
    values (new.id, coalesce(nullif(pr.nome,''), nullif(new.raw_user_meta_data->>'nome',''), split_part(new.email,'@',1)));
  if pr.email is not null then
    insert into public.entries (student_id, kind, data)
      values (new.id, 'perfil', coalesce(pr.data,'{}'::jsonb) || jsonb_build_object('nome', pr.nome, 'email', pr.email));
    update public.prereg set claimed_at = now(), claimed_by = new.id where email = pr.email;
  end if;
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- pasta de imagens dos exercícios
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('exercicios','exercicios', true, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy exercicios_pro_write on storage.objects for all to authenticated
  using (bucket_id = 'exercicios' and public.is_pro())
  with check (bucket_id = 'exercicios' and public.is_pro());
