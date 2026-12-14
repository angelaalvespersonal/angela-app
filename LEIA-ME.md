# App Ângela Alves Personal Trainer — como colocar no ar

São 4 passos. Tudo é gratuito e dá para fazer pelo navegador (inclusive num Chromebook).

## 1. GitHub (onde o app fica hospedado)
1. A Ângela cria uma conta em github.com.
2. Clica em **New repository**, dá um nome (ex.: `angela-app`), marca **Public** e cria.
3. Clica em **uploading an existing file** e arrasta **todos os arquivos desta pasta** (menos este LEIA-ME e o setup.sql, que não precisam ir). Clica em **Commit changes**.

## 2. Publicar o link
1. No repositório: **Settings > Pages**.
2. Em *Branch*, escolhe **main** e **/ (root)** e clica em **Save**.
3. Em 1 ou 2 minutos aparece o link, algo como `https://NOMEDELA.github.io/angela-app/`.
   Abrindo agora, o app mostra "Quase pronto!" — falta ligar o banco.

## 3. Banco de dados (Supabase) — tem que ser um projeto SÓ DELA
1. Ela cria uma conta em supabase.com e clica em **New project** (região: São Paulo).
2. No projeto, abre **SQL Editor > New query**, cola todo o conteúdo do arquivo **setup.sql** e clica em **Run**.
3. Vai em **Project Settings > API** e copia:
   - o **Project URL** (ex.: `https://abcdxyz.supabase.co`)
   - a chave **anon / publishable**
4. No GitHub, abre o arquivo **cloud.js**, clica no lápis (editar) e troca:
   - `COLE_AQUI_A_URL_DO_SUPABASE` pelo Project URL
   - `COLE_AQUI_A_CHAVE_ANON` pela chave
   Depois clica em **Commit changes**.
5. Em **Authentication > URL Configuration**, coloca o link do passo 2 em **Site URL**.

## 4. Tornar a Ângela a profissional
1. Ela abre o link do app e cria a conta dela (e-mail e senha).
2. No Supabase, **SQL Editor**, roda (trocando pelo e-mail dela):

```sql
update public.profiles set role = 'professional'
where id = (select id from auth.users where email = 'EMAIL_DA_ANGELA@exemplo.com');
```

3. Recarrega o app: ela entra no modo profissional. Todo mundo que se cadastrar depois entra como aluno.

Pronto! Os alunos dela ficam num banco separado, que só ela acessa.
